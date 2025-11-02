import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Flame, Dumbbell, Heart, Timer } from "lucide-react";
import Header from "@/components/Header";

const Fitness = () => {
  const todaysWorkout = [
    {
      name: "Morning Cardio Boost",
      duration: 15,
      calories: 100,
      intensity: "Low",
      exercises: ["Jumping Jacks: 3 sets x 30s", "High Knees: 3 sets x 30s", "Butt Kicks: 3 sets x 30s"],
    },
    {
      name: "Full-Body Strength Circuit",
      duration: 30,
      calories: 250,
      intensity: "Medium",
      exercises: ["Goblet Squats: 3 sets x 12 reps", "Dumbbell Rows: 3 sets x 10 reps/side", "Push-ups: 3 sets x 10 reps", "Glute Bridges: 3 sets x 15 reps"],
    },
    {
      name: "Core Finisher",
      duration: 10,
      calories: 80,
      intensity: "High",
      exercises: ["Plank: 3 sets x 45s hold", "Bicycle Crunches: 3 sets x 20 reps"],
    },
    {
      name: "Evening Wind-Down",
      duration: 10,
      calories: 30,
      intensity: "Low",
      exercises: ["Cat-Cow Stretch: 10 reps", "Child's Pose: 60s hold", "Deep Breathing Exercises"],
    },
  ];

  const weeklyPlan = [
    { day: "Monday", focus: "Strength & Cardio", completed: true },
    { day: "Tuesday", focus: "Active Recovery", completed: true },
    { day: "Wednesday", focus: "Full Body Strength", completed: true },
    { day: "Thursday", focus: "HIIT & Core", completed: false, today: true },
    { day: "Friday", focus: "Strength & Flexibility", completed: false },
    { day: "Saturday", focus: "Endurance Cardio", completed: false },
    { day: "Sunday", focus: "Rest & Recharge", completed: false },
  ];

  const totalDuration = todaysWorkout.reduce((sum, workout) => sum + workout.duration, 0);
  const totalCalories = todaysWorkout.reduce((sum, workout) => sum + workout.calories, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Dynamic Fitness Plan</h1>
          <p className="text-muted-foreground">Intelligent workout routines designed to help you reach your peak performance.</p>
        </div>

        {/* Workout Summary */}
        <div className="mb-8 animate-scale-in">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Today's Training Session</CardTitle>
              <CardDescription>A balanced workout combining strength, cardio, and core exercises.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Timer className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">{totalDuration} Mins</div>
                    <p className="text-xs text-muted-foreground">Total Duration</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Flame className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">~{totalCalories}</div>
                    <p className="text-xs text-muted-foreground">Calories Burned</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">Balanced</div>
                    <p className="text-xs text-muted-foreground">Intensity</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Exercises */}
        <div className="mb-8 space-y-4 animate-slide-up">
          <h2 className="text-2xl font-semibold">Today's Workout Breakdown</h2>
          {todaysWorkout.map((workout, index) => (
            <Card key={index} className="rounded-2xl border-0 shadow-sm hover:shadow-lg transition-all card-hover">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center`}>
                      <Dumbbell className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{workout.name}</CardTitle>
                      <div className="flex gap-2 mt-1">
                        <Badge variant={workout.intensity === "High" ? "destructive" : workout.intensity === "Medium" ? "default" : "secondary"}>
                          {workout.intensity} Intensity
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{workout.duration} min</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Flame className="h-4 w-4" />
                      <span className="text-sm">~{workout.calories} cal</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {workout.exercises.map((exercise, exIndex) => (
                    <li key={exIndex} className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
                      <Heart className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{exercise}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Weekly Plan */}
        <div className="mb-8 animate-slide-up">
          <h2 className="text-2xl font-semibold mb-4">Your Weekly Training Schedule</h2>
          <Card className="border shadow-sm">
            <CardContent className="pt-6">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {weeklyPlan.map((day, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border transition-all ${day.today
                        ? "border-primary bg-primary/5"
                        : day.completed
                          ? "border-green-500/30 bg-green-500/5"
                          : "border-border bg-muted/20"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm">{day.day}</span>
                      {day.completed && <Badge variant="outline" className="text-green-600 border-green-600">Completed</Badge>}
                      {day.today && <Button variant="secondary" size="sm">Log Now</Button>}
                    </div>
                    <p className="text-sm text-muted-foreground">{day.focus}</p>
                    {!day.completed && !day.today && <p className="text-xs text-muted-foreground mt-1">{day.day === 'Saturday' ? 'Monday' : day.day} · 45 mins</p>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Start Workout Button */}
        <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Button size="lg" className="px-8">
            Log Today's Workout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Fitness;

