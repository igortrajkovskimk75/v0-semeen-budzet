"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts"
import { BarChart3 } from "lucide-react"

export function IncomeExpensesChart() {
  const { totalIncome, totalExpenses, netSavings } = useFinance()

  const data = [
    { name: "Примања", value: totalIncome, color: "oklch(0.55 0.18 145)" },
    { name: "Трошоци", value: totalExpenses, color: "oklch(0.55 0.22 27)" },
    { name: "Заштеди", value: Math.max(0, netSavings), color: "oklch(0.35 0.12 250)" },
  ]

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value)
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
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
            <BarChart3 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg text-foreground">Примања vs Трошоци</CardTitle>
            <p className="text-sm text-muted-foreground">Месечен преглед</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {totalIncome > 0 || totalExpenses > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
              <XAxis type="number" tickFormatter={(v) => `€${v}`} tick={{ fill: "oklch(0.5 0.02 250)" }} />
              <YAxis 
                type="category" 
                dataKey="name" 
                width={80} 
                tick={{ fill: "oklch(0.2 0.04 250)", fontSize: 14 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[280px] flex items-center justify-center text-muted-foreground">
            Внесете податоци за да видите графикон
          </div>
        )}
      </CardContent>
    </Card>
  )
}
