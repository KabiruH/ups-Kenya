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
    <header className="sticky top-0 z-50 w-full bg-black dark:bg-gray-900 text-white shadow-2xl border-b-2 border-white/10 dark:border-gray-700">

      {/* Main header */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="h-12 w-12 rounded-xl bg-white dark:bg-gradient-to-br dark:from-black dark:to-gray-800 flex items-center justify-center shadow-lg border-2 border-transparent group-hover:border-gray-300 dark:group-hover:border-white/30 transition-all">
              <span className="text-black dark:text-white font-bold text-xl">UPS</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-2xl font-bold text-white border-b border-transparent group-hover:border-white/30 transition-all pb-1">UPS Consulting</div>
              <div className="text-sm text-gray-400 dark:text-gray-400">Planning • GIS • Surveying</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-base font-medium transition-all duration-300 relative py-2 px-3 rounded-lg border-2 border-transparent",
                  pathname === item.href
                    ? "text-white dark:text-white bg-white/10 dark:bg-gray-800 border-white/30 dark:border-gray-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white dark:after:bg-white after:rounded-full"
                    : "text-gray-300 dark:text-gray-300 hover:text-white dark:hover:text-white hover:bg-white/5 dark:hover:bg-gray-800/50 hover:border-white/20 dark:hover:border-gray-600"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button & Dark Mode Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="bg-white/10 dark:bg-gray-800 rounded-full p-1 border border-white/20 dark:border-gray-700">
              <DarkModeToggle />
            </div>
            <Link
              href="/contact"
              className="bg-white dark:bg-gradient-to-r dark:from-black dark:to-gray-800 text-black dark:text-white px-6 py-3 rounded-full font-semibold border-2 border-transparent hover:border-gray-300 dark:hover:border-white/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-3">
            <div className="bg-white/10 dark:bg-gray-800 rounded-full p-1 border border-white/20 dark:border-gray-700">
              <DarkModeToggle />
            </div>
            <button
              onClick={toggleMenu}
              className="p-2 rounded-lg hover:bg-white/10 dark:hover:bg-gray-800 transition-colors border-2 border-transparent hover:border-white/20 dark:hover:border-gray-600"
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
        <div className="lg:hidden border-t-2 border-white/20 dark:border-gray-700 bg-black dark:bg-gray-900">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <nav className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors py-2 px-4 rounded-lg border-2",
                    pathname === item.href
                      ? "text-white dark:text-white bg-white/10 dark:bg-gray-800 font-semibold border-white/30 dark:border-gray-600"
                      : "text-gray-300 dark:text-gray-300 hover:text-white dark:hover:text-white hover:bg-white/5 dark:hover:bg-gray-800 border-transparent hover:border-white/20 dark:hover:border-gray-600"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              
              <div className="pt-4 border-t-2 border-white/20 dark:border-gray-700">
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-white dark:bg-gradient-to-r dark:from-black dark:to-gray-800 text-black dark:text-white px-6 py-3 rounded-full font-semibold inline-block text-center border-2 border-transparent hover:border-gray-300 dark:hover:border-white/30 transition-all duration-300 shadow-lg"
                >
                  Get Quote
                </Link>
              </div>
              
              {/* Mobile contact info */}
              <div className="pt-4 border-t-2 border-white/20 dark:border-gray-700 space-y-3">
                <div className="flex items-center gap-3 text-gray-300 dark:text-gray-300 p-3 rounded-lg border border-white/10 dark:border-gray-700 hover:bg-white/5 dark:hover:bg-gray-800/50 transition-all">
                  <Mail className="h-5 w-5 text-white dark:text-white" />
                  <span className="text-sm">{SITE_CONFIG.links.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 dark:text-gray-300 p-3 rounded-lg border border-white/10 dark:border-gray-700 hover:bg-white/5 dark:hover:bg-gray-800/50 transition-all">
                  <Phone className="h-5 w-5 text-white dark:text-white" />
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