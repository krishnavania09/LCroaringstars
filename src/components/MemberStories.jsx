import React from 'react'
import { motion } from 'framer-motion'

const members = [
  {
    name: 'Anita Rao',
    role: 'Club President',
    story: 'Leading with passion, Anita has inspired new projects that impacted over 500 lives in community health.'
  },
  {
    name: 'Rahul Verma',
    role: 'Community Service Chair',
    story: 'Rahul champions environmental initiatives, organizing tree plantations and clean-up drives.'
  },
  {
    name: 'Sara Lee',
    role: 'Youth Empowerment Lead',
    story: 'Sara coordinates skill-building workshops empowering youth in leadership and self-confidence.'
  },
]

export default function MemberStories() {
  return (
    <section className="members-section">
      <h2>Member Stories</h2>
      <div className="members-grid">
        {members.map(({ name, role, story }, i) => (
          <motion.div
            key={i}
            className="member-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.6 }}
          >
            <h3>{name}</h3>
            <h4>{role}</h4>
            <p>{story}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
