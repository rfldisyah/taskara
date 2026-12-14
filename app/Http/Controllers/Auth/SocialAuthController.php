<?php

namespace App\Http\Controllers\Auth;

use App\Enums\ProjectTheme;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse as SymfonyRedirectResponse;
use Throwable;

class SocialAuthController extends Controller
{
    /** @var array<int, string> */
    private const ALLOWED_PROVIDERS = ['google', 'apple'];

    public function redirect(string $provider): SymfonyRedirectResponse|RedirectResponse
    {
        if (! in_array($provider, self::ALLOWED_PROVIDERS, true)) {
            abort(404);
        }

        if (empty(config("services.{$provider}.client_id"))) {
            $label = ucfirst($provider);

            return redirect()->route('login')->with(
                'status',
                "Login dengan {$label} belum dikonfigurasi di server (.env). Silakan masuk dengan email atau Coba Demo Instan.",
            );
        }

        return Socialite::driver($provider)->redirect();
    }

    public function callback(Request $request, string $provider): RedirectResponse
    {
        if (! in_array($provider, self::ALLOWED_PROVIDERS, true)) {
            abort(404);
        }

        try {
            $socialUser = Socialite::driver($provider)->user();
        } catch (Throwable) {
            return redirect()->route('login')->with(
                'status',
                'Autentikasi sosial dibatalkan atau gagal. Silakan coba lagi.',
            );
        }

        $email = $socialUser->getEmail();
        if (! $email) {
            return redirect()->route('login')->with(
                'status',
                'Akun tidak menyediakan alamat email. Silakan daftar dengan email.',
            );
        }

        $user = User::query()
            ->where('email', $email)
            ->first();

        if (! $user) {
            $user = User::create([
                'name' => $socialUser->getName() ?: Str::before($email, '@'),
                'email' => $email,
                'google_id' => $provider === 'google' ? $socialUser->getId() : null,
                'avatar_url' => $socialUser->getAvatar(),
                'accent_color' => ProjectTheme::Periwinkle,
                'onboarding_done' => false,
                'last_active_at' => now(),
            ]);
            $user->email_verified_at = now();
            $user->save();
        } else {
            $updates = ['last_active_at' => now()];
            if ($provider === 'google' && ! $user->google_id) {
                $updates['google_id'] = $socialUser->getId();
            }
            $user->update($updates);
            if (! $user->email_verified_at) {
                $user->email_verified_at = now();
                $user->save();
            }
        }

        Auth::login($user, remember: true);
        $request->session()->regenerate();

        return $user->onboarding_done
            ? redirect()->route('today.index')
            : redirect()->route('onboarding.show');
    }
}
