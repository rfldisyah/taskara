<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as SocialiteUser;
use Mockery;
use Tests\TestCase;

class SocialAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_unconfigured_social_provider_redirects_to_login_with_friendly_status(): void
    {
        config(['services.google.client_id' => null]);

        $this->get('/auth/google/redirect')
            ->assertRedirect(route('login'))
            ->assertSessionHas('status');
    }

    public function test_google_callback_creates_and_authenticates_user(): void
    {
        $socialUser = Mockery::mock(SocialiteUser::class);
        $socialUser->shouldReceive('getId')->andReturn('google-123');
        $socialUser->shouldReceive('getName')->andReturn('Refaldi');
        $socialUser->shouldReceive('getEmail')->andReturn('refaldi.social@example.com');
        $socialUser->shouldReceive('getAvatar')->andReturn('https://example.com/avatar.png');

        Socialite::shouldReceive('driver')
            ->with('google')
            ->andReturnSelf();
        Socialite::shouldReceive('user')
            ->andReturn($socialUser);

        $response = $this->get('/auth/google/callback');

        $response->assertRedirect(route('onboarding.show'));
        $this->assertAuthenticated();

        $user = User::where('email', 'refaldi.social@example.com')->firstOrFail();
        $this->assertSame('google-123', $user->google_id);
        $this->assertNotNull($user->email_verified_at);
    }
}
