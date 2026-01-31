"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Briefcase, TrendingUp } from "lucide-react"

export function IncomeSection() {
  const { incomes, updateIncome, totalIncome } = useFinance()

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-success" />
            </div>
            <div>
              <CardTitle className="text-lg text-foreground">Месечни Примања</CardTitle>
              <p className="text-sm text-muted-foreground">Внесете ги вашите приходи</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Вкупно</p>
            <p className="text-xl font-bold text-success">{formatCurrency(totalIncome)}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {incomes.map((income) => (
          <div key={income.id} className="flex items-center gap-4">
            <Label htmlFor={income.id} className="flex-1 text-sm text-foreground">
              {income.name}
            </Label>
            <div className="relative w-40">
              <Input
                id={income.id}
                type="number"
                min="0"
                step="0.01"
                value={income.amount || ""}
                onChange={(e) => updateIncome(income.id, Number(e.target.value) || 0)}
                className="pr-8 text-right"
                placeholder="0.00"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                €
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
