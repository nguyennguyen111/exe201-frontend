// src/components/home/CallToActionSection.jsx
import { motion } from 'framer-motion'

export default function CallToActionSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-400 to-red-500 text-white text-center rounded-t-3xl mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to transform your physique?
        </h2>
        <p className="text-base md:text-lg opacity-90 mb-10 max-w-xl mx-auto">
          Book a session with a coach in just 1 minute – no strings attached, no
          hidden fees.
        </p>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: '0 18px 40px rgba(0,0,0,0.25)'
          }}
          whileTap={{ scale: 0.97 }}
          className="px-10 py-4 text-lg font-semibold bg-white text-orange-600 rounded-xl shadow-md"
        >
          Explore the program
        </motion.button>

        <motion.p
          className="mt-4 text-xs md:text-sm text-white/80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.2 }}
        >
          Free initial consultation and body composition assessment.
        </motion.p>
      </motion.div>
    </section>
  )
}
