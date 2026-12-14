<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class FeedbackController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'string', Rule::in(['bug', 'idea', 'other'])],
            'message' => ['required', 'string', 'min:5', 'max:2000'],
        ]);

        Feedback::create([
            'user_id' => $request->user()?->id,
            'category' => $validated['category'],
            'message' => trim($validated['message']),
            'meta' => [
                'user_agent' => $request->userAgent(),
            ],
            'created_at' => now(),
        ]);

        return back()->with('status', 'feedback-sent');
    }
}
