'use client'

import { ArrowRight, Users, Zap, Award, Target, Heart, TrendingUp, Megaphone, Code, GraduationCap, Calendar, Palette, HandHeart, BookOpen, Sparkles, Building2, Clock } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    // Calculate target date (20 days from now)
    const targetDate = new Date()
    targetDate.setDate(targetDate.getDate() + 20)
    targetDate.setHours(0, 0, 0, 0) // Set to midnight

    const updateTimer = () => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-accent">ConnectXGrow</div>
          <div className="hidden md:flex gap-8 items-center">
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition">About</Link>
            <Link href="#contributions" className="text-muted-foreground hover:text-foreground transition">Contribute</Link>
            <Link href="#benefits" className="text-muted-foreground hover:text-foreground transition">Benefits</Link>
            <Link href="#rewards" className="text-muted-foreground hover:text-foreground transition">Rewards</Link>
          </div>
          <button className="bg-accent text-accent-foreground px-6 py-2 rounded-full font-semibold hover:opacity-90 transition">
            Join Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-8 pb-20 md:pt-12 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-2">
              ConnectXGrow
            </h1>
            <p className="text-sm text-muted-foreground mb-3">Powered by <span className="text-accent font-semibold">TechSpire Solutions</span></p>
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Clock size={16} />
              <span>Launching in </span>
              <span className="tabular-nums">
                {timeLeft.days}:{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-muted-foreground mb-4">
              Where Students <span className="text-accent">Build, Contribute & Grow</span> Together
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-4 text-balance">
              A student-driven ecosystem where ideas meet real opportunities, skill development, and recognition.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Stay tuned for the most impactful student initiative ever introduced at <span className="font-semibold text-foreground">T.S. Mishra University</span>.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition flex items-center gap-2">
                Start Contributing <ArrowRight size={20} />
              </button>
              <button className="border-2 border-accent text-accent px-8 py-3 rounded-full font-semibold hover:bg-accent/10 transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-transparent rounded-3xl blur-3xl"></div>
              <div className="relative bg-card border border-border rounded-3xl p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Users className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Student-Driven</p>
                    <p className="text-sm text-muted-foreground">Ecosystem</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Award className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Fee Waivers</p>
                    <p className="text-sm text-muted-foreground">Certificates & More</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <TrendingUp className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Real Opportunities</p>
                    <p className="text-sm text-muted-foreground">Skill Development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About ConnectXGrow</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            ConnectXGrow is a collaborative platform designed to empower students by involving them in real tasks, real projects, and real opportunities inside the university. Students contribute through multiple categories and receive fee waivers, certificates, incentives, and industry exposure.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This initiative is proudly <span className="text-accent font-semibold">Powered by TechSpire Solutions</span>, ensuring modern execution, digital innovation, and seamless management.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
            <Target className="text-accent" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Vision</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            To create a global bridge where student ideas meet opportunities, growth, and impact — building a future where every student becomes an <span className="text-accent font-semibold">active contributor</span>, not a passive learner.
          </p>
        </div>
      </section>

      {/* Contribution Categories */}
      <section id="contributions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">How Students Can Contribute</h2>
            <p className="text-xl text-muted-foreground text-balance">Choose your path and earn rewards through meaningful contributions</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Megaphone,
                title: 'Marketing & Branding',
                description: 'Promote events, make reels, run social media campaigns',
                reward: 'Fee Waiver + Certificate'
              },
              {
                icon: Code,
                title: 'Tech & Innovation',
                description: 'Assist with website/app projects, data entry, prototypes',
                reward: 'Internship + Recognition'
              },
              {
                icon: GraduationCap,
                title: 'Admissions',
                description: 'School visits, inquiries, student counselling',
                reward: 'Recommendation + Incentive'
              },
              {
                icon: Calendar,
                title: 'Event Management',
                description: 'Registration, logistics, coordination',
                reward: 'Experience Certificate + Appreciation'
              },
              {
                icon: Palette,
                title: 'Creative & Design',
                description: 'Posters, writing, editing',
                reward: 'Portfolio Credit + Recognition'
              },
              {
                icon: HandHeart,
                title: 'Community & CSR',
                description: 'Donation drives, community events',
                reward: 'Leadership Certificate'
              },
              {
                icon: BookOpen,
                title: 'Research & Projects',
                description: 'Data collection, reports, innovation assistance',
                reward: 'Academic Credit + Exposure'
              },
            ].map((category, idx) => {
              const Icon = category.icon
              return (
                <div key={idx} className="bg-background border border-border rounded-2xl p-6 hover:border-accent/50 transition group">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <div className="bg-accent/10 border border-accent/30 rounded-lg px-3 py-2">
                    <p className="text-sm font-semibold text-accent">Reward: {category.reward}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* College Benefits Section */}
      <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">College Benefits</h2>
            <p className="text-xl text-muted-foreground text-balance">How ConnectXGrow transforms the university ecosystem</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Cost Efficiency',
                description: 'Student-handled tasks reduce workload and save 30–40% resources.'
              },
              {
                icon: Megaphone,
                title: 'Brand Visibility',
                description: 'Student-led digital campaigns increase online reach.'
              },
              {
                icon: Zap,
                title: 'Innovation Culture',
                description: 'Real student projects foster creativity and skill growth.'
              },
              {
                icon: Users,
                title: 'Admission Boost',
                description: 'Strong word-of-mouth from student community.'
              },
              {
                icon: Award,
                title: 'Recognition & Credibility',
                description: 'An empowered, active student ecosystem builds a trusted brand image.'
              },
              {
                icon: Heart,
                title: 'Sustainability',
                description: 'A self-growing institution where students contribute continuously.'
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} className="bg-background border border-border rounded-2xl p-6 hover:border-accent/50 transition group">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Fee Waiver System Section */}
      <section id="rewards" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Fee Waiver System</h2>
            <p className="text-xl text-muted-foreground text-balance mb-2">Value-for-Value Model</p>
            <p className="text-lg text-muted-foreground">Earn fee waivers as you contribute more to the community</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                tier: 'Tier 1',
                subtitle: 'Single Task / Project',
                rewards: ['Certificate', 'Mention'],
                waiver: 'Certificate + Mention'
              },
              {
                tier: 'Tier 2',
                subtitle: '2-3 Meaningful Contributions',
                rewards: ['Certificate', 'Fee Waiver'],
                waiver: '₹500–1000 waiver or 1–2% fee reduction',
                highlight: true
              },
              {
                tier: 'Tier 3',
                subtitle: 'Consistent Contributor',
                rewards: ['Certificate', 'Fee Waiver', 'Recommendation Letter'],
                waiver: '3–5% fee waiver + Recommendation Letter'
              }
            ].map((tier, idx) => (
              <div key={idx} className={`rounded-2xl border p-8 transition ${tier.highlight ? 'bg-accent/10 border-accent md:scale-105 shadow-lg' : 'bg-background border-border'}`}>
                <h3 className="text-2xl font-bold mb-2">{tier.tier}</h3>
                <p className="text-muted-foreground mb-6 font-medium">{tier.subtitle}</p>
                <div className={`px-4 py-3 rounded-lg font-semibold mb-6 text-center ${tier.highlight ? 'bg-accent text-accent-foreground' : 'bg-accent/20 text-accent border border-accent/30'}`}>
                  Reward: {tier.waiver}
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.rewards.map((reward, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                      {reward}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition ${tier.highlight ? 'bg-accent text-accent-foreground hover:opacity-90' : 'border border-accent text-accent hover:bg-accent/10'}`}>
                  Start Contributing
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-card/50 border-y border-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Make an Impact?</h2>
          <p className="text-xl text-muted-foreground mb-8 text-balance">Join the student-driven ecosystem where your contributions matter. Build, contribute, and grow together.</p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button className="bg-accent text-accent-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition flex items-center gap-2">
              Get Started Now <ArrowRight size={20} />
            </button>
            <button className="border-2 border-accent text-accent px-8 py-4 rounded-full font-semibold hover:bg-accent/10 transition">
              Learn More
            </button>
          </div>
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Empowering students to connect, contribute, and grow together.</p>
            <p className="text-accent font-semibold">Powered by TechSpire Solutions</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">ConnectXGrow</h3>
            <p className="text-muted-foreground text-sm mb-2">Where Students Build, Contribute & Grow Together</p>
            <p className="text-xs text-muted-foreground">Powered by <span className="text-accent font-semibold">TechSpire Solutions</span></p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#about" className="hover:text-foreground transition">About</Link></li>
              <li><Link href="#contributions" className="hover:text-foreground transition">Contribute</Link></li>
              <li><Link href="#benefits" className="hover:text-foreground transition">Benefits</Link></li>
              <li><Link href="#rewards" className="hover:text-foreground transition">Rewards</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">University</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>T.S. Mishra University</li>
              <li>Student-Driven Ecosystem</li>
              <li>Launching in 20 Days</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Powered By</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="text-accent font-semibold">TechSpire Solutions</li>
              <li>Modern Execution</li>
              <li>Digital Innovation</li>
              <li>Seamless Management</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 ConnectXGrow. All rights reserved. Powered by <span className="text-accent font-semibold">TechSpire Solutions</span>.</p>
        </div>
      </footer>
    </main>
  )
}
