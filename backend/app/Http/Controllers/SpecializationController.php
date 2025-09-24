<?php

namespace App\Http\Controllers;

use App\Models\Specialization;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SpecializationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $specializations = Specialization::orderBy('name')->get();
        return response()->json($specializations);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:specializations,name',
            'description' => 'nullable|string'
        ]);

        $specialization = Specialization::create($request->all());
        return response()->json($specialization, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Specialization $specialization): JsonResponse
    {
        return response()->json($specialization);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Specialization $specialization): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:specializations,name,' . $specialization->id,
            'description' => 'nullable|string'
        ]);

        $specialization->update($request->all());
        return response()->json($specialization);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Specialization $specialization): JsonResponse
    {
        // Check if any doctors are using this specialization
        $doctorsCount = \App\Models\Doctor::where('specialization', $specialization->name)->count();
        
        if ($doctorsCount > 0) {
            return response()->json([
                'error' => 'Cannot delete specialization. It is being used by ' . $doctorsCount . ' doctor(s).'
            ], 422);
        }

        $specialization->delete();
        return response()->json(['message' => 'Specialization deleted successfully']);
    }
}
