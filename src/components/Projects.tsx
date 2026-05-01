"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "CI/CD Pipeline for Portfolio",
    category: "CI/CD & Automation",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2376&auto=format&fit=crop",
    customContent: (
      <div className="flex flex-col h-full">
        <p className="text-gray-400 leading-relaxed text-sm mb-4">
          Automated deployment pipeline using Docker and GitHub Actions.
        </p>
        <ul className="text-gray-500 text-sm space-y-1 mb-4 flex-grow">
          <li>• Containerized app using Docker</li>
          <li>• CI/CD pipeline with GitHub Actions</li>
          <li>• Deployed on AWS EC2</li>
          <li>• Zero-downtime deployment</li>
        </ul>
        <p className="text-emerald-400 text-sm font-semibold mt-auto">
          Reduced deployment time by 80%
        </p>
      </div>
    )
  },
  {
    title: "Global Infrastructure as Code",
    category: "Cloud Architecture",
    description: "Automated provisioning of multi-region cloud environments using Terraform and CI/CD pipelines.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2344&auto=format&fit=crop"
  },
  {
    title: "Kubernetes Orchestration",
    category: "Containerization",
    description: "Orchestrated a zero-downtime migration of legacy monoliths to a highly available K8s cluster.",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=2340&auto=format&fit=crop"
  }
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">Selected Work</h2>
          <p className="text-gray-400 text-lg mb-16 max-w-xl">
            A showcase of recent projects blending robust engineering with striking visual design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors duration-500 cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors duration-300 ml-4">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                  {project.title}
                </h3>
                {project.customContent ? (
                  project.customContent
                ) : (
                  <p className="text-gray-400 leading-relaxed text-sm flex-grow">
                    {project.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
