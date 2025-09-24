<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            {{ isEditing ? 'Edit Appointment' : 'Schedule New Appointment' }}
          </h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Patient -->
            <div>
              <label for="patient_id" class="block text-sm font-medium text-gray-700">Patient</label>
              <select
                id="patient_id"
                v-model="form.patient_id"
                required
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select patient</option>
                <option v-for="patient in patients" :key="patient.id" :value="patient.id">
                  {{ patient.name }} ({{ patient.age }} years)
                </option>
              </select>
            </div>

            <!-- Doctor -->
            <div>
              <label for="doctor_id" class="block text-sm font-medium text-gray-700">Doctor</label>
              <select
                id="doctor_id"
                v-model="form.doctor_id"
                required
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select doctor</option>
                <option v-for="doctor in doctors" :key="doctor.id" :value="doctor.id">
                  Dr. {{ doctor.name }} - {{ doctor.specialization }}
                </option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Date -->
            <div>
              <label for="appointment_date" class="block text-sm font-medium text-gray-700">Date</label>
              <input
                type="date"
                id="appointment_date"
                v-model="form.appointment_date"
                required
                :min="today"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <!-- Time -->
            <div>
              <label for="appointment_time" class="block text-sm font-medium text-gray-700">Time</label>
              <input
                type="time"
                id="appointment_time"
                v-model="form.appointment_time"
                required
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          <!-- Status -->
          <div>
            <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
            <select
              id="status"
              v-model="form.status"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <!-- Notes -->
          <div>
            <label for="notes" class="block text-sm font-medium text-gray-700">Notes</label>
            <textarea
              id="notes"
              v-model="form.notes"
              rows="3"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Appointment notes (optional)"
            ></textarea>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="text-red-600 text-sm">
            {{ error }}
          </div>

          <!-- Buttons -->
          <div class="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <span v-if="loading">{{ isEditing ? 'Updating...' : 'Scheduling...' }}</span>
              <span v-else>{{ isEditing ? 'Update Appointment' : 'Schedule Appointment' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, watch, computed, onMounted } from 'vue'
import axios from '../services/api.js'

export default {
  name: 'AppointmentModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    appointment: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const form = ref({
      patient_id: '',
      doctor_id: '',
      appointment_date: '',
      appointment_time: '',
      status: 'scheduled',
      notes: ''
    })
    const loading = ref(false)
    const error = ref('')
    const patients = ref([])
    const doctors = ref([])

    const isEditing = computed(() => props.appointment !== null)
    const today = computed(() => new Date().toISOString().split('T')[0])

    // Fetch patients and doctors
    const fetchData = async () => {
      try {
        const [patientsRes, doctorsRes] = await Promise.all([
          axios.get('/patients'),
          axios.get('/doctors')
        ])
        patients.value = patientsRes.data
        doctors.value = doctorsRes.data
      } catch (err) {
        console.error('Error fetching data:', err)
      }
    }

    const formatDateForInput = (dateString) => {
      if (!dateString) return ''
      
      // Handle ISO date format (e.g., "2024-01-15T00:00:00.000000Z")
      if (dateString.includes('T')) {
        const datePart = dateString.split('T')[0] // Extract "2024-01-15"
        return datePart // Already in YYYY-MM-DD format
      }
      
      // If already in YYYY-MM-DD format, return as is
      if (dateString.includes('-') && dateString.split('-')[0].length === 4) {
        return dateString
      }
      
      // Convert DD-MM-YYYY to YYYY-MM-DD for HTML date input
      if (dateString.includes('-') && dateString.split('-')[0].length === 2) {
        const [day, month, year] = dateString.split('-')
        return `${year}-${month}-${day}`
      }
      
      return dateString
    }

    const formatTimeForInput = (timeString) => {
      if (!timeString) return ''
      // If already in 24-hour format, return as is
      if (!timeString.includes('AM') && !timeString.includes('PM')) {
        return timeString
      }
      // Convert 12-hour format to 24-hour format for HTML time input
      const [time, ampm] = timeString.split(' ')
      const [hours, minutes] = time.split(':')
      let hour = parseInt(hours, 10)
      
      if (ampm === 'PM' && hour !== 12) {
        hour += 12
      } else if (ampm === 'AM' && hour === 12) {
        hour = 0
      }
      
      return `${hour.toString().padStart(2, '0')}:${minutes}`
    }

    const resetForm = () => {
      form.value = {
        patient_id: '',
        doctor_id: '',
        appointment_date: '',
        appointment_time: '',
        status: 'scheduled',
        notes: ''
      }
      error.value = ''
    }

    // Watch for appointment prop changes to populate form
    watch(() => props.appointment, (newAppointment) => {
      if (newAppointment) {
        form.value = {
          patient_id: newAppointment.patient_id || '',
          doctor_id: newAppointment.doctor_id || '',
          appointment_date: formatDateForInput(newAppointment.appointment_date) || '',
          appointment_time: formatTimeForInput(newAppointment.appointment_time) || '',
          status: newAppointment.status || 'scheduled',
          notes: newAppointment.notes || ''
        }
      } else {
        resetForm()
      }
    }, { immediate: true })

    const closeModal = () => {
      resetForm()
      emit('close')
    }

    const handleSubmit = async () => {
      loading.value = true
      error.value = ''

      try {
        if (isEditing.value) {
          // Update existing appointment
          await axios.put(`/appointments/${props.appointment.id}`, form.value)
        } else {
          // Create new appointment
          await axios.post('/appointments', form.value)
        }
        
        emit('success')
        // Set a flag to trigger dashboard refresh
        localStorage.setItem('appointment_created', Date.now().toString())
        closeModal()
      } catch (err) {
        console.error('Error saving appointment:', err)
        error.value = err.response?.data?.message || 'Failed to save appointment'
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchData()
    })

    return {
      form,
      loading,
      error,
      patients,
      doctors,
      isEditing,
      today,
      closeModal,
      handleSubmit
    }
  }
}
</script>
