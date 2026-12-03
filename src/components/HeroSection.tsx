import { ArrowDown, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../hooks/usePortfolio'
import Avatar from './Avatar'
import SocialLinks from './SocialLinks'

export default function HeroSection() {
  const { profile } = usePortfolio()
  const reduce = useReducedMotion()

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 25 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay },
        }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-16"
    >
      {/* Background effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-accent-purple/20 blur-3xl" />
        <div className="animate-blob absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-accent-magenta/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="order-2 text-center lg:order-1 lg:text-left">

          <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-300">
            <Sparkles size={16} className="text-sky-400" />
            Computer Science Undergraduate
          </motion.div>

          <motion.h1
            {...fade(0.1)}
            className="chrome-text text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            {profile.heroHeading}
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl lg:text-2xl"
          >
            {profile.heroSubtitle}
          </motion.p>

          <motion.p
            {...fade(0.3)}
            className="accent-text mt-5 text-xl font-semibold sm:text-2xl"
          >
            {profile.heroTagline}
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-9">
            <SocialLinks />
          </motion.div>

          <motion.a
            {...fade(0.5)}
            href="#projects"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-1 hover:shadow-purple-500/40 sm:text-lg"
          >
            Explore My Work
            <ArrowDown size={20} />
          </motion.a>
        </div>

        {/* RIGHT AVATAR */}
        <motion.div
          {...fade(0.3)}
          className="order-1 flex items-center justify-center lg:order-2"
        >
          <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[460px] lg:w-[460px]">
            <div className="absolute inset-0 rounded-full border border-sky-400/20 shadow-[0_0_80px_rgba(56,189,248,0.12)]" />
            <div className="absolute inset-5 rounded-full border border-purple-400/20" />
            <div className="relative z-10 scale-110 sm:scale-125">
              <Avatar />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}