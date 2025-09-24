<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            {{ isEditing ? 'Edit Doctor' : 'Add New Doctor' }}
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
              placeholder="Enter doctor name"
            />
          </div>

          <!-- Specialization -->
          <div>
            <label for="specialization" class="block text-sm font-medium text-gray-700">Specialization</label>
            <select
              id="specialization"
              v-model="form.specialization"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select specialization</option>
              <option v-for="specialization in specializations" :key="specialization.id" :value="specialization.name">
                {{ specialization.name }}
              </option>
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
              placeholder="Phone number"
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              v-model="form.email"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Email address"
            />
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
              <span v-else>{{ isEditing ? 'Update Doctor' : 'Add Doctor' }}</span>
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
  name: 'DoctorModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    doctor: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const form = ref({
      name: '',
      specialization: '',
      contact: '',
      email: ''
    })
    const loading = ref(false)
    const error = ref('')
    const specializations = ref([])

    const isEditing = computed(() => props.doctor !== null)

    const fetchSpecializations = async () => {
      try {
        const response = await axios.get('/specializations')
        specializations.value = response.data
      } catch (err) {
        console.error('Error fetching specializations:', err)
      }
    }

    const resetForm = () => {
      form.value = {
        name: '',
        specialization: '',
        contact: '',
        email: ''
      }
      error.value = ''
    }

    // Watch for doctor prop changes to populate form
    watch(() => props.doctor, (newDoctor) => {
      if (newDoctor) {
        form.value = {
          name: newDoctor.name || '',
          specialization: newDoctor.specialization || '',
          contact: newDoctor.contact || '',
          email: newDoctor.email || ''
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
          // Update existing doctor
          await axios.put(`/doctors/${props.doctor.id}`, form.value)
        } else {
          // Create new doctor
          await axios.post('/doctors', form.value)
        }
        
        emit('success')
        closeModal()
      } catch (err) {
        console.error('Error saving doctor:', err)
        error.value = err.response?.data?.message || 'Failed to save doctor'
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchSpecializations()
    })

    return {
      form,
      loading,
      error,
      specializations,
      isEditing,
      closeModal,
      handleSubmit
    }
  }
}
</script>
