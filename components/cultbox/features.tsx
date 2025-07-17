"use client"

import { UploadCloud, Bot, BarChart3, SlidersHorizontal, Award, Share2 } from "lucide-react"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"

const featuresList = [
  {
    icon: <UploadCloud className="w-7 h-7 text-orange-500" />,
    title: "Bulk Resume Upload",
    description: "Effortlessly upload and parse hundreds of resumes at once, structuring candidate data automatically.",
  },
  {
    icon: <Bot className="w-7 h-7 text-orange-500" />,
    title: "AI-driven Job Matching",
    description:
      "Our AI intelligently matches resumes to job descriptions, ensuring the most relevant candidates are surfaced.",
  },
  {
    icon: <BarChart3 className="w-7 h-7 text-orange-500" />,
    title: "Automated Voice Interviews",
    description: "Conduct consistent, unbiased interviews at scale with our intelligent AI voice agents.",
  },
  {
    icon: <SlidersHorizontal className="w-7 h-7 text-orange-500" />,
    title: "Customizable Scoring",
    description:
      "Define your own evaluation criteria to create a scoring framework that aligns with your hiring needs.",
  },
  {
    icon: <Award className="w-7 h-7 text-orange-500" />,
    title: "Comprehensive Ranking",
    description:
      "Receive a final, ranked shortlist of candidates based on a holistic analysis of their resume and interview performance.",
  },
  {
    icon: <Share2 className="w-7 h-7 text-orange-500" />,
    title: "Seamless ATS Integration",
    description: "Integrate with platforms like Greenhouse and Workable for a smooth, uninterrupted workflow.",
  },
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="features" className="py-20 md:py-28" ref={ref}>
      <div className="container px-4 md:px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">
            Streamline Your Entire Hiring Funnel
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From initial screening to final ranking, Cultbox provides the tools you need to hire smarter, not harder.
          </p>
        </motion.div>
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-3 bg-orange-100 rounded-lg inline-block mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
