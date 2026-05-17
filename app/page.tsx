import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { BenefitsSection } from '@/components/benefits-section'
import { GallerySection } from '@/components/gallery-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { WhyChooseSection } from '@/components/why-choose-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <GallerySection />
      <TestimonialsSection />
      <WhyChooseSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
