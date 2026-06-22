
"use client";

import { useState } from "react";
import { type Task, type Status } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MoreHorizontal, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL_TASKS: Task[] = [
  {
    id: "1",
    title: "Project Alpha Launch",
    description: "Coordinate with the marketing team for the final reveal.",
    status: "todo",
    priority: "high",
    dueDate: "2023-12-25",
    createdAt: "2023-12-01",
    subtasks: [],
    category: "Marketing"
  },
  {
    id: "2",
    title: "Update API Documentation",
    description: "Review and update the REST endpoints for v2 release.",
    status: "in-progress",
    priority: "medium",
    dueDate: "2023-12-20",
    createdAt: "2023-12-05",
    subtasks: [],
    category: "Development"
  },
  {
    id: "3",
    title: "Client Feedback Review",
    description: "Go through the latest survey results and extract insights.",
    status: "completed",
    priority: "low",
    dueDate: "2023-12-15",
    createdAt: "2023-12-10",
    subtasks: [],
    category: "Customer Success"
  }
];

const COLUMNS: { label: string; value: Status }[] = [
  { label: "To Do", value: "todo" },
  { label: "In Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      case "medium": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "low": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      default: return "bg-slate-500/10 text-slate-500 border-slate-500/20";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map((column) => (
        <div key={column.value} className="kanban-column group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <h4 className="font-headline font-semibold text-foreground/80">{column.label}</h4>
              <Badge variant="secondary" className="rounded-full bg-secondary/50 h-5 px-1.5 min-w-[1.25rem] flex justify-center">
                {tasks.filter(t => t.status === column.value).length}
              </Badge>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {tasks
              .filter((task) => task.status === column.value)
              .map((task) => (
                <Card key={task.id} className="kanban-card group/card">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className={cn("text-[10px] font-bold uppercase tracking-tighter h-5", getPriorityColor(task.priority))}>
                      {task.priority}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover/card:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  <h5 className="font-semibold text-sm mb-1 leading-tight">{task.title}</h5>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
                    {task.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="text-[10px] font-medium">{task.dueDate}</span>
                    </div>
                    {task.category && (
                      <span className="text-[10px] font-medium text-primary bg-primary/5 px-1.5 py-0.5 rounded">
                        {task.category}
                      </span>
                    )}
                  </div>
                </Card>
              ))}
          </div>

          <Button variant="ghost" className="mt-auto w-full border border-dashed border-border hover:bg-muted/30 text-muted-foreground text-xs gap-2 py-6">
            <Plus className="h-4 w-4" />
            Add New Task
          </Button>
        </div>
      ))}
    </div>
  );
}
