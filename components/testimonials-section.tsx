'use client'

import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Amanda Silva',
    text: 'Simplesmente apaixonada! As unhas ficam perfeitas por semanas. O atendimento é maravilhoso e o ambiente super aconchegante.',
    rating: 5,
    service: 'Alongamento em Gel',
  },
  {
    name: 'Juliana Costa',
    text: 'Nunca tive unhas tão lindas! A atenção aos detalhes é impressionante. Me sinto mais confiante e feminina.',
    rating: 5,
    service: 'Nail Art',
  },
  {
    name: 'Fernanda Oliveira',
    text: 'Profissionalismo e delicadeza em cada traço. As pedrarias ficam perfeitamente posicionadas. Super recomendo!',
    rating: 5,
    service: 'Design com Pedrarias',
  },
  {
    name: 'Camila Santos',
    text: 'O melhor investimento em autocuidado que fiz! As unhas duram muito e o acabamento é impecável.',
    rating: 5,
    service: 'Esmaltação em Gel',
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#f8f7fc] to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C4B5FD]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C4B5FD]/20 rounded-full text-sm text-[#8B5CF6] font-medium mb-6">
            <Star className="w-4 h-4 fill-[#8B5CF6]" />
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6">
            O que nossas{' '}
            <span className="text-[#8B5CF6]">clientes</span>{' '}
            dizem
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A satisfação das nossas clientes é nossa maior recompensa. Veja o que elas têm a dizer sobre a experiência conosco.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-gradient-to-br from-white to-[#f8f7fc] border border-[#D1D5DB]/50 hover:border-[#C4B5FD] transition-all duration-300 hover:shadow-xl hover:shadow-[#8B5CF6]/10"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#C4B5FD]/30" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#8B5CF6] text-[#8B5CF6]" />
                ))}
              </div>
              
              <p className="text-foreground leading-relaxed mb-6 text-lg">
                {`"${testimonial.text}"`}
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.service}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#C4B5FD] flex items-center justify-center text-white font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
