export interface IncomeItem {
  id: string
  name: string
  amount: number
}

export interface ExpenseItem {
  id: string
  name: string
  amount: number
  category: string
  subcategory?: string
}

export interface VacationGoal {
  destination: string
  totalCost: number
  savedAmount: number
  monthsToSave: number
}

export interface FinanceData {
  incomes: IncomeItem[]
  expenses: ExpenseItem[]
  vacationGoal: VacationGoal
  selectedMonth: string
  selectedYear: number
}

export const DEFAULT_INCOMES: IncomeItem[] = [
  { id: "0", name: "Пренесен биланс од минат месец", amount: 0 },
  { id: "1", name: "Игор Трајковски (Плата)", amount: 0 },
  { id: "2", name: "Тања Трајковска (Плата)", amount: 0 },
  { id: "3", name: "Детски додаток", amount: 0 },
  { id: "4", name: "Други примања", amount: 0 },
]

export const EXPENSE_CATEGORIES = {
  "Кредити": ["Личен кредит", "Авто кредит", "Кредитна картичка Postbank", "Кредитна картичка Advanzia", "PayPal", "Barclays"],
  "Храна и Хигиена": ["Lidl", "Aldi", "Rewe", "Edeka", "Penny", "Rossmann", "Müller", "McDonald's", "Друго"],
  "Облека и Обувки": ["NKD", "H&M", "Друго"],
  "Домување и Комуналии": ["Кирија за стан", "Струја", "Вода", "Парно", "Интернет", "Мобилен телефон", "Aldi Talk", "ARD ZDF"],
  "Онлајн Шопинг": ["Amazon", "eBay", "Zalando", "OTTO", "Netflix", "Друго"],
  "Транспорт": ["Гориво", "Сервис на возило", "Паркинг", "Јавен превоз"],
  "Осигурувања": ["Осигурување на кола", "Privat-Haftpflichtversicherung", "Rechtsschutzversicherung", "Hausratversicherung Classic", "Deutscher Mieterbund"],
}

export const MONTHS = [
  "Јануари", "Февруари", "Март", "Април", "Мај", "Јуни",
  "Јули", "Август", "Септември", "Октомври", "Ноември", "Декември"
]

export const DEFAULT_VACATION_GOAL: VacationGoal = {
  destination: "",
  totalCost: 0,
  savedAmount: 0,
  monthsToSave: 12,
}

export function generateDefaultExpenses(): ExpenseItem[] {
  const expenses: ExpenseItem[] = []
  let id = 1
  
  Object.entries(EXPENSE_CATEGORIES).forEach(([category, subcategories]) => {
    subcategories.forEach((subcategory) => {
      expenses.push({
        id: String(id++),
        name: subcategory,
        amount: 0,
        category,
        subcategory,
      })
    })
  })
  
  return expenses
}
