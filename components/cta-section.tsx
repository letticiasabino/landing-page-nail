'use client'

import { ArrowRight, Sparkles, Clock, MapPin } from 'lucide-react'

export function CTASection() {
  const whatsappLink = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."

  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C4B5FD]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#8B5CF6]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 md:p-12 lg:p-16 rounded-3xl overflow-hidden">
            {/* Glass background */}
            <div className="absolute inset-0 glass-dark rounded-3xl" />
            
            {/* Content */}
            <div className="relative z-10 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#8B5CF6]/20 rounded-full text-sm text-[#8B5CF6] font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Agende Agora
              </span>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6 text-balance">
                Pronta para ter as{' '}
                <span className="text-[#8B5CF6]">unhas dos sonhos</span>?
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Não deixe para depois o cuidado que você merece agora. Agende seu horário e venha viver uma experiência única de beleza e autocuidado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#8B5CF6] text-white rounded-full font-semibold text-lg transition-all duration-300 hover:bg-[#7c4ee0] glow-purple hover:scale-105"
                >
                  Falar no WhatsApp
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Resposta em até 1 hora</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Atendimento com hora marcada</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
