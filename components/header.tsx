'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const whatsappLink = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass py-3 shadow-lg' : 'py-5'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#8B5CF6]" />
            <span className="text-xl font-serif font-semibold text-foreground">
              Studio <span className="text-[#8B5CF6]">Nails</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#galeria" className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium">
              Galeria
            </a>
            <a href="#" className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium">
              Serviços
            </a>
            <a href="#" className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium">
              Sobre
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-[#8B5CF6] text-white rounded-full font-medium transition-all duration-300 hover:bg-[#7c4ee0] hover:scale-105"
            >
              Agendar
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#C4B5FD]/20 text-[#8B5CF6]"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a
              href="#galeria"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium py-2"
            >
              Galeria
            </a>
            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium py-2"
            >
              Serviços
            </a>
            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-[#8B5CF6] transition-colors font-medium py-2"
            >
              Sobre
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-6 py-3 bg-[#8B5CF6] text-white rounded-full font-medium text-center transition-all duration-300 hover:bg-[#7c4ee0]"
            >
              Agendar Horário
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
