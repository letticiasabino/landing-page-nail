'use client'

import { Sparkles, Heart, Shield, Clock, Gem, Brush } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Atendimento Personalizado',
    description: 'Cada cliente é única. Criamos designs exclusivos que combinam com sua personalidade.',
  },
  {
    icon: Gem,
    title: 'Materiais Premium',
    description: 'Utilizamos apenas produtos de alta qualidade, garantindo durabilidade e brilho.',
  },
  {
    icon: Shield,
    title: 'Higiene Impecável',
    description: 'Ambiente esterilizado e materiais descartáveis para sua total segurança.',
  },
  {
    icon: Clock,
    title: 'Pontualidade',
    description: 'Respeito ao seu tempo com agendamentos organizados e sem atrasos.',
  },
  {
    icon: Brush,
    title: 'Acabamento Perfeito',
    description: 'Atenção aos mínimos detalhes para unhas impecáveis por semanas.',
  },
  {
    icon: Sparkles,
    title: 'Ambiente Acolhedor',
    description: 'Espaço confortável e relaxante para você se sentir especial.',
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C4B5FD]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#8B5CF6]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C4B5FD]/20 rounded-full text-sm text-[#8B5CF6] font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Por que nos escolher
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6">
            Uma experiência{' '}
            <span className="text-[#8B5CF6]">premium</span>{' '}
            em cada detalhe
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Mais do que unhas bonitas, oferecemos um momento de autocuidado e bem-estar. Cada atendimento é pensado para elevar sua autoestima.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-white border border-[#D1D5DB]/50 hover:border-[#C4B5FD] transition-all duration-300 hover:shadow-xl hover:shadow-[#8B5CF6]/10 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#C4B5FD] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
