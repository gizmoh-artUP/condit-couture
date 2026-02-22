'use client'
import Link from 'next/link'
import Image from 'next/image'
import {usePathname} from 'next/navigation'
import {useState} from 'react'
import {Menu, X, Moon, Sun} from 'lucide-react'
import {useDarkMode} from '@/hooks/useDarkMode'

export default function Navigation() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const [isOpen, setIsOpen] = useState(false)
  const {isDark, toggleDarkMode, isMounted} = useDarkMode()
  
  const navItems = [
    {name: 'Home', href: `/${locale}`, path: `/${locale}`},
    {name: locale === 'de' ? 'Produkte' : 'Products', href: `/${locale}/produkte`, path: `/${locale}/produkte`},
    {name: 'Story', href: `/${locale}/story`, path: `/${locale}/story`},
    {name: locale === 'de' ? 'Kontakt' : 'Contact', href: `/${locale}/kontakt`, path: `/${locale}/kontakt`}
  ]

  const isActive = (path: string) => {
    return pathname === path || (path === `/${locale}` && pathname === `/${locale}/`)
  }

  return (
    <nav className="fixed top-0 w-full bg-white border-b border-gold-200 z-50">
      <div className="h-20 flex items-center justify-between px-8 relative">
        {/* LEFT: Navigation Menu */}
        <div className="hidden md:flex items-center gap-10 flex-1">
          {navItems.map(item => (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`text-sm font-light transition relative whitespace-nowrap ${
                isActive(item.path) 
                  ? 'text-black' 
                  : 'text-black hover:text-gold-600'
              }`}
            >
              {item.name}
              {/* Active underline */}
              {isActive(item.path) && (
                <span className="absolute -bottom-3 left-0 w-full h-0.5 bg-gold-600" />
              )}
              {!isActive(item.path) && (
                <span className="absolute -bottom-3 left-0 h-0.5 bg-gold-600 transition-all duration-300 w-0 group-hover:w-full" />
              )}
            </Link>
          ))}
        </div>
        
        {/* CENTER: Logo */}
        <Link href={`/${locale}`} className="absolute left-1/2 -translate-x-1/2 flex-shrink-0">
          <Image 
            src="https://res.cloudinary.com/dsktnxayr/image/upload/v1771759942/logo_cc_black_wntjdr.png"
            alt="Condit Couture"
            width={140}
            height={50}
            className="h-12 w-auto"
            priority
          />
        </Link>
        
        {/* RIGHT: Dark Mode Toggle + Language */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-end">
          {/* Dark Mode Toggle */}
          {isMounted && (
            <button
              onClick={toggleDarkMode}
              className="p-2 text-black hover:text-gold-600 transition"
              title={isDark ? 'Light Mode' : 'Dark Mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          
          {/* Language Selector */}
          <div className="flex items-center gap-6 border-l border-gray-300 pl-8">
            <Link 
              href={pathname.replace(`/${locale}`, '/de')} 
              className={`text-sm font-mono tracking-wider transition relative ${
                locale === 'de' 
                  ? 'text-gold-600 font-bold' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              DE
              {locale === 'de' && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold-600" />}
            </Link>
            
            <div className="w-0.5 h-5 bg-gray-400" />
            
            <Link 
              href={pathname.replace(`/${locale}`, '/en')} 
              className={`text-sm font-mono tracking-wider transition relative ${
                locale === 'en' 
                  ? 'text-gold-600 font-bold' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              EN
              {locale === 'en' && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold-600" />}
            </Link>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 ml-auto text-black">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gold-200 py-4 px-4 space-y-2">
          {navItems.map(item => (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`block px-4 py-2 rounded transition text-sm ${
                isActive(item.path)
                  ? 'bg-gold-50 text-gold-600 font-medium'
                  : 'hover:bg-gold-50 text-black'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Mobile Dark Mode Toggle */}
          <div className="px-4 py-4 border-t-2 border-gray-300 mt-2">
            {isMounted && (
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-2 text-sm text-black hover:text-gold-600 w-full p-2"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </button>
            )}
          </div>
          
          <div className="px-4 py-4 border-t-2 border-gray-300 flex gap-6">
            <Link 
              href={pathname.replace(`/${locale}`, '/de')} 
              className={`text-sm font-mono ${locale === 'de' ? 'text-gold-600 font-bold' : 'text-gray-600'}`}
            >
              DE
            </Link>
            <div className="w-0.5 h-5 bg-gray-400" />
            <Link 
              href={pathname.replace(`/${locale}`, '/en')} 
              className={`text-sm font-mono ${locale === 'en' ? 'text-gold-600 font-bold' : 'text-gray-600'}`}
            >
              EN
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
