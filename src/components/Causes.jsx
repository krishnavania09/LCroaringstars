import React from 'react'
import { motion } from 'framer-motion'
import { FaTree, FaHeartbeat, FaHandsHelping, FaBook } from 'react-icons/fa'

const causes = [
  { icon: <FaTree />, title: 'Environmental Care', desc: 'Protecting nature and promoting sustainability through tree planting and awareness.' },
  { icon: <FaHeartbeat />, title: 'Health Awareness', desc: 'Organizing health camps and awareness programs to improve community well-being.' },
  { icon: <FaHandsHelping />, title: 'Community Service', desc: 'Helping the vulnerable through social initiatives and support.' },
  { icon: <FaBook />, title: 'Education', desc: 'Supporting education with scholarships, literacy programs, and skill building.' },
]

export default function Causes() {
  return (
    <section className="causes-section">
      <h2>Our Causes</h2>
      <div className="causes-grid">
        {causes.map(({ icon, title, desc }, i) => (
          <motion.div
            key={i}
            className="cause-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.6 }}
          >
            <div className="cause-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
