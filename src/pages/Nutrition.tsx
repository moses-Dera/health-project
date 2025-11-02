import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Apple, Coffee, Soup, UtensilsCrossed } from "lucide-react";
import Header from "@/components/Header";

const Nutrition = () => {
  const dailyTarget = {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fat: 65,
  };

  const consumed = {
    calories: 1450,
    protein: 98,
    carbs: 145,
    fat: 42,
  };

  const meals = [
    {
      time: "Breakfast",
      icon: Coffee,
      foods: [
        { name: "Oatmeal with berries", calories: 320, protein: 12, carbs: 54, fat: 8 },
        { name: "Greek yogurt", calories: 150, protein: 15, carbs: 12, fat: 5 },
        { name: "Green tea", calories: 0, protein: 0, carbs: 0, fat: 0 },
      ],
    },
    {
      time: "Lunch",
      icon: Soup,
      foods: [
        { name: "Grilled chicken salad", calories: 380, protein: 42, carbs: 18, fat: 16 },
        { name: "Whole grain bread", calories: 120, protein: 5, carbs: 22, fat: 2 },
        { name: "Mixed vegetables", calories: 80, protein: 3, carbs: 15, fat: 1 },
      ],
    },
    {
      time: "Snack",
      icon: Apple,
      foods: [
        { name: "Apple with almond butter", calories: 180, protein: 6, carbs: 20, fat: 8 },
        { name: "Herbal tea", calories: 0, protein: 0, carbs: 0, fat: 0 },
      ],
    },
    {
      time: "Dinner",
      icon: UtensilsCrossed,
      foods: [
        { name: "Baked salmon", calories: 280, protein: 35, carbs: 0, fat: 15 },
        { name: "Quinoa", calories: 120, protein: 4, carbs: 21, fat: 2 },
        { name: "Steamed broccoli", calories: 55, protein: 4, carbs: 11, fat: 1 },
      ],
      planned: true,
    },
  ];

  const MacroBar = ({ label, current, target, color }: { label: string; current: number; target: number; color: string }) => {
    const percentage = Math.min((current / target) * 100, 100);
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">{label}</span>
          <span className="text-muted-foreground">{current}g / {target}g</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className={`h-full ${color} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Daily Nutrition Plan</h1>
          <p className="text-muted-foreground">Personalized meal suggestions for today</p>
        </div>

        {/* Daily Summary */}
        <div className="mb-8 animate-scale-in">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Today's Goals</CardTitle>
              <CardDescription>Track your daily intake and macros</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.calories}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.calories} kcal</p>
                  <p className="text-xs font-medium mt-1">Calorie Goal</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.protein}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.protein} g</p>
                  <p className="text-xs font-medium mt-1">Protein</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.carbs}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.carbs} g</p>
                  <p className="text-xs font-medium mt-1">Carbs</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.fat}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.fat} g</p>
                  <p className="text-xs font-medium mt-1">Fats</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <MacroBar label="Protein" current={consumed.protein} target={dailyTarget.protein} color="bg-orange-500" />
                <MacroBar label="Carbs" current={consumed.carbs} target={dailyTarget.carbs} color="bg-yellow-500" />
                <MacroBar label="Fat" current={consumed.fat} target={dailyTarget.fat} color="bg-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Meal Plan */}
        <div className="space-y-4 animate-slide-up">
          <h2 className="text-2xl font-semibold">Meal Suggestions</h2>
          {meals.map((meal, index) => (
            <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <meal.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{meal.time}: {meal.foods.length > 0 && meal.foods[0].name.split(' ').slice(0, 2).join(' ')}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {meal.foods[0]?.name || meal.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">
                      {meal.foods.reduce((sum, food) => sum + food.calories, 0)} kcal
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {meal.foods.reduce((sum, food) => sum + food.protein, 0)}g Protein
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {meal.foods.map((food, foodIndex) => (
                    <div key={foodIndex} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-sm">• {food.name}</span>
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span>{food.calories} kcal</span>
                        <span className="text-orange-600">{food.protein}g Protein</span>
                        <span className="text-yellow-600">{food.carbs}g Carbs</span>
                      </div>
                    </div>
                  ))}
                </div>
                {meal.planned && (
                  <div className="mt-4 flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1">
                      Log
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
