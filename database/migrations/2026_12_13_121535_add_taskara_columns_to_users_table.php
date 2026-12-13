<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('password')->nullable()->change();
            $table->string('google_id')->nullable()->unique()->after('password');
            $table->string('avatar_url')->nullable()->after('google_id');
            $table->string('timezone', 64)->default('Asia/Jakarta')->after('avatar_url');
            $table->string('locale', 10)->default('id')->after('timezone');
            $table->unsignedTinyInteger('week_starts_on')->default(1)->after('locale');
            $table->string('accent_color', 20)->default('periwinkle')->after('week_starts_on');
            $table->string('theme', 20)->default('light')->after('accent_color');
            $table->boolean('kara_enabled')->default(true)->after('theme');
            $table->boolean('onboarding_done')->default(false)->after('kara_enabled');
            $table->boolean('is_demo')->default(false)->after('onboarding_done');
            $table->timestamp('last_active_at')->nullable()->after('is_demo');
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropSoftDeletes();
            $table->dropColumn([
                'google_id',
                'avatar_url',
                'timezone',
                'locale',
                'week_starts_on',
                'accent_color',
                'theme',
                'kara_enabled',
                'onboarding_done',
                'is_demo',
                'last_active_at',
            ]);
            $table->string('password')->nullable(false)->change();
        });
    }
};
