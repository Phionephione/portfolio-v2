"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Void Speak",
    desc: "AI-powered moderation platform built with Gemini AI for real-time toxicity analysis.",
    link: "https://voidspeak.vercel.app", // Replace with your actual live link
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
  },
  {
    title: "Strategic AI OS",
    desc: "Probabilistic forecasting tool modeling decade-scale future scenarios.",
    link: "https://chiragbj.vercel.app", 
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa"
  },
  {
    title: "Skin AI Pro",
    desc: "Computer vision healthcare application for early skin cancer detection feedback.",
    link: "https://chiragbj.vercel.app", 
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef"
  },
  {
    title: "Job AI",
    desc: "Global career search engine with real-time data fetching and AI filtering.",
    link: "https://chiragbj.vercel.app", 
    img: "https://images.unsplash.com/photo-1586281380349-631533a3c947"
  }
];

export default function Work() {
  return (
    <main>
      <div className="magic-glow" />
      <Navbar />
      <div className="max-w-5xl mx-auto pt-40 px-6 pb-20">
        <h1 className="text-6xl font-bold mb-16 tracking-tight">Work</h1>
        
        <div className="space-y-32">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <div className="relative aspect-video rounded-[40px] overflow-hidden border border-white/10 mb-8 cursor-pointer">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-500" />
                </div>
              </a>
              
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
                  <p className="text-gray-400 max-w-xl">{project.desc}</p>
                </div>
                <a 
                  href={project.link} 
                  target="_blank" 
                  className="flex items-center gap-2 text-sky-400 font-bold hover:underline"
                >
                  View live project <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}