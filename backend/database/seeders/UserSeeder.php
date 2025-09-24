<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@hospital.com',
                'password' => Hash::make('password'),
                'role' => 'admin'
            ],
            [
                'name' => 'Dr. Smith',
                'email' => 'doctor@hospital.com',
                'password' => Hash::make('password'),
                'role' => 'doctor'
            ],
            [
                'name' => 'Receptionist User',
                'email' => 'receptionist@hospital.com',
                'password' => Hash::make('password'),
                'role' => 'receptionist'
            ]
        ];

        foreach ($users as $userData) {
            User::updateOrCreate(
                ['email' => $userData['email']],
                $userData
            );
        }
    }
}
