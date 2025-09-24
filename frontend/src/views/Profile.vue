<template>
  <div class="max-w-4xl mx-auto">
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">My Profile</h1>
      <p class="mt-2 text-gray-600">Manage your account information and settings</p>
    </div>

    <!-- Profile Information Card -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-medium text-gray-900">Account Information</h2>
          <button
            @click="openProfileModal"
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
            Edit Profile
          </button>
        </div>
      </div>

      <div class="px-6 py-4">
        <dl class="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <!-- Name -->
          <div>
            <dt class="text-sm font-medium text-gray-500">Full Name</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ authStore.userName || 'Not provided' }}</dd>
          </div>

          <!-- Email -->
          <div>
            <dt class="text-sm font-medium text-gray-500">Email Address</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ authStore.user?.email || 'Not provided' }}</dd>
          </div>

          <!-- Role -->
          <div>
            <dt class="text-sm font-medium text-gray-500">Role</dt>
            <dd class="mt-1">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize"
                    :class="getRoleBadgeClass(authStore.userRole)">
                {{ authStore.userRole || 'Not assigned' }}
              </span>
            </dd>
          </div>

          <!-- Account Created -->
          <div>
            <dt class="text-sm font-medium text-gray-500">Account Created</dt>
            <dd class="mt-1 text-sm text-gray-900">
              {{ authStore.user?.created_at ? formatDate(authStore.user.created_at) : 'Unknown' }}
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- Security Information Card -->
    <div class="mt-6 bg-white shadow rounded-lg">
      <div class="px-6 py-4 border-b border-gray-200">
        <h2 class="text-lg font-medium text-gray-900">Security</h2>
      </div>

      <div class="px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-medium text-gray-900">Password</h3>
            <p class="text-sm text-gray-500">Last updated when you change your password</p>
          </div>
          <button
            @click="openProfileModal"
            class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
          >
            Change Password
          </button>
        </div>
      </div>
    </div>

    <!-- Profile Modal -->
    <ProfileModal
      :is-open="profileModalOpen"
      @close="closeProfileModal"
      @success="handleProfileUpdate"
    />
  </div>
</template>

<script>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import ProfileModal from '../components/ProfileModal.vue'

export default {
  name: 'Profile',
  components: {
    ProfileModal
  },
  setup() {
    const authStore = useAuthStore()
    const profileModalOpen = ref(false)

    const openProfileModal = () => {
      profileModalOpen.value = true
    }

    const closeProfileModal = () => {
      profileModalOpen.value = false
    }

    const handleProfileUpdate = () => {
      // Profile was updated successfully
      // The auth store will have the updated user data
    }

    const getRoleBadgeClass = (role) => {
      switch (role) {
        case 'admin':
          return 'bg-red-100 text-red-800'
        case 'doctor':
          return 'bg-blue-100 text-blue-800'
        case 'receptionist':
          return 'bg-green-100 text-green-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'Unknown'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    return {
      authStore,
      profileModalOpen,
      openProfileModal,
      closeProfileModal,
      handleProfileUpdate,
      getRoleBadgeClass,
      formatDate
    }
  }
}
</script>
