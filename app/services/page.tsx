import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Hammer, Home, Shovel, Wrench, Ruler, Warehouse, Paintbrush, Waves } from "lucide-react"
import Image from "next/image"

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Texas Construction Template offers a comprehensive range of construction services for both
            residential and commercial projects.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ServiceDetail
              icon={<Home className="h-8 w-8 text-white" />}
              title="Residential Construction"
              description="We build custom homes tailored to your specific needs and preferences. From initial design to final touches, we handle every aspect of the construction process."
              image="/Raul-pool-portfolio3-cropped.jpg"
            />

            <ServiceDetail
              icon={<Building2 className="h-8 w-8 text-white" />}
              title="Commercial Construction"
              description="Our commercial construction services include office buildings, retail spaces, restaurants, and more. We understand the unique requirements of commercial projects."
              image="/commercial-construction2SMALL.jpg"
            />

            <ServiceDetail
              icon={<Wrench className="h-8 w-8 text-white" />}
              title="Roofing"
              description="We provide complete roofing services including installation, repair, and replacement for both residential and commercial properties."
              image="/a-roofer-nailing-shingles-with-air-gun-replacing-SMALL.jpg"
            />

            <ServiceDetail
              icon={<Hammer className="h-8 w-8 text-white" />}
              title="Remodeling"
              description="Transform your existing space with our remodeling services. We specialize in kitchen and bathroom renovations, basement finishing, and whole-house remodels."
              image="/remodeling-shot-of-building-plans-and-equipment-on-a-table-in-2025-04-06-09-12-45-utc.jpg"
            />

            <ServiceDetail
              icon={<Shovel className="h-8 w-8 text-white" />}
              title="Landscaping"
              description="Enhance your property's exterior with our professional landscaping services. We create beautiful outdoor living spaces, install hardscaping features, and design custom landscapes."
              image="/gardener-tending-to-a-landscaped-garden-with-fresh-2025-03-16-20-31-20-utc.jpg"
            />

            <ServiceDetail
              icon={<Ruler className="h-8 w-8 text-white" />}
              title="Custom Carpentry"
              description="Our skilled carpenters create custom woodwork, cabinetry, built-ins, and architectural details that add character and functionality to your space."
              image="/remodeling-beautiful-pleasant-interior-of-a-colonial-home-in-2025-02-09-16-01-14-utc.jpg"
            />

            <ServiceDetail
              icon={<Warehouse className="h-8 w-8 text-white" />}
              title="Additions"
              description="Expand your living or working space with our room addition services. We seamlessly integrate new structures with your existing building."
              image="/Outdoor-modern-outdoor-kitchen-and-dining-area-2025-02-10-06-40-46-utc.jpg"
            />

            <ServiceDetail
              icon={<Paintbrush className="h-8 w-8 text-white" />}
              title="Interior & Exterior Finishing"
              description="Complete your project with our professional finishing services, including painting, flooring, trim work, and exterior siding."
              image="/concrete-construction-worker-using-trowel-on-wet-cement-for-2024-09-11-09-15-56-utc.jpg"
            />

            <ServiceDetail
              icon={<Waves className="h-8 w-8 text-white" />}
              title="Pool Construction & Maintenance"
              description="We design and build custom pools for residential and commercial properties. Our services include new pool construction, renovation, maintenance, and repair to create your perfect aquatic retreat."
              image="/Raul-pool-portfolio2-cropped.jpg"
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-accent mb-4">Our Process</h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              We follow a structured approach to ensure your project is completed to the highest standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProcessCard
              number="01"
              title="Consultation"
              description="We meet to discuss your vision, requirements, and budget for the project."
            />
            <ProcessCard
              number="02"
              title="Design & Planning"
              description="Our team develops detailed plans and specifications for your approval."
            />
            <ProcessCard
              number="03"
              title="Construction"
              description="We execute the project with skilled craftsmanship and quality materials."
            />
            <ProcessCard
              number="04"
              title="Completion"
              description="Final inspections and walkthrough to ensure your complete satisfaction."
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceDetail({
  icon,
  title,
  description,
  image,
}: {
  icon: React.ReactNode
  title: string
  description: string
  image: string
}) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-[200px]">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-full">{icon}</div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}

function ProcessCard({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="bg-black border border-gray-800 rounded-lg p-6 relative">
      <div className="text-accent text-5xl font-bold opacity-20 absolute top-4 right-4">{number}</div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  )
}
