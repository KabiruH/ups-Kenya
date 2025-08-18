'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/utils'
import { DarkModeToggle } from '@/components/ui/dark-mode-toggle'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="sticky top-0 z-50 w-full bg-gray-900 text-white shadow-xl">

      {/* Main header */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-ups-green-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">UPS</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-2xl font-bold text-white">UPS Consulting</div>
              <div className="text-sm text-gray-400">Planning • GIS • Surveying</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-base font-medium transition-all duration-300 hover:text-primary relative py-2",
                  pathname === item.href
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                    : "text-gray-300 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button & Dark Mode Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="bg-gray-800 rounded-full p-1">
              <DarkModeToggle />
            </div>
            <Link
              href="/contact"
              className="bg-gradient-to-r from-primary to-ups-green-500 text-white px-6 py-3 rounded-full font-semibold hover:from-primary/90 hover:to-ups-green-500/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-3">
            <div className="bg-gray-800 rounded-full p-1">
              <DarkModeToggle />
            </div>
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-800 bg-gray-900">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <nav className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors py-2 px-4 rounded-lg",
                    pathname === item.href
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              
              <div className="pt-4 border-t border-gray-700">
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-gradient-to-r from-primary to-ups-green-500 text-white px-6 py-3 rounded-full font-semibold inline-block text-center hover:from-primary/90 hover:to-ups-green-500/90 transition-all duration-300 shadow-lg"
                >
                  Get Quote
                </Link>
              </div>
              
              {/* Mobile contact info */}
              <div className="pt-4 border-t border-gray-700 space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="text-sm">{SITE_CONFIG.links.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-sm">{SITE_CONFIG.links.phone}</span>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}