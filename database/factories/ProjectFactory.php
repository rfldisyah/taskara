<?php

namespace Database\Factories;

use App\Enums\ProjectTheme;
use App\Models\Project;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->words(2, true),
            'description' => fake()->optional()->sentence(),
            'icon' => fake()->randomElement(['📁', '🚀', '🎨', '📚', '💼']),
            'color_theme' => fake()->randomElement(ProjectTheme::cases()),
            'position' => 'a0',
        ];
    }
}
