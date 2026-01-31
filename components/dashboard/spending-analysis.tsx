"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, TrendingDown, CheckCircle, ArrowDown } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface CategoryAnalysis {
  category: string
  total: number
  percentage: number
  status: "danger" | "warning" | "ok"
  recommendation: string
}

// Recommended percentage limits for each category
const CATEGORY_LIMITS: Record<string, number> = {
  "Кредити": 30,
  "Храна и Хигиена": 25,
  "Облека и Обувки": 10,
  "Домување и Комуналии": 35,
  "Онлајн Шопинг": 10,
  "Транспорт": 15,
  "Осигурувања": 15,
}

const CATEGORY_RECOMMENDATIONS: Record<string, string> = {
  "Кредити": "Разгледајте рефинансирање или консолидација на кредити",
  "Храна и Хигиена": "Планирајте оброци однапред и користете попусти",
  "Облека и Обувки": "Купувајте во сезона на попусти и проверете ги аутлет продавниците",
  "Домување и Комуналии": "Намалете потрошувачка на струја и вода",
  "Онлајн Шопинг": "Воведете правило за чекање 48 часа пред купување",
  "Транспорт": "Размислете за carpooling или јавен превоз",
  "Осигурувања": "Споредете понуди од различни осигурителни компании",
}

export function SpendingAnalysis() {
  const { expenses, totalExpenses, totalIncome, netSavings } = useFinance()

  // Group expenses by category
  const categoryTotals = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0
    }
    acc[expense.category] += expense.amount
    return acc
  }, {} as Record<string, number>)

  // Analyze each category
  const analysis: CategoryAnalysis[] = Object.entries(categoryTotals)
    .map(([category, total]) => {
      const percentage = totalIncome > 0 ? (total / totalIncome) * 100 : 0
      const limit = CATEGORY_LIMITS[category] || 20
      
      let status: "danger" | "warning" | "ok" = "ok"
      if (percentage > limit * 1.2) {
        status = "danger"
      } else if (percentage > limit) {
        status = "warning"
      }

      return {
        category,
        total,
        percentage,
        status,
        recommendation: CATEGORY_RECOMMENDATIONS[category] || "Следете ги трошоците внимателно",
      }
    })
    .filter(item => item.total > 0)
    .sort((a, b) => b.percentage - a.percentage)

  // Find top spending items
  const topExpenses = [...expenses]
    .filter(e => e.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)

  const dangerCategories = analysis.filter(a => a.status === "danger")
  const warningCategories = analysis.filter(a => a.status === "warning")

  const getStatusColor = (status: "danger" | "warning" | "ok") => {
    switch (status) {
      case "danger": return "text-destructive"
      case "warning": return "text-warning"
      case "ok": return "text-success"
    }
  }

  const getStatusBg = (status: "danger" | "warning" | "ok") => {
    switch (status) {
      case "danger": return "bg-destructive"
      case "warning": return "bg-warning"
      case "ok": return "bg-success"
    }
  }

  const getStatusIcon = (status: "danger" | "warning" | "ok") => {
    switch (status) {
      case "danger": return <AlertTriangle className="h-4 w-4" />
      case "warning": return <TrendingDown className="h-4 w-4" />
      case "ok": return <CheckCircle className="h-4 w-4" />
    }
  }

  if (totalExpenses === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-primary" />
          Анализа на Трошоци
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Status */}
        <div className={`p-3 rounded-lg ${netSavings < 0 ? "bg-destructive/10" : netSavings < totalIncome * 0.1 ? "bg-warning/10" : "bg-success/10"}`}>
          <div className="flex items-center gap-2">
            {netSavings < 0 ? (
              <AlertTriangle className="h-5 w-5 text-destructive" />
            ) : netSavings < totalIncome * 0.1 ? (
              <TrendingDown className="h-5 w-5 text-warning" />
            ) : (
              <CheckCircle className="h-5 w-5 text-success" />
            )}
            <span className="font-medium">
              {netSavings < 0 
                ? "Внимание: Трошите повеќе отколку што заработувате!" 
                : netSavings < totalIncome * 0.1 
                  ? "Штедењето е под 10% - размислете за намалување на трошоци"
                  : "Добро менаџирање на финансии!"
              }
            </span>
          </div>
        </div>

        {/* Problem Categories */}
        {(dangerCategories.length > 0 || warningCategories.length > 0) && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm text-muted-foreground">Категории со високи трошоци</h4>
            {analysis.filter(a => a.status !== "ok").map((item) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={getStatusColor(item.status)}>
                      {getStatusIcon(item.status)}
                    </span>
                    <span className="font-medium text-sm">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{item.total.toFixed(2)} EUR</span>
                    <span className="text-muted-foreground text-sm ml-2">
                      ({item.percentage.toFixed(1)}% од приходот)
                    </span>
                  </div>
                </div>
                <Progress 
                  value={Math.min(item.percentage, 100)} 
                  className="h-2"
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ArrowDown className="h-3 w-3" />
                  {item.recommendation}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Top 5 Expenses */}
        {topExpenses.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground">Топ 5 Најголеми Трошоци</h4>
            <div className="space-y-1">
              {topExpenses.map((expense, index) => (
                <div 
                  key={expense.id} 
                  className="flex items-center justify-between py-1.5 px-2 rounded bg-muted/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground w-4">
                      {index + 1}.
                    </span>
                    <span className="text-sm">{expense.name}</span>
                    <span className="text-xs text-muted-foreground">({expense.category})</span>
                  </div>
                  <span className="font-semibold text-destructive">
                    {expense.amount.toFixed(2)} EUR
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All OK Message */}
        {dangerCategories.length === 0 && warningCategories.length === 0 && totalExpenses > 0 && (
          <div className="flex items-center gap-2 text-success p-3 bg-success/10 rounded-lg">
            <CheckCircle className="h-5 w-5" />
            <span>Сите категории се во нормални граници!</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
