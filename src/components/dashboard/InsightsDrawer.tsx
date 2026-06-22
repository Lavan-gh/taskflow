
"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Sparkles, Lightbulb, Target, TrendingUp, Loader2 } from "lucide-react";
import { intelligentInsights, type IntelligentInsightsOutput } from "@/ai/flows/intelligent-insights";
import { Card, CardContent } from "@/components/ui/card";

export function InsightsDrawer({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<IntelligentInsightsOutput | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const res = await intelligentInsights({
        workflowContext: "User has 12 tasks pending, completion rate is at 65% this week. Facing issues with high-priority deadlines approaching on Friday."
      });
      setInsights(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md border-l border-border bg-background/95 backdrop-blur-xl">
        <SheetHeader className="mb-6">
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-primary/10 p-2">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <SheetTitle className="font-headline text-2xl">AI Productivity Insights</SheetTitle>
          </div>
          <SheetDescription>
            Personalized strategies to optimize your FlowForge workflow.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6">
          {!insights && !loading && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Sparkles className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground mb-6">Analyze your current workflow to get smart suggestions.</p>
              <Button onClick={fetchInsights} className="gap-2 font-headline">
                Generate Insights
              </Button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
              <p className="text-sm text-muted-foreground">FlowForge AI is analyzing your performance...</p>
            </div>
          )}

          {insights && (
            <>
              <section>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
                  <TrendingUp className="h-4 w-4" />
                  Productivity Suggestions
                </h4>
                <div className="space-y-3">
                  {insights.productivitySuggestions.map((tip, i) => (
                    <Card key={i} className="bg-card/50 border-border/50">
                      <CardContent className="p-4 flex gap-3">
                        <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        <p className="text-sm text-foreground/90 leading-relaxed">{tip}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-500 mb-3 uppercase tracking-wider">
                  <Target className="h-4 w-4" />
                  Subtask Management
                </h4>
                <div className="space-y-3">
                  {insights.subtaskManagementTips.map((tip, i) => (
                    <Card key={i} className="bg-card/50 border-border/50">
                      <CardContent className="p-4 flex gap-3">
                        <div className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <p className="text-sm text-foreground/90 leading-relaxed">{tip}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <Button variant="outline" onClick={fetchInsights} className="w-full mt-6 gap-2" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Refresh Insights
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
