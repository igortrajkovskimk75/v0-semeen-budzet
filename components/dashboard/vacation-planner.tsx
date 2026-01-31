"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Plane, MapPin, Target, Calendar, PiggyBank } from "lucide-react"

export function VacationPlanner() {
  const { vacationGoal, updateVacationGoal } = useFinance()

  const remainingAmount = Math.max(0, vacationGoal.totalCost - vacationGoal.savedAmount)
  const monthlyRequired = vacationGoal.monthsToSave > 0 
    ? remainingAmount / vacationGoal.monthsToSave 
    : 0
  const progressPercent = vacationGoal.totalCost > 0 
    ? (vacationGoal.savedAmount / vacationGoal.totalCost) * 100 
    : 0

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <Plane className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg text-foreground">Планирање Одмор</CardTitle>
            <p className="text-sm text-muted-foreground">Поставете цел за вашиот одмор</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="destination" className="flex items-center gap-2 text-foreground">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              Дестинација
            </Label>
            <Input
              id="destination"
              type="text"
              placeholder="Нпр. Грција, Италија..."
              value={vacationGoal.destination}
              onChange={(e) => updateVacationGoal({ ...vacationGoal, destination: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="totalCost" className="flex items-center gap-2 text-foreground">
              <Target className="w-4 h-4 text-muted-foreground" />
              Вкупен буџет
            </Label>
            <div className="relative">
              <Input
                id="totalCost"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={vacationGoal.totalCost || ""}
                onChange={(e) => updateVacationGoal({ ...vacationGoal, totalCost: Number(e.target.value) || 0 })}
                className="pr-8"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">€</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="savedAmount" className="flex items-center gap-2 text-foreground">
              <PiggyBank className="w-4 h-4 text-muted-foreground" />
              Заштедено досега
            </Label>
            <div className="relative">
              <Input
                id="savedAmount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={vacationGoal.savedAmount || ""}
                onChange={(e) => updateVacationGoal({ ...vacationGoal, savedAmount: Number(e.target.value) || 0 })}
                className="pr-8"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">€</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="monthsToSave" className="flex items-center gap-2 text-foreground">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              Месеци за штедење
            </Label>
            <Input
              id="monthsToSave"
              type="number"
              min="1"
              max="60"
              value={vacationGoal.monthsToSave || ""}
              onChange={(e) => updateVacationGoal({ ...vacationGoal, monthsToSave: Number(e.target.value) || 1 })}
            />
          </div>
        </div>

        {vacationGoal.totalCost > 0 && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Напредок</span>
                <span className="font-medium text-foreground">{progressPercent.toFixed(1)}%</span>
              </div>
              <Progress value={progressPercent} className="h-3" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-secondary/30 rounded-xl">
                <p className="text-sm text-muted-foreground">Преостанато</p>
                <p className="text-xl font-bold text-foreground">{formatCurrency(remainingAmount)}</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-xl">
                <p className="text-sm text-muted-foreground">Месечно потребно</p>
                <p className="text-xl font-bold text-primary">{formatCurrency(monthlyRequired)}</p>
              </div>
            </div>

            {vacationGoal.destination && (
              <div className="p-4 bg-success/10 rounded-xl text-center">
                <p className="text-sm text-success font-medium">
                  {progressPercent >= 100 
                    ? `Честитки! Имате доволно средства за ${vacationGoal.destination}!`
                    : `Уште ${formatCurrency(remainingAmount)} до вашиот одмор во ${vacationGoal.destination}`
                  }
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
