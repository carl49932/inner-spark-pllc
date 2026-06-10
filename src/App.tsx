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

const BACKGROUND_SPARKLES = [
  { top: '3%', left: '8%', size: 10, color: 'text-gold', delay: '0s' },
  { top: '6%', left: '85%', size: 12, color: 'text-deep-purple/60', delay: '0.5s' },
  { top: '12%', left: '45%', size: 8, color: 'text-gold/80', delay: '1.2s' },
  { top: '15%', left: '15%', size: 14, color: 'text-deep-purple/70', delay: '2s' },
  { top: '22%', left: '78%', size: 10, color: 'text-gold', delay: '0.8s' },
  { top: '28%', left: '12%', size: 12, color: 'text-deep-purple/60', delay: '1.5s' },
  { top: '34%', left: '60%', size: 10, color: 'text-gold/90', delay: '0.3s' },
  { top: '38%', left: '88%', size: 14, color: 'text-deep-purple/80', delay: '2.5s' },
  { top: '42%', left: '25%', size: 8, color: 'text-gold/70', delay: '1s' },
  { top: '46%', left: '70%', size: 12, color: 'text-deep-purple/50', delay: '1.8s' },
  { top: '51%', left: '10%', size: 14, color: 'text-gold', delay: '0.7s' },
  { top: '55%', left: '82%', size: 10, color: 'text-deep-purple/70', delay: '2.2s' },
  { top: '60%', left: '40%', size: 12, color: 'text-gold/80', delay: '1.4s' },
  { top: '65%', left: '18%', size: 8, color: 'text-deep-purple/60', delay: '0.9s' },
  { top: '70%', left: '90%', size: 14, color: 'text-gold', delay: '2.8s' },
  { top: '75%', left: '50%', size: 10, color: 'text-deep-purple/80', delay: '0.4s' },
  { top: '78%', left: '5%', size: 12, color: 'text-gold/90', delay: '1.7s' },
  { top: '83%', left: '75%', size: 10, color: 'text-deep-purple/60', delay: '2.1s' },
  { top: '88%', left: '30%', size: 14, color: 'text-gold/80', delay: '1.1s' },
  { top: '92%', left: '85%', size: 12, color: 'text-deep-purple/70', delay: '0.6s' },
  { top: '96%', left: '15%', size: 8, color: 'text-gold', delay: '2.3s' },
  { top: '8%', left: '25%', size: 10, color: 'text-deep-purple/50', delay: '1.1s' },
  { top: '18%', left: '92%', size: 8, color: 'text-gold/90', delay: '0.2s' },
  { top: '25%', left: '35%', size: 14, color: 'text-deep-purple/60', delay: '2.4s' },
  { top: '30%', left: '70%', size: 12, color: 'text-gold/80', delay: '1.3s' },
  { top: '36%', left: '20%', size: 10, color: 'text-deep-purple/70', delay: '0.8s' },
  { top: '41%', left: '50%', size: 14, color: 'text-gold', delay: '1.9s' },
  { top: '49%', left: '95%', size: 10, color: 'text-deep-purple/50', delay: '2.7s' },
  { top: '53%', left: '30%', size: 8, color: 'text-gold/90', delay: '0.5s' },
  { top: '58%', left: '65%', size: 12, color: 'text-deep-purple/80', delay: '1.6s' },
  { top: '63%', left: '88%', size: 14, color: 'text-gold/60', delay: '2.9s' },
  { top: '68%', left: '45%', size: 10, color: 'text-deep-purple/60', delay: '0.1s' },
  { top: '73%', left: '12%', size: 12, color: 'text-gold', delay: '1.5s' },
  { top: '81%', left: '60%', size: 8, color: 'text-deep-purple/70', delay: '2s' },
  { top: '85%', left: '95%', size: 14, color: 'text-gold/80', delay: '0.7s' },
  { top: '90%', left: '10%', size: 10, color: 'text-deep-purple/50', delay: '1.8s' },
  { top: '94%', left: '55%', size: 12, color: 'text-gold', delay: '2.6s' }
];

const SparkleStar = ({ color, size, top, left, delay }: { color: string; size: number; top: string; left: string; delay: string; key?: React.Key }) => {
  return (
    <div 
      className={`absolute pointer-events-none animate-twinkle ${color}`}
      style={{ 
        top, 
        left, 
        width: `${size}px`, 
        height: `${size}px`, 
        animationDelay: delay,
        zIndex: 0 
      }}
    >
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
      </svg>
    </div>
  );
};

const FAQ_DATA = [
  {
    question: "Do you offer therapy in LeMars, Iowa?",
    answer: "Yes! Inner Spark PLLC Therapy, Coaching, & Consulting is located at 22 Central Ave. SE., LeMars, Iowa 51031. We proudly serve individuals and families in LeMars, Sioux City, and the surrounding Northwest Iowa area."
  },
  {
    question: "What is the difference between therapy and life coaching?",
    answer: "Therapy focuses on emotional healing, mental health, and working through past trauma with a licensed mental health professional. Life coaching is forward-focused and non-clinical — it helps you gain clarity, build confidence, and create actionable plans for your future. At Inner Spark we offer both, so you can choose the support that fits where you are right now."
  },
  {
    question: "Do you work with LGBTQIA+ individuals?",
    answer: "Absolutely. Inner Spark PLLC is a fully affirming and inclusive practice. We warmly welcome LGBTQIA+ individuals, those exploring their identity, and erotically marginalized communities. You will always be met with respect, compassion, and zero judgment here."
  },
  {
    question: "What is kink-informed therapy?",
    answer: "Kink-informed care means our therapists understand and respect kink, BDSM, and non-traditional relationship structures without pathologizing them. We create a safe, non-judgmental space where all aspects of your identity and relationship style are welcomed and respected."
  },
  {
    question: "Do you offer relationship and intimacy coaching?",
    answer: "Yes. Our relationship and intimacy coaching helps individuals and couples renew passion, recover from sexual compassion fatigue, improve communication, and build deeper connection. We welcome all relationship structures and community backgrounds."
  },
  {
    question: "Do you offer consulting for businesses and organizations?",
    answer: "Yes. Therese Copple leads our consulting services, helping organizations develop wellness initiatives, educational programming, and strategic guidance. If you are looking to bring mental health awareness or wellness programming to your organization, we would love to connect."
  },
  {
    question: "How do I get started with Inner Spark PLLC?",
    answer: "Getting started is simple. Reach out to us by phone at 712 208 4005, email us at main.innersparkpllc@outlook.com, or fill out the contact form on this page. We will get back to you promptly and help you find the right service for your needs."
  },
  {
    question: "Do you offer classes and workshops?",
    answer: "Yes! Classes and workshops are coming soon. Join our mailing list to be the first to know about upcoming events, educational sessions, and group programming from Inner Spark PLLC."
  }
];

const FAQItem = ({ question, answer }: { question: string; answer: string; key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-lavender/30 last:border-0 py-4 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-2 gap-4 font-serif text-lg text-logo-navy font-semibold hover:text-deep-purple transition-colors focus:outline-none"
      >
        <span>{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-deep-purple flex-shrink-0"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-4 pt-2 text-slate-600 leading-relaxed text-sm whitespace-pre-line">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    // Services/About section is referenced as id='services' or we scroll to it directly
    const targetId = id === 'about' ? 'services' : id;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen sparkle-bg relative">
      {/* Light Beams */}
      <div className="light-beam top-0 left-0" />
      <div className="light-beam top-1/3 right-0" style={{ animationDelay: '-5s' }} />
      <div className="light-beam bottom-0 left-1/4" style={{ animationDelay: '-10s' }} />

      {/* Dynamic Twinkling Background Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        {BACKGROUND_SPARKLES.map((sparkle, idx) => (
          <SparkleStar 
            key={idx}
            color={sparkle.color}
            size={sparkle.size}
            top={sparkle.top}
            left={sparkle.left}
            delay={sparkle.delay}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#FADADD] border-b border-warm-pink py-[4px]">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative">
          <div className="flex items-center relative">
            <img 
              src="https://github.com/carl49932/inner-spark-pllc/blob/main/ISbusinesscard.jpg?raw=true" 
              alt="Inner Spark PLLC Logo" 
              style={{ height: '110px', width: 'auto' }}
              className="z-10"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Team'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.toLowerCase());
                }}
                className="text-sm font-semibold text-logo-navy hover:text-deep-purple transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              <Button className="py-2 px-6 text-sm">Contact</Button>
            </a>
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
              className="md:hidden bg-[#FADADD] border-b border-warm-pink overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {['Services', 'Team'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                      scrollToSection(item.toLowerCase());
                    }}
                    className="text-lg font-semibold text-logo-navy"
                  >
                    {item}
                  </a>
                ))}
                <a 
                  href="#contact" 
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    scrollToSection('contact');
                  }}
                >
                  <Button className="w-full">Contact</Button>
                </a>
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
                You don't have to carry this alone. Inner Spark PLLC Therapy, Coaching, & Consulting is a safe, judgment-free space where healing begins.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex flex-col gap-4 items-start">
                <Button variant="primary" onClick={() => scrollToSection('contact')}>Take The First Step</Button>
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
              { title: "Therapy", desc: "Emotional healing, mental health support, and working through past trauma in a safe, professionally licensed environment." },
              { title: "Life Coaching", desc: "Gain clarity on personal goals, improve your mindset, achieve life balance. Perfect for career changes, becoming an empty nester, starting college, or navigating life transitions." },
              { title: "Relationship & Intimacy Coaching", desc: "Renew your passion and Eros energy, recover from sexual compassion fatigue, and problem solve ways to improve your intimate life. All communities welcome." },
              { title: "Consulting", desc: "Personalized strategies and transformative guidance for organizations and businesses seeking lasting growth and success." }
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
              <h3 className="text-2xl text-deep-purple mb-6 font-serif">Life Coaching vs Therapy — What is the difference?</h3>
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

      {/* SECTION 3.5: CLASSES & WORKSHOPS */}
      <Section id="workshops" className="bg-soft-pink/30">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl text-logo-navy mb-4">Classes & Workshops</h2>
          <p className="text-slate-600 mb-8">
            Join our mailing list for updates on classes and workshops coming soon.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="px-6 py-4 rounded-full bg-white border border-warm-pink focus:outline-none focus:border-deep-purple min-w-[280px] shadow-sm"
            />
            <Button variant="primary" className="whitespace-nowrap font-bold">Keep Me Updated</Button>
          </form>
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
              title: "Co-Founder | Therapist | Life Coach | Sex Educator",
              img: "https://github.com/carl49932/inner-spark-pllc/blob/main/IMG_2225.jpeg?raw=true",
              bio: [
                "Frankie Konz is a co-founder of Inner Spark PLLC Therapy, Coaching, & Consulting and a licensed therapist, life coach, and sex educator with over a decade of experience supporting individuals in personal growth and healing. She holds a Bachelor's degree in Psychology from Ashford University and a Master's degree in Counseling from Grand Canyon University, along with advanced training through The Modern Sex Therapy Institutes.",
                "Frankie specializes in working with women, LGBTQIA+ individuals, trauma recovery, intimacy and relationship concerns, and kink-informed care. She is deeply committed to supporting erotically marginalized communities and approaches her work through a trauma-informed, culturally responsive, and empowerment-based lens.",
                "Her work centers on creating a safe, validating space where clients feel seen and heard. Frankie collaborates closely with individuals to strengthen self-compassion, deepen identity awareness, and build meaningful connections with themselves and others."
              ]
            },
            {
              name: "Therese Copple",
              creds: "MSCC, LMHC, C-Pd",
              title: "Co-Founder | Licensed Therapist | Life Coach | Consultant",
              img: "https://github.com/carl49932/inner-spark-pllc/blob/main/2F7C7C67-CA1D-48EC-A8DE-9BE811BFAE4E.png?raw=true",
              bio: [
                "Therese Copple is a licensed therapist, life coach, consultant, and co-founder of Inner Spark PLLC Therapy, Coaching, & Consulting. She holds a Master's degree in Clinical Counseling and brings over a decade of experience guiding individuals, organizations, and communities through transformation, growth, and meaningful change.",
                "In her clinical work, Therese provides thoughtful, ethically grounded mental health care, supporting emotional healing and overall wellbeing. As a life coach, she offers a forward-focused, non-clinical approach designed to cultivate clarity, confidence, and purposeful momentum.",
                "Therese also collaborates with organizations to develop and deliver refined wellness initiatives, educational programming, and strategic guidance. Across all areas of her work, she is dedicated to creating elevated, inclusive spaces where insight deepens, strengths are reclaimed, and authentic alignment becomes possible."
              ]
            }
          ].map((member, idx) => (
            <Card key={member.name} delay={idx * 0.2} className="flex flex-col items-center text-center border-lavender/30">
              <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-md relative">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover" 
                  style={{ objectPosition: 'center 0%' }}
                  referrerPolicy="no-referrer" 
                />
              </div>
              <h3 className="text-2xl text-logo-navy mb-1">{member.name}</h3>
              <p className="text-deep-purple font-semibold text-sm mb-2">{member.creds}</p>
              <p className="text-logo-navy/80 font-bold text-sm mb-1">{member.title}</p>
              <div className="space-y-4 text-slate-600 text-left text-sm max-w-xl mx-auto leading-relaxed mt-4">
                {member.bio.map((para, paraIdx) => (
                  <p key={paraIdx}>{para}</p>
                ))}
              </div>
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
            {
              quote: "Inner Spark helped me find clarity when I felt completely lost. The environment is so warm and welcoming.",
              name: "Sarah M.",
              role: "Therapy Client",
              img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
            },
            {
              quote: "Frankie's approach to coaching changed my career trajectory. I finally feel in control of my future.",
              name: "Marcus T.",
              role: "Life Coaching Client",
              img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
            },
            {
              quote: "I've never felt more understood in a therapy session. Truly a safe space for healing.",
              name: "Elena R.",
              role: "Coaching Client",
              img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"
            }
          ].map((item, idx) => (
            <Card key={idx} delay={idx * 0.15} className="relative border-lavender/20">
              <Quote className="absolute top-4 right-4 text-lavender w-10 h-10 opacity-50" />
              <p className="text-slate-700 italic leading-relaxed mb-6">"{item.quote}"</p>
              <div className="flex items-center gap-3">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-10 h-10 rounded-full object-cover shadow-sm bg-lavender"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-logo-navy">{item.name}</h4>
                  <span className="text-xs text-deep-purple font-medium">{item.role}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ SECTION */}
      <Section id="faq" className="bg-[#FADADD]/15">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-logo-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-deep-purple italic font-medium">Answers to help you on your journey</p>
          </div>
          <Card className="p-8 border-lavender/30 bg-white/80 backdrop-blur-sm shadow-sm relative z-10">
            <div className="divide-y divide-lavender/20">
              {FAQ_DATA.map((faq, idx) => (
                <FAQItem key={idx} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </Card>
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

            <form className="space-y-4" onSubmit={async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form[0].value,
    email: form[1].value,
    message: form[2].value
  };
  try {
    const res = await fetch('https://formspree.io/f/mnjyzyan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      alert('Thank you! We will be in touch soon.');
      form.reset();
    } else {
      alert('Something went wrong. Please call us at 712 208 4005.');
    }
  } catch {
    alert('Something went wrong. Please call us at 712 208 4005.');
  }
}}>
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
            <img 
              src="https://github.com/carl49932/inner-spark-pllc/blob/main/ISbusinesscard.jpg?raw=true"
              alt="Inner Spark PLLC Logo"
              style={{ height: '80px', width: 'auto' }}
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-sm text-slate-600 text-center md:text-left max-w-md font-medium">
            Our mission is to empower individuals and organizations to unlock their full potential by igniting the spark of purpose, clarity and self discovery.
          </p>
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-xs text-logo-navy font-bold tracking-wider uppercase">Therapy, Coaching, & Consulting</span>
            <span className="text-[10px] text-slate-400">© 2024 Inner Spark PLLC Therapy, Coaching, & Consulting. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
