<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ExportController extends Controller
{
    public function __invoke(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $format = $request->query('format', 'json');

        $projects = $user->projects()->with('columns')->get();
        $tasks = $user->tasks()->with(['subtasks', 'labels', 'project:id,name'])->get();

        if ($format === 'csv') {
            $handle = fopen('php://temp', 'r+');
            fputcsv($handle, ['ID', 'Judul', 'Deskripsi', 'Prioritas', 'Proyek', 'Tenggat', 'Selesai', 'Dibuat']);

            foreach ($tasks as $task) {
                fputcsv($handle, [
                    $task->id,
                    $task->title,
                    $task->description ?? '',
                    $task->priority->label(),
                    $task->project?->name ?? 'Inbox',
                    $task->due_at?->toIso8601String() ?? '',
                    $task->completed_at?->toIso8601String() ?? '',
                    $task->created_at?->toIso8601String() ?? '',
                ]);
            }

            rewind($handle);
            $csv = stream_get_contents($handle);
            fclose($handle);

            return response($csv ?: '', 200, [
                'Content-Type' => 'text/csv; charset=UTF-8',
                'Content-Disposition' => 'attachment; filename="taskara-export.csv"',
            ]);
        }

        $payload = [
            'exported_at' => now()->toIso8601String(),
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'timezone' => $user->timezone,
            ],
            'projects' => $projects,
            'tasks' => $tasks,
        ];

        return response()->json($payload, 200, [
            'Content-Disposition' => 'attachment; filename="taskara-export.json"',
        ]);
    }
}
