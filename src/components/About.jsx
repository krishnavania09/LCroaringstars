import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section
      className="about-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2>About Leo Club of Roaring Stars</h2>
      <p>
        The Leo Club of Roaring Stars is a dynamic youth organization affiliated with Lions Clubs International, committed to fostering leadership, service, and community empowerment.
      </p>
      <p>
        Founded within LEO District 3231 A3, our club embodies the spirit of volunteerism and positive change through various impactful service projects at local and regional levels.
      </p>
      <p>
        We empower young people to develop leadership skills, engage in social causes, and build lifelong friendships while making meaningful contributions.
      </p>
    </motion.section>
  )
}
