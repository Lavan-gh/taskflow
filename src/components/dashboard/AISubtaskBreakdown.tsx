
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles, Loader2, Plus, Clock, Trash2 } from "lucide-react";
import { aiSubtaskBreakdown, type AISubtaskBreakdownOutput } from "@/ai/flows/ai-subtask-breakdown";
import { cn } from "@/lib/utils";

export function AISubtaskBreakdown() {
  const [taskTitle, setTaskTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AISubtaskBreakdownOutput | null>(null);

  const handleGenerate = async () => {
    if (!taskTitle) return;
    setLoading(true);
    try {
      const res = await aiSubtaskBreakdown({ taskTitle });
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-border/50 bg-card/50 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4">
        <Sparkles className="h-12 w-12 text-primary/5 -rotate-12" />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Subtask Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input 
            placeholder="What's the main task? (e.g. Design a landing page)" 
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="bg-background/50 border-border/50 font-body text-sm"
          />
          <Button onClick={handleGenerate} disabled={loading || !taskTitle} className="font-headline">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Break Down"}
          </Button>
        </div>

        {result && (
          <div className="mt-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <h5 className="text-sm font-semibold mb-3 text-muted-foreground flex items-center justify-between">
              Suggested Roadmap
              <span className="text-xs font-normal">
                Estimated Time: {result.subtasks.reduce((acc, curr) => acc + curr.estimatedTimeMinutes, 0)} mins
              </span>
            </h5>
            <div className="space-y-3">
              {result.subtasks.map((sub, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/30 group">
                  <div className="flex items-center gap-3">
                    <Checkbox className="rounded-full h-5 w-5" />
                    <div>
                      <p className="text-sm font-medium">{sub.title}</p>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
                        <Clock className="h-3 w-3" />
                        {sub.estimatedTimeMinutes} mins
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4 text-rose-500" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      {result && (
        <CardFooter className="bg-primary/5 border-t border-primary/10">
          <Button variant="link" className="w-full text-xs text-primary font-headline" onClick={() => setResult(null)}>
            Clear and Start New
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
