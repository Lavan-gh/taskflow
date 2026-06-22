
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Kanban, 
  CheckSquare, 
  BarChart2, 
  Settings, 
  LogOut,
  Sparkles,
  Command
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Kanban, label: "Kanban Board", href: "/kanban" },
  { icon: CheckSquare, label: "My Tasks", href: "/tasks" },
  { icon: BarChart2, label: "Analytics", href: "/analytics" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-border bg-card">
      <SidebarHeader className="p-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <Command className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-foreground">
            FlowForge<span className="text-primary">AI</span>
          </span>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="px-4">
        <SidebarMenu className="mt-4">
          <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
            Navigation
          </p>
          {NAV_ITEMS.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.href}
                className={cn(
                  "py-6 px-4 rounded-xl transition-all duration-200",
                  pathname === item.href 
                    ? "bg-primary/10 text-primary hover:bg-primary/20" 
                    : "hover:bg-secondary/80 text-muted-foreground"
                )}
              >
                <Link href={item.href} className="flex items-center gap-3">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                  <span className="font-headline font-medium text-sm">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="my-6 opacity-20" />

        <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-headline font-bold uppercase tracking-wider text-primary">Pro Feature</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4 font-body">
            Unlock advanced AI workflows and team collaboration tools.
          </p>
          <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg text-xs font-headline font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Upgrade Plan
          </button>
        </div>
      </SidebarContent>

      <SidebarFooter className="p-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="py-6 px-4 rounded-xl hover:bg-rose-500/10 hover:text-rose-500 text-muted-foreground transition-all">
              <LogOut className="h-5 w-5" />
              <span className="font-headline font-medium text-sm">Log Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
