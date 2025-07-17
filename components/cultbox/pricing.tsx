"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"

const fullProcessFeatures = [
  "AI-powered candidate screening",
  "Automated voice interviews",
  "Advanced candidate ranking",
  "Detailed analytics and insights",
]

const resumeOnlyFeatures = [
  "Fast resume analysis",
  "Automated filtering",
  "Quick candidate shortlisting",
  "Export filtered results",
]

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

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
    <section id="pricing" className="py-20 md:py-28" ref={ref}>
      <div className="container px-4 md:px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">
            Transparent Pricing for Every Team
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Choose the plan that fits your hiring volume and depth of evaluation.
          </p>
        </motion.div>
        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            variants={itemVariants}
            className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col"
          >
            <h3 className="text-2xl font-bold text-gray-900">Full Process</h3>
            <p className="mt-2 text-orange-500 font-semibold">Pay-per-interview</p>
            <p className="mt-4 text-gray-600 flex-grow">
              Credit-based pricing for our comprehensive AI-powered recruitment workflow with interviews.
            </p>
            <ul className="mt-6 space-y-3">
              {fullProcessFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              className="w-full mt-8 bg-orange-500 text-white hover:bg-orange-600 rounded-full font-semibold"
            >
              Get Started
            </Button>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col"
          >
            <h3 className="text-2xl font-bold text-gray-900">Resume-Only Filtering</h3>
            <p className="mt-2 text-orange-500 font-semibold">Subscription-based</p>
            <p className="mt-4 text-gray-600 flex-grow">
              Ideal for quick initial screening and bulk candidate processing. Based on resume volume.
            </p>
            <ul className="mt-6 space-y-3">
              {resumeOnlyFeatures.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              variant="outline"
              className="w-full mt-8 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-full font-semibold"
            >
              Contact Support
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
