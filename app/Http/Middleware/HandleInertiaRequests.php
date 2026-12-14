<?php

namespace App\Http\Middleware;

use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user,
                'projects' => $user
                    ? fn () => $user->projects()
                        ->whereNull('archived_at')
                        ->orderBy('position')
                        ->get(['id', 'name', 'icon', 'color_theme'])
                        ->map(fn ($p) => [
                            'id' => $p->id,
                            'name' => $p->name,
                            'icon' => $p->icon,
                            'color_theme' => $p->color_theme->value,
                        ])
                        ->values()
                    : [],
                'taskStats' => $user
                    ? fn () => [
                        'all' => Task::where('user_id', $user->id)->count(),
                        'pending' => Task::where('user_id', $user->id)->whereNull('completed_at')->count(),
                        'completed' => Task::where('user_id', $user->id)->whereNotNull('completed_at')->count(),
                        'trash' => Task::onlyTrashed()->where('user_id', $user->id)->count(),
                    ]
                    : null,
            ],
        ];
    }
}
