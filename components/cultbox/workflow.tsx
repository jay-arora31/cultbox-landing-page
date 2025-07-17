"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Bot, FileText, Users, Phone, BarChart, Filter } from "lucide-react"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"

const fullProcessSteps = [
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Job Setup",
    description: "Input job title, description, and required skills.",
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI Configuration",
    description: "Configure interview questions and evaluation criteria.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Resume Import",
    description: "Upload resumes or integrate with your ATS.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Candidate Selection",
    description: "Let AI recommend candidates or set your own limits.",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "AI Voice Interview",
    description: "AI agents conduct automated voice interviews.",
  },
  {
    icon: <BarChart className="w-6 h-6" />,
    title: "Evaluation & Ranking",
    description: "Receive a ranked shortlist with detailed insights.",
  },
]

const resumeOnlySteps = [
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Job Setup",
    description: "Input job title, description, and required skills.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Candidate Data",
    description: "Upload resumes or integrate with your ATS.",
  },
  {
    icon: <Filter className="w-6 h-6" />,
    title: "AI Filtering",
    description: "AI filters candidates based on resume alignment.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Shortlist Generation",
    description: "Get a shortlist of filtered candidates for review.",
  },
]

export function Workflow() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const animationVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <motion.section
      id="workflow"
      className="py-20 md:py-28 bg-gray-50"
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={animationVariants}
    >
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900">
            Flexible Workflows for Any Hiring Need
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Whether you need a comprehensive evaluation or a quick screening, Cultbox adapts to your process.
          </p>
        </div>
        <Tabs defaultValue="full-process" className="mt-12 max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 bg-gray-200 h-14 p-1.5 rounded-xl">
            <TabsTrigger
              value="full-process"
              className="text-base data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm rounded-lg text-gray-600"
            >
              Full Process
            </TabsTrigger>
            <TabsTrigger
              value="resume-only"
              className="text-base data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm rounded-lg text-gray-600"
            >
              Resume-Only Filtering
            </TabsTrigger>
          </TabsList>
          <TabsContent value="full-process" className="mt-8">
            <Card className="bg-transparent border-none">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-900">Full Process Workflow</CardTitle>
                <p className="text-orange-500 font-semibold">Recommended | AI-Powered Recruitment</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {fullProcessSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="resume-only" className="mt-8">
            <Card className="bg-transparent border-none">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-900">Resume-Only Filtering</CardTitle>
                <p className="text-orange-500 font-semibold">Quick Screening</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {resumeOnlySteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                        {step.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </motion.section>
  )
}
