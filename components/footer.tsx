import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-accent mb-4">
              <a href="https://texasaiconsulting.com/" className="hover:underline">Texas Construction Template</a>
            </h3>
            <p className="text-white/70 mb-4">You Dream It, We Build It</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-white hover:text-accent">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-white hover:text-accent">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-white hover:text-accent">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
            <div className="mt-6">
              <Image
                src="/BBB rating.png"
                alt="BBB Rating"
                width={100}
                height={60}
                className="rounded-md"
              />
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Residential Construction
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Commercial Construction
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Roofing
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Remodeling
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Landscaping
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/70 hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-0.5" />
                <div>
                  <p className="text-white">Phone: +1 210-664-4093</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
                <a href="mailto:contact@texasaiconsulting.com" className="text-white hover:text-accent">
                  contact@texasaiconsulting.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} <a href="https://texasaiconsulting.com/" className="hover:text-accent">Texas AI Consulting</a>. All rights reserved.</p>
          <span className="inline-block">
            Powered by{" "}
            <a href="https://texasaiconsulting.com/" className="font-bold hover:underline">
              <span className="text-red-500">T</span>
              <span className="text-white">e</span>
              <span className="text-blue-500">x</span>
              <span className="text-red-500">a</span>
              <span className="text-blue-500">s</span>
              <span className="text-blue-500 font-bold ml-1">AI Consulting</span> 🚀
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
