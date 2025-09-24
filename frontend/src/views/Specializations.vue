<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="md:flex md:items-center md:justify-between">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent sm:text-3xl sm:truncate">
          Specializations
        </h2>
        <p class="mt-1 text-sm text-blue-600">
          Manage medical specializations and fields of expertise
        </p>
      </div>
      <div class="mt-4 flex md:mt-0 md:ml-4">
        <button @click="openAddModal" class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
          </svg>
          Add New Specialization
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
                placeholder="Search specializations..."
                class="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
              />
            </div>
          </div>
          
          <!-- Clear Filters -->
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

    <!-- Specializations Table -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <div v-if="loading" class="text-center py-8">
          <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white transition ease-in-out duration-150 cursor-not-allowed">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading specializations...
          </div>
        </div>
        <div v-else-if="filteredSpecializations.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No specializations</h3>
          <p class="mt-1 text-sm text-gray-500">Get started by adding a new specialization.</p>
          <div class="mt-6">
            <button @click="openAddModal" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Add Specialization
            </button>
          </div>
        </div>
        <div v-else class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="specialization in filteredSpecializations" :key="specialization.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-green-600">{{ specialization.name.charAt(0) }}</span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">{{ specialization.name }}</div>
                        <div class="text-sm text-gray-500">ID: {{ specialization.id }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{{ specialization.description || 'No description' }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(specialization.created_at) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button @click="openEditModal(specialization)" class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                    <button @click="deleteSpecialization(specialization)" class="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Specialization Modal -->
    <SpecializationModal
      :is-open="isModalOpen"
      :specialization="selectedSpecialization"
      @close="closeModal"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from '../services/api.js'
import SpecializationModal from '../components/SpecializationModal.vue'

export default {
  name: 'Specializations',
  components: {
    SpecializationModal
  },
  setup() {
    const authStore = useAuthStore()
    const specializations = ref([])
    const loading = ref(false)
    const searchQuery = ref('')
    const isModalOpen = ref(false)
    const selectedSpecialization = ref(null)

    const fetchSpecializations = async () => {
      loading.value = true
      try {
        const response = await axios.get('/specializations')
        specializations.value = response.data
      } catch (error) {
        console.error('Error fetching specializations:', error)
      } finally {
        loading.value = false
      }
    }

    const filteredSpecializations = computed(() => {
      let filtered = specializations.value

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(specialization => 
          specialization.name.toLowerCase().includes(query) ||
          specialization.description?.toLowerCase().includes(query)
        )
      }

      return filtered
    })

    const clearFilters = () => {
      searchQuery.value = ''
    }

    const openAddModal = () => {
      selectedSpecialization.value = null
      isModalOpen.value = true
    }

    const openEditModal = (specialization) => {
      selectedSpecialization.value = specialization
      isModalOpen.value = true
    }

    const closeModal = () => {
      isModalOpen.value = false
      selectedSpecialization.value = null
    }

    const handleModalSuccess = () => {
      fetchSpecializations() // Refresh the list
    }

    const deleteSpecialization = async (specialization) => {
      if (confirm(`Are you sure you want to delete "${specialization.name}"?`)) {
        try {
          const response = await axios.delete(`/specializations/${specialization.id}`)
          if (response.data.error) {
            alert(response.data.error)
            return
          }
          await fetchSpecializations() // Refresh the list
        } catch (error) {
          console.error('Error deleting specialization:', error)
          if (error.response?.data?.error) {
            alert(error.response.data.error)
          } else {
            alert('Failed to delete specialization')
          }
        }
      }
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    onMounted(() => {
      fetchSpecializations()
    })

    return {
      authStore,
      specializations,
      loading,
      searchQuery,
      filteredSpecializations,
      clearFilters,
      isModalOpen,
      selectedSpecialization,
      openAddModal,
      openEditModal,
      closeModal,
      handleModalSuccess,
      deleteSpecialization,
      formatDate
    }
  }
}
</script>
