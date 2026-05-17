'use client'

import { Instagram, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="py-12 bg-[#1f1f1f] text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-semibold mb-2">
              Studio <span className="text-[#C4B5FD]">Nails</span>
            </h3>
            <p className="text-white/60 text-sm">
              Transformando unhas em obras de arte
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8B5CF6] transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:contato@studionails.com"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8B5CF6] transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Studio Nails. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
