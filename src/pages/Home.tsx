import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Image, Video, Music, CheckCircle2, ChevronDown } from 'lucide-react';
import FileConverter from '../components/FileConverter';
import Hero from '../components/Hero';
import Features from '../components/Features';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-text selection:bg-primary/30">
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="font-bold text-xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
            <span className="text-white">U</span>
          </div>
          Universal
        </div>
      </nav>

      {/* Hero Section */}
      <Hero 
        onCtaClick={() => {
          document.getElementById('converter-section')?.scrollIntoView({ behavior: 'smooth' });
        }} 
      />

      <main className="flex-1 flex flex-col items-center pb-16 px-6 relative" id="converter-section">
        <FileConverter />

        {/* Stats & Trust */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto w-full border-t border-zinc-800/50 pt-12"
        >
          {[
            { label: 'Files Converted', value: '1M+' },
            { label: 'Supported Formats', value: '25+' },
            { label: 'Max File Size', value: '100MB' },
            { label: 'Auto Deletion', value: '1 Hour' },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <div className="text-3xl font-bold text-text">{stat.value}</div>
              <div className="text-sm font-medium text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </main>

      <Features />

      {/* How It Works */}
      <section className="py-24 max-w-5xl mx-auto px-6 text-center space-y-16">
        <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            { step: '1', title: 'Upload File', desc: 'Drag and drop your file into the secure dropzone area. We support up to 100MB per file.' },
            { step: '2', title: 'Select Format', desc: 'Choose your desired output format. Our engine automatically detects the optimal settings.' },
            { step: '3', title: 'Download', desc: 'Click convert and download your new file instantly. Your original file is safely deleted.' },
          ].map((item, i) => (
            <div key={i} className="relative p-6 rounded-2xl bg-surface border border-zinc-800 space-y-4">
              <div className="text-5xl font-black text-zinc-800 absolute top-4 right-4 opacity-50">{item.step}</div>
              <h3 className="text-xl font-semibold text-text relative z-10">{item.title}</h3>
              <p className="text-muted relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-surface border-y border-zinc-800/50">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <h2 className="text-3xl font-bold tracking-tight text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: 'Are my files secure?', a: 'Absolutely. All files are processed in a secure environment and are automatically permanently deleted 1 hour after conversion.' },
              { q: 'Is there a file size limit?', a: 'Yes, currently the maximum file size limit is 100MB for the free tier.' },
              { q: 'Do you keep a copy of my files?', a: 'No. We respect your privacy. Files are never stored permanently, indexed, or shared with third parties.' },
              { q: 'Will the quality be reduced?', a: 'No. By default, our conversion engines use lossless encoding or high-quality presets to ensure your files look and sound exactly the same.' },
            ].map((faq, i) => (
              <div key={i} className="border-b border-zinc-800 pb-6">
                <h3 className="text-lg font-medium text-text mb-2">{faq.q}</h3>
                <p className="text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-primary/5" />
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[800px] rounded-full bg-primary/20 blur-[150px]" 
        />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Ready to convert your files?</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Experience the fastest, most private way to transform your media formats.
            No signup required.
          </p>
          <div className="pt-4">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-primary hover:bg-primary/90 transition-colors rounded-xl shadow-lg shadow-primary/25"
            >
              Start Converting Now
              <Zap className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-muted text-sm">
            © {new Date().getFullYear()} Universal File Converter. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-muted">
            <a href="#" className="hover:text-text transition-colors">Privacy</a>
            <a href="#" className="hover:text-text transition-colors">Terms</a>
            <a href="#" className="hover:text-text transition-colors">API (Coming Soon)</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
