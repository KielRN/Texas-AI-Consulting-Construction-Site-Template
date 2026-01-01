import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react"
import { ContactForm } from "@/components/ui/contact-form"
import { Button } from "@/components/ui/button" // Added import for Button

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Get in touch with Texas Construction Template for your next project.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-black mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <ContactInfo
                    icon={<Phone className="h-5 w-5" />}
                    title="Phone"
                    details={[
                      { label: "Phone", value: "+1 210-664-4093" },
                    ]}
                  />
                  <ContactInfo
                    icon={<Mail className="h-5 w-5" />}
                    title="Email"
                    details={[{ label: "General Inquiries", value: "contact@texasaiconsulting.com" }]}
                  />
                  <ContactInfo
                    icon={<MapPin className="h-5 w-5" />}
                    title="Address"
                    details={[{ label: "Office", value: "San Antonio, TX" }]}
                  />
                  <ContactInfo
                    icon={<Clock className="h-5 w-5" />}
                    title="Business Hours"
                    details={[
                      { label: "Monday - Friday", value: "8:00 AM - 5:00 PM" },
                      { label: "Saturday", value: "By appointment" },
                      { label: "Sunday", value: "Closed" },
                    ]}
                  />
                </div>
              </div>

              <Card className="bg-black text-white p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-accent mb-4">Get a Free Quote</h3>
                  <p className="text-white/70 mb-6">
                    We offer free estimates for all our services. Contact us today to schedule a consultation.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-accent" />
                      <a href="tel:+12106644093" className="text-white hover:text-accent">
                        +1 210-664-4093
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-accent" />
                      <a href="mailto:contact@texasaiconsulting.com" className="text-white hover:text-accent">
                        contact@texasaiconsulting.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Commented out for now, can be added later if needed
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-black">Our Location</h2>
          </div>
          <div className="h-[400px] bg-gray-300 rounded-lg flex items-center justify-center">
            <p className="text-gray-600">Map would be embedded here</p>
          </div>
        </div>
      </section>
      */}
    </div>
  )
}

function ContactInfo({
  icon,
  title,
  details,
}: {
  icon: React.ReactNode
  title: string
  details: { label: string; value: string }[]
}) {
  return (
    <div className="flex gap-4">
      <div className="bg-primary p-2 rounded-full h-fit text-white">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold text-black mb-2">{title}</h3>
        <div className="space-y-1">
          {details.map((detail, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:gap-2">
              <span className="text-black/60">{detail.label}:</span>
              <span className="font-medium">{detail.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
