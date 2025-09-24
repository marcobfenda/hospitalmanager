<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">Update Profile</h3>
          <button
            @click="closeModal"
            class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your full name"
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your email address"
            />
          </div>

          <!-- Current Password (for verification) -->
          <div>
            <label for="current_password" class="block text-sm font-medium text-gray-700 mb-1">
              Current Password
            </label>
            <input
              id="current_password"
              v-model="form.current_password"
              type="password"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your current password"
            />
            <p class="mt-1 text-xs text-gray-500">Required to verify your identity</p>
          </div>

          <!-- New Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter new password (leave blank to keep current)"
            />
            <p class="mt-1 text-xs text-gray-500">Leave blank if you don't want to change your password</p>
          </div>

          <!-- Confirm New Password -->
          <div v-if="form.password">
            <label for="password_confirmation" class="block text-sm font-medium text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Confirm your new password"
            />
          </div>

          <!-- Error Message -->
          <div v-if="error" class="text-red-600 text-sm bg-red-50 border border-red-200 rounded-md p-3">
            {{ error }}
          </div>

          <!-- Success Message -->
          <div v-if="success" class="text-green-600 text-sm bg-green-50 border border-green-200 rounded-md p-3">
            {{ success }}
          </div>

          <!-- Buttons -->
          <div class="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <span v-if="loading" class="flex items-center">
                <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </span>
              <span v-else>Update Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, watch } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from '../services/api.js'

export default {
  name: 'ProfileModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const authStore = useAuthStore()
    const loading = ref(false)
    const error = ref('')
    const success = ref('')

    const form = ref({
      name: '',
      email: '',
      current_password: '',
      password: '',
      password_confirmation: ''
    })

    // Reset form when modal opens
    watch(() => props.isOpen, (newValue) => {
      if (newValue) {
        resetForm()
      }
    })

    const resetForm = () => {
      form.value = {
        name: authStore.user?.name || '',
        email: authStore.user?.email || '',
        current_password: '',
        password: '',
        password_confirmation: ''
      }
      error.value = ''
      success.value = ''
    }

    const closeModal = () => {
      resetForm()
      emit('close')
    }

    const handleSubmit = async () => {
      loading.value = true
      error.value = ''
      success.value = ''

      try {
        // Validate password confirmation if new password is provided
        if (form.value.password && form.value.password !== form.value.password_confirmation) {
          error.value = 'New password and confirmation do not match'
          loading.value = false
          return
        }

        const submitData = {
          name: form.value.name,
          email: form.value.email,
          current_password: form.value.current_password
        }

        // Only include new password if it's provided
        if (form.value.password) {
          submitData.password = form.value.password
        }

        // Update user profile
        await authStore.updateProfile(submitData)
        
        success.value = 'Profile updated successfully!'
        
        // Close modal after a short delay to show success message
        setTimeout(() => {
          emit('success')
          closeModal()
        }, 1500)

      } catch (err) {
        if (err.response?.data?.errors) {
          const errors = err.response.data.errors
          error.value = Object.values(errors).flat().join(', ')
        } else if (err.response?.data?.message) {
          error.value = err.response.data.message
        } else {
          error.value = 'An error occurred while updating your profile'
        }
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      error,
      success,
      closeModal,
      handleSubmit
    }
  }
}
</script>
