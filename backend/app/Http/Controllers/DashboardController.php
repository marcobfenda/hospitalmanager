<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Patient;
use App\Models\Doctor;
use App\Models\Appointment;
use App\Models\User;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user('sanctum');
        
        // Get basic stats
        $stats = [
            'total_patients' => Patient::count(),
            'total_doctors' => Doctor::count(),
            'total_appointments' => Appointment::count(),
            'today_appointments' => Appointment::whereDate('appointment_date', today())->count(),
        ];

        // Get recent appointments based on user role
        $recentAppointments = [];
        
        if ($user->role === 'doctor') {
            // Doctor sees only their appointments
            $recentAppointments = Appointment::with(['patient', 'doctor'])
                ->where('doctor_id', $user->id)
                ->whereDate('appointment_date', '>=', today())
                ->orderBy('appointment_date')
                ->limit(10)
                ->get();
        } else {
            // Admin and receptionist see all recent appointments
            $recentAppointments = Appointment::with(['patient', 'doctor'])
                ->whereDate('appointment_date', '>=', today())
                ->orderBy('appointment_date')
                ->limit(10)
                ->get();
        }

        return response()->json([
            'stats' => $stats,
            'recent_appointments' => $recentAppointments,
            'user_role' => $user->role
        ]);
    }
}