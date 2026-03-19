import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sparkles, 
  Users, 
  Target, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight, 
  Quote,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { Button, Section, Card, FadeIn } from './components/UI';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen sparkle-bg relative">
      {/* Light Beams */}
      <div className="light-beam top-0 left-0" />
      <div className="light-beam top-1/3 right-0" style={{ animationDelay: '-5s' }} />
      <div className="light-beam bottom-0 left-1/4" style={{ animationDelay: '-10s' }} />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-warm-pink">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-deep-purple leading-none">Inner Spark</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Team', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-semibold text-logo-navy hover:text-deep-purple transition-colors"
              >
                {item}
              </a>
            ))}
            <Button variant="primary" className="py-2 px-6 text-sm">Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-deep-purple" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-warm-pink overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {['Services', 'About', 'Team', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-semibold text-logo-navy"
                  >
                    {item}
                  </a>
                ))}
                <Button variant="primary" className="w-full">Book Now</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SECTION 1: HOOK */}
      <Section className="pt-40 pb-20 overflow-hidden" noFade>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <h1 className="text-5xl md:text-7xl leading-tight mb-6 text-logo-navy">
              Reclaim what <br />
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="italic text-deep-purple"
              >
                life dimmed...
              </motion.span>
            </h1>
            <FadeIn delay={0.3}>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                You don't have to carry this alone. Inner Spark PLLC is a safe, judgment-free space where healing begins.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex flex-col gap-4 items-start">
                <Button variant="primary">Take The First Step</Button>
                <p className="text-sm italic text-logo-navy font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold" />
                  Therapy as unique as you are... and where your Inner Spark is safe to grow
                </p>
              </div>
            </FadeIn>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-lavender rounded-3xl -rotate-3 z-0"></div>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=800" 
                alt="Warm professional therapy office" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Organic line detail */}
            <svg className="absolute -bottom-10 -right-10 w-40 h-40 text-gold/20" viewBox="0 0 200 200">
              <path d="M10,100 Q50,20 100,100 T190,100" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </motion.div>
        </div>
      </Section>

      {/* SECTION 2: PROMISE OF VALUE */}
      <Section className="bg-white/40">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl text-logo-navy mb-6"
          >
            Whether you're seeking therapy for healing, coaching for growth, or consulting for clarity — we meet you exactly where you are.
          </motion.h2>
          <div className="w-24 h-1 bg-gold/30 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: "Therapy", color: "bg-soft-pink" },
            { icon: Sparkles, title: "Coaching", color: "bg-lavender" },
            { icon: Target, title: "Consulting", color: "bg-warm-pink" }
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className={`${item.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <item.icon className="w-10 h-10 text-deep-purple" />
              </div>
              <h3 className="text-2xl text-logo-navy mb-2">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* SECTION 3: VALUE IN MORE DETAIL */}
      <Section id="services">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-12">
            {[
              { title: "Therapy", desc: "Emotional healing, mental health support, and working through past trauma in a safe, licensed, professional environment." },
              { title: "Life Coaching", desc: "Gain clarity on personal goals, improve your mindset, achieve life balance. Perfect for career changes, becoming an empty nester, starting college, or navigating life transitions." },
              { title: "Relationship & Intimacy Coaching", desc: "Renew your passion and Eros energy, recover from compassion fatigue, and problem solve ways to improve your intimate life. All communities welcome." },
              { title: "Consulting", desc: "Personalized strategies and transformative guidance for individuals and organizations seeking lasting growth and success." }
            ].map((service, idx) => (
              <FadeIn key={service.title} delay={idx * 0.15} direction="left">
                <div>
                  <h3 className="text-3xl text-logo-navy mb-4 organic-line inline-block">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn direction="right" delay={0.4}>
            <div className="bg-lavender/40 p-10 rounded-3xl border border-lavender self-start shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-2xl text-deep-purple mb-6 font-serif">Life Coaching & Consulting vs Therapy — What is the difference?</h3>
              <div className="space-y-6 text-slate-700">
                <p>
                  Coaching and Consulting focus on personal growth, goal setting, and future success. Coaches help clients unlock potential, build strategies, and create actionable plans.
                </p>
                <p>
                  Therapy addresses emotional healing, mental health, and past trauma.
                </p>
                <div className="p-6 bg-white/60 rounded-xl italic border-l-4 border-gold">
                  "Both offer valuable support — coaching emphasizes progress and achievement while therapy focuses on healing and recovery."
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* SECTION 4: PROOF */}
      <Section id="team" className="bg-warm-pink/20">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-logo-navy mb-4">Meet the Team</h2>
          <p className="text-deep-purple italic font-medium">Expert care with a human touch</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-24">
          {[
            {
              name: "Frankie Konz",
              creds: "MS., LMHC, CSTIP, STITC",
              role: "Licensed therapist and coach",
            },
            {
              name: "Therese (Teri) Copple",
              creds: "MSCC, LMHC, C-Pd",
              role: "Licensed therapist and coach",
            }
          ].map((member, idx) => (
            <Card key={member.name} delay={idx * 0.2} className="flex flex-col items-center text-center border-lavender/30">
              <div className="w-48 h-48 rounded-full bg-lavender flex items-center justify-center mb-6 border-4 border-white shadow-md relative group">
                <Users className="w-24 h-24 text-deep-purple/20" />
                <div className="absolute inset-0 flex items-center justify-center bg-deep-purple/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                  <span className="text-xs font-bold text-deep-purple uppercase tracking-widest">Photo Coming Soon</span>
                </div>
              </div>
              <h3 className="text-2xl text-logo-navy mb-1">{member.name}</h3>
              <p className="text-deep-purple font-semibold text-sm mb-2">{member.creds}</p>
              <p className="text-slate-600 mb-2">{member.role}</p>
              <span className="text-[10px] font-bold text-deep-purple/40 uppercase tracking-widest">Photo Coming Soon</span>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            { title: "Tailored Approach", desc: "We design our programs around your unique needs", icon: CheckCircle2 },
            { title: "Action-Oriented", desc: "We focus on actionable steps that drive measurable results", icon: CheckCircle2 },
            { title: "Accountability", desc: "Stay motivated with regular check-ins and support", icon: CheckCircle2 }
          ].map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.1}>
              <div className="flex gap-4">
                <item.icon className="text-gold w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="text-xl text-logo-navy mb-2">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl text-logo-navy mb-4">Kind Words</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Inner Spark helped me find clarity when I felt completely lost. The environment is so warm and welcoming.",
            "Frankie's approach to coaching changed my career trajectory. I finally feel in control of my future.",
            "I've never felt more understood in a therapy session. Truly a safe space for healing."
          ].map((quote, idx) => (
            <Card key={idx} delay={idx * 0.15} className="relative border-lavender/20">
              <Quote className="absolute top-4 right-4 text-lavender w-10 h-10 opacity-50" />
              <p className="text-slate-700 italic leading-relaxed mb-6">"{quote}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-lavender"></div>
                <span className="text-sm font-bold text-deep-purple">Satisfied Client</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* SECTION 5: CALL TO ACTION */}
      <Section id="contact" className="pb-0">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Email Signup */}
          <div className="bg-gradient-to-br from-lavender to-warm-pink p-12 rounded-3xl shadow-xl relative overflow-hidden border border-warm-pink">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Mail className="w-32 h-32 text-deep-purple" />
            </div>
            <h2 className="text-4xl mb-4 text-logo-navy">Join Our Community</h2>
            <p className="text-logo-navy/70 mb-8">
              Get support, tips, and updates delivered straight to your inbox.
            </p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="First Name" 
                className="w-full px-6 py-4 rounded-full bg-white/50 border border-warm-pink focus:outline-none focus:border-deep-purple transition-colors placeholder:text-logo-navy/40"
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-6 py-4 rounded-full bg-white/50 border border-warm-pink focus:outline-none focus:border-deep-purple transition-colors placeholder:text-logo-navy/40"
              />
              <Button variant="primary" className="w-full font-bold">Yes, I'm In</Button>
            </form>
          </div>

          {/* Contact Section */}
          <div className="p-6">
            <h2 className="text-4xl text-logo-navy mb-4">Ready to Ignite Your Inner Spark?</h2>
            <p className="text-slate-600 mb-8">
              We would love to hear from you. Reach out today and take your first step toward healing and growth.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-lavender flex items-center justify-center text-deep-purple">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="text-slate-700 font-medium">22 Central Ave. SE., LeMars, IA 51031</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-lavender flex items-center justify-center text-deep-purple">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-slate-700 font-medium">main.innersparkpllc@outlook.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-lavender flex items-center justify-center text-deep-purple">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-slate-700 font-medium">712 208 4005</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="px-6 py-4 rounded-2xl bg-white border border-warm-pink focus:outline-none focus:border-deep-purple" />
                <input type="email" placeholder="Email" className="px-6 py-4 rounded-2xl bg-white border border-warm-pink focus:outline-none focus:border-deep-purple" />
              </div>
              <textarea placeholder="Message" rows={4} className="w-full px-6 py-4 rounded-2xl bg-white border border-warm-pink focus:outline-none focus:border-deep-purple"></textarea>
              <Button variant="primary" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-warm-pink mt-20 bg-white/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Sparkles className="text-gold w-5 h-5" />
            <span className="font-serif text-xl font-bold text-deep-purple">Inner Spark PLLC</span>
          </div>
          <p className="text-sm text-slate-600 text-center md:text-left max-w-md font-medium">
            Our mission is to empower individuals and organizations to unlock their full potential by igniting the spark of purpose, clarity and self discovery.
          </p>
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-xs text-logo-navy font-bold tracking-wider uppercase">Therapy, Coaching, & Consulting</span>
            <span className="text-[10px] text-slate-400">© 2024 Inner Spark PLLC. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
