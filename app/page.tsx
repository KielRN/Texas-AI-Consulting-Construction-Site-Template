import type React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Home, Building2, Hammer, Shovel } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto pl-8 pr-4 md:pl-12 md:pr-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <h1 className="relative">
                  <span className="block text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-2">
                    <span className="relative inline-block">
                      Texas Construction
                      <span className="absolute -bottom-2 left-0 w-full h-2 bg-accent transform skew-x-12"></span>
                    </span>
                  </span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white">
                    <span>Template</span>{" "}
                    <span className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight relative inline-block">
                      AI
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white/30"></span>
                    </span>
                  </span>
                  <span className="block mt-1 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                    Custom Homes and <span className="relative inline-block px-1">
                      <span className="relative z-10 text-primary-foreground">Pools</span>
                      <span className="absolute -bottom-1 -left-1 -right-1 top-1/2 h-[55%] bg-accent -rotate-1 -z-0 shadow-sm"></span>
                    </span>
                  </span>
                </h1>
                <Image
                  src="/Veteran owned badge.png"
                  alt="Veteran Owned Business"
                  width={80}
                  height={80}
                  className="hidden md:block"
                />
              </div>
              <p className="text-xl md:text-2xl font-semibold text-white relative inline-block">
                <span className="relative">
                  You Dream It,
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white/40"></span>
                </span>
                <span className="italic pl-1 relative">
                  We <span className="text-2xl md:text-3xl font-black">Build</span> It
                  <span className="absolute -rotate-3 -right-1 -top-1 text-xs">®</span>
                </span>
              </p>
              <div className="flex items-center gap-2 md:gap-4">
                <Image
                  src="/Veteran owned badge.png"
                  alt="Veteran Owned Business"
                  width={60}
                  height={60}
                  className="md:hidden"
                />
                <div>
                  <p className="text-lg font-semibold text-white">Veteran Owned/Family Owned</p>
                  <p className="text-lg font-semibold text-white">Financing Available!</p>
                </div>
              </div>
              <p className="text-lg text-white/80 max-w-[600px]">
                Professional construction services for Pools and Concrete projects. From roofing to remodeling,
                we bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-primary text-white hover:bg-primary/90">
                    Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button className="bg-white text-secondary hover:bg-white/90 font-semibold">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/Home-pool-Raul-portfolio1-png.png"
                alt="Custom built pool"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto pl-8 pr-4 md:pl-12 md:pr-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-black">Our Services</h2>
            <p className="text-lg text-black/70 mt-2">Comprehensive construction solutions for all your needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<Home className="h-10 w-10" />}
              title="Pools"
              description="Custom pool design, installation, and renovation services."
            />
            <ServiceCard
              icon={<Building2 className="h-10 w-10" />}
              title="Concrete"
              description="Driveways, patios, foundations, and decorative concrete solutions."
            />
            <ServiceCard
              icon={<Hammer className="h-10 w-10" />}
              title="Remodeling"
              description="Kitchen, bathroom, and whole-house remodeling services."
            />
            <ServiceCard
              icon={<Shovel className="h-10 w-10" />}
              title="Landscaping"
              description="Outdoor living spaces, hardscaping, and landscape design."
            />
          </div>
          <div className="text-center mt-10">
            <Link href="/services">
              <Button className="bg-primary text-white hover:bg-primary/90">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto pl-8 pr-4 md:pl-12 md:pr-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-accent">Why Choose Us</h2>
            <p className="text-lg text-white/70 mt-2">What sets Texas Construction Template apart</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              title="Quality Craftsmanship"
              description="We take pride in our attention to detail and superior workmanship on every project."
            />
            <FeatureCard
              title="Experienced Team"
              description="Our skilled professionals have years of experience in all aspects of construction."
            />
            <FeatureCard
              title="Customer Satisfaction"
              description="We work closely with clients to ensure their vision becomes reality."
            />
            <FeatureCard
              title="Timely Completion"
              description="We understand the importance of completing projects on schedule."
            />
            <FeatureCard
              title="Competitive Pricing"
              description="Quality construction services at fair and transparent prices."
            />
            <FeatureCard
              title="Licensed & Insured"
              description="Full peace of mind with our comprehensive insurance coverage."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto pl-8 pr-4 md:pl-12 md:pr-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your construction needs and get a free estimate. Let us help bring your vision
            to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button className="bg-primary text-white hover:bg-primary/90">Contact Us Today</Button>
            </Link>
            <Link href="tel:+12106644093">
              <Button className="bg-white text-secondary hover:bg-white/90 font-semibold">
                Call +1 210-664-4093
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="text-white bg-primary p-3 rounded-full w-fit mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-black mb-2">{title}</h3>
      <p className="text-black/70">{description}</p>
    </div>
  )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-black border border-gray-800 rounded-lg p-6">
      <div className="flex items-start gap-4">
        <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-white/70">{description}</p>
        </div>
      </div>
    </div>
  )
}
