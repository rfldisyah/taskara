<?php

namespace App\Http\Controllers;

use App\Enums\Priority;
use App\Enums\ProjectTheme;
use App\Models\Task;
use App\Services\StarterWorkspaceService;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class OnboardingController extends Controller
{
    public function __construct(private readonly StarterWorkspaceService $starterWorkspace) {}

    public function show(Request $request): Response|RedirectResponse
    {
        if ($request->user()->onboarding_done) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('Onboarding/Index');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'purpose' => ['nullable', 'string', Rule::in(['study', 'work', 'personal'])],
            'accent_color' => ['nullable', 'string', Rule::in(array_column(ProjectTheme::cases(), 'value'))],
            'first_task' => ['nullable', 'string', 'max:255'],
        ]);

        $user = $request->user();

        if (! empty($validated['accent_color'])) {
            $user->accent_color = ProjectTheme::from($validated['accent_color']);
        }

        $user->onboarding_done = true;
        $user->last_active_at = now();
        $user->save();

        if (! empty($validated['purpose']) && $user->projects()->count() === 0) {
            $this->starterWorkspace->seedForPurpose($user, $validated['purpose']);
        }

        if (! empty($validated['first_task'])) {
            Task::create([
                'user_id' => $user->id,
                'title' => trim($validated['first_task']),
                'priority' => Priority::Medium,
                'position' => 'a0',
                'due_at' => CarbonImmutable::now($user->timezone ?? 'Asia/Jakarta')->endOfDay()->utc(),
                'due_has_time' => false,
            ]);
        }

        return redirect()->route('dashboard');
    }
}
