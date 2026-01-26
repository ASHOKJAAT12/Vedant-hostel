'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { HiPhone, HiMail } from 'react-icons/hi'
import { HiMapPin } from 'react-icons/hi2'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields.')
      return
    }

    setIsSubmitting(true)
    
    // Your WhatsApp number (update with your actual number)
    // const whatsappNumber = '91772795670' // +91 9468541911 without spaces/hyphens
    const message = `New Contact Form Submission%0A%0A` +
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A` +
      `Phone: ${formData.phone || 'Not provided'}%0A%0A` +
      `Message:%0A${formData.message.replace(/\n/g, '%0A')}`
    
    const whatsappURL = `https://wa.me/919468541911?text=${message}`
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank')
    
    // Reset form after 1 second
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <div className="pt-32 min-h-screen bg-linear-to-br from-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Contact us anytime!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 rounded-xl mb-10 border-2 border-purple-200 hover:border-pink-400 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white text-xl">
                  <HiPhone />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Phone</h3>
                  <p className="text-gray-600">+91 9468541911</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 mb-10 rounded-xl border-2 border-purple-200 hover:border-pink-400 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white text-xl">
                  <HiMail />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Email</h3>
                  <p className="text-gray-600">VedantHostel@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl border-2 border-purple-200 hover:border-pink-400 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white text-xl">
                  <HiMapPin />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">Location</h3>
                  <p className="text-gray-600">Sector-4, Udaipur City, Rajasthan </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-4 bg-white p-8 rounded-xl border-2 border-purple-200"
          >
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-2">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                placeholder="+91 XXXX XXXX XX"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-2">Message <span className="text-red-500">*</span></label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                placeholder="Your message here..."
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-linear-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Opening WhatsApp...
                </>
              ) : (
                'Send Message'
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
