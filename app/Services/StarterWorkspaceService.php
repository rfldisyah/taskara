<?php

namespace App\Services;

use App\Enums\Priority;
use App\Enums\ProjectTheme;
use App\Models\Column;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;

class StarterWorkspaceService
{
    public function seedForPurpose(User $user, string $purpose): void
    {
        $config = match ($purpose) {
            'study' => [
                'name' => 'Kuliah',
                'icon' => null,
                'theme' => ProjectTheme::Sky,
                'tasks' => [
                    ['title' => 'Catat jadwal UTS & tenggat tugas', 'priority' => Priority::High, 'days' => 0],
                    ['title' => 'Ringkas materi pertemuan minggu ini', 'priority' => Priority::Medium, 'days' => 1],
                    ['title' => 'Siapkan bahan diskusi kelompok', 'priority' => Priority::Low, 'days' => 2],
                ],
            ],
            'work' => [
                'name' => 'Kerja',
                'icon' => null,
                'theme' => ProjectTheme::Periwinkle,
                'tasks' => [
                    ['title' => 'Review prioritas kerja hari ini', 'priority' => Priority::High, 'days' => 0],
                    ['title' => 'Balas email & pesan klien penting', 'priority' => Priority::Medium, 'days' => 0],
                    ['title' => 'Susun rencana sprint minggu depan', 'priority' => Priority::Low, 'days' => 2],
                ],
            ],
            default => [
                'name' => 'Pribadi',
                'icon' => null,
                'theme' => ProjectTheme::Sage,
                'tasks' => [
                    ['title' => 'Olahraga ringan 20 menit', 'priority' => Priority::Medium, 'days' => 0],
                    ['title' => 'Belanja kebutuhan mingguan', 'priority' => Priority::Low, 'days' => 1],
                    ['title' => 'Baca buku 15 halaman sebelum tidur', 'priority' => Priority::Low, 'days' => 0],
                ],
            ],
        };

        $this->createProjectWithTasks($user, $config['name'], $config['icon'], $config['theme'], $config['tasks']);
    }

    public function seedDemoWorkspace(User $user): void
    {
        $this->seedForPurpose($user, 'work');
        $this->seedForPurpose($user, 'personal');
    }

    /**
     * @param  array<int, array{title: string, priority: Priority, days: int}>  $tasks
     */
    private function createProjectWithTasks(
        User $user,
        string $name,
        ?string $icon,
        ProjectTheme $theme,
        array $tasks,
    ): void {
        $project = Project::create([
            'user_id' => $user->id,
            'name' => $name,
            'icon' => $icon,
            'color_theme' => $theme,
            'position' => 'a'.($user->projects()->count()),
        ]);

        $columns = [
            ['name' => 'To Do', 'position' => 'a0', 'is_done_column' => false],
            ['name' => 'In Progress', 'position' => 'a1', 'is_done_column' => false],
            ['name' => 'Review', 'position' => 'a2', 'is_done_column' => false],
            ['name' => 'Done', 'position' => 'a3', 'is_done_column' => true],
        ];

        /** @var array<string, Column> $createdColumns */
        $createdColumns = [];
        foreach ($columns as $colData) {
            $createdColumns[$colData['name']] = Column::create([
                'project_id' => $project->id,
                ...$colData,
            ]);
        }

        $todoColumn = $createdColumns['To Do'];
        $now = CarbonImmutable::now($user->timezone ?? 'Asia/Jakarta');

        foreach ($tasks as $index => $taskData) {
            Task::create([
                'user_id' => $user->id,
                'project_id' => $project->id,
                'column_id' => $todoColumn->id,
                'title' => $taskData['title'],
                'priority' => $taskData['priority'],
                'position' => 'a'.$index,
                'due_at' => $now->addDays($taskData['days'])->endOfDay()->utc(),
                'due_has_time' => false,
            ]);
        }
    }
}
