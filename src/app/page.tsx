
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Command, ArrowRight, Sparkles, CheckCircle2, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 -left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <header className="absolute top-0 left-0 right-0 h-20 flex items-center justify-between px-8 md:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <Command className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tight">FlowForge<span className="text-primary">AI</span></span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="font-headline hover:bg-white/5">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button className="font-headline rounded-xl px-6 bg-white text-black hover:bg-white/90 shadow-xl shadow-white/10">Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl w-full text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-headline font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Sparkles className="h-4 w-4 fill-primary" />
          Next-Generation Productivity
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold font-headline tracking-tighter mb-6 leading-[0.9] animate-in fade-in slide-in-from-bottom-6 duration-700">
          Forge your focus <br /> with <span className="text-primary">Intelligence.</span>
        </h1>
        
        <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-900">
          FlowForge AI combines smart task management with generative intelligence to help you break down complex goals and achieve peak performance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <Link href="/dashboard">
            <Button className="h-16 px-10 rounded-2xl text-lg font-headline gap-3 bg-primary text-primary-foreground hover:scale-[1.02] transition-transform shadow-2xl shadow-primary/30">
              Go to Dashboard
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="outline" className="h-16 px-10 rounded-2xl text-lg font-headline border-white/10 hover:bg-white/5">
            View Features
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-in fade-in slide-in-from-bottom-12 duration-1200">
          {[
            { icon: Zap, title: "AI Subtasks", desc: "Instantly break down big goals into manageable steps." },
            { icon: CheckCircle2, title: "Smart Kanban", desc: "Visualize and manage tasks with drag-and-drop precision." },
            { icon: Shield, title: "Secure & Fast", desc: "Full-stack protection for your personal productivity data." },
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-sm">
              <feature.icon className="h-8 w-8 text-primary mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-headline font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="absolute bottom-8 left-0 right-0 px-8 text-center text-muted-foreground text-xs font-body opacity-50">
        &copy; 2024 FlowForge AI. Built for builders, by builders.
      </footer>
    </div>
  );
}
