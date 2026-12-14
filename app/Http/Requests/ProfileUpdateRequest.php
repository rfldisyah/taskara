<?php

namespace App\Http\Requests;

use App\Enums\ProjectTheme;
use App\Enums\ThemeMode;
use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($this->user()->id),
            ],
            'timezone' => ['sometimes', 'string', 'timezone:all'],
            'week_starts_on' => ['sometimes', 'integer', Rule::in([0, 1])],
            'accent_color' => ['sometimes', 'string', Rule::in(array_column(ProjectTheme::cases(), 'value'))],
            'theme' => ['sometimes', 'string', Rule::in(array_column(ThemeMode::cases(), 'value'))],
            'kara_enabled' => ['sometimes', 'boolean'],
        ];
    }
}
