import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onCtaClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:pb-40">
      {/* 3D Animated Background Gradients */}
      <div className="absolute inset-0 -z-10 bg-background overflow-hidden">
        {/* Ambient base layer */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-background to-background" />

        {/* Floating gradient orbs */}
        <motion.div
          animate={{
            rotate: [0, 90, 0],
            scale: [1, 1.2, 1],
            x: ["-10%", "10%", "-10%"],
            y: ["-10%", "10%", "-10%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full mix-blend-screen"
          style={{
            background: "radial-gradient(circle, rgba(147,51,234,0.35) 0%, rgba(79,70,229,0.15) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <motion.div
          animate={{
            rotate: [0, -90, 0],
            scale: [1, 1.3, 1],
            x: ["10%", "-10%", "10%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[10%] -right-[20%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full mix-blend-screen"
          style={{
            background: "radial-gradient(circle, rgba(236,72,153,0.3) 0%, rgba(244,63,94,0.1) 40%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />

        <motion.div
          animate={{
            rotate: [0, 180, 0],
            scale: [1, 1.5, 1],
            x: ["0%", "20%", "0%"],
            y: ["0%", "15%", "0%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute -bottom-[20%] left-[20%] w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full mix-blend-screen"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(14,165,233,0.1) 40%, transparent 70%)",
            filter: "blur(120px)",
          }}
        />
        
        {/* Subtle grid pattern for depth */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Universal File Converter
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              Transform your files instantly. Secure, fast, and entirely free. Convert images, videos, audio, and documents to any format with just a few clicks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <button
              onClick={onCtaClick}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200"
            >
              Start Converting
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
