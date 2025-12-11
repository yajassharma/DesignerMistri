import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Construction, Award } from 'lucide-react';
import MagicBento, { BentoCardProps } from './MagicBento';

// Removed titles/descriptions as requested, just keeping the visual structure
const portfolioItems: BentoCardProps[] = [
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.03.jpeg",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.03%20(1).jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.04%20(2).jpeg",
    colSpan: 1,
    rowSpan: 2
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.30%20(1).jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.35.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2001.16.39.jpeg",
    colSpan: 2,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.35%20(1).jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.02.jpeg",
    colSpan: 1,
    rowSpan: 2
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.35%20(1).jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.04%20(1).jpeg",
    colSpan: 2,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.34.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.02.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.30.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.37.jpeg",
    colSpan: 2,
    rowSpan: 2
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-10%20at%2000.58.04.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.33.jpeg",
    colSpan: 1,
    rowSpan: 1
  },
  {
    image: "https://ik.imagekit.io/yajas/WhatsApp%20Image%202025-12-09%20at%2021.04.29.jpeg",
    colSpan: 1,
    rowSpan: 1
  }
];

export const Portfolio = () => {
  return (
    <div className="pt-28 md:pt-32 relative min-h-screen">
      
      {/* Background handling - Transparent top to show LiquidEther */}
       <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Top gradient: Transparent to White */}
          <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-transparent via-white/80 to-white" />
          {/* Solid background for the rest */}
          <div className="absolute top-[600px] left-0 right-0 bottom-0 bg-white" />
       </div>

      <div className="relative z-10">
        
        {/* --- Founder Section (Simplified & Light Theme) --- */}
        <div className="max-w-[1400px] mx-auto px-6 mb-24">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="max-w-4xl"
            >
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                        <Construction className="w-5 h-5" />
                    </div>
                    <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">Leadership</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight mb-6">
                    Engineering intelligence <br/> into every square foot.
                </h1>
                
                <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl relative overflow-hidden group hover:border-orange-200 transition-colors">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Quote className="w-24 h-24 text-slate-900" />
                    </div>
                    
                    <div className="relative z-10">
                        <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mb-6">
                           Founded by <strong className="text-slate-900">Himanshu</strong>, a Civil Engineer with deep roots in high-rise construction. 
                           Drawing from over 3 years of field experience on landmark projects like <span className="text-slate-900 border-b border-orange-300">DLF The Arbour</span> and <span className="text-slate-900 border-b border-orange-300">Anant Raj Estate Residences</span>, 
                           we bring corporate-grade precision to your home.
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-900">
                            <span className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">
                                <Award className="w-4 h-4 text-orange-500" /> 42-Storey Tower Execution
                            </span>
                            <span className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">
                                <Award className="w-4 h-4 text-orange-500" /> 3+ Years Field Expertise
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* --- Gallery Grid --- */}
        <div className="max-w-[1400px] mx-auto px-6 pb-32">
            <div className="flex items-end justify-between mb-12 border-b border-slate-100 pb-8">
                <div>
                    <h2 className="text-3xl font-serif text-slate-900">Selected Works</h2>
                    <p className="text-slate-500 mt-2">A visual archive of our construction milestones.</p>
                </div>
                <div className="hidden md:block text-slate-400 text-sm font-mono">
                    Updated: Oct 2024
                </div>
            </div>

            <MagicBento 
                items={portfolioItems}
                enableStars={true}
                enableSpotlight={true}
                spotlightRadius={300}
                enableBorderGlow={true}
                glowColor="249, 115, 22"
                cardBackgroundColor="#f8fafc" // Light slate background for cards
                borderColor="rgba(0,0,0,0.05)"
                particleColor="249, 115, 22"
            />
        </div>

      </div>
    </div>
  );
};