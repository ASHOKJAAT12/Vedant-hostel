'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const Features = () => {
  const [activeTab, setActiveTab] = useState(0)

  const features = [
    {
      title: 'Safe & Secure Environment',
      description: 'Our hostel is equipped with modern security systems and is within the campus for maximum safety.',
      icon: '🔒',
    },
    {
      title: 'Comfortable Accommodations',
      description: 'Elegantly designed rooms with adequate space, fresh air, and ample natural light.',
      icon: '🛏️',
    },
    {
      title: 'Hygienic Mess Facilities',
      description: 'Our own mess provides nutritious meals designed to cater to a wide range of tastes.',
      icon: '🍽️',
    },
    {
      title: 'Events & Activities',
      description: 'Regular sports, cultural activities, and celebrations to enhance participation and knowledge.',
      icon: '🎉',
    },
    {
      title: 'Counselling Support',
      description: 'Personalized counselling facilities to help students adapt to hostel life.',
      icon: '💬',
    },
    {
      title: 'Homely Atmosphere',
      description: 'We strive to make the transition smooth by creating a warm and welcoming environment.',
      icon: '❤️',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Why Choose Shree Palace?
          </h2>
          <p className="text-xl text-gray-600">
            Comprehensive facilities designed for student comfort and growth
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200 hover:border-pink-400 transition-all cursor-pointer"
              onClick={() => setActiveTab(index)}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
