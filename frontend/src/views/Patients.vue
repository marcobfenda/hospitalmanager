<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="md:flex md:items-center md:justify-between">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent sm:text-3xl sm:truncate">
          Patients
        </h2>
        <p class="mt-1 text-sm text-blue-600">
          Manage patient records and medical information
        </p>
      </div>
          <div class="mt-4 flex md:mt-0 md:ml-4">
            <button @click="openAddModal" class="inline-flex items-center px-6 py-3 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Add New Patient
            </button>
          </div>
    </div>
    
    <!-- Search and Filter -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <div class="space-y-4">
          <!-- Search -->
          <div>
            <label for="search" class="block text-sm font-medium text-blue-700">Search</label>
            <div class="mt-1 relative rounded-md shadow-sm">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <input
                type="text"
                id="search"
                v-model="searchQuery"
                placeholder="Search patients..."
                class="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-blue-200 rounded-xl bg-white/80 backdrop-blur-sm"
              />
            </div>
          </div>
          
          <!-- Filters Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="status" class="block text-sm font-medium text-blue-700">Status</label>
              <select id="status" v-model="statusFilter" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-blue-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-xl bg-white/80 backdrop-blur-sm">
                <option>All Patients</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div class="flex items-end">
              <button @click="clearFilters" class="w-full inline-flex justify-center items-center px-4 py-2 border border-blue-200 shadow-sm text-sm font-medium rounded-xl text-blue-700 bg-white/80 backdrop-blur-sm hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
                <svg class="-ml-1 mr-2 h-5 w-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Patients Table -->
    <div class="bg-gradient-to-br from-white to-blue-50 shadow-xl rounded-xl border border-blue-100">
      <div class="px-6 py-6 sm:p-8">
        <div v-if="loading" class="text-center py-8">
          <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-xl text-blue-600 bg-white/80 backdrop-blur-sm transition ease-in-out duration-150 cursor-not-allowed">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading patients...
          </div>
        </div>
        <div v-else-if="filteredPatients.length === 0" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-blue-700">No patients</h3>
          <p class="mt-1 text-sm text-blue-500">Get started by adding a new patient.</p>
          <div class="mt-6">
            <button class="inline-flex items-center px-6 py-3 border border-transparent shadow-lg text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200">
              <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              Add Patient
            </button>
          </div>
        </div>
        <div v-else class="overflow-hidden">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-blue-200">
              <thead class="bg-gradient-to-r from-blue-50 to-blue-100">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Patient</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Age</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Gender</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Contact</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-blue-600 uppercase tracking-wider">Medical History</th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white/80 backdrop-blur-sm divide-y divide-blue-200">
                <tr v-for="patient in filteredPatients" :key="patient.id" class="hover:bg-blue-50/50 transition-colors duration-200">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-blue-600">{{ patient.name.charAt(0) }}</span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-blue-900">{{ patient.name }}</div>
                        <div class="text-sm text-blue-600">ID: {{ patient.id }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-900 font-medium">{{ patient.age }}</td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          :class="patient.gender === 'male' ? 'bg-blue-100 text-blue-800' : patient.gender === 'female' ? 'bg-pink-100 text-pink-800' : 'bg-gray-100 text-gray-800'">
                      {{ patient.gender }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-700">{{ patient.contact }}</td>
                  <td class="px-6 py-4 text-sm text-blue-600 max-w-xs truncate">{{ patient.medical_history || 'None' }}</td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button @click="openEditModal(patient)" class="text-blue-600 hover:text-blue-800 mr-4 font-medium transition-colors duration-200">Edit</button>
                        <button @click="deletePatient(patient)" class="text-red-600 hover:text-red-800 font-medium transition-colors duration-200">Delete</button>
                      </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Patient Modal -->
    <PatientModal
      :is-open="isModalOpen"
      :patient="selectedPatient"
      @close="closeModal"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import axios from '../services/api.js'
import PatientModal from '../components/PatientModal.vue'

export default {
  name: 'Patients',
  components: {
    PatientModal
  },
  setup() {
    const authStore = useAuthStore()
    const patients = ref([])
    const loading = ref(false)
    const searchQuery = ref('')
    const statusFilter = ref('All Patients')
    const isModalOpen = ref(false)
    const selectedPatient = ref(null)

    const fetchPatients = async () => {
      loading.value = true
      try {
        const response = await axios.get('/patients')
        patients.value = response.data
      } catch (error) {
        console.error('Error fetching patients:', error)
      } finally {
        loading.value = false
      }
    }

    const filteredPatients = computed(() => {
      let filtered = patients.value

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(patient => 
          patient.name.toLowerCase().includes(query) ||
          patient.contact.toLowerCase().includes(query) ||
          patient.medical_history?.toLowerCase().includes(query) ||
          patient.gender.toLowerCase().includes(query)
        )
      }

      return filtered
    })

    const clearFilters = () => {
      searchQuery.value = ''
      statusFilter.value = 'All Patients'
    }

    const openAddModal = () => {
      selectedPatient.value = null
      isModalOpen.value = true
    }

    const openEditModal = (patient) => {
      selectedPatient.value = patient
      isModalOpen.value = true
    }

    const closeModal = () => {
      isModalOpen.value = false
      selectedPatient.value = null
    }

    const handleModalSuccess = () => {
      fetchPatients() // Refresh the list
    }

    const deletePatient = async (patient) => {
      if (confirm(`Are you sure you want to delete ${patient.name}?`)) {
        try {
          await axios.delete(`/patients/${patient.id}`)
          await fetchPatients() // Refresh the list
        } catch (error) {
          console.error('Error deleting patient:', error)
          alert('Failed to delete patient')
        }
      }
    }

    onMounted(() => {
      fetchPatients()
    })

    return {
      authStore,
      patients,
      loading,
      searchQuery,
      statusFilter,
      filteredPatients,
      clearFilters,
      isModalOpen,
      selectedPatient,
      openAddModal,
      openEditModal,
      closeModal,
      handleModalSuccess,
      deletePatient
    }
  }
}
</script>