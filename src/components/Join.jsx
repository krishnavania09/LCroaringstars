import React from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'

export default function Join() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful }
  } = useForm()

  const onSubmit = (data) => {
    alert(`Thank you for joining, ${data.name}! We will contact you at ${data.email}.`)
  }

  return (
    <motion.section
      className="join-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2>Join the Leo Club</h2>
      <p>Become a part of a global network of dynamic youth dedicated to community service and leadership. Key benefits:</p>
      <ul>
        <li>Participate in meaningful community projects.</li>
        <li>Develop leadership skills through training and events.</li>
        <li>Expand your network and build lifelong friendships.</li>
        <li>Enhance your personal and professional growth.</li>
      </ul>
      {isSubmitSuccessful ? (
        <p className="submission-thankyou">Thank you for your interest! We will get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            {...register('name', { required: 'Name is required' })}
            placeholder="John Doe"
          />
          {errors.name && <p className="error-msg">{errors.name.message}</p>}

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
            })}
            placeholder="john@example.com"
          />
          {errors.email && <p className="error-msg">{errors.email.message}</p>}

          <button type="submit">Join Now</button>
        </form>
      )}
    </motion.section>
  )
}
