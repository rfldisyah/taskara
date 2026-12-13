<?php

namespace Tests\Feature;

use App\Enums\Priority;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TodayAndTaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_today_and_inbox_pages_render_for_onboarded_user(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);

        $this->actingAs($user)
            ->get('/today')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Today/Index'));

        $this->actingAs($user)
            ->get('/inbox')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Inbox/Index'));
    }

    public function test_user_can_create_task_with_date_time_and_project(): void
    {
        $user = User::factory()->create([
            'onboarding_done' => true,
            'timezone' => 'Asia/Jakarta',
        ]);
        $project = Project::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->post('/tasks', [
            'title' => 'Review desain landing page',
            'priority' => 'high',
            'project_id' => $project->id,
            'due_date' => '2026-12-20',
            'due_time' => '15:30',
        ]);

        $response->assertSessionHasNoErrors();

        $task = Task::where('user_id', $user->id)->firstOrFail();
        $this->assertSame('Review desain landing page', $task->title);
        $this->assertSame(Priority::High, $task->priority);
        $this->assertSame($project->id, $task->project_id);
        $this->assertTrue($task->due_has_time);
    }

    public function test_user_can_toggle_reschedule_delete_and_restore_own_task(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        $task = Task::factory()->create([
            'user_id' => $user->id,
            'due_at' => CarbonImmutable::now()->subDays(2),
        ]);

        $this->actingAs($user)
            ->post("/tasks/{$task->id}/toggle")
            ->assertSessionHasNoErrors();
        $this->assertNotNull($task->fresh()->completed_at);

        $this->actingAs($user)
            ->patch("/tasks/{$task->id}", [
                'due_date' => '2026-12-25',
            ])
            ->assertSessionHasNoErrors();

        $this->actingAs($user)
            ->delete("/tasks/{$task->id}")
            ->assertSessionHasNoErrors();
        $this->assertSoftDeleted($task);

        $this->actingAs($user)
            ->post("/tasks/{$task->id}/restore")
            ->assertSessionHasNoErrors();
        $this->assertNotSoftDeleted($task);
    }

    public function test_quick_capture_creates_missing_project_and_syncs_labels(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);

        $response = $this->actingAs($user)->post('/tasks', [
            'title' => 'Buat wireframe beranda',
            'priority' => 'urgent',
            'project_name' => 'Portofolio',
            'labels' => ['desain', 'ui'],
            'recurrence_rule' => 'FREQ=WEEKLY;BYDAY=MO',
        ]);

        $response->assertSessionHasNoErrors();

        $this->assertDatabaseHas('projects', [
            'user_id' => $user->id,
            'name' => 'Portofolio',
        ]);
        $this->assertDatabaseHas('labels', [
            'user_id' => $user->id,
            'name' => 'desain',
        ]);
        $this->assertDatabaseHas('tasks', [
            'user_id' => $user->id,
            'title' => 'Buat wireframe beranda',
            'recurrence_rule' => 'FREQ=WEEKLY;BYDAY=MO',
        ]);
    }

    public function test_user_cannot_modify_another_users_task(): void
    {
        $owner = User::factory()->create(['onboarding_done' => true]);
        $otherUser = User::factory()->create(['onboarding_done' => true]);
        $task = Task::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($otherUser)->post("/tasks/{$task->id}/toggle")->assertForbidden();
        $this->actingAs($otherUser)->patch("/tasks/{$task->id}", ['title' => 'Hacked'])->assertForbidden();
        $this->actingAs($otherUser)->delete("/tasks/{$task->id}")->assertForbidden();
    }
}
