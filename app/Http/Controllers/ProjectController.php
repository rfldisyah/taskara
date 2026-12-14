<?php

namespace App\Http\Controllers;

use App\Enums\ProjectTheme;
use App\Models\Column;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        if (! $user->onboarding_done) {
            return redirect()->route('onboarding.show');
        }

        $projects = Project::query()
            ->where('user_id', $user->id)
            ->withCount([
                'tasks',
                'tasks as completed_tasks_count' => fn ($query) => $query->whereNotNull('completed_at'),
            ])
            ->orderByRaw('archived_at IS NOT NULL')
            ->orderBy('position')
            ->get()
            ->map(fn (Project $project) => [
                'id' => $project->id,
                'name' => $project->name,
                'description' => $project->description,
                'icon' => $project->icon,
                'color_theme' => $project->color_theme->value,
                'archived_at' => $project->archived_at?->toIso8601String(),
                'tasks_count' => $project->tasks_count,
                'completed_tasks_count' => $project->completed_tasks_count,
            ]);

        return Inertia::render('Projects/Index', [
            'projects' => $projects,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:1000'],
            'icon' => ['nullable', 'string', 'max:32'],
            'color_theme' => ['nullable', 'string', Rule::in(array_column(ProjectTheme::cases(), 'value'))],
        ]);

        $project = Project::create([
            'user_id' => $user->id,
            'name' => trim($validated['name']),
            'description' => $validated['description'] ?? null,
            'icon' => $validated['icon'] ?? null,
            'color_theme' => ProjectTheme::from($validated['color_theme'] ?? 'periwinkle'),
            'position' => 'a'.$user->projects()->count(),
        ]);

        foreach ([
            ['name' => 'To Do', 'position' => 'a0', 'is_done_column' => false],
            ['name' => 'In Progress', 'position' => 'a1', 'is_done_column' => false],
            ['name' => 'Review', 'position' => 'a2', 'is_done_column' => false],
            ['name' => 'Done', 'position' => 'a3', 'is_done_column' => true],
        ] as $colData) {
            Column::create([
                'project_id' => $project->id,
                ...$colData,
            ]);
        }

        return redirect()->route('projects.show', $project);
    }

    public function show(Request $request, Project $project): Response
    {
        Gate::authorize('view', $project);

        /** @var User $user */
        $user = $request->user();
        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $columns = $project->columns()
            ->whereNull('archived_at')
            ->orderBy('position')
            ->get(['id', 'name', 'position', 'is_done_column']);

        $tasks = $project->tasks()
            ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
            ->orderBy('position')
            ->orderByDesc('created_at')
            ->get();

        return Inertia::render('Projects/Show', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
                'description' => $project->description,
                'icon' => $project->icon,
                'color_theme' => $project->color_theme->value,
                'archived_at' => $project->archived_at?->toIso8601String(),
            ],
            'columns' => $columns->map(fn (Column $col) => [
                'id' => $col->id,
                'name' => $col->name,
                'position' => $col->position,
                'is_done_column' => $col->is_done_column,
            ])->values(),
            'tasks' => $tasks->map(fn (Task $task) => TaskController::serializeTask($task, $timezone))->values(),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        Gate::authorize('update', $project);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:1000'],
            'icon' => ['nullable', 'string', 'max:32'],
            'color_theme' => ['sometimes', 'string', Rule::in(array_column(ProjectTheme::cases(), 'value'))],
            'archived' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('name', $validated)) {
            $project->name = trim($validated['name']);
        }
        if (array_key_exists('description', $validated)) {
            $project->description = $validated['description'];
        }
        if (array_key_exists('icon', $validated)) {
            $project->icon = $validated['icon'];
        }
        if (array_key_exists('color_theme', $validated)) {
            $project->color_theme = ProjectTheme::from($validated['color_theme']);
        }
        if (array_key_exists('archived', $validated)) {
            $project->archived_at = $validated['archived'] ? now() : null;
        }

        $project->save();

        return back();
    }

    public function destroy(Project $project): RedirectResponse
    {
        Gate::authorize('delete', $project);

        $project->delete();

        return redirect()->route('projects.index');
    }
}
