<?php

namespace App\Policies;

use App\Models\Column;
use App\Models\User;

class ColumnPolicy
{
    public function update(User $user, Column $column): bool
    {
        return $user->id === $column->project->user_id;
    }

    public function delete(User $user, Column $column): bool
    {
        return $user->id === $column->project->user_id;
    }
}
