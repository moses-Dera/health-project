import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const Progress = () => {
  const improvements = [
    { metric: "Blood Pressure", change: -8, unit: "mmHg", trend: "down", description: "Systolic pressure reduced" },
    { metric: "Weight", change: -3.5, unit: "kg", trend: "down", description: "Steady progress" },
    { metric: "BMI", change: -1.2, unit: "points", trend: "down", description: "Moving towards healthy range" },
    { metric: "Active Days", change: 5, unit: "days", trend: "up", description: "Great consistency!" },
  ];

  const milestones = [
    { date: "2 weeks ago", achievement: "Started your health journey", icon: "🎯" },
    { date: "1 week ago", achievement: "Completed first week of workouts", icon: "💪" },
    { date: "5 days ago", achievement: "Blood pressure in healthy range", icon: "❤️" },
    { date: "Today", achievement: "15 days streak!", icon: "🔥" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Progress</h1>
          <p className="text-muted-foreground">Track your health improvements over time</p>
        </div>

        {/* Stats Overview */}
        <div className="mb-8 animate-scale-in">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">30-Day Health Improvements</CardTitle>
              <CardDescription>Your progress compared to last month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {improvements.map((item, index) => (
                  <div key={index} className="p-4 rounded-xl bg-muted">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">{item.metric}</span>
                      {item.trend === "down" ? (
                        <TrendingDown className="h-5 w-5 text-green-600" />
                      ) : (
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    <div className="text-2xl font-bold mb-1">
                      {item.change > 0 ? "+" : ""}{item.change} {item.unit}
                    </div>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Score Chart */}
        <div className="mb-8 animate-slide-up">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Health Trends</CardTitle>
              <CardDescription>Risk Score over the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2 px-2">
                {[85, 82, 78, 75, 73, 72, 70].map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full rounded-t-lg bg-primary/80 transition-all hover:bg-primary"
                      style={{ height: `${(100 - value) * 2.5}%` }}
                    />
                    <span className="text-xs text-muted-foreground">Week {index + 1}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-sm font-medium text-green-600">
                  ↓ 2.5% - Great progress! Your health risk score has improved by 15 points in the last month.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Milestones */}
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <h2 className="text-2xl font-semibold mb-4">Your Milestones</h2>
          <Card className="border shadow-sm">
            <CardContent className="pt-6">
              <div className="space-y-3">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                    <div className="text-2xl">{milestone.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold">{milestone.achievement}</div>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{milestone.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Progress;
