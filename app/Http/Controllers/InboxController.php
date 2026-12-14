<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InboxController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        if (! $user->onboarding_done) {
            return redirect()->route('onboarding.show');
        }

        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $tasks = Task::query()
            ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
            ->where('user_id', $user->id)
            ->whereNull('project_id')
            ->orderByRaw('completed_at IS NOT NULL')
            ->orderByDesc('priority')
            ->orderBy('position')
            ->orderByDesc('created_at')
            ->get();

        $projects = $user->projects()
            ->whereNull('archived_at')
            ->orderBy('position')
            ->get(['id', 'name', 'icon', 'color_theme']);

        return Inertia::render('Inbox/Index', [
            'tasks' => $tasks->map(fn (Task $task) => TaskController::serializeTask($task, $timezone))->values(),
            'projects' => $projects->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'icon' => $p->icon,
                'color_theme' => $p->color_theme->value,
            ])->values(),
        ]);
    }
}
