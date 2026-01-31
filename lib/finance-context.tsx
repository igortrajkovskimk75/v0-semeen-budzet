"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import {
  type IncomeItem,
  type ExpenseItem,
  type VacationGoal,
  DEFAULT_INCOMES,
  DEFAULT_VACATION_GOAL,
  generateDefaultExpenses,
} from "./finance-types"

interface FinanceContextType {
  incomes: IncomeItem[]
  expenses: ExpenseItem[]
  vacationGoal: VacationGoal
  selectedMonth: number
  selectedYear: number
  updateIncome: (id: string, amount: number) => void
  updateExpense: (id: string, amount: number) => void
  updateVacationGoal: (goal: VacationGoal) => void
  setSelectedMonth: (month: number) => void
  setSelectedYear: (year: number) => void
  totalIncome: number
  totalExpenses: number
  netSavings: number
  savingsRate: number
  getYearlyData: () => { totalIncome: number; totalExpenses: number; netSavings: number }
  isLoading: boolean
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined)

function getStorageKey(year: number, month: number) {
  return `finance_data_${year}_${month}`
}

function getPreviousMonthBalance(year: number, month: number): number {
  // Get previous month/year
  let prevMonth = month - 1
  let prevYear = year
  if (prevMonth < 0) {
    prevMonth = 11
    prevYear = year - 1
  }
  
  const key = getStorageKey(prevYear, prevMonth)
  const stored = localStorage.getItem(key)
  
  if (!stored) return 0
  
  const data = JSON.parse(stored)
  const totalIncome = (data.incomes || []).reduce(
    (sum: number, item: IncomeItem) => sum + item.amount,
    0
  )
  const totalExpenses = (data.expenses || []).reduce(
    (sum: number, item: ExpenseItem) => sum + item.amount,
    0
  )
  
  return totalIncome - totalExpenses
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const currentDate = new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth())
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())
  const [incomes, setIncomes] = useState<IncomeItem[]>(DEFAULT_INCOMES)
  const [expenses, setExpenses] = useState<ExpenseItem[]>(generateDefaultExpenses())
  const [vacationGoal, setVacationGoal] = useState<VacationGoal>(DEFAULT_VACATION_GOAL)
  const [isLoading, setIsLoading] = useState(true)

  // Merge stored expenses with default expenses to handle new categories
  const mergeExpenses = (storedExpenses: ExpenseItem[]): ExpenseItem[] => {
    const defaultExpenses = generateDefaultExpenses()
    const storedMap = new Map(storedExpenses.map(e => [`${e.category}-${e.name}`, e]))
    
    return defaultExpenses.map(defaultExp => {
      const key = `${defaultExp.category}-${defaultExp.name}`
      const stored = storedMap.get(key)
      return stored ? { ...defaultExp, amount: stored.amount } : defaultExp
    })
  }

  // Merge stored incomes with default incomes to handle new income types
  const mergeIncomes = (storedIncomes: IncomeItem[], year: number, month: number): IncomeItem[] => {
    const storedMap = new Map(storedIncomes.map(i => [i.id, i]))
    const previousBalance = getPreviousMonthBalance(year, month)
    
    return DEFAULT_INCOMES.map(defaultInc => {
      if (defaultInc.id === "0") {
        // Пренесен биланс од минат месец - автоматски се пресметува
        return { ...defaultInc, amount: previousBalance }
      }
      const stored = storedMap.get(defaultInc.id)
      return stored ? { ...defaultInc, amount: stored.amount } : defaultInc
    })
  }

  // Load data when month/year changes
  useEffect(() => {
    const key = getStorageKey(selectedYear, selectedMonth)
    const stored = localStorage.getItem(key)
    if (stored) {
      const data = JSON.parse(stored)
      setIncomes(data.incomes || DEFAULT_INCOMES)
      // Merge to include any new categories/subcategories
      setExpenses(mergeExpenses(data.expenses || []))
    } else {
      setIncomes(DEFAULT_INCOMES.map((i) => ({ ...i, amount: 0 })))
      setExpenses(generateDefaultExpenses())
    }
    
    // Load vacation goal (shared across months)
    const vacationData = localStorage.getItem("finance_vacation_goal")
    if (vacationData) {
      setVacationGoal(JSON.parse(vacationData))
    }
    
    setIsLoading(false)
  }, [selectedMonth, selectedYear])

  // Save data when it changes
  useEffect(() => {
    if (isLoading) return
    const key = getStorageKey(selectedYear, selectedMonth)
    localStorage.setItem(key, JSON.stringify({ incomes, expenses }))
  }, [incomes, expenses, selectedMonth, selectedYear, isLoading])

  // Save vacation goal
  useEffect(() => {
    if (isLoading) return
    localStorage.setItem("finance_vacation_goal", JSON.stringify(vacationGoal))
  }, [vacationGoal, isLoading])

  const updateIncome = (id: string, amount: number) => {
    setIncomes((prev) =>
      prev.map((income) => (income.id === id ? { ...income, amount } : income))
    )
  }

  const updateExpense = (id: string, amount: number) => {
    setExpenses((prev) =>
      prev.map((expense) => (expense.id === id ? { ...expense, amount } : expense))
    )
  }

  const updateVacationGoal = (goal: VacationGoal) => {
    setVacationGoal(goal)
  }

  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0)
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0)
  const netSavings = totalIncome - totalExpenses
  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0

  const getYearlyData = () => {
    let yearlyIncome = 0
    let yearlyExpenses = 0

    for (let month = 0; month < 12; month++) {
      const key = getStorageKey(selectedYear, month)
      const stored = localStorage.getItem(key)
      if (stored) {
        const data = JSON.parse(stored)
        yearlyIncome += (data.incomes || []).reduce(
          (sum: number, item: IncomeItem) => sum + item.amount,
          0
        )
        yearlyExpenses += (data.expenses || []).reduce(
          (sum: number, item: ExpenseItem) => sum + item.amount,
          0
        )
      }
    }

    return {
      totalIncome: yearlyIncome,
      totalExpenses: yearlyExpenses,
      netSavings: yearlyIncome - yearlyExpenses,
    }
  }

  return (
    <FinanceContext.Provider
      value={{
        incomes,
        expenses,
        vacationGoal,
        selectedMonth,
        selectedYear,
        updateIncome,
        updateExpense,
        updateVacationGoal,
        setSelectedMonth,
        setSelectedYear,
        totalIncome,
        totalExpenses,
        netSavings,
        savingsRate,
        getYearlyData,
        isLoading,
      }}
    >
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (context === undefined) {
    throw new Error("useFinance must be used within a FinanceProvider")
  }
  return context
}
