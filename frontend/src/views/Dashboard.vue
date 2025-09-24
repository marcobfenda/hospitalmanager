<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="md:flex md:items-center md:justify-between">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent sm:text-3xl sm:truncate">
          Dashboard
        </h2>
        <p class="mt-1 text-sm text-blue-600">
          Welcome back, {{ authStore.userName }}! Here's what's happening at the hospital today.
        </p>
      </div>
      <div class="mt-4 flex md:mt-0 md:ml-4">
        <button @click="fetchDashboardData" class="inline-flex items-center px-4 py-2 border border-blue-200 rounded-xl shadow-sm text-sm font-medium text-blue-700 bg-white/80 backdrop-blur-sm hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          Refresh
        </button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div class="bg-gradient-to-br from-white to-blue-50 overflow-hidden shadow-lg rounded-xl border border-blue-100 hover:shadow-xl transition-shadow duration-300">
        <div class="p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-blue-600 truncate">Total Patients</dt>
                <dd class="text-2xl font-bold text-blue-900">{{ stats.total_patients || 0 }}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-4 border-t border-blue-200">
          <div class="text-sm">
            <a href="/patients" class="font-medium text-blue-700 hover:text-blue-800 flex items-center">
              <span>View all patients</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-br from-white to-cyan-50 overflow-hidden shadow-lg rounded-xl border border-cyan-100 hover:shadow-xl transition-shadow duration-300">
        <div class="p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-cyan-600 truncate">Total Doctors</dt>
                <dd class="text-2xl font-bold text-cyan-900">{{ stats.total_doctors || 0 }}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-r from-cyan-50 to-cyan-100 px-6 py-4 border-t border-cyan-200">
          <div class="text-sm">
            <a href="/doctors" class="font-medium text-cyan-700 hover:text-cyan-800 flex items-center">
              <span>View all doctors</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-br from-white to-indigo-50 overflow-hidden shadow-lg rounded-xl border border-indigo-100 hover:shadow-xl transition-shadow duration-300">
        <div class="p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-indigo-600 truncate">Total Appointments</dt>
                <dd class="text-2xl font-bold text-indigo-900">{{ stats.total_appointments || 0 }}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-r from-indigo-50 to-indigo-100 px-6 py-4 border-t border-indigo-200">
          <div class="text-sm">
            <a href="/appointments" class="font-medium text-indigo-700 hover:text-indigo-800 flex items-center">
              <span>View all appointments</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-br from-white to-sky-50 overflow-hidden shadow-lg rounded-xl border border-sky-100 hover:shadow-xl transition-shadow duration-300">
        <div class="p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-12 h-12 bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-sky-600 truncate">Today's Appointments</dt>
                <dd class="text-2xl font-bold text-sky-900">{{ stats.today_appointments || 0 }}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-r from-sky-50 to-sky-100 px-6 py-4 border-t border-sky-200">
          <div class="text-sm">
            <a href="/appointments" class="font-medium text-sky-700 hover:text-sky-800 flex items-center">
              <span>View today's schedule</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Appointments -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <h3 class="text-lg leading-6 font-medium text-blue-900 mb-4">Recent Appointments</h3>
        <div v-if="recentAppointments.length === 0" class="text-center py-8">
          <svg class="mx-auto h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-blue-700">No recent appointments</h3>
          <p class="mt-1 text-sm text-blue-500">Get started by scheduling a new appointment.</p>
          <div class="mt-6">
            <a href="/appointments" class="inline-flex items-center px-6 py-3 border border-transparent shadow-lg text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Schedule Appointment
            </a>
          </div>
        </div>
        <div v-else class="space-y-4">
          <div v-for="appointment in recentAppointments" :key="appointment.id" class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </div>
              </div>
              <div class="ml-4">
                <div class="text-sm font-medium text-gray-900">{{ appointment.patient?.name || 'Unknown Patient' }}</div>
                <div class="text-sm text-gray-500">Dr. {{ appointment.doctor?.name || 'Unknown Doctor' }}</div>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <div class="text-sm text-blue-600 font-medium">
                {{ formatDate(appointment.appointment_date) }} at {{ formatTime(appointment.appointment_time) }}
              </div>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getStatusClass(appointment.status)">
                {{ appointment.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRoute } from 'vue-router'
import axios from '../services/api.js'

export default {
  name: 'Dashboard',
  setup() {
    const authStore = useAuthStore()
    const route = useRoute()
    const stats = ref({})
    const recentAppointments = ref([])
    let checkInterval = null

    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('/dashboard')
        console.log('Raw appointment data:', response.data.recent_appointments[0])
        stats.value = response.data.stats
        recentAppointments.value = response.data.recent_appointments || []
        
        // Clear the appointment created flag after successful fetch
        localStorage.removeItem('appointment_created')
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      }
    }

    const formatDate = (dateString) => {
      if (!dateString) return ''
      
      // Handle ISO date format (e.g., "2024-01-15T00:00:00.000000Z")
      if (dateString.includes('T')) {
        const datePart = dateString.split('T')[0] // Extract "2024-01-15"
        const [year, month, day] = datePart.split('-')
        return `${day}-${month}-${year}`
      }
      
      // Handle simple YYYY-MM-DD format
      if (dateString.includes('-') && dateString.split('-')[0].length === 4) {
        const [year, month, day] = dateString.split('-')
        return `${day}-${month}-${year}`
      }
      
      return dateString
    }

    const formatTime = (timeString) => {
      if (!timeString) return ''
      const [hours, minutes] = timeString.split(':')
      const hour = parseInt(hours, 10)
      const ampm = hour >= 12 ? 'PM' : 'AM'
      const displayHour = hour % 12 || 12
      return `${displayHour}:${minutes} ${ampm}`
    }

    const getStatusClass = (status) => {
      switch (status) {
        case 'scheduled':
          return 'bg-yellow-100 text-yellow-800'
        case 'completed':
          return 'bg-green-100 text-green-800'
        case 'cancelled':
          return 'bg-red-100 text-red-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    }

    onMounted(() => {
      fetchDashboardData()
      
      // Check for appointment created flag every 2 seconds
      checkInterval = setInterval(() => {
        if (localStorage.getItem('appointment_created')) {
          fetchDashboardData()
        }
      }, 2000)
    })

    onUnmounted(() => {
      if (checkInterval) {
        clearInterval(checkInterval)
      }
    })

    // Watch for route changes to refresh data when navigating back to dashboard
    watch(() => route.path, (newPath) => {
      if (newPath === '/') {
        fetchDashboardData()
      }
    })

    return {
      authStore,
      stats,
      recentAppointments,
      fetchDashboardData,
      getStatusClass,
      formatDate,
      formatTime
    }
  }
}
</script>