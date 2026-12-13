<?php

namespace Tests\Feature;

use App\Enums\ProjectTheme;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OnboardingAndDemoTest extends TestCase
{
    use RefreshDatabase;

    public function test_unboarded_user_is_redirected_to_onboarding_from_dashboard(): void
    {
        $user = User::factory()->create([
            'onboarding_done' => false,
        ]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertRedirect(route('onboarding.show'));
    }

    public function test_onboarding_page_can_be_rendered(): void
    {
        $user = User::factory()->create([
            'onboarding_done' => false,
        ]);

        $this->actingAs($user)
            ->get('/onboarding')
            ->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Onboarding/Index'));
    }

    public function test_user_can_complete_onboarding_with_starter_project_and_first_task(): void
    {
        $user = User::factory()->create([
            'onboarding_done' => false,
        ]);

        $response = $this->actingAs($user)->post('/onboarding', [
            'purpose' => 'work',
            'accent_color' => 'butter',
            'first_task' => 'Susun agenda minggu ini',
        ]);

        $response->assertRedirect(route('dashboard'));

        $user->refresh();
        $this->assertTrue($user->onboarding_done);
        $this->assertSame(ProjectTheme::Butter, $user->accent_color);
        $this->assertDatabaseHas('projects', [
            'user_id' => $user->id,
            'name' => 'Kerja',
        ]);
        $this->assertDatabaseHas('tasks', [
            'user_id' => $user->id,
            'title' => 'Susun agenda minggu ini',
        ]);
    }

    public function test_user_can_skip_onboarding(): void
    {
        $user = User::factory()->create([
            'onboarding_done' => false,
        ]);

        $this->actingAs($user)
            ->post('/onboarding', [])
            ->assertRedirect(route('dashboard'));

        $this->assertTrue($user->fresh()->onboarding_done);
    }

    public function test_guest_can_start_instant_demo_and_convert_account(): void
    {
        $response = $this->post('/demo');

        $response->assertRedirect(route('dashboard'));
        $this->assertAuthenticated();

        /** @var User $demoUser */
        $demoUser = auth()->user();
        $this->assertTrue($demoUser->is_demo);
        $this->assertTrue($demoUser->onboarding_done);
        $this->assertGreaterThanOrEqual(2, $demoUser->projects()->count());

        $convertResponse = $this->actingAs($demoUser)->post('/demo/convert', [
            'name' => 'Refaldi',
            'email' => 'refaldi@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $convertResponse->assertSessionHasNoErrors();

        $demoUser->refresh();
        $this->assertFalse($demoUser->is_demo);
        $this->assertSame('Refaldi', $demoUser->name);
        $this->assertSame('refaldi@example.com', $demoUser->email);
    }

    public function test_cleanup_command_deletes_only_expired_demo_users(): void
    {
        $expiredDemo = User::factory()->create([
            'is_demo' => true,
            'last_active_at' => now()->subHours(25),
        ]);
        $activeDemo = User::factory()->create([
            'is_demo' => true,
            'last_active_at' => now()->subHours(2),
        ]);
        $regularUser = User::factory()->create([
            'is_demo' => false,
            'last_active_at' => now()->subDays(10),
        ]);

        $this->artisan('taskara:cleanup-demo')->assertExitCode(0);

        $this->assertDatabaseMissing('users', ['id' => $expiredDemo->id]);
        $this->assertDatabaseHas('users', ['id' => $activeDemo->id]);
        $this->assertDatabaseHas('users', ['id' => $regularUser->id]);
    }
}
