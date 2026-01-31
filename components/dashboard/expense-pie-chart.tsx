"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { PieChartIcon } from "lucide-react"
import { EXPENSE_CATEGORIES } from "@/lib/finance-types"

const COLORS = [
  "oklch(0.35 0.12 250)", // Navy Blue (Primary)
  "oklch(0.55 0.18 145)", // Green (Success)
  "oklch(0.65 0.15 45)",  // Orange
  "oklch(0.55 0.22 27)",  // Red
  "oklch(0.6 0.15 280)",  // Purple
]

export function ExpensePieChart() {
  const { expenses } = useFinance()

  const categoryData = Object.keys(EXPENSE_CATEGORIES).map((category, index) => {
    const total = expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
    return {
      name: category,
      value: total,
      color: COLORS[index % COLORS.length],
    }
  }).filter((d) => d.value > 0)

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value)
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground">{payload[0].name}</p>
          <p className="text-sm text-muted-foreground">{formatCurrency(payload[0].value)}</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <PieChartIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg text-foreground">Дистрибуција на Трошоци</CardTitle>
            <p className="text-sm text-muted-foreground">Преглед по категории</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => <span className="text-sm text-foreground">{value}</span>}
                wrapperStyle={{ paddingTop: "20px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[280px] flex items-center justify-center text-muted-foreground">
            Внесете трошоци за да видите графикон
          </div>
        )}
      </CardContent>
    </Card>
  )
}
