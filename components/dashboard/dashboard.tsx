"use client"

import { DashboardHeader } from "./header"
import { SummaryCards } from "./summary-cards"
import { IncomeSection } from "./income-section"
import { ExpensesSection } from "./expenses-section"
import { ExpensePieChart } from "./expense-pie-chart"
import { IncomeExpensesChart } from "./income-expenses-chart"
import { YearlyOverview } from "./yearly-overview"
import { VacationPlanner } from "./vacation-planner"
import { PdfExport } from "./pdf-export"
import { SpendingAnalysis } from "./spending-analysis"

export function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* PDF Export Button */}
        <div className="flex justify-end">
          <PdfExport />
        </div>

        {/* Summary Cards */}
        <SummaryCards />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Input Forms */}
          <div className="space-y-6">
            <IncomeSection />
            <ExpensesSection />
          </div>

          {/* Right Column - Charts & Analytics */}
          <div className="space-y-6">
            <SpendingAnalysis />
            <IncomeExpensesChart />
            <ExpensePieChart />
            <YearlyOverview />
          </div>
        </div>

        {/* Vacation Planner - Full Width */}
        <VacationPlanner />
      </main>
    </div>
  )
}
