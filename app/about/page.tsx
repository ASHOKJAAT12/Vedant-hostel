'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="pt-32 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            About Shree Palace
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated to providing a safe, comfortable, and supportive environment for students.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              We understand that most students have moved away from home for the first time. We strive to make this transition as smooth as possible by offering comfortable and safe hostels within the campus, providing a homely atmosphere where every student feels valued and supported.
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-red-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To create an inclusive community where students can thrive academically and personally, feeling safe, nurtured, and part of a supportive family. We believe in empowering our residents through quality facilities, diverse activities, and personalized care.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white border-2 border-purple-200 rounded-xl p-8"
        >
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Commitment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Safe & Secure Campus',
              'Comfortable Living Spaces',
              'Hygienic & Nutritious Meals',
              'Regular Events & Activities',
              'Professional Counselling',
              'Supportive Community',
            ].map((commitment, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-purple-100 to-pink-100 p-6 rounded-lg text-center"
              >
                <p className="text-gray-800 font-semibold">{commitment}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
