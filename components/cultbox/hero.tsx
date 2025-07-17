"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ContactForm } from "./contact-form"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <motion.section
      className="relative py-24 md:py-40 text-center"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container px-4 md:px-6 z-10 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={itemVariants}
            className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
          >
            AI-Powered Recruitment Platform
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-gray-900 to-gray-700"
          >
            The Future of Hiring is Here.
          </motion.h1>
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter text-gray-900 mt-2"
          >
            Automate Screening with AI.
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
            Cultbox streamlines recruitment with intelligent voice agents and automated evaluation, saving you time and
            eliminating bias.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-10 flex justify-center gap-4 flex-wrap">
            <ContactForm 
              triggerText="Get Started"
              triggerVariant="default"
              triggerSize="lg"
            />
            <ContactForm 
              triggerText="Request a Demo"
              triggerVariant="outline"
              triggerSize="lg"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
