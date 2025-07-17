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

export function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 bg-gray-50">
      <div className="container px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <a href="#" className="flex items-center gap-2">
            <PlexoraIcon />
            <span className="text-xl font-bold tracking-tighter text-gray-900">Cultbox</span>
          </a>
          <p className="text-gray-600 text-sm">AI-Powered Recruitment Platform</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-gray-800">Product</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#features" className="text-gray-600 hover:text-orange-500">
                Features
              </a>
            </li>
            <li>
              <a href="#workflow" className="text-gray-600 hover:text-orange-500">
                Workflow
              </a>
            </li>
            {/* <li>
              <a href="#pricing" className="text-gray-600 hover:text-orange-500">
                Pricing
              </a>
            </li> */}
          </ul>
        </div>
        {/* <div>
          <h4 className="font-semibold mb-4 text-gray-800">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-gray-800">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-orange-500">
                Terms of Service
              </a>
            </li>
          </ul>
        </div> */}
      </div>
      <div className="container px-4 md:px-6 mt-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Cultbox. All rights reserved.
      </div>
    </footer>
  )
}
