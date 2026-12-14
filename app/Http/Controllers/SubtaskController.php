<?php

namespace App\Http\Controllers;

use App\Models\Subtask;
use App\Models\Task;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class SubtaskController extends Controller
{
    public function store(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('update', $task);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
        ]);

        Subtask::create([
            'task_id' => $task->id,
            'title' => trim($validated['title']),
            'is_done' => false,
            'position' => 'a'.$task->subtasks()->count(),
        ]);

        return back();
    }

    public function toggle(Subtask $subtask): RedirectResponse
    {
        Gate::authorize('update', $subtask->task);

        $subtask->is_done = ! $subtask->is_done;
        $subtask->save();

        return back();
    }

    public function destroy(Subtask $subtask): RedirectResponse
    {
        Gate::authorize('update', $subtask->task);

        $subtask->delete();

        return back();
    }
}
