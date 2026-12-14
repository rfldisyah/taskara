<?php

namespace Tests\Feature;

use App\Models\Column;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProjectAndKanbanTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_view_and_create_project_with_default_columns(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);

        $this->actingAs($user)
            ->get('/projects')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Projects/Index'));

        $response = $this->actingAs($user)->post('/projects', [
            'name' => 'Peluncuran Taskara',
            'description' => 'Persiapan rilis MVP',
            'icon' => '🚀',
            'color_theme' => 'butter',
        ]);

        $project = Project::where('user_id', $user->id)->firstOrFail();
        $response->assertRedirect(route('projects.show', $project));
        $this->assertCount(4, $project->columns);
    }

    public function test_moving_task_to_done_column_toggles_completed_at(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        $project = Project::factory()->create(['user_id' => $user->id]);
        $todoCol = Column::factory()->create([
            'project_id' => $project->id,
            'name' => 'To Do',
            'is_done_column' => false,
        ]);
        $doneCol = Column::factory()->create([
            'project_id' => $project->id,
            'name' => 'Done',
            'is_done_column' => true,
        ]);
        $task = Task::factory()->create([
            'user_id' => $user->id,
            'project_id' => $project->id,
            'column_id' => $todoCol->id,
            'completed_at' => null,
        ]);

        $this->actingAs($user)
            ->post("/tasks/{$task->id}/move", ['column_id' => $doneCol->id])
            ->assertSessionHasNoErrors();

        $task->refresh();
        $this->assertSame($doneCol->id, $task->column_id);
        $this->assertNotNull($task->completed_at);

        $this->actingAs($user)
            ->post("/tasks/{$task->id}/move", ['column_id' => $todoCol->id])
            ->assertSessionHasNoErrors();

        $task->refresh();
        $this->assertSame($todoCol->id, $task->column_id);
        $this->assertNull($task->completed_at);
    }

    public function test_user_can_manage_columns_and_archive_or_delete_project(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        $project = Project::factory()->create(['user_id' => $user->id]);
        $col1 = Column::factory()->create(['project_id' => $project->id, 'position' => 'a0']);

        $this->actingAs($user)
            ->post("/projects/{$project->id}/columns", [
                'name' => 'QA',
                'is_done_column' => false,
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('columns', [
            'project_id' => $project->id,
            'name' => 'QA',
        ]);

        $this->actingAs($user)
            ->delete("/columns/{$col1->id}")
            ->assertSessionHasNoErrors();
        $this->assertSoftDeleted($col1);

        $this->actingAs($user)
            ->patch("/projects/{$project->id}", ['archived' => true])
            ->assertSessionHasNoErrors();
        $this->assertNotNull($project->fresh()->archived_at);

        $this->actingAs($user)
            ->delete("/projects/{$project->id}")
            ->assertRedirect(route('projects.index'));
        $this->assertSoftDeleted($project);
    }

    public function test_user_cannot_access_another_users_project(): void
    {
        $owner = User::factory()->create(['onboarding_done' => true]);
        $other = User::factory()->create(['onboarding_done' => true]);
        $project = Project::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($other)->get("/projects/{$project->id}")->assertForbidden();
        $this->actingAs($other)->patch("/projects/{$project->id}", ['name' => 'X'])->assertForbidden();
        $this->actingAs($other)->delete("/projects/{$project->id}")->assertForbidden();
    }
}
