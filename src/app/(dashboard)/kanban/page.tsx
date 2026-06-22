
"use client";

import { KanbanBoard } from "@/components/dashboard/KanbanBoard";
import { Button } from "@/components/ui/button";
import { Plus, Filter, SortAsc, LayoutGrid, List } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function KanbanPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline tracking-tighter">Workflow Board</h1>
          <p className="text-muted-foreground mt-2 font-body">
            Manage your task progression across different stages of your pipeline.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="rounded-xl border-border/50">
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-xl border-border/50">
            <SortAsc className="h-4 w-4" />
          </Button>
          <Button className="rounded-xl font-headline gap-2 h-11 px-6">
            <Plus className="h-4 w-4" />
            New Task
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-border/40 pb-4">
        <Tabs defaultValue="board">
          <TabsList className="bg-secondary/50 rounded-xl p-1">
            <TabsTrigger value="board" className="rounded-lg gap-2 data-[state=active]:bg-card data-[state=active]:text-foreground font-headline text-xs px-4">
              <LayoutGrid className="h-3.5 w-3.5" />
              Board View
            </TabsTrigger>
            <TabsTrigger value="list" className="rounded-lg gap-2 data-[state=active]:bg-card data-[state=active]:text-foreground font-headline text-xs px-4">
              <List className="h-3.5 w-3.5" />
              List View
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-4 text-xs font-body text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-rose-500" /> High Priority
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-amber-500" /> Medium
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" /> Low
          </div>
        </div>
      </div>

      <KanbanBoard />
    </div>
  );
}
