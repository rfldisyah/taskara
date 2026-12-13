<?php

namespace App\Http\Controllers;

use App\Enums\ProjectTheme;
use App\Models\User;
use App\Services\StarterWorkspaceService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class DemoController extends Controller
{
    public function __construct(private readonly StarterWorkspaceService $starterWorkspace) {}

    public function store(Request $request): RedirectResponse
    {
        $user = User::create([
            'name' => 'Tamu Demo',
            'email' => 'demo-'.Str::uuid7()->toString().'@demo.taskara.local',
            'password' => Hash::make(Str::random(32)),
            'email_verified_at' => now(),
            'accent_color' => ProjectTheme::Periwinkle,
            'onboarding_done' => true,
            'is_demo' => true,
            'last_active_at' => now(),
        ]);

        $this->starterWorkspace->seedDemoWorkspace($user);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('dashboard');
    }

    public function convert(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user || ! $user->is_demo) {
            return redirect()->route('dashboard');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'is_demo' => false,
            'last_active_at' => now(),
        ]);

        return back()->with('status', 'demo-converted');
    }
}
