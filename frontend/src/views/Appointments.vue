<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="md:flex md:items-center md:justify-between">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent sm:text-3xl sm:truncate">
          Appointments
        </h2>
        <p class="mt-1 text-sm text-blue-600">
          Manage patient appointments and schedules
        </p>
      </div>
          <div class="mt-4 flex md:mt-0 md:ml-4">
            <button @click="openAddModal" class="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Schedule Appointment
            </button>
          </div>
    </div>
    
    <!-- Search and Filter -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:p-6">
        <div class="space-y-4">
          <!-- Search -->
          <div>
            <label for="search" class="block text-sm font-medium text-gray-700">Search</label>
            <div class="mt-1 relative rounded-md shadow-sm">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <input
                type="text"
                id="search"
                v-model="searchQuery"
                placeholder="Search appointments..."
                class="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
              />
            </div>
          </div>
          
          <!-- Filters Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
              <select id="status" v-model="statusFilter" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                <option>All Status</option>
                <option>Scheduled</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </div>
            <div>
              <label for="date" class="block text-sm font-medium text-gray-700">Date</label>
              <input
                type="date"
                id="date"
                v-model="dateFilter"
                class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              />
            </div>
            <div class="flex items-end sm:col-span-2 lg:col-span-1">
              <button @click="clearFilters" class="w-full inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <svg class="-ml-1 mr-2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Appointments Table -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <div v-if="loading" class="text-center py-8">
          <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-xl text-blue-600 bg-white/80 backdrop-blur-sm transition ease-in-out duration-150 cursor-not-allowed">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading appointments...
          </div>
        </div>
        <div v-else-if="filteredAppointments.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-blue-700">No appointments</h3>
          <p class="mt-1 text-sm text-blue-500">Get started by scheduling a new appointment.</p>
          <div class="mt-6">
            <button class="inline-flex items-center px-6 py-3 border border-transparent shadow-lg text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Schedule Appointment
            </button>
          </div>
        </div>
        <div v-else class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-blue-200">
              <thead class="bg-gradient-to-r from-blue-50 to-blue-100">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Patient</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Doctor</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Date</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Time</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Status</th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white/80 backdrop-blur-sm divide-y divide-blue-200">
                <tr v-for="appointment in filteredAppointments" :key="appointment.id" class="hover:bg-blue-50/50 transition-colors duration-200">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-blue-600">{{ appointment.patient?.name?.charAt(0) || '?' }}</span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">{{ appointment.patient?.name || 'Unknown Patient' }}</div>
                        <div class="text-sm text-gray-500">ID: {{ appointment.patient_id }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-green-600">{{ appointment.doctor?.name?.charAt(0) || '?' }}</span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">Dr. {{ appointment.doctor?.name || 'Unknown Doctor' }}</div>
                        <div class="text-sm text-gray-500">{{ appointment.doctor?.specialization || 'N/A' }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-700">{{ formatDate(appointment.appointment_date) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-600">{{ formatTime(appointment.appointment_time) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          :class="getStatusClass(appointment.status)">
                      {{ appointment.status }}
                    </span>
                  </td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button @click="openEditModal(appointment)" class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                        <button @click="deleteAppointment(appointment)" class="text-red-600 hover:text-red-900">Cancel</button>
                      </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Appointment Modal -->
    <AppointmentModal
      :is-open="isModalOpen"
      :appointment="selectedAppointment"
      @close="closeModal"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from '../services/api.js'
import AppointmentModal from '../components/AppointmentModal.vue'

export default {
  name: 'Appointments',
  components: {
    AppointmentModal
  },
  setup() {
    const authStore = useAuthStore()
    const appointments = ref([])
    const loading = ref(false)
    const searchQuery = ref('')
    const statusFilter = ref('All Status')
    const dateFilter = ref('')
    const isModalOpen = ref(false)
    const selectedAppointment = ref(null)

    const fetchAppointments = async () => {
      loading.value = true
      try {
        const response = await axios.get('/appointments')
        appointments.value = response.data
      } catch (error) {
        console.error('Error fetching appointments:', error)
      } finally {
        loading.value = false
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

    const filteredAppointments = computed(() => {
      let filtered = appointments.value

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(appointment => 
          appointment.patient?.name?.toLowerCase().includes(query) ||
          appointment.doctor?.name?.toLowerCase().includes(query) ||
          appointment.doctor?.specialization?.toLowerCase().includes(query) ||
          appointment.appointment_date?.includes(query) ||
          appointment.appointment_time?.includes(query)
        )
      }

      // Status filter
      if (statusFilter.value !== 'All Status') {
        filtered = filtered.filter(appointment => 
          appointment.status?.toLowerCase() === statusFilter.value.toLowerCase()
        )
      }

      // Date filter
      if (dateFilter.value) {
        filtered = filtered.filter(appointment => 
          appointment.appointment_date === dateFilter.value
        )
      }

      return filtered
    })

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

    const clearFilters = () => {
      searchQuery.value = ''
      statusFilter.value = 'All Status'
      dateFilter.value = ''
    }

    const openAddModal = () => {
      selectedAppointment.value = null
      isModalOpen.value = true
    }

    const openEditModal = (appointment) => {
      selectedAppointment.value = appointment
      isModalOpen.value = true
    }

    const closeModal = () => {
      isModalOpen.value = false
      selectedAppointment.value = null
    }

    const handleModalSuccess = () => {
      fetchAppointments() // Refresh the list
    }

    const deleteAppointment = async (appointment) => {
      if (confirm(`Are you sure you want to cancel the appointment for ${appointment.patient?.name}?`)) {
        try {
          await axios.delete(`/appointments/${appointment.id}`)
          await fetchAppointments() // Refresh the list
        } catch (error) {
          console.error('Error deleting appointment:', error)
          alert('Failed to cancel appointment')
        }
      }
    }

    onMounted(() => {
      fetchAppointments()
    })

    return {
      authStore,
      appointments,
      loading,
      searchQuery,
      statusFilter,
      dateFilter,
      filteredAppointments,
      getStatusClass,
      clearFilters,
      isModalOpen,
      selectedAppointment,
      openAddModal,
      openEditModal,
      closeModal,
      handleModalSuccess,
      deleteAppointment,
      formatDate,
      formatTime
    }
  }
}
</script>