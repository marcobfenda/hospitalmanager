// Date and time utility functions
export const formatDate = (dateString) => {
  if (!dateString) return ''
  
  // Convert YYYY-MM-DD to DD-MM-YYYY
  const [year, month, day] = dateString.split('-')
  return `${day}-${month}-${year}`
}

export const formatTime = (timeString) => {
  if (!timeString) return ''
  
  // Convert HH:MM to 12-hour format
  const [hours, minutes] = timeString.split(':')
  const hour = parseInt(hours, 10)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  
  return `${displayHour}:${minutes} ${ampm}`
}

export const formatDateForInput = (dateString) => {
  if (!dateString) return ''
  
  // Convert DD-MM-YYYY to YYYY-MM-DD for HTML date input
  if (dateString.includes('-') && dateString.split('-')[0].length === 2) {
    const [day, month, year] = dateString.split('-')
    return `${year}-${month}-${day}`
  }
  
  // If already in YYYY-MM-DD format, return as is
  return dateString
}

export const formatTimeForInput = (timeString) => {
  if (!timeString) return ''
  
  // Convert 12-hour format to 24-hour format for HTML time input
  if (timeString.includes('AM') || timeString.includes('PM')) {
    const [time, ampm] = timeString.split(' ')
    const [hours, minutes] = time.split(':')
    let hour = parseInt(hours, 10)
    
    if (ampm === 'PM' && hour !== 12) {
      hour += 12
    } else if (ampm === 'AM' && hour === 12) {
      hour = 0
    }
    
    return `${hour.toString().padStart(2, '0')}:${minutes}`
  }
  
  // If already in 24-hour format, return as is
  return timeString
}
