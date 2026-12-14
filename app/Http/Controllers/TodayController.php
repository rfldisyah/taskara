<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TodayController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        if (! $user->onboarding_done) {
            return redirect()->route('onboarding.show');
        }

        $timezone = $user->timezone ?: 'Asia/Jakarta';
        $nowLocal = CarbonImmutable::now($timezone);

        $selectedDateStr = $request->query('date');
        $selectedLocal = is_string($selectedDateStr) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $selectedDateStr)
            ? CarbonImmutable::createFromFormat('Y-m-d', $selectedDateStr, $timezone)->startOfDay()
            : $nowLocal->startOfDay();

        $dayStartUtc = $selectedLocal->startOfDay()->utc();
        $dayEndUtc = $selectedLocal->endOfDay()->utc();
        $todayStartUtc = $nowLocal->startOfDay()->utc();

        $dayTasks = Task::query()
            ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
            ->where('user_id', $user->id)
            ->whereBetween('due_at', [$dayStartUtc, $dayEndUtc])
            ->orderByRaw('completed_at IS NOT NULL')
            ->orderByDesc('due_has_time')
            ->orderBy('due_at')
            ->orderBy('position')
            ->get();

        $overdueTasks = $selectedLocal->isSameDay($nowLocal)
            ? Task::query()
                ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
                ->where('user_id', $user->id)
                ->whereNull('completed_at')
                ->whereNotNull('due_at')
                ->where('due_at', '<', $todayStartUtc)
                ->orderBy('due_at')
                ->get()
            : collect();

        $weekStartsOn = $user->week_starts_on ?? 1;
        $weekStartLocal = $selectedLocal->startOfWeek($weekStartsOn);
        $weekEndLocal = $weekStartLocal->addDays(6)->endOfDay();

        $weekTaskDates = Task::query()
            ->where('user_id', $user->id)
            ->whereNull('completed_at')
            ->whereBetween('due_at', [$weekStartLocal->utc(), $weekEndLocal->utc()])
            ->pluck('due_at')
            ->map(fn ($dueAt) => CarbonImmutable::parse($dueAt)->setTimezone($timezone)->toDateString())
            ->unique()
            ->values()
            ->all();

        $projects = $user->projects()
            ->whereNull('archived_at')
            ->withCount([
                'tasks',
                'tasks as completed_tasks_count' => fn ($query) => $query->whereNotNull('completed_at'),
            ])
            ->orderBy('position')
            ->get(['id', 'name', 'icon', 'color_theme']);

        $recentProjects = $projects->take(2)->map(fn ($p) => [
            'id' => $p->id,
            'name' => $p->name,
            'color_theme' => $p->color_theme->value,
            'tasks_count' => $p->tasks_count,
            'completed_tasks_count' => $p->completed_tasks_count,
        ])->values();

        return Inertia::render('Today/Index', [
            'selectedDate' => $selectedLocal->toDateString(),
            'todayDate' => $nowLocal->toDateString(),
            'weekStartDate' => $weekStartLocal->toDateString(),
            'weekTaskDates' => $weekTaskDates,
            'dayTasks' => $dayTasks->map(fn (Task $task) => TaskController::serializeTask($task, $timezone))->values(),
            'overdueTasks' => $overdueTasks->map(fn (Task $task) => TaskController::serializeTask($task, $timezone))->values(),
            'recentProjects' => $recentProjects,
            'projects' => $projects->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'icon' => $p->icon,
                'color_theme' => $p->color_theme->value,
            ])->values(),
        ]);
    }
}
