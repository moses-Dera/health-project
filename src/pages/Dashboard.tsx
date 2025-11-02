import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Heart, Droplet, Scale, TrendingUp, Apple, Dumbbell, Brain, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const Dashboard = () => {
  const healthMetrics = [
    { label: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Heart, status: "Normal", trend: "-3% from last week", color: "text-green-600" },
    { label: "Blood Glucose", value: "95", unit: "mg/dL", icon: Droplet, status: "Normal", trend: "Stable", color: "text-primary" },
    { label: "BMI", value: "23.5", unit: "", icon: Scale, status: "Healthy", trend: "-0.2 this month", color: "text-primary" },
    { label: "Sleep Quality", value: "85", unit: "/100", icon: Activity, status: "Good", trend: "+5% from last week", color: "text-green-600" },
  ];

  const quickActions = [
    { title: "AI Health Assessment", description: "Get your risk prediction", icon: Brain, href: "/assessment" },
    { title: "Nutrition Plan", description: "View today's meals", icon: Apple, href: "/nutrition" },
    { title: "Fitness Plan", description: "Start your workout", icon: Dumbbell, href: "/fitness" },
    { title: "Track Progress", description: "See your improvements", icon: TrendingUp, href: "/progress" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">My Health Dashboard</h1>
          <p className="text-muted-foreground">Track your vitals and stay on top of your wellness journey</p>
        </div>

        {/* Health Metrics Grid */}
        <div className="mb-8 animate-slide-up">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {healthMetrics.map((metric, index) => (
              <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <metric.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                    <div className="flex items-baseline gap-1">
                      <p className="text-3xl font-bold">{metric.value}</p>
                      {metric.unit && <span className="text-sm text-muted-foreground">{metric.unit}</span>}
                    </div>
                    <p className="text-xs text-green-600">{metric.trend}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Quick Actions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.href}>
                <Card className="border shadow-sm hover:shadow-md hover:border-primary/50 transition-all h-full group cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                        <action.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{action.title}</h3>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                      <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Get started <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Today's Insight */}
        <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                Today's Health Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90">
                Your blood pressure has improved by 3% this week! Keep up the great work with your exercise routine and stay hydrated throughout the day.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
