<?php

namespace Tests\Feature;

use App\Enums\ProjectTheme;
use App\Enums\ThemeMode;
use App\Models\Subtask;
use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TaskManagementAdvancedTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_toggle_and_delete_subtasks(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        $task = Task::factory()->create(['user_id' => $user->id]);

        $this->actingAs($user)
            ->post("/tasks/{$task->id}/subtasks", ['title' => 'Langkah 1'])
            ->assertSessionHasNoErrors();

        $subtask = Subtask::where('task_id', $task->id)->firstOrFail();
        $this->assertFalse($subtask->is_done);

        $this->actingAs($user)
            ->post("/subtasks/{$subtask->id}/toggle")
            ->assertSessionHasNoErrors();
        $this->assertTrue($subtask->fresh()->is_done);

        $this->actingAs($user)
            ->delete("/subtasks/{$subtask->id}")
            ->assertSessionHasNoErrors();
        $this->assertDatabaseMissing('subtasks', ['id' => $subtask->id]);
    }

    public function test_user_can_search_tasks_and_manage_trash(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        $matching = Task::factory()->create([
            'user_id' => $user->id,
            'title' => 'Beli kopi arabika',
            'completed_at' => null,
        ]);
        Task::factory()->create([
            'user_id' => $user->id,
            'title' => 'Rapat tim',
            'completed_at' => null,
        ]);

        $this->actingAs($user)
            ->get('/tasks?q=kopi')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Tasks/Index')
                ->has('tasks', 1)
                ->where('tasks.0.id', $matching->id)
            );

        $matching->delete();

        $this->actingAs($user)
            ->get('/trash')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Tasks/Trash')
                ->has('tasks', 1)
            );

        $this->actingAs($user)
            ->delete("/tasks/{$matching->id}/force")
            ->assertSessionHasNoErrors();
        $this->assertDatabaseMissing('tasks', ['id' => $matching->id]);
    }

    public function test_user_can_update_preferences_export_data_and_send_feedback(): void
    {
        $user = User::factory()->create(['onboarding_done' => true]);
        Task::factory()->create(['user_id' => $user->id, 'title' => 'Tugas Ekspor']);

        $this->actingAs($user)
            ->patch('/profile', [
                'name' => $user->name,
                'email' => $user->email,
                'timezone' => 'Asia/Makassar',
                'week_starts_on' => 0,
                'accent_color' => 'butter',
                'theme' => 'dark',
                'kara_enabled' => false,
            ])
            ->assertSessionHasNoErrors();

        $user->refresh();
        $this->assertSame('Asia/Makassar', $user->timezone);
        $this->assertSame(0, $user->week_starts_on);
        $this->assertSame(ProjectTheme::Butter, $user->accent_color);
        $this->assertSame(ThemeMode::Dark, $user->theme);
        $this->assertFalse($user->kara_enabled);

        $this->actingAs($user)
            ->get('/export?format=json')
            ->assertStatus(200)
            ->assertJsonFragment(['title' => 'Tugas Ekspor']);

        $this->actingAs($user)
            ->get('/export?format=csv')
            ->assertStatus(200)
            ->assertHeader('Content-Type', 'text/csv; charset=UTF-8');

        $this->actingAs($user)
            ->post('/feedback', [
                'category' => 'idea',
                'message' => 'Tolong tambah mode fokus!',
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('feedback', [
            'user_id' => $user->id,
            'category' => 'idea',
        ]);
    }
}
