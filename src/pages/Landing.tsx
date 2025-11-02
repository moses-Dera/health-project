import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Activity, Brain, Heart, TrendingUp, Apple, Dumbbell } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-health opacity-10" />
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center animate-fade-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Activity className="h-4 w-4" />
              AI-Powered Health Intelligence
            </div>
            <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
              Smarter Health
              <span className="gradient-health bg-clip-text text-transparent"> Starts with You</span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl">
              Get personalized health risk assessments, nutrition plans, and fitness recommendations
              powered by advanced AI. Take control of your wellness journey today.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all">
                <Link to="/register">Get Started Free</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link to="/login">Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold">Comprehensive Health Intelligence</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to understand and improve your health
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Brain,
                title: "AI Risk Assessment",
                description: "Advanced machine learning analyzes your health data to predict potential risks and provide early warnings.",
                gradient: "gradient-calm"
              },
              {
                icon: Apple,
                title: "Personalized Nutrition",
                description: "Get customized meal plans tailored to your goals, dietary preferences, and health conditions.",
                gradient: "gradient-health"
              },
              {
                icon: Dumbbell,
                title: "Smart Fitness Plans",
                description: "Receive workout recommendations that adapt to your fitness level and health objectives.",
                gradient: "gradient-warm"
              },
              {
                icon: Heart,
                title: "Vital Monitoring",
                description: "Track blood pressure, glucose, cholesterol, and other key health metrics in one place.",
                gradient: "gradient-health"
              },
              {
                icon: TrendingUp,
                title: "Progress Tracking",
                description: "Visualize your health improvements with intuitive charts and personalized insights.",
                gradient: "gradient-calm"
              },
              {
                icon: Activity,
                title: "Daily Guidance",
                description: "Receive daily tips and reminders to help you stay on track with your wellness goals.",
                gradient: "gradient-warm"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-card p-8 shadow-sm transition-all hover:shadow-lg animate-scale-in card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute inset-0 ${feature.gradient} opacity-0 transition-opacity group-hover:opacity-5`} />
                <div className="relative">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.gradient}`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl gradient-health p-12 text-center text-white shadow-2xl md:p-20">
            <div className="relative z-10">
              <h2 className="mb-6 text-4xl font-bold md:text-5xl">
                Ready to Transform Your Health?
              </h2>
              <p className="mb-8 text-lg opacity-90 md:text-xl">
                Join thousands of users who are taking control of their wellness with AI-powered insights
              </p>
              <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg hover:shadow-xl">
                <Link to="/register">Start Your Journey Today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 HealthAI. Empowering healthier lives through intelligent technology.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
