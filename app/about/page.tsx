import type React from "react"
import { Button } from "@/components/ui/button"
import { TrendingUp, Phone, Zap, ArrowRight, Bot, Workflow } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Revolutionize Your Business with AI</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Texas AI Consulting specializes in cutting-edge AI solutions to dominate Google rankings, automate communications, and streamline operations.
          </p>
        </div>
      </section>

      {/* Google Ranking Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary p-3 rounded-full text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-black">Dominate Google Rankings</h2>
              </div>
              <p className="text-lg text-black/70 leading-relaxed">
                We specialize in using advanced AI tools to significantly improve how you are ranked on Google. Stop guessing and start ranking. Our AI-driven strategies ensure your business appears exactly where your customers are looking, driving organic traffic and real leads.
              </p>
              <Link href="https://texasaiconsulting.com/">
                <Button className="bg-primary text-white hover:bg-primary/90 mt-4">
                  Boost Your Ranking <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2 relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden border-2 border-accent shadow-xl bg-black/5">
              <Image
                src="/about-ranking.png"
                alt="AI Google Ranking"
                fill
                className="object-contain p-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Voice Agents Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden border-2 border-accent shadow-xl bg-white/5">
              <Image
                src="/about-voice.png"
                alt="AI Voice Agents"
                fill
                className="object-contain sm:object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-accent p-3 rounded-full text-black">
                  <Phone className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-accent">Never Miss a Call</h2>
              </div>
              <p className="text-lg text-white/80 leading-relaxed">
                Use AI voice agents to make sure you never miss a call. Our intelligent agents handle inquiries 24/7, qualify leads, and schedule appointments, ensuring you capture every opportunity even when you're busy or sleeping.
              </p>
              <Link href="https://texasaiconsulting.com/">
                <Button className="bg-accent text-black hover:bg-accent/90 mt-4">
                  Get AI Voice Agents <Bot className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Automations Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary p-3 rounded-full text-white">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold text-black">Efficient Automations</h2>
              </div>
              <p className="text-lg text-black/70 leading-relaxed">
                We use AI automations that help you save time and really motivate clients to pay you for your jobs. From automated follow-ups to invoicing and payment collection, we streamline your operations so you can focus on growing your revenue.
              </p>
              <Link href="https://texasaiconsulting.com/">
                <Button className="bg-primary text-white hover:bg-primary/90 mt-4">
                  Automate Your Workflow <Workflow className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2 relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden border-2 border-accent shadow-xl">
              <Image
                src="/about-automation.jpg"
                alt="AI Automation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join the AI revolution with Texas AI Consulting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="https://texasaiconsulting.com/">
              <Button className="bg-primary text-white hover:bg-primary/90 text-lg px-8 py-6 h-auto">
                Visit Texas AI Consulting
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 h-auto">
                Contact Us Locally
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
