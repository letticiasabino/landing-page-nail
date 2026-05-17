'use client'

import { Heart, Sparkles, Crown, Smile } from 'lucide-react'

const reasons = [
  {
    icon: Heart,
    title: 'Autoestima Elevada',
    description: 'Unhas bem cuidadas transformam como você se sente. É um ato de amor próprio que reflete em tudo que você faz.',
  },
  {
    icon: Sparkles,
    title: 'Experiência Única',
    description: 'Cada atendimento é um momento de relaxamento e autocuidado. Você merece esse tempo para si mesma.',
  },
  {
    icon: Crown,
    title: 'Exclusividade',
    description: 'Designs personalizados que são a sua cara. Nada de unhas genéricas, apenas arte exclusiva para você.',
  },
  {
    icon: Smile,
    title: 'Confiança',
    description: 'Sinta-se confiante em qualquer situação. Suas mãos sempre prontas para brilhar.',
  },
]

export function WhyChooseSection() {
  const whatsappLink = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio."

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6] via-[#8B5CF6] to-[#C4B5FD]" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm text-white font-medium mb-6">
            <Crown className="w-4 h-4" />
            Por que você merece
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-white mb-6">
            Mais do que unhas bonitas,{' '}
            <span className="text-[#C4B5FD]">uma experiência</span>
          </h2>
          <p className="text-lg text-white/80 leading-relaxed">
            Investir em você mesma é o melhor presente que você pode se dar. Suas unhas são uma extensão da sua personalidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-6 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
              <p className="text-white/70 leading-relaxed text-sm">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-[#8B5CF6] rounded-full font-semibold text-lg transition-all duration-300 hover:bg-[#f8f7fc] hover:scale-105 shadow-xl shadow-black/20"
          >
            <Sparkles className="w-5 h-5" />
            Quero Minhas Unhas Perfeitas
          </a>
        </div>
      </div>
    </section>
  )
}
