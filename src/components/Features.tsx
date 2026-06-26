import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Image, Video, Music, CheckCircle2 } from 'lucide-react';

export default function Features() {
  return (
    <>
      {/* Features Section */}
      <section className="py-24 bg-surface border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Enterprise-Grade Performance
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted text-lg"
            >
              We didn't just build a converter; we built a dedicated engine for your media workflow.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Lightning Fast', desc: 'Powered by native processing engines, ensuring conversions happen in seconds, not minutes.', color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { icon: Shield, title: 'Absolute Privacy', desc: 'Your files are never looked at, shared, or indexed. Everything is wiped permanently within an hour.', color: 'text-purple-500', bg: 'bg-purple-500/10' },
              { icon: CheckCircle2, title: 'Lossless Quality', desc: 'Preserve the exact bitrate and resolution. Only compress or downscale if you explicitly ask.', color: 'text-green-500', bg: 'bg-green-500/10' },
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-4 hover:border-zinc-700 transition-colors"
              >
                <div className={`w-12 h-12 ${feature.bg} ${feature.color} rounded-xl flex items-center justify-center`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Formats */}
      <section className="py-24 max-w-5xl mx-auto px-6 text-center space-y-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-white"
        >
          Formats We Support
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6 text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-surface border border-zinc-800 space-y-4 hover:bg-zinc-900 transition-colors"
          >
            <div className="flex items-center gap-3 text-lg font-semibold text-white border-b border-zinc-800 pb-4">
              <Image className="text-blue-500" /> Images
            </div>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> PNG → JPG, WEBP</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> JPG → PNG, WEBP</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> WEBP → PNG, JPG</li>
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-surface border border-zinc-800 space-y-4 hover:bg-zinc-900 transition-colors"
          >
            <div className="flex items-center gap-3 text-lg font-semibold text-white border-b border-zinc-800 pb-4">
              <Video className="text-purple-500" /> Videos
            </div>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> MP4, MOV, AVI</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> WEBM, MKV</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" /> Cross-convert easily</li>
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-surface border border-zinc-800 space-y-4 hover:bg-zinc-900 transition-colors"
          >
            <div className="flex items-center gap-3 text-lg font-semibold text-white border-b border-zinc-800 pb-4">
              <Music className="text-green-500" /> Audio
            </div>
            <ul className="space-y-2 text-muted">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500/50" /> MP3, WAV, OGG</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500/50" /> AAC, FLAC</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500/50" /> Extract audio from video</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </>
  );
}
