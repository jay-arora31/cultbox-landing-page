"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { ContactForm } from "./contact-form"

export function Cta() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const animationVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  }

  return (
    <section className="py-20 md:py-28">
      <div className="container px-4 md:px-6">
        <motion.div
          className="relative p-10 md:p-16 rounded-3xl overflow-hidden bg-gray-100 border border-gray-200"
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={animationVariants}
        >
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">
              Ready to Revolutionize Your Hiring?
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Join the companies building their teams faster and smarter with Cultbox. Reduce time-to-hire and discover
              top talent with the power of AI.
            </p>
            <div className="mt-8">
            <ContactForm 
              triggerText="Request a Demo"
              triggerVariant="default"
              triggerSize="lg"
            />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
