<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
            'roles' => fake()->randomElement(['general_manager', 'business_manager', 'accounting_manager', 'inquiry_expert', 'accounting_expert', 'business_expert']),
            'phone' => fake()->numerify('0912#######'),
            'start_date' => fake()->dateTimeBetween('-2 years', 'now'),
            'working_hour' => fake()->dateTime(),
            'unit_id' => null,
            'gender' => fake()->randomElement(['male', 'female']),
            'job' => fake()->jobTitle(),
            'birthday' => fake()->dateTimeBetween('-60 years', '-18 years'),
        ];
    }

    /**
     * Indicate that the user is a general manager.
     */
    public function generalManager(): static
    {
        return $this->state(fn (array $attributes) => [
            'roles' => 'general_manager',
            'job' => 'General Manager',
        ]);
    }

    /**
     * Indicate that the user is a business manager.
     */
    public function businessManager(): static
    {
        return $this->state(fn (array $attributes) => [
            'roles' => 'business_manager',
            'job' => 'Business Manager',
        ]);
    }

    /**
     * Indicate that the user is an inquiry expert.
     */
    public function inquiryExpert(): static
    {
        return $this->state(fn (array $attributes) => [
            'roles' => 'inquiry_expert',
            'job' => 'Inquiry Expert',
        ]);
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
