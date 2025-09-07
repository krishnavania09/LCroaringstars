import React, { useEffect, useState } from 'react'
import eventsData from '../data/events.json'
import { motion } from 'framer-motion'

export default function Events() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    setEvents(eventsData)
  }, [])

  return (
    <section className="events-section">
      <h2>Upcoming Events</h2>
      {events.length === 0 && <p>No upcoming events at the moment.</p>}
      <div className="events-grid">
        {events.map(({ id, title, date, location, description }) => (
          <motion.div
            key={id}
            className="event-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{title}</h3>
            <p><strong>Date:</strong> {new Date(date).toLocaleDateString()}</p>
            <p><strong>Location:</strong> {location}</p>
            <p>{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
