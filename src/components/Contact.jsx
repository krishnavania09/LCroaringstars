import React from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <motion.section
      className="contact-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2>Contact Us</h2>
      <p>Email: info@leoroaringstars.com</p>
      <p>Phone: +91 12345 67890</p>
      <p>Address: 123 Leo Street, Your City</p>
      <p>Follow us on:</p>
      <ul className="social-links">
        <li><a href="https://facebook.com/leoclubroaringstars" target="_blank" rel="noreferrer" aria-label="Facebook">Facebook</a></li>
        <li><a href="https://instagram.com/leoclubroaringstars" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a></li>
        <li><a href="https://twitter.com/leoclubstars" target="_blank" rel="noreferrer" aria-label="Twitter">Twitter</a></li>
      </ul>
    </motion.section>
  )
}
