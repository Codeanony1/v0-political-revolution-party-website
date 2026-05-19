'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#agenda', label: 'Our Agenda' },
  { href: '#agenda-explained', label: 'Agenda Explained' },
  { href: '#add-agenda', label: 'Add Your Agenda' },
  { href: '#join', label: 'Join PRP' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prefetch admin login page on component mount
  useEffect(() => {
    router.prefetch('/auth/login')
  }, [router])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-prp-navy/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/prp-logo.png"
              alt="PRP Logo"
              width={48}
              height={48}
              className="w-10 h-10 md:w-12 md:h-12"
            />
            <div className="hidden sm:block">
              <span className={cn(
                'font-bold text-lg transition-colors',
                isScrolled ? 'text-prp-white' : 'text-prp-navy'
              )}>
                PRP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isScrolled
                    ? 'text-prp-white/80 hover:text-prp-white hover:bg-prp-white/10'
                    : 'text-prp-navy/80 hover:text-prp-navy hover:bg-prp-navy/10'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Admin Link & CTA Button */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/auth/login')}
              className={cn(
                'text-xs font-medium transition-colors',
                isScrolled
                  ? 'text-prp-white/60 hover:text-prp-white hover:bg-prp-white/10'
                  : 'text-prp-navy/60 hover:text-prp-navy hover:bg-prp-navy/10'
              )}
            >
              Admin
            </Button>
            <Button
              asChild
              className={cn(
                'font-semibold transition-all',
                isScrolled
                  ? 'bg-prp-gold text-prp-navy hover:bg-prp-gold/90'
                  : 'bg-prp-red text-prp-white hover:bg-prp-red/90'
              )}
            >
              <Link href="#join">Join the Revolution</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              'lg:hidden p-2 rounded-md transition-colors',
              isScrolled
                ? 'text-prp-white hover:bg-prp-white/10'
                : 'text-prp-navy hover:bg-prp-navy/10'
            )}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-prp-navy border-t border-prp-white/10"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-prp-white/80 hover:text-prp-white hover:bg-prp-white/10 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  router.push('/auth/login')
                }}
                className="mt-2 text-prp-white/60 hover:text-prp-white hover:bg-prp-white/10 justify-start"
              >
                Admin Login
              </Button>
              <Button
                asChild
                className="mt-2 bg-prp-gold text-prp-navy hover:bg-prp-gold/90 font-semibold"
              >
                <Link href="#join" onClick={() => setIsMobileMenuOpen(false)}>
                  Join the Revolution
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
