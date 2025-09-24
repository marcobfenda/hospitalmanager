<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="md:flex md:items-center md:justify-between">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent sm:text-3xl sm:truncate">
          Users
        </h2>
        <p class="mt-1 text-sm text-blue-600">
          Manage system users and their roles
        </p>
      </div>
      <div class="mt-4 flex md:mt-0 md:ml-4">
        <button @click="openAddModal" class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
          </svg>
          Add New User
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
                placeholder="Search users..."
                class="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
              />
            </div>
          </div>
          
          <!-- Filters Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="role" class="block text-sm font-medium text-gray-700">Role</label>
              <select id="role" v-model="roleFilter" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                <option>All Roles</option>
                <option>admin</option>
                <option>doctor</option>
                <option>receptionist</option>
              </select>
            </div>
            <div class="flex items-end">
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

    <!-- Users Table -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <div v-if="loading" class="text-center py-8">
          <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white transition ease-in-out duration-150 cursor-not-allowed">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading users...
          </div>
        </div>
        <div v-else-if="filteredUsers.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No users</h3>
          <p class="mt-1 text-sm text-gray-500">Get started by adding a new user.</p>
          <div class="mt-6">
            <button @click="openAddModal" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Add User
            </button>
          </div>
        </div>
        <div v-else class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-purple-600">{{ user.name.charAt(0) }}</span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                        <div class="text-sm text-gray-500">ID: {{ user.id }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ user.email }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          :class="getRoleClass(user.role)">
                      {{ user.role }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(user.created_at) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button @click="openEditModal(user)" class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                    <button @click="deleteUser(user)" class="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- User Modal -->
    <UserModal
      :is-open="isModalOpen"
      :user="selectedUser"
      @close="closeModal"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from '../services/api.js'
import UserModal from '../components/UserModal.vue'

export default {
  name: 'Users',
  components: {
    UserModal
  },
  setup() {
    const authStore = useAuthStore()
    const users = ref([])
    const loading = ref(false)
    const searchQuery = ref('')
    const roleFilter = ref('All Roles')
    const isModalOpen = ref(false)
    const selectedUser = ref(null)

    const fetchUsers = async () => {
      loading.value = true
      try {
        const response = await axios.get('/users')
        users.value = response.data
      } catch (error) {
        console.error('Error fetching users:', error)
      } finally {
        loading.value = false
      }
    }

    const filteredUsers = computed(() => {
      let filtered = users.value

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(user => 
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.role.toLowerCase().includes(query)
        )
      }

      // Role filter
      if (roleFilter.value !== 'All Roles') {
        filtered = filtered.filter(user => 
          user.role.toLowerCase() === roleFilter.value.toLowerCase()
        )
      }

      return filtered
    })

    const clearFilters = () => {
      searchQuery.value = ''
      roleFilter.value = 'All Roles'
    }

    const openAddModal = () => {
      selectedUser.value = null
      isModalOpen.value = true
    }

    const openEditModal = (user) => {
      selectedUser.value = user
      isModalOpen.value = true
    }

    const closeModal = () => {
      isModalOpen.value = false
      selectedUser.value = null
    }

    const handleModalSuccess = () => {
      fetchUsers() // Refresh the list
    }

    const deleteUser = async (user) => {
      if (confirm(`Are you sure you want to delete "${user.name}"?`)) {
        try {
          const response = await axios.delete(`/users/${user.id}`)
          if (response.data.error) {
            alert(response.data.error)
            return
          }
          await fetchUsers() // Refresh the list
        } catch (error) {
          console.error('Error deleting user:', error)
          if (error.response?.data?.error) {
            alert(error.response.data.error)
          } else {
            alert('Failed to delete user')
          }
        }
      }
    }

    const getRoleClass = (role) => {
      switch (role.toLowerCase()) {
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
      return new Date(dateString).toLocaleDateString()
    }

    onMounted(() => {
      fetchUsers()
    })

    return {
      authStore,
      users,
      loading,
      searchQuery,
      roleFilter,
      filteredUsers,
      clearFilters,
      isModalOpen,
      selectedUser,
      openAddModal,
      openEditModal,
      closeModal,
      handleModalSuccess,
      deleteUser,
      getRoleClass,
      formatDate
    }
  }
}
</script>
