<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignUuid('project_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignUuid('column_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->unsignedTinyInteger('priority')->default(1);
            $table->string('position', 64)->default('a0');
            $table->timestamp('due_at')->nullable();
            $table->boolean('due_has_time')->default(false);
            $table->timestamp('reminder_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->string('recurrence_rule')->nullable();
            $table->uuid('recurrence_parent_id')->nullable();
            $table->unsignedInteger('focus_minutes_total')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['user_id', 'due_at']);
            $table->index(['user_id', 'completed_at']);
            $table->index(['project_id', 'column_id', 'position']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
