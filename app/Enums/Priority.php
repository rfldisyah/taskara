<?php

namespace App\Enums;

enum Priority: int
{
    case Low = 0;
    case Medium = 1;
    case High = 2;
    case Urgent = 3;

    public function label(): string
    {
        return match ($this) {
            self::Low => 'Rendah',
            self::Medium => 'Sedang',
            self::High => 'Tinggi',
            self::Urgent => 'Urgent',
        };
    }

    public function slug(): string
    {
        return match ($this) {
            self::Low => 'low',
            self::Medium => 'medium',
            self::High => 'high',
            self::Urgent => 'urgent',
        };
    }
}
