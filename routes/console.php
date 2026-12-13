<?php

use App\Models\User;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('taskara:cleanup-demo', function () {
    $cutoff = now()->subHours(24);

    $deleted = User::query()
        ->where('is_demo', true)
        ->where(function ($query) use ($cutoff) {
            $query->where('last_active_at', '<', $cutoff)
                ->orWhere(function ($q) use ($cutoff) {
                    $q->whereNull('last_active_at')
                        ->where('created_at', '<', $cutoff);
                });
        })
        ->forceDelete();

    $this->info("Cleaned up {$deleted} expired demo account(s).");
})->purpose('Delete expired instant demo accounts older than 24 hours');

Schedule::command('taskara:cleanup-demo')->hourly();
