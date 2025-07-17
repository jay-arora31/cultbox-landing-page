"use client"

import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { XCircle, CheckCircle, Clock, Users, DollarSign, TrendingUp, Zap, BarChart3, Briefcase } from "lucide-react"

const oldWayPoints = [
  {
    icon: <Clock className="w-6 h-6 text-gray-400" />,
    title: "Manual Screening",
    text: "Takes weeks, prone to human error and fatigue.",
  },
  {
    icon: <Users className="w-6 h-6 text-gray-400" />,
    title: "Inconsistent Interviews",
    text: "Varies by interviewer, leading to unconscious bias.",
  },
  {
    icon: <DollarSign className="w-6 h-6 text-gray-400" />,
    title: "High Overhead",
    text: "Significant time and cost investment for HR teams.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-gray-400" />,
    title: "Limited Scalability",
    text: "Struggles to handle high volumes of applicants.",
  },
]

const cultboxWayPoints = [
  {
    icon: <Zap className="w-6 h-6 text-orange-500" />,
    title: "AI Screening",
    text: "From weeks to minutes, with unparalleled accuracy.",
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-orange-500" />,
    title: "Standardized Interviews",
    text: "Fair, objective, and consistent for every single candidate.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-orange-500" />,
    title: "Cost-Effective",
    text: "Drastically reduces hiring costs and time-to-fill.",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-orange-500" />,
    title: "Infinite Scalability",
    text: "Effortlessly handles thousands of applications at once.",
  },
]

export function Comparison() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const listVariants = {
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
    hidden: {},
  }

  const listItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  }

  return (
    <section id="comparison" className="py-20 md:py-28 bg-gray-50/70">
      <div className="container px-4 md:px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          ref={ref}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">Stop Hiring in the Past</h2>
          <p className="mt-4 text-lg text-gray-600">
            See how Cultbox transforms the traditional, time-consuming hiring process into a streamlined, AI-driven
            workflow.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* The Old Way */}
          <motion.div variants={cardVariants} className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="w-9 h-9 text-gray-400" />
              <h3 className="text-2xl font-bold text-gray-600">The Old Way</h3>
            </div>
            <motion.ul variants={listVariants} className="mt-6 space-y-6">
              {oldWayPoints.map((point, index) => (
                <motion.li key={index} variants={listItemVariants} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1 bg-gray-100 p-2 rounded-lg">{point.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{point.title}</h4>
                    <p className="text-gray-600">{point.text}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* The Cultbox Way */}
          <motion.div
            variants={cardVariants}
            className="p-8 rounded-2xl bg-white border-2 border-orange-400 shadow-lg relative overflow-hidden"
          >
            <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              RECOMMENDED
            </div>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-9 h-9 text-orange-500" />
              <h3 className="text-2xl font-bold text-gray-900">The Cultbox Way</h3>
            </div>
            <motion.ul variants={listVariants} className="mt-6 space-y-6">
              {cultboxWayPoints.map((point, index) => (
                <motion.li key={index} variants={listItemVariants} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1 bg-orange-100 p-2 rounded-lg">{point.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{point.title}</h4>
                    <p className="text-gray-600">{point.text}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
