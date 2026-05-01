"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const Github = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

export default function Contact() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter">Let's Connect</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you want to discuss DevOps, automation, or just say hi, my inbox is always open!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email */}
          <motion.a
            href="mailto:padhisohan10@gmail.com"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative rounded-3xl p-8 bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 flex flex-col items-center overflow-hidden cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br from-red-400 to-rose-600 bg-opacity-20 shadow-[0_0_30px_rgba(225,29,72,0.1)] group-hover:shadow-[0_0_30px_rgba(225,29,72,0.3)] transition-shadow duration-500">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Email</h3>
            <p className="text-gray-400 text-sm font-medium transition-colors group-hover:text-gray-200">padhisohan10@gmail.com</p>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-400 to-rose-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none" />
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://linkedin.com/in/sohan-padhi-7107232b9"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative rounded-3xl p-8 bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 flex flex-col items-center overflow-hidden cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br from-blue-400 to-indigo-600 bg-opacity-20 shadow-[0_0_30px_rgba(79,70,229,0.1)] group-hover:shadow-[0_0_30px_rgba(79,70,229,0.3)] transition-shadow duration-500">
              <Linkedin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
            <p className="text-gray-400 text-sm font-medium transition-colors group-hover:text-gray-200">sohan-padhi-7107232b9</p>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400 to-indigo-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none" />
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/sohan688"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative rounded-3xl p-8 bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 flex flex-col items-center overflow-hidden cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br from-gray-400 to-gray-600 bg-opacity-20 shadow-[0_0_30px_rgba(156,163,175,0.1)] group-hover:shadow-[0_0_30px_rgba(156,163,175,0.3)] transition-shadow duration-500">
              <Github className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">GitHub</h3>
            <p className="text-gray-400 text-sm font-medium transition-colors group-hover:text-gray-200">sohan688</p>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-400 to-gray-600 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
