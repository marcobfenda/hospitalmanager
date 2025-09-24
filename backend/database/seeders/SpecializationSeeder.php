<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Specialization;

class SpecializationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $specializations = [
            ['name' => 'Cardiology', 'description' => 'Heart and cardiovascular system specialist'],
            ['name' => 'Dermatology', 'description' => 'Skin, hair, and nail specialist'],
            ['name' => 'Neurology', 'description' => 'Brain and nervous system specialist'],
            ['name' => 'Pediatrics', 'description' => 'Children\'s health specialist'],
            ['name' => 'Orthopedics', 'description' => 'Bones, joints, and muscles specialist'],
            ['name' => 'General Medicine', 'description' => 'General health and internal medicine'],
            ['name' => 'Surgery', 'description' => 'Surgical procedures specialist'],
            ['name' => 'Psychiatry', 'description' => 'Mental health specialist'],
            ['name' => 'Gynecology', 'description' => 'Women\'s reproductive health specialist'],
            ['name' => 'Ophthalmology', 'description' => 'Eye and vision specialist'],
            ['name' => 'ENT', 'description' => 'Ear, nose, and throat specialist'],
            ['name' => 'Radiology', 'description' => 'Medical imaging specialist'],
        ];

        foreach ($specializations as $specialization) {
            Specialization::create($specialization);
        }
    }
}
