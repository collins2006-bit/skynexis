// contactStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import contactService from '@/services/contactService'

export const useContactStore = defineStore('contact', () => {
  // state
  const sending = ref(false)
  const success = ref(false)
  const error = ref(null)

  // send contact message
  const sendMessage = async (formData) => {
    sending.value = true
    success.value = false
    error.value = null

    try {
      const res = await contactService.send(formData)
      if (res.status === 200 || res.status === 201) {
        success.value = true
        console.log('✅ Message sent successfully:', res.data)
      }
    } catch (err) {
      console.error('❌ Error sending contact message:', err)
      error.value = err.response?.data?.message || 'Failed to send message'
    } finally {
      sending.value = false
    }
  }

  return {
    sending,
    success,
    error,
    sendMessage
  }
})

