'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Header as CarbonHeader, HeaderName, HeaderNavigation, HeaderMenuItem, HeaderGlobalBar, Button } from '@carbon/react'
import { Menu, Close } from '@carbon/icons-react'

const navItems = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.pushState(null, '', '/')
  }

  return (
    <>
      <CarbonHeader aria-label="Sagent">
        <HeaderName href="/" onClick={handleLogoClick} prefix="">
          Sagent
        </HeaderName>
        <HeaderNavigation aria-label="Sagent navigation" className="hidden md:flex">
          {navItems.map((item) => (
            <HeaderMenuItem href={item.href} key={item.href}>
              {item.label}
            </HeaderMenuItem>
          ))}
        </HeaderNavigation>
        <HeaderGlobalBar>
          <Button
            hasIconOnly
            kind="ghost"
            size="lg"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <Close /> : <Menu />}
          </Button>
        </HeaderGlobalBar>
      </CarbonHeader>
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white border-b border-gray-200 p-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-gray-900 hover:text-blue-600 font-medium text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  )
}
