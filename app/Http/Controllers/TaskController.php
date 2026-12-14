<?php

namespace App\Http\Controllers;

use App\Enums\Priority;
use App\Enums\ProjectTheme;
use App\Models\Column;
use App\Models\Label;
use App\Models\Project;
use App\Models\Subtask;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $search = trim((string) $request->query('q', ''));
        $priority = (string) $request->query('priority', '');
        $projectId = (string) $request->query('project_id', '');
        $status = (string) $request->query('status', 'pending');

        $query = Task::query()
            ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
            ->where('user_id', $user->id);

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if (in_array($priority, ['low', 'medium', 'high', 'urgent'], true)) {
            $priorityEnum = match ($priority) {
                'low' => Priority::Low,
                'high' => Priority::High,
                'urgent' => Priority::Urgent,
                default => Priority::Medium,
            };
            $query->where('priority', $priorityEnum->value);
        }

        if ($projectId === 'inbox') {
            $query->whereNull('project_id');
        } elseif ($projectId !== '') {
            $query->where('project_id', $projectId);
        }

        if ($status === 'pending') {
            $query->whereNull('completed_at');
        } elseif ($status === 'completed') {
            $query->whereNotNull('completed_at');
        }

        $tasks = $query
            ->orderByRaw('completed_at IS NOT NULL')
            ->orderByDesc('priority')
            ->orderBy('due_at')
            ->latest('created_at')
            ->limit(100)
            ->get();

        return Inertia::render('Tasks/Index', [
            'tasks' => $tasks->map(fn (Task $task) => self::serializeTask($task, $timezone))->values(),
            'filters' => [
                'q' => $search,
                'priority' => $priority,
                'project_id' => $projectId,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'priority' => ['nullable', 'string', Rule::in(['low', 'medium', 'high', 'urgent'])],
            'project_id' => ['nullable', 'uuid'],
            'column_id' => ['nullable', 'uuid'],
            'project_name' => ['nullable', 'string', 'max:100'],
            'due_date' => ['nullable', 'date_format:Y-m-d'],
            'due_time' => ['nullable', 'date_format:H:i'],
            'labels' => ['nullable', 'array'],
            'labels.*' => ['string', 'max:50'],
            'recurrence_rule' => ['nullable', 'string', 'max:255'],
        ]);

        $projectId = null;
        $columnId = null;

        if (! empty($validated['project_id'])) {
            $project = Project::query()
                ->where('id', $validated['project_id'])
                ->where('user_id', $user->id)
                ->firstOrFail();
            $projectId = $project->id;

            if (! empty($validated['column_id'])) {
                $columnId = Column::query()
                    ->where('id', $validated['column_id'])
                    ->where('project_id', $project->id)
                    ->value('id');
            }

            if (! $columnId) {
                $columnId = Column::query()
                    ->where('project_id', $project->id)
                    ->where('is_done_column', false)
                    ->orderBy('position')
                    ->value('id');
            }
        } elseif (! empty($validated['project_name'])) {
            $projectName = trim($validated['project_name']);
            $project = Project::query()
                ->where('user_id', $user->id)
                ->whereRaw('LOWER(name) = ?', [mb_strtolower($projectName)])
                ->first();

            if (! $project) {
                $project = Project::create([
                    'user_id' => $user->id,
                    'name' => $projectName,
                    'color_theme' => ProjectTheme::Periwinkle,
                    'position' => 'a'.$user->projects()->count(),
                ]);

                foreach ([
                    ['name' => 'To Do', 'position' => 'a0', 'is_done_column' => false],
                    ['name' => 'In Progress', 'position' => 'a1', 'is_done_column' => false],
                    ['name' => 'Review', 'position' => 'a2', 'is_done_column' => false],
                    ['name' => 'Done', 'position' => 'a3', 'is_done_column' => true],
                ] as $colData) {
                    Column::create(['project_id' => $project->id, ...$colData]);
                }
            }

            $projectId = $project->id;
            $columnId = Column::query()
                ->where('project_id', $project->id)
                ->where('is_done_column', false)
                ->orderBy('position')
                ->value('id');
        }

        $dueAt = null;
        $dueHasTime = false;

        if (! empty($validated['due_date'])) {
            if (! empty($validated['due_time'])) {
                $dueAt = CarbonImmutable::createFromFormat(
                    'Y-m-d H:i',
                    $validated['due_date'].' '.$validated['due_time'],
                    $timezone,
                )->utc();
                $dueHasTime = true;
            } else {
                $dueAt = CarbonImmutable::createFromFormat('Y-m-d', $validated['due_date'], $timezone)
                    ->endOfDay()
                    ->utc();
            }
        }

        $priority = match ($validated['priority'] ?? 'medium') {
            'low' => Priority::Low,
            'high' => Priority::High,
            'urgent' => Priority::Urgent,
            default => Priority::Medium,
        };

        $task = Task::create([
            'user_id' => $user->id,
            'project_id' => $projectId,
            'column_id' => $columnId,
            'title' => trim($validated['title']),
            'description' => $validated['description'] ?? null,
            'priority' => $priority,
            'position' => 'a0',
            'due_at' => $dueAt,
            'due_has_time' => $dueHasTime,
            'recurrence_rule' => $validated['recurrence_rule'] ?? null,
        ]);

        if (! empty($validated['labels'])) {
            $labelIds = collect($validated['labels'])
                ->map(fn (string $name) => mb_strtolower(trim($name)))
                ->filter()
                ->unique()
                ->map(fn (string $name) => Label::firstOrCreate(
                    ['user_id' => $user->id, 'name' => $name],
                    ['color' => ProjectTheme::Sky],
                )->id)
                ->values()
                ->all();

            $task->labels()->sync($labelIds);
        }

        $user->update(['last_active_at' => now()]);

        return back();
    }

    public function update(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('update', $task);

        /** @var User $user */
        $user = $request->user();
        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'priority' => ['sometimes', 'string', Rule::in(['low', 'medium', 'high', 'urgent'])],
            'project_id' => ['nullable', 'uuid'],
            'due_date' => ['nullable', 'date_format:Y-m-d'],
            'due_time' => ['nullable', 'date_format:H:i'],
        ]);

        if (array_key_exists('title', $validated)) {
            $task->title = trim($validated['title']);
        }

        if (array_key_exists('description', $validated)) {
            $task->description = $validated['description'];
        }

        if (array_key_exists('priority', $validated)) {
            $task->priority = match ($validated['priority']) {
                'low' => Priority::Low,
                'high' => Priority::High,
                'urgent' => Priority::Urgent,
                default => Priority::Medium,
            };
        }

        if (array_key_exists('project_id', $validated)) {
            if ($validated['project_id'] === null) {
                $task->project_id = null;
                $task->column_id = null;
            } else {
                $project = Project::query()
                    ->where('id', $validated['project_id'])
                    ->where('user_id', $user->id)
                    ->firstOrFail();
                $task->project_id = $project->id;
                $task->column_id = Column::query()
                    ->where('project_id', $project->id)
                    ->where('is_done_column', false)
                    ->orderBy('position')
                    ->value('id');
            }
        }

        if (array_key_exists('due_date', $validated)) {
            if ($validated['due_date'] === null) {
                $task->due_at = null;
                $task->due_has_time = false;
            } elseif (! empty($validated['due_time'])) {
                $task->due_at = CarbonImmutable::createFromFormat(
                    'Y-m-d H:i',
                    $validated['due_date'].' '.$validated['due_time'],
                    $timezone,
                )->utc();
                $task->due_has_time = true;
            } else {
                $task->due_at = CarbonImmutable::createFromFormat('Y-m-d', $validated['due_date'], $timezone)
                    ->endOfDay()
                    ->utc();
                $task->due_has_time = false;
            }
        }

        $task->save();
        $user->update(['last_active_at' => now()]);

        return back();
    }

    public function toggle(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('update', $task);

        $task->completed_at = $task->completed_at ? null : now();
        $task->save();

        $request->user()->update(['last_active_at' => now()]);

        return back();
    }

    public function move(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('update', $task);

        $validated = $request->validate([
            'column_id' => ['required', 'uuid'],
            'position' => ['nullable', 'string', 'max:64'],
        ]);

        $column = Column::query()
            ->where('id', $validated['column_id'])
            ->where('project_id', $task->project_id)
            ->firstOrFail();

        $task->column_id = $column->id;
        if (array_key_exists('position', $validated) && $validated['position'] !== null) {
            $task->position = $validated['position'];
        }

        if ($column->is_done_column && $task->completed_at === null) {
            $task->completed_at = now();
        } elseif (! $column->is_done_column && $task->completed_at !== null) {
            $task->completed_at = null;
        }

        $task->save();
        $request->user()->update(['last_active_at' => now()]);

        return back();
    }

    public function destroy(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('delete', $task);

        $task->delete();

        return back();
    }

    public function restore(Request $request, string $taskId): RedirectResponse
    {
        $task = Task::withTrashed()->findOrFail($taskId);
        Gate::authorize('restore', $task);

        $task->restore();

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    public static function serializeTask(Task $task, string $timezone): array
    {
        $dueLocal = $task->due_at
            ? CarbonImmutable::parse($task->due_at)->setTimezone($timezone)
            : null;

        return [
            'id' => $task->id,
            'title' => $task->title,
            'description' => $task->description,
            'priority' => $task->priority->slug(),
            'position' => $task->position,
            'due_date' => $dueLocal?->toDateString(),
            'due_time' => ($dueLocal && $task->due_has_time) ? $dueLocal->format('H:i') : null,
            'due_has_time' => $task->due_has_time,
            'completed_at' => $task->completed_at?->toIso8601String(),
            'project_id' => $task->project_id,
            'column_id' => $task->column_id,
            'project' => $task->project ? [
                'id' => $task->project->id,
                'name' => $task->project->name,
                'icon' => $task->project->icon,
                'color_theme' => $task->project->color_theme->value,
            ] : null,
            'labels' => $task->relationLoaded('labels')
                ? $task->labels->map(fn (Label $label) => [
                    'id' => $label->id,
                    'name' => $label->name,
                    'color' => $label->color->value,
                ])->values()->all()
                : [],
            'subtasks' => $task->relationLoaded('subtasks')
                ? $task->subtasks->map(fn (Subtask $subtask) => [
                    'id' => $subtask->id,
                    'title' => $subtask->title,
                    'is_done' => $subtask->is_done,
                    'position' => $subtask->position,
                ])->values()->all()
                : [],
        ];
    }
}
