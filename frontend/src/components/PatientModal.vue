<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            {{ isEditing ? 'Edit Patient' : 'Add New Patient' }}
          </h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              id="name"
              v-model="form.name"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter patient name"
            />
          </div>

          <!-- Age -->
          <div>
            <label for="age" class="block text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              id="age"
              v-model="form.age"
              required
              min="0"
              max="150"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter age"
            />
          </div>

          <!-- Gender -->
          <div>
            <label for="gender" class="block text-sm font-medium text-gray-700">Gender</label>
            <select
              id="gender"
              v-model="form.gender"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <!-- Contact -->
          <div>
            <label for="contact" class="block text-sm font-medium text-gray-700">Contact</label>
            <input
              type="text"
              id="contact"
              v-model="form.contact"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Phone number or email"
            />
          </div>

          <!-- Medical History -->
          <div>
            <label for="medical_history" class="block text-sm font-medium text-gray-700">Medical History</label>
            <textarea
              id="medical_history"
              v-model="form.medical_history"
              rows="3"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter medical history (optional)"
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
              <span v-if="loading">{{ isEditing ? 'Updating...' : 'Adding...' }}</span>
              <span v-else>{{ isEditing ? 'Update Patient' : 'Add Patient' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, watch, computed } from 'vue'
import axios from '../services/api.js'

export default {
  name: 'PatientModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    patient: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const form = ref({
      name: '',
      age: '',
      gender: '',
      contact: '',
      medical_history: ''
    })
    const loading = ref(false)
    const error = ref('')

    const isEditing = computed(() => props.patient !== null)

    const resetForm = () => {
      form.value = {
        name: '',
        age: '',
        gender: '',
        contact: '',
        medical_history: ''
      }
      error.value = ''
    }

    // Watch for patient prop changes to populate form
    watch(() => props.patient, (newPatient) => {
      if (newPatient) {
        form.value = {
          name: newPatient.name || '',
          age: newPatient.age || '',
          gender: newPatient.gender || '',
          contact: newPatient.contact || '',
          medical_history: newPatient.medical_history || ''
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
          // Update existing patient
          await axios.put(`/patients/${props.patient.id}`, form.value)
        } else {
          // Create new patient
          await axios.post('/patients', form.value)
        }
        
        emit('success')
        closeModal()
      } catch (err) {
        console.error('Error saving patient:', err)
        error.value = err.response?.data?.message || 'Failed to save patient'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      error,
      isEditing,
      closeModal,
      handleSubmit
    }
  }
}
</script>
