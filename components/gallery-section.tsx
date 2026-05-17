'use client'

import { useState } from 'react'
import { Sparkles, X } from 'lucide-react'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Unhas com design floral delicado',
    category: 'Nail Art',
  },
  {
    src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Unhas em gel com acabamento espelhado',
    category: 'Esmaltação em Gel',
  },
  {
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Alongamento com fibra de vidro',
    category: 'Alongamento',
  },
  {
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Unhas francesinha moderna',
    category: 'Francesinha',
  },
  {
    src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Decoração com pedrarias',
    category: 'Pedrarias',
  },
  {
    src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=400&h=500&auto=format&fit=crop',
    alt: 'Design minimalista elegante',
    category: 'Minimalista',
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="galeria" className="py-20 lg:py-32 gradient-soft relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C4B5FD]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C4B5FD]/20 rounded-full text-sm text-[#8B5CF6] font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Galeria de Trabalhos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mb-6">
            Arte em cada{' '}
            <span className="text-[#8B5CF6]">detalhe</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Confira alguns dos nossos trabalhos mais recentes. Cada design é único e feito com muito carinho.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group relative overflow-hidden rounded-2xl lg:rounded-3xl aspect-[4/5] cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8B5CF6]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm mb-2">
                  {image.category}
                </span>
                <p className="text-white font-medium text-sm lg:text-base">{image.alt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={galleryImages[selectedImage].src.replace('w=400&h=500', 'w=800&h=1000')}
            alt={galleryImages[selectedImage].alt}
            className="max-w-full max-h-[90vh] rounded-2xl object-contain"
          />
        </div>
      )}
    </section>
  )
}
