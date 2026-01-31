"use client"

import { useState } from "react"
import { useFinance } from "@/lib/finance-context"
import { Button } from "@/components/ui/button"
import { FileDown, Loader2 } from "lucide-react"
import { MONTHS, EXPENSE_CATEGORIES } from "@/lib/finance-types"
import jsPDF from "jspdf"

export function PdfExport() {
  const [isGenerating, setIsGenerating] = useState(false)
  const {
    incomes,
    expenses,
    vacationGoal,
    selectedMonth,
    selectedYear,
    totalIncome,
    totalExpenses,
    netSavings,
    savingsRate,
  } = useFinance()

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const generatePDF = async () => {
    setIsGenerating(true)

    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      let yPos = 20

      // Title
      doc.setFontSize(22)
      doc.setTextColor(30, 58, 95) // Navy blue
      doc.text("Месечен Финансиски Извештај", pageWidth / 2, yPos, { align: "center" })
      
      yPos += 10
      doc.setFontSize(14)
      doc.setTextColor(100, 100, 100)
      doc.text(`${MONTHS[selectedMonth]} ${selectedYear}`, pageWidth / 2, yPos, { align: "center" })

      // Summary Section
      yPos += 20
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 95)
      doc.text("Резиме", 20, yPos)
      
      yPos += 10
      doc.setFontSize(11)
      doc.setTextColor(60, 60, 60)

      const summaryData = [
        ["Вкупни Примања:", formatCurrency(totalIncome)],
        ["Вкупни Трошоци:", formatCurrency(totalExpenses)],
        ["Нето Заштеди:", formatCurrency(netSavings)],
        ["Стапка на Заштеда:", `${savingsRate.toFixed(1)}%`],
      ]

      summaryData.forEach(([label, value]) => {
        doc.text(label, 20, yPos)
        doc.text(value, 100, yPos)
        yPos += 8
      })

      // Income Section
      yPos += 10
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 95)
      doc.text("Месечни Примања", 20, yPos)
      
      yPos += 10
      doc.setFontSize(10)
      doc.setTextColor(60, 60, 60)

      incomes.forEach((income) => {
        if (income.amount > 0) {
          doc.text(income.name, 25, yPos)
          doc.text(formatCurrency(income.amount), 150, yPos)
          yPos += 7
        }
      })

      // Expenses Section
      yPos += 10
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 95)
      doc.text("Месечни Трошоци", 20, yPos)

      Object.keys(EXPENSE_CATEGORIES).forEach((category) => {
        const categoryExpenses = expenses.filter((e) => e.category === category && e.amount > 0)
        if (categoryExpenses.length > 0) {
          yPos += 10
          
          // Check if we need a new page
          if (yPos > 260) {
            doc.addPage()
            yPos = 20
          }

          doc.setFontSize(11)
          doc.setTextColor(30, 58, 95)
          doc.text(category, 20, yPos)

          yPos += 7
          doc.setFontSize(10)
          doc.setTextColor(60, 60, 60)

          categoryExpenses.forEach((expense) => {
            doc.text(`  ${expense.name}`, 25, yPos)
            doc.text(formatCurrency(expense.amount), 150, yPos)
            yPos += 6
          })
        }
      })

      // Vacation Goal Section
      if (vacationGoal.destination && vacationGoal.totalCost > 0) {
        yPos += 15
        
        if (yPos > 240) {
          doc.addPage()
          yPos = 20
        }

        doc.setFontSize(14)
        doc.setTextColor(30, 58, 95)
        doc.text("Цел за Одмор", 20, yPos)

        yPos += 10
        doc.setFontSize(10)
        doc.setTextColor(60, 60, 60)

        const remainingAmount = Math.max(0, vacationGoal.totalCost - vacationGoal.savedAmount)
        const progressPercent = ((vacationGoal.savedAmount / vacationGoal.totalCost) * 100).toFixed(1)
        const monthlyRequired = vacationGoal.monthsToSave > 0
          ? remainingAmount / vacationGoal.monthsToSave
          : 0

        const vacationData = [
          ["Дестинација:", vacationGoal.destination],
          ["Вкупен Буџет:", formatCurrency(vacationGoal.totalCost)],
          ["Заштедено:", formatCurrency(vacationGoal.savedAmount)],
          ["Напредок:", `${progressPercent}%`],
          ["Преостанато:", formatCurrency(remainingAmount)],
          ["Месечно Потребно:", formatCurrency(monthlyRequired)],
        ]

        vacationData.forEach(([label, value]) => {
          doc.text(label, 25, yPos)
          doc.text(value, 100, yPos)
          yPos += 7
        })
      }

      // Footer
      const pageCount = doc.internal.pages.length - 1
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(9)
        doc.setTextColor(150, 150, 150)
        doc.text(
          `Генерирано: ${new Date().toLocaleDateString("mk-MK")} | Страна ${i} од ${pageCount}`,
          pageWidth / 2,
          285,
          { align: "center" }
        )
      }

      // Save PDF
      doc.save(`Буџет_${MONTHS[selectedMonth]}_${selectedYear}.pdf`)
    } catch (error) {
      console.error("PDF generation error:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Button
      onClick={generatePDF}
      disabled={isGenerating}
      className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
      size="lg"
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Се генерира...
        </>
      ) : (
        <>
          <FileDown className="w-5 h-5" />
          Генерирај PDF Извештај
        </>
      )}
    </Button>
  )
}
