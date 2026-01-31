"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, TrendingUp, TrendingDown, PiggyBank } from "lucide-react"

export function YearlyOverview() {
  const { getYearlyData, selectedYear } = useFinance()
  const yearlyData = getYearlyData()

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const items = [
    {
      label: "Годишни Примања",
      value: formatCurrency(yearlyData.totalIncome),
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Годишни Трошоци",
      value: formatCurrency(yearlyData.totalExpenses),
      icon: TrendingDown,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      label: "Годишни Заштеди",
      value: formatCurrency(yearlyData.netSavings),
      icon: PiggyBank,
      color: yearlyData.netSavings >= 0 ? "text-success" : "text-destructive",
      bgColor: yearlyData.netSavings >= 0 ? "bg-success/10" : "bg-destructive/10",
    },
  ]

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <CalendarDays className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg text-foreground">Годишен Преглед {selectedYear}</CardTitle>
            <p className="text-sm text-muted-foreground">12-месечна проекција</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.bgColor}`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
              <span className={`text-lg font-bold ${item.color}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
