"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Sparkles, Zap, Star, Gift, Clock, Heart, Brain, Settings, HelpCircle, Paperclip } from "lucide-react"
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect"
import { TypingAnimation } from "@/components/theme-toggle"
import { GlowCard } from "@/components/ui/spotlight-card"
import { Squares } from "@/components/ui/squares-background"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { ExpandableTabs } from "@/components/ui/expandable-tabs"
import { HeroPill } from "@/components/ui/hero-pill"
import { FloatingLogos } from "@/components/ui/floating-logos"
import { ChatInputDemo } from "@/components/chat-input-demo"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const words = [
    {
      text: "Instant",
      className: "whisper-regular text-black text-4xl font-bold",
    },
  ]

  const words2 = [
    {
      text: "Unique",
      className: "old-standard-tt-bold text-black text-4xl font-bold",
    },
    {
      text: "Items",
      className: "old-standard-tt-bold text-black text-4xl font-bold",
    },
  ]

  const words3 = [
    {
      text: "Fast",
      className: "whisper-regular text-black text-4xl font-bold",
    },
    {
      text: "Delivery",
      className: "whisper-regular text-black text-4xl font-bold",
    },
  ]

  const words4 = [
    {
      text: "LLM",
      className: "old-standard-tt-bold text-black text-4xl font-bold",
    },
    {
      text: "based",
      className: "old-standard-tt-bold text-black text-4xl font-bold",
    },
    {
      text: "Best",
      className: "old-standard-tt-bold text-white text-4xl font-bold",
    },
    {
      text: "Gift",
      className: "old-standard-tt-bold text-white text-4xl font-bold",
    },
    {
      text: "Recommender",
      className: "old-standard-tt-bold text-white text-4xl font-bold",
    },
  ]

  const phrases = [
    "Discover Unique Items Instantly",
    "Fast Delivery You Can Trust",
  ]

  const partnerCompanies = [
    "Amazon",
    "Walmart",
    "Flipkart",
    "Meesho"
  ]

  const navTabs = [
    { title: "Features", icon: Sparkles },
    { title: "About Us", icon: HelpCircle },
    { type: "separator" as const },
    { title: "Waitlist", icon: Gift },
    { title: "Updates", icon: Settings },
  ]

  return (
    <div className="min-h-screen text-foreground relative overflow-hidden">
      <div 
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #6366f1 100%)",
        }}
      />

      <header className="flex justify-between items-center p-6 relative z-10">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Zyra" className="w-8 h-8" />
          <div className="whisper-regular text-3xl text-black">Zyra</div>
            </div>

        <div className="absolute left-1/2 transform -translate-x-1/2">
          {mounted && (
            <HeroPill 
              href="#"
              label="Introducing Zyra AI"
              announcement="🚀 New"
              isExternal={false}
              className="bg-primary/20 ring-accent [&_div]:bg-accent [&_div]:text-primary [&_p]:text-primary [&_svg_path]:fill-primary"
            />
          )}
            </div>

        <div className="flex items-center gap-4">
          <ExpandableTabs
            tabs={navTabs}
            className="hidden md:flex bg-card/80 border-border"
            activeColor="text-blue-400"
          />
          {/* Theme toggle removed to resolve missing export */}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-start px-4 text-center relative z-10 min-h-screen pt-4 md:pt-6">
        <div className="max-w-6xl mx-auto space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="text-black text-sm font-['Lacquer']">
                🎁 1000+ people already waiting from last 15 days
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-6">
              <span className="whisper-regular text-black">Zyra</span>
              </h1>
            <p className="text-black/90 text-xl md:text-2xl lg:text-3xl font-['Lacquer'] mb-7">
              AI-Powered Product Search Engine
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-4"
          >
            <TypingAnimation phrases={phrases} className="text-black text-xl md:text-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="relative w-full max-w-2xl mx-auto mb-12"
          >
            <ChatInputDemo />
          </motion.div>

          {/* Partnership with section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">Partnership with</h2>
            <FloatingLogos companies={partnerCompanies} className="mt-8" />
          </motion.div>

          {/* Single typewriter now handles all phrases in sequence */}
        </div>
      </main>

      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6 text-black">Revolutionary AI Search Experience</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">
                Discover products like never before with our intelligent recommendation system.
              </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: "Instant Search",
                description: "Lightning-fast AI-powered search that understands your needs in seconds.",
                color: "blue" as const,
                delay: 0,
              },
              {
                icon: Sparkles,
                title: "Unique Items",
                description: "Discover rare and unique products curated by our AI from millions of sources.",
                color: "purple" as const,
                delay: 200,
              },
              {
                icon: Clock,
                title: "Fast Delivery",
                description: "Quick delivery options with real-time tracking and reliable shipping partners.",
                color: "green" as const,
                delay: 400,
              },
              {
                icon: Brain,
                title: "LLM Gift Recommender",
                description: "Advanced AI that learns your preferences to suggest the perfect gifts.",
                color: "red" as const,
                delay: 600,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: feature.delay / 1000 }}
                viewport={{ once: true }}
              >
                <GlowCard glowColor={feature.color} customSize className="h-80 w-full">
                  <div className="flex flex-col h-full p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-white/10 to-white/5 rounded-xl flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                    <p className="text-black/70 text-sm leading-relaxed flex-1">{feature.description}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6 text-black">Early Users Love Zyra</h2>
            <p className="text-xl text-black/70 max-w-3xl mx-auto">
                See what beta testers are saying about their experience with our AI-powered search.
              </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Beta Tester",
                content:
                  "Zyra found the perfect birthday gift for my mom in seconds. The AI recommendations were spot-on and saved me hours of searching!",
                initials: "SJ",
                color: "blue" as const,
              },
              {
                name: "Michael Chen",
                role: "Early Adopter",
                content:
                  "The unique items Zyra discovers are incredible. I found handcrafted pieces I never would have discovered otherwise. Game-changer!",
                initials: "MC",
                color: "purple" as const,
              },
              {
                name: "Emily Rodriguez",
                role: "Beta User",
                content:
                  "Fast delivery and the AI actually understands what I'm looking for. It's like having a personal shopping assistant that never sleeps.",
                initials: "ER",
                color: "green" as const,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <GlowCard glowColor={testimonial.color} customSize className="h-96 w-full">
                  <div className="flex flex-col h-full p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white/80 mb-6 text-sm leading-relaxed flex-1">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-bold text-black">{testimonial.initials}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-black text-sm">{testimonial.name}</p>
                        <p className="text-xs text-black/60">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6 text-black">About Zyra</h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto">
                We're revolutionizing how people discover and purchase products through the power of artificial
              intelligence.
              </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
                <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                <p className="text-white/70 leading-relaxed">
                    To create a world where finding the perfect product is effortless, personalized, and delightful. We
                  believe AI should enhance human creativity and decision-making.
                  </p>
                </div>
                <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Our Technology</h3>
                <p className="text-white/70 leading-relaxed">
                  Built on cutting-edge Large Language Models and advanced machine learning algorithms, Zyra understands
                  context, preferences, and nuanced requirements.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <GlowCard glowColor="purple" customSize className="h-96 w-full">
                <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">AI-First Approach</h4>
                  <p className="text-white/70 max-w-sm">
                    Every feature is designed with artificial intelligence at its core
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl font-bold mb-8 text-white">Ready to Discover Amazing Products?</h2>
            <p className="text-xl text-white/70 mb-12">
                Join over 1000+ people already waiting to experience the future of AI-powered product discovery.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                className="text-xl px-12 py-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0"
                >
                  <Gift className="w-6 h-6 mr-3" />
                  Join the Waitlist
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                className="text-xl px-12 py-6 bg-transparent border-border text-foreground hover:bg-background/10"
                >
                  <Heart className="w-6 h-6 mr-3" />
                  Follow Updates
                </Button>
              </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border bg-black/20 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Search className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-white">Zyra</span>
            </div>
            <p className="text-white/60 mb-8 max-w-md mx-auto">
              AI-powered product search engine for discovering unique items and perfect gifts with instant delivery.
            </p>
            <p className="text-white/40">© 2024 Zyra. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
