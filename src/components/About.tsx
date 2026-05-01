"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative z-20 bg-[#121212] py-24 px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl p-10 md:p-16 bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl"
        >
          {/* Decorative background glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mb-8 rounded-full" />
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                DevOps Engineer focused on automation, CI/CD pipelines, and cloud infrastructure. 
                I build systems that are scalable, reliable, and production-ready.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
