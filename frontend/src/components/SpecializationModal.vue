<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            {{ isEditing ? 'Edit Specialization' : 'Add New Specialization' }}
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
              placeholder="Enter specialization name"
            />
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="description"
              v-model="form.description"
              rows="3"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter specialization description (optional)"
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
              <span v-if="loading">Saving...</span>
              <span v-else>{{ isEditing ? 'Update' : 'Create' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import axios from '../services/api.js'

export default {
  name: 'SpecializationModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    specialization: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const form = ref({
      name: '',
      description: ''
    })
    const loading = ref(false)
    const error = ref('')

    const isEditing = computed(() => props.specialization !== null)

    const resetForm = () => {
      form.value = {
        name: '',
        description: ''
      }
      error.value = ''
    }

    // Watch for specialization prop changes to populate form
    watch(() => props.specialization, (newSpecialization) => {
      if (newSpecialization) {
        form.value = {
          name: newSpecialization.name || '',
          description: newSpecialization.description || ''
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
          await axios.put(`/specializations/${props.specialization.id}`, form.value)
        } else {
          await axios.post('/specializations', form.value)
        }
        
        emit('success')
        closeModal()
      } catch (err) {
        if (err.response?.data?.errors) {
          const errors = err.response.data.errors
          error.value = Object.values(errors).flat().join(', ')
        } else if (err.response?.data?.message) {
          error.value = err.response.data.message
        } else {
          error.value = 'An error occurred while saving the specialization'
        }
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
