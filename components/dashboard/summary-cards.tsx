"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, PiggyBank, Percent } from "lucide-react"

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount)
}

export function SummaryCards() {
  const { totalIncome, totalExpenses, netSavings, savingsRate } = useFinance()

  const cards = [
    {
      title: "Вкупни Примања",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      color: "text-success bg-success/10",
      iconColor: "text-success",
    },
    {
      title: "Вкупни Трошоци",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      color: "text-destructive bg-destructive/10",
      iconColor: "text-destructive",
    },
    {
      title: "Нето Заштеди",
      value: formatCurrency(netSavings),
      icon: PiggyBank,
      color: netSavings >= 0 ? "text-success bg-success/10" : "text-destructive bg-destructive/10",
      iconColor: netSavings >= 0 ? "text-success" : "text-destructive",
    },
    {
      title: "Стапка на Заштеда",
      value: `${savingsRate.toFixed(1)}%`,
      icon: Percent,
      color: savingsRate >= 20 ? "text-success bg-success/10" : savingsRate >= 0 ? "text-warning bg-warning/10" : "text-destructive bg-destructive/10",
      iconColor: savingsRate >= 20 ? "text-success" : savingsRate >= 0 ? "text-warning" : "text-destructive",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p className="text-2xl font-bold mt-1 text-foreground">{card.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
