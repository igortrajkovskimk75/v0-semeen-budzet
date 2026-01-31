"use client"

import { useFinance } from "@/lib/finance-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { 
  CreditCard, 
  ShoppingCart, 
  Home, 
  ShoppingBag, 
  Shield,
  TrendingDown,
  Car,
  Shirt
} from "lucide-react"
import { EXPENSE_CATEGORIES } from "@/lib/finance-types"

const CATEGORY_ICONS: Record<string, typeof CreditCard> = {
  "Кредити": CreditCard,
  "Храна и Хигиена": ShoppingCart,
  "Облека и Обувки": Shirt,
  "Домување и Комуналии": Home,
  "Онлајн Шопинг": ShoppingBag,
  "Транспорт": Car,
  "Осигурувања": Shield,
}

const CATEGORY_COLORS: Record<string, string> = {
  "Кредити": "bg-chart-4/10 text-chart-4",
  "Храна и Хигиена": "bg-chart-3/10 text-chart-3",
  "Облека и Обувки": "bg-pink-500/10 text-pink-600",
  "Домување и Комуналии": "bg-chart-1/10 text-chart-1",
  "Онлајн Шопинг": "bg-chart-5/10 text-chart-5",
  "Транспорт": "bg-amber-500/10 text-amber-600",
  "Осигурувања": "bg-chart-2/10 text-chart-2",
}

export function ExpensesSection() {
  const { expenses, updateExpense, totalExpenses } = useFinance()

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const getCategoryTotal = (category: string): number => {
    return expenses
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-destructive/10 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <CardTitle className="text-lg text-foreground">Месечни Трошоци</CardTitle>
              <p className="text-sm text-muted-foreground">Внесете ги вашите трошоци по категории</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Вкупно</p>
            <p className="text-xl font-bold text-destructive">{formatCurrency(totalExpenses)}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="space-y-2">
          {Object.keys(EXPENSE_CATEGORIES).map((category) => {
            const Icon = CATEGORY_ICONS[category] || CreditCard
            const colorClass = CATEGORY_COLORS[category] || "bg-muted text-muted-foreground"
            const categoryTotal = getCategoryTotal(category)
            const categoryExpenses = expenses.filter((e) => e.category === category)

            return (
              <AccordionItem
                key={category}
                value={category}
                className="border rounded-lg px-4 bg-secondary/30"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-foreground">{category}</span>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground">
                      {formatCurrency(categoryTotal)}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="space-y-3 pt-2">
                    {categoryExpenses.map((expense) => (
                      <div key={expense.id} className="flex items-center gap-4">
                        <Label htmlFor={expense.id} className="flex-1 text-sm text-foreground">
                          {expense.name}
                        </Label>
                        <div className="relative w-32">
                          <Input
                            id={expense.id}
                            type="number"
                            min="0"
                            step="0.01"
                            value={expense.amount || ""}
                            onChange={(e) => updateExpense(expense.id, Number(e.target.value) || 0)}
                            className="pr-8 text-right"
                            placeholder="0.00"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                            €
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </CardContent>
    </Card>
  )
}
