'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiPhone, HiMail } from 'react-icons/hi'
import {  HiMapPin } from 'react-icons/hi2'

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true }}
      className="bg-linear-to-br from-gray-900 via-purple-900 to-gray-900 text-white py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4 bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Vedant Boys Hostel
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your home away from home, providing comfort, safety, and a supportive community.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link href="/" className="hover:text-pink-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-pink-400 transition-colors">About</Link></li>
              <li><Link href="/facilities" className="hover:text-pink-400 transition-colors">Facilities</Link></li>
              <li><Link href="/contact" className="hover:text-pink-400 transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <HiPhone className="w-5 h-5 text-pink-400" />
                <span>+91 9468541911</span>
              </div>
              <div className="flex items-center gap-2">
                <HiMail className="w-5 h-5 text-pink-400" />
                <span>VedantHostel@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <HiMapPin className="w-5 h-5 text-pink-400 mt-1" />
                <span>Sector-4, Udaipur City, Rajasthan</span>
              </div>
            </div>
          </motion.div>

          {/* Follow Us */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                <motion.button
                  key={social}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-purple-600 hover:bg-pink-600 transition-colors flex items-center justify-center"
                >
                  {social[0]}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="border-t border-gray-700 pt-8"
        >
          <p className="text-center text-gray-400 text-sm">
            Copyright © 2026 Vedant Boys Hostel. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
