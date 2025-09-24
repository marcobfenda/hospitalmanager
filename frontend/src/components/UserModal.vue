<template>
  <div v-if="isOpen" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            {{ isEditing ? 'Edit User' : 'Add New User' }}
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
              placeholder="Enter user name"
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
              placeholder="Enter email address"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">
              Password {{ isEditing ? '(leave blank to keep current)' : '' }}
            </label>
            <input
              type="password"
              id="password"
              v-model="form.password"
              :required="!isEditing"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              :placeholder="isEditing ? 'Enter new password (optional)' : 'Enter password'"
            />
          </div>

          <!-- Role -->
          <div>
            <label for="role" class="block text-sm font-medium text-gray-700">Role</label>
            <select
              id="role"
              v-model="form.role"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
            </select>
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
  name: 'UserModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    user: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const form = ref({
      name: '',
      email: '',
      password: '',
      role: ''
    })
    const loading = ref(false)
    const error = ref('')

    const isEditing = computed(() => props.user !== null)

    const resetForm = () => {
      form.value = {
        name: '',
        email: '',
        password: '',
        role: ''
      }
      error.value = ''
    }

    // Watch for user prop changes to populate form
    watch(() => props.user, (newUser) => {
      if (newUser) {
        form.value = {
          name: newUser.name || '',
          email: newUser.email || '',
          password: '', // Never populate password
          role: newUser.role || ''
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
        const submitData = {
          name: form.value.name,
          email: form.value.email,
          role: form.value.role
        }

        // Only include password if it's provided
        if (form.value.password) {
          submitData.password = form.value.password
        }

        if (isEditing.value) {
          await axios.put(`/users/${props.user.id}`, submitData)
        } else {
          await axios.post('/users', submitData)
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
          error.value = 'An error occurred while saving the user'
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
