import React from 'react'
import { motion } from 'framer-motion'

const stats = [
  { label: 'Members', value: 2500 },
  { label: 'Clubs Worldwide', value: 14000 },
  { label: 'Projects Completed', value: 820 },
  { label: 'Volunteering Hours', value: 120000 },
]

export default function Impact() {
  return (
    <section className="impact-section">
      <h2>Our Global Impact</h2>
      <div className="impact-grid">
        {stats.map(({ label, value }, i) => (
          <motion.div
            key={i}
            className="impact-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.5 }}
          >
            <h3>{value.toLocaleString()}</h3>
            <p>{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
