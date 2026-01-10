'use client'

import { motion } from 'framer-motion'

export default function Facilities() {
  const facilities = [
    {
      category: 'Accommodation',
      items: ['Elegantly designed rooms', 'Ample space and natural light', 'Air-conditioned comfort', 'Modern furnishings'],
      icon: '🏠',
    },
    {
      category: 'Dining',
      items: ['Hygienic mess facilities', 'Diverse menu options', 'Nutritious meals', 'Special dietary considerations'],
      icon: '🍽️',
    },
    {
      category: 'Recreation',
      items: ['Sports activities', 'Cultural events', 'Regular celebrations', 'Community gatherings'],
      icon: '🎉',
    },
    {
      category: 'Support Services',
      items: ['Personalized counselling', 'Academic guidance', 'Health & wellness', 'Administrative support'],
      icon: '💬',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <div className="pt-32 min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Our Facilities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive amenities designed for comfort, safety, and holistic development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {facilities.map((facility, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}
              className="bg-white border-2 border-purple-200 rounded-xl p-8 hover:border-pink-400 transition-all"
            >
              <div className="text-5xl mb-4">{facility.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">{facility.category}</h3>
              <ul className="space-y-3">
                {facility.items.map((item, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: j * 0.1 }}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
