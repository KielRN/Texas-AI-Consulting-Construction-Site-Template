import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Texas Construction Template",
  description: "Specializing in using AI tools to improve google ranking, AI voice agents for call handling, and AI automations for business efficiency.",
  authors: [{ name: 'Eliud "Elliott" Lamboy' }],
  icons: {
    icon: '/Texas Construction Template 50x50 favicon.png',
    apple: '/Texas Construction Template 50x50 favicon.png'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    if (registrations.length > 0) {
                       console.log('[SW-Fix] Found ' + registrations.length + ' service worker(s). Unregistering...');
                       for(let registration of registrations) {
                         registration.unregister();
                       }
                    }
                  });
                }
              `
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}

