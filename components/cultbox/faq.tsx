"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"

const faqs = [
  {
    question: "Who is Cultbox for?",
    answer:
      "Cultbox is designed for HR teams and recruiters at startups, mid-size companies, and large enterprises. It's also ideal for hiring platforms looking to integrate AI-powered screening solutions into their own products.",
  },
  {
    question: "How does Cultbox ensure data security and compliance?",
    answer:
      "We take security seriously. All candidate data is encrypted at rest and in transit. Voice recordings are stored securely with strict access controls, and our platform is fully compliant with GDPR for data collection and storage.",
  },
  {
    question: "Can I integrate Cultbox with my existing Applicant Tracking System (ATS)?",
    answer:
      "Yes, Cultbox offers seamless integration with popular ATS platforms such as Greenhouse and Workable. This allows for smooth import of candidate data and a unified workflow.",
  },
  {
    question: "What is the main difference between the 'Full Process' and 'Resume-Only' workflows?",
    answer:
      "The 'Full Process' workflow is a comprehensive solution that includes AI-powered resume screening and automated voice interviews for in-depth candidate evaluation. The 'Resume-Only Filtering' workflow is designed for quick initial screening based solely on resume analysis, making it suitable for high-volume applications.",
  },
]

export function Faq() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const animationVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <motion.section
      id="faq"
      className="py-20 md:py-28 bg-gray-50"
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={animationVariants}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-600">Find answers to common questions about Cultbox.</p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-gray-200">
                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline text-gray-800">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </motion.section>
  )
}
