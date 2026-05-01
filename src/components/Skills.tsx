"use client";

import { motion } from "framer-motion";
import { Workflow, Box, Cloud, Network, Activity, Shield } from "lucide-react";
import { FaGithub, FaJenkins, FaDocker, FaAws, FaGitlab, FaLinux } from "react-icons/fa";
import { SiKubernetes, SiPrometheus, SiGrafana, SiSonarqubeserver } from "react-icons/si";

const skills = [
  {
    category: "CI/CD",
    tools: [
      { name: "GitHub Actions", icon: FaGithub, brandColor: "text-white" },
      { name: "Jenkins", icon: FaJenkins, brandColor: "text-[#D24939]" },
      { name: "GitLab", icon: FaGitlab, brandColor: "text-[#FC6D26]" }
    ],
    icon: Workflow,
    color: "from-blue-400 to-indigo-500"
  },
  {
    category: "SAST Tools",
    tools: [
      { name: "SonarQube", icon: SiSonarqubeserver, brandColor: "text-[#4E9BCD]" }
    ],
    icon: Shield,
    color: "from-purple-400 to-fuchsia-500"
  },
  {
    category: "Containers",
    tools: [
      { name: "Docker", icon: FaDocker, brandColor: "text-[#2496ED]" }
    ],
    icon: Box,
    color: "from-emerald-400 to-teal-500"
  },
  {
    category: "Cloud & OS",
    tools: [
      { name: "AWS", icon: FaAws, brandColor: "text-[#FF9900]" },
      { name: "Linux", icon: FaLinux, brandColor: "text-white" }
    ],
    icon: Cloud,
    color: "from-orange-400 to-amber-500"
  },
  {
    category: "Orchestration",
    tools: [
      { name: "Kubernetes", icon: SiKubernetes, brandColor: "text-[#326CE5]" }
    ],
    icon: Network,
    color: "from-blue-500 to-cyan-500"
  },
  {
    category: "Monitoring",
    tools: [
      { name: "Prometheus", icon: SiPrometheus, brandColor: "text-[#E6522C]" },
      { name: "Grafana", icon: SiGrafana, brandColor: "text-[#F46800]" }
    ],
    icon: Activity,
    color: "from-rose-400 to-pink-500"
  }
];

export default function Skills() {
  return (
    <section className="relative z-20 bg-[#121212] py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">Core Stack</h2>
          <p className="text-gray-400 text-lg max-w-xl">
            The tools and technologies I use to build, deploy, and monitor scalable infrastructure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const CategoryIcon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-3xl p-8 bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${skill.color} bg-opacity-20`}>
                  <CategoryIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{skill.category}</h3>
                
                <div className="flex flex-wrap justify-center gap-4 mt-2 z-10 relative w-full">
                  {skill.tools.map((tool, idx) => {
                    const ToolIcon = tool.icon;
                    return (
                      <div key={idx} className="group/tool flex flex-col items-center gap-2 p-2 rounded-xl hover:bg-white/5 transition-all cursor-default">
                        <ToolIcon className={`w-10 h-10 ${tool.brandColor} drop-shadow-lg transition-transform duration-300 group-hover/tool:scale-110 group-hover/tool:-translate-y-1`} />
                        <span className="text-[11px] font-medium text-gray-400 group-hover/tool:text-white transition-colors">{tool.name}</span>
                      </div>
                    );
                  })}
                </div>

                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
