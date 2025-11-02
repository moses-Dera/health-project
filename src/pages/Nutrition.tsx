import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Apple, Coffee, Soup, UtensilsCrossed, PlusCircle } from "lucide-react";
import Header from "@/components/Header";

const Nutrition = () => {
  const dailyTarget = {
    calories: 2200,
    protein: 160,
    carbs: 250,
    fat: 70,
  };

  const consumed = {
    calories: 1650,
    protein: 110,
    carbs: 180,
    fat: 50,
  };

  const meals = [
    {
      time: "Breakfast",
      icon: Coffee,
      foods: [
        { name: "Scrambled Eggs with Spinach", calories: 320, protein: 25, carbs: 5, fat: 22 },
        { name: "Whole-Wheat Toast with Avocado", calories: 200, protein: 8, carbs: 25, fat: 10 },
        { name: "Black Coffee", calories: 5, protein: 0, carbs: 1, fat: 0 },
      ],
    },
    {
      time: "Lunch",
      icon: Soup,
      foods: [
        { name: "Quinoa Salad with Chickpeas and Veggies", calories: 450, protein: 20, carbs: 60, fat: 15 },
        { name: "Grilled Chicken Strips", calories: 180, protein: 35, carbs: 0, fat: 4 },
      ],
    },
    {
      time: "Snack",
      icon: Apple,
      foods: [
        { name: "Greek Yogurt with a Handful of Almonds", calories: 250, protein: 22, carbs: 15, fat: 12 },
      ],
    },
    {
      time: "Dinner",
      icon: UtensilsCrossed,
      foods: [
        { name: "Baked Cod with Lemon and Herbs", calories: 280, protein: 40, carbs: 2, fat: 12 },
        { name: "Roasted Sweet Potatoes", calories: 150, protein: 3, carbs: 35, fat: 0 },
        { name: "Steamed Green Beans", calories: 60, protein: 3, carbs: 12, fat: 0 },
      ],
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Personalized Nutrition Strategy</h1>
          <p className="text-muted-foreground">Fuel your body with precision-guided meal plans for optimal performance.</p>
        </div>

        {/* Daily Summary */}
        <div className="mb-8 animate-scale-in">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Today's Nutritional Dashboard</CardTitle>
              <CardDescription>Monitor your daily intake against your personalized targets.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.calories}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.calories} kcal</p>
                  <p className="text-xs font-medium mt-1">Calorie Intake</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.protein}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.protein} g</p>
                  <p className="text-xs font-medium mt-1">Protein</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.carbs}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.carbs} g</p>
                  <p className="text-xs font-medium mt-1">Carbohydrates</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <div className="text-3xl font-bold">{consumed.fat}</div>
                  <p className="text-sm text-muted-foreground mt-1">/ {dailyTarget.fat} g</p>
                  <p className="text-xs font-medium mt-1">Healthy Fats</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <MacroBar label="Protein" current={consumed.protein} target={dailyTarget.protein} color="bg-orange-500" />
                <MacroBar label="Carbohydrates" current={consumed.carbs} target={dailyTarget.carbs} color="bg-yellow-500" />
                <MacroBar label="Fats" current={consumed.fat} target={dailyTarget.fat} color="bg-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Meal Plan */}
        <div className="space-y-4 animate-slide-up">
          <h2 className="text-2xl font-semibold">Today's Meal Plan</h2>
          {meals.map((meal, index) => (
            <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <meal.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{meal.time}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {meal.foods.length} items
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
                      <span className="text-sm font-medium">• {food.name}</span>
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span>{food.calories} kcal</span>
                        <span className="text-orange-600">{food.protein}g P</span>
                        <span className="text-yellow-600">{food.carbs}g C</span>
                        <span className="text-green-600">{food.fat}g F</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm">
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Log Meal
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
