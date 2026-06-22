
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isUp: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden border-border/50 bg-card/50", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground font-body">{title}</p>
            <h3 className="mt-1 text-3xl font-headline font-bold text-foreground">
              {value}
            </h3>
          </div>
          <div className="rounded-full bg-primary/10 p-3 ring-1 ring-primary/20">
            <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
          </div>
        </div>
        {trend && (
          <div className="mt-4 flex items-center gap-1">
            <span className={cn(
              "text-xs font-medium",
              trend.isUp ? "text-emerald-500" : "text-rose-500"
            )}>
              {trend.isUp ? "+" : "-"}{trend.value}%
            </span>
            <span className="text-xs text-muted-foreground">vs last week</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
