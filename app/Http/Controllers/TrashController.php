<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class TrashController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $timezone = $user->timezone ?: 'Asia/Jakarta';

        $trashedTasks = Task::onlyTrashed()
            ->with(['project:id,name,icon,color_theme', 'labels:id,name,color', 'subtasks'])
            ->where('user_id', $user->id)
            ->latest('deleted_at')
            ->get();

        return Inertia::render('Tasks/Trash', [
            'tasks' => $trashedTasks->map(fn (Task $task) => [
                ...TaskController::serializeTask($task, $timezone),
                'deleted_at' => $task->deleted_at?->toIso8601String(),
            ])->values(),
        ]);
    }

    public function forceDestroy(string $taskId): RedirectResponse
    {
        $task = Task::onlyTrashed()->findOrFail($taskId);
        Gate::authorize('delete', $task);

        $task->forceDelete();

        return back();
    }
}
