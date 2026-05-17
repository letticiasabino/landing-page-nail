'use client'

import { Sparkles, ArrowRight } from 'lucide-react'

export function HeroSection() {
  const whatsappLink = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#C4B5FD]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C4B5FD]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-[#8B5CF6] font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Experiência Premium em Nail Design</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-semibold leading-tight text-foreground">
              Suas unhas dizem{' '}
              <span className="text-[#8B5CF6]">muito</span>{' '}
              sobre você
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Transforme suas mãos em verdadeiras obras de arte. Unhas impecáveis que refletem sua personalidade, elegância e autoestima.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#8B5CF6] text-white rounded-full font-semibold text-lg transition-all duration-300 hover:bg-[#7c4ee0] glow-purple hover:scale-105"
              >
                Agendar Horário
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#galeria"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass rounded-full font-medium text-foreground transition-all duration-300 hover:bg-[#C4B5FD]/20"
              >
                Ver Trabalhos
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#8B5CF6]">500+</p>
                <p className="text-sm text-muted-foreground">Clientes Felizes</p>
              </div>
              <div className="w-px h-12 bg-[#D1D5DB]" />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#8B5CF6]">5.0</p>
                <p className="text-sm text-muted-foreground">Avaliação</p>
              </div>
              <div className="w-px h-12 bg-[#D1D5DB]" />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#8B5CF6]">3+</p>
                <p className="text-sm text-muted-foreground">Anos de Exp.</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 to-[#C4B5FD]/30 rounded-3xl blur-2xl transform rotate-6" />
              <div className="relative glass rounded-3xl p-3 glow-lilac">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&h=700&auto=format&fit=crop"
                  alt="Unhas elegantes com design premium"
                  className="w-full h-[500px] lg:h-[600px] object-cover rounded-2xl"
                  loading="eager"
                />
                <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#8B5CF6] rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Acabamento Perfeito</p>
                      <p className="text-sm text-muted-foreground">Materiais de alta qualidade</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
