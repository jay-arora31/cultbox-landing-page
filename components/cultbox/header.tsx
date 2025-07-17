"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ContactForm } from "./contact-form"

const PlexoraIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_101_2)">
      <path d="M5 5H8V8H5V5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M10.5 5H13.5V8H10.5V5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M16 5H19V8H16V5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M5 10.5H8V13.5H5V10.5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M10.5 10.5H13.5V13.5H10.5V10.5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M16 10.5H19V13.5H16V10.5Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M5 16H8V19H5V16Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M10.5 16H13.5V19H10.5V16Z" className="fill-orange-500" fillOpacity="1" />
      <path d="M16 16H19V19H16V16Z" className="fill-orange-500" fillOpacity="1" />
    </g>
    <defs>
      <clipPath id="clip0_101_2">
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
)

export function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 px-4 md:px-6 h-20 flex items-center justify-between bg-white/80 backdrop-blur-sm border-b border-gray-200"
    >
      <a href="#" className="flex items-center gap-2">
        <PlexoraIcon />
        <span className="text-xl font-bold tracking-tighter text-gray-900">Cultbox</span>
      </a>
      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        <a href="#features" className="hover:text-orange-500 transition-colors">
          Features
        </a>
        <a href="#workflow" className="hover:text-orange-500 transition-colors">
          Workflow
        </a>
          {/* <a href="#pricing" className="hover:text-orange-500 transition-colors">
            Pricing
          </a> */}
          {/* <a href="#faq" className="hover:text-orange-500 transition-colors">
          FAQ
        </a> */}
      </nav>
      <ContactForm 
        triggerText="Contact"
        triggerVariant="outline"
        triggerSize="sm"
      />
    </motion.header>
  )
}
