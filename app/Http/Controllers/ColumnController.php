<?php

namespace App\Http\Controllers;

use App\Models\Column;
use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ColumnController extends Controller
{
    public function store(Request $request, Project $project): RedirectResponse
    {
        Gate::authorize('update', $project);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'is_done_column' => ['sometimes', 'boolean'],
        ]);

        $count = $project->columns()->whereNull('archived_at')->count();

        Column::create([
            'project_id' => $project->id,
            'name' => trim($validated['name']),
            'position' => 'a'.$count,
            'is_done_column' => (bool) ($validated['is_done_column'] ?? false),
        ]);

        return back();
    }

    public function update(Request $request, Column $column): RedirectResponse
    {
        Gate::authorize('update', $column);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:80'],
            'is_done_column' => ['sometimes', 'boolean'],
            'position' => ['sometimes', 'string', 'max:64'],
        ]);

        if (array_key_exists('name', $validated)) {
            $column->name = trim($validated['name']);
        }
        if (array_key_exists('is_done_column', $validated)) {
            $column->is_done_column = (bool) $validated['is_done_column'];
        }
        if (array_key_exists('position', $validated)) {
            $column->position = $validated['position'];
        }

        $column->save();

        return back();
    }

    public function destroy(Column $column): RedirectResponse
    {
        Gate::authorize('delete', $column);

        $fallbackColumnId = Column::query()
            ->where('project_id', $column->project_id)
            ->where('id', '!=', $column->id)
            ->whereNull('archived_at')
            ->orderBy('position')
            ->value('id');

        Task::query()
            ->where('column_id', $column->id)
            ->update(['column_id' => $fallbackColumnId]);

        $column->delete();

        return back();
    }
}
