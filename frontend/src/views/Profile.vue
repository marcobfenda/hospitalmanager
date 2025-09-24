<template>
  <div class="max-w-4xl mx-auto">
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">My Profile</h1>
      <p class="mt-2 text-blue-600">Manage your account information and settings</p>
    </div>

    <!-- Profile Information Card -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-medium text-gray-900">Account Information</h2>
          <div class="flex space-x-3">
            <button
              @click="refreshUserData"
              class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              Refresh Data
            </button>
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
              <span v-if="!authStore.user?.created_at" class="text-xs text-gray-400 ml-2">
                (Click "Refresh Data" to update)
              </span>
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
import { ref, onMounted } from 'vue'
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

    // Debug: Log user data
    console.log('Profile page - User data:', authStore.user)
    console.log('Profile page - Created at:', authStore.user?.created_at)
    console.log('Profile page - LocalStorage user:', localStorage.getItem('user'))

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

    const refreshUserData = async () => {
      try {
        console.log('Refreshing user data...')
        await authStore.checkAuth()
        console.log('Profile page - Refreshed user data:', authStore.user)
        console.log('Profile page - Created at:', authStore.user?.created_at)
      } catch (error) {
        console.error('Error refreshing user data:', error)
      }
    }

    // Refresh user data when component mounts
    onMounted(async () => {
      try {
        await authStore.checkAuth()
        console.log('Profile page - Refreshed user data:', authStore.user)
      } catch (error) {
        console.error('Error refreshing user data:', error)
      }
    })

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
      
      try {
        // Handle ISO date format
        const date = new Date(dateString)
        
        // Check if date is valid
        if (isNaN(date.getTime())) {
          return 'Unknown'
        }
        
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      } catch (error) {
        console.error('Error formatting date:', error)
        return 'Unknown'
      }
    }

    return {
      authStore,
      profileModalOpen,
      openProfileModal,
      closeProfileModal,
      handleProfileUpdate,
      refreshUserData,
      getRoleBadgeClass,
      formatDate
    }
  }
}
</script>
