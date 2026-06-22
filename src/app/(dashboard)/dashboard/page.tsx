
"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { TaskAnalytics } from "@/components/dashboard/TaskAnalytics";
import { AISubtaskBreakdown } from "@/components/dashboard/AISubtaskBreakdown";
import { 
  CheckCircle2, 
  ListTodo, 
  Flame, 
  Percent, 
  ArrowRight,
  Sparkles,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline tracking-tighter">
            Good Morning, <span className="text-primary">Alex</span>
          </h1>
          <p className="text-muted-foreground mt-2 font-body max-w-lg">
            You have <span className="text-foreground font-semibold">4 high-priority tasks</span> that need your attention today. Let's make it count.
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="rounded-xl font-headline gap-2 h-11 px-6 shadow-lg shadow-primary/20">
            <Zap className="h-4 w-4 fill-primary-foreground" />
            Start Focus Session
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Tasks" 
          value={32} 
          icon={ListTodo} 
          trend={{ value: 12, isUp: true }} 
        />
        <StatCard 
          title="Completion Rate" 
          value="84.2%" 
          icon={Percent} 
          trend={{ value: 5, isUp: true }} 
        />
        <StatCard 
          title="Productivity Streak" 
          value="12 Days" 
          icon={Flame} 
          trend={{ value: 2, isUp: true }} 
        />
        <StatCard 
          title="Tasks Completed" 
          value={128} 
          icon={CheckCircle2} 
          trend={{ value: 8, isUp: true }} 
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <TaskAnalytics />
          
          <div className="p-8 rounded-3xl bg-gradient-to-r from-primary to-primary/60 text-primary-foreground relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-md">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 fill-primary-foreground" />
                  <span className="text-xs font-headline font-bold uppercase tracking-widest opacity-80">AI Suggestion</span>
                </div>
                <h3 className="text-2xl font-headline font-bold mb-2 leading-tight">Your peak focus hours are between 9 AM and 11 AM.</h3>
                <p className="text-sm font-body opacity-90 leading-relaxed">
                  We recommend scheduling your "Project Alpha" subtasks during this window to maximize efficiency.
                </p>
              </div>
              <Button variant="secondary" className="rounded-xl font-headline h-12 px-8 shrink-0 hover:bg-white hover:text-primary transition-all">
                Schedule Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            {/* Abstract Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
          </div>
        </div>

        <div className="space-y-6">
          <AISubtaskBreakdown />
          
          <div className="bg-card/30 border border-border/50 rounded-2xl p-6">
            <h4 className="font-headline font-bold mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Recent Progress
            </h4>
            <div className="space-y-4">
              {[
                { label: "Design System", progress: 85, color: "bg-primary" },
                { label: "Frontend Dev", progress: 42, color: "bg-amber-500" },
                { label: "Marketing Kit", progress: 15, color: "bg-rose-500" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-headline">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-bold">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary/50 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", item.color)} 
                      style={{ width: `${item.progress}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-xs text-muted-foreground font-headline hover:text-foreground">
              View Detailed Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
