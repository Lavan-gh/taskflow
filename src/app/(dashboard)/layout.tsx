
"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { InsightsDrawer } from "@/components/dashboard/InsightsDrawer";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <DashboardSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-auto bg-background p-0">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/40 bg-background/80 px-6 backdrop-blur-md">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-md w-full hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Quick search (Ctrl+K)" 
                  className="h-10 w-full rounded-xl border border-border/50 bg-secondary/50 pl-10 pr-4 text-sm font-body outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setDrawerOpen(true)}
                className="hidden sm:flex gap-2 border-primary/30 text-primary hover:bg-primary/5 rounded-xl font-headline"
              >
                <Sparkles className="h-4 w-4" />
                AI Insights
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl text-muted-foreground">
                <Bell className="h-5 w-5" />
              </Button>
              <div className="h-8 w-px bg-border/40 mx-2" />
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold font-headline leading-none">Alex Rivera</p>
                  <p className="text-[10px] text-muted-foreground font-body mt-1">Free Plan</p>
                </div>
                <Avatar className="h-9 w-9 border-2 border-primary/20 ring-2 ring-primary/10">
                  <AvatarImage src="https://picsum.photos/seed/user42/200/200" />
                  <AvatarFallback>AR</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-8 space-y-8">
            {children}
          </main>

          <InsightsDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
