'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  Button,
  Popover,
  PopoverTrigger,
  PopoverSurface,
  makeStyles,
  mergeClasses,
  tokens,
} from '@fluentui/react-components'
import {
  Navigation20Regular as NavigationIcon,
  Dismiss20Regular as CloseIcon,
} from '@fluentui/react-icons'

const useStyles = makeStyles({
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    display: 'flex',
    height: '84px',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--background)',
    backdropFilter: 'blur(8px)',
    paddingLeft: tokens.spacingHorizontalL,
    paddingRight: tokens.spacingHorizontalL,
  },
  headerNav: {
    position: 'relative',
    zIndex: 30,
    display: 'flex',
    height: '48px',
    width: '100%',
    maxWidth: '700px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: tokens.borderRadiusCircular,
    backgroundColor: 'var(--background)',
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,
    boxShadow: `0px 0px 0px 2px white`,
  },
  logo: {
    textDecoration: 'none',
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    ':hover': {
      color: tokens.colorBrandForeground1,
    },
  },
  navContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    marginLeft: tokens.spacingHorizontalM,
  },
  navLink: {
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: tokens.fontWeightMedium,
    color: tokens.colorNeutralForeground2,
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    ':hover': {
      color: tokens.colorBrandForeground1,
    },
  },
  mobileMenu: {
    display: 'none',
    '@media (max-width: 640px)': {
      display: 'flex',
    },
  },
  desktopNav: {
    display: 'flex',
    '@media (max-width: 640px)': {
      display: 'none',
    },
  },
  spacer: {
    height: '84px',
    flexShrink: 0,
  },
})

const navItems = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const styles = useStyles()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.pushState(null, '', '/')
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerNav}>
          <div style={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
            <Link href="/" onClick={handleLogoClick} className={styles.logo}>
              Sagent
            </Link>
            <nav
              className={mergeClasses(styles.navContainer, styles.desktopNav)}
              aria-label="Main navigation"
            >
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile menu */}
          <Popover open={menuOpen} onOpenChange={(e, data) => setMenuOpen(data.open)}>
            <PopoverTrigger disableButtonEnhancement>
              <Button
                appearance="subtle"
                icon={<NavigationIcon />}
                className={styles.mobileMenu}
                aria-label="Open menu"
              />
            </PopoverTrigger>
            <PopoverSurface>
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={styles.navLink}
                    onClick={() => setMenuOpen(false)}
                    style={{ display: 'block', padding: '8px' }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </PopoverSurface>
          </Popover>
        </div>
      </header>
      <div className={styles.spacer} aria-hidden />
    </>
  )
}
