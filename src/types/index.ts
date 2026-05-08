export interface Department {
  id: string
  code: string
  name: string
  description?: string | null
}

export interface Position {
  id: string
  name: string
  baseSalary: string
  description?: string | null
}

export interface Employee {
  id: string
  employeeCode: string
  fullName: string
  email: string
  phone: string | null
  status: 'ACTIVE' | 'INACTIVE'
  startDate: string
  department: Department | null
  position: Position | null
  salaryStructures: { baseSalary: string }[]
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface BonusDetail {
  type: string
  amount: string
  reason: string
}

export interface AllowanceDetail {
  type: string
  amount: string
}

export interface Payroll {
  id: string
  month: number
  year: number
  status: 'DRAFT' | 'CONFIRMED' | 'PAID'
  baseSalary: string
  totalAllowances: string
  totalBonus: string
  grossSalary: string
  socialInsurance: string
  healthInsurance: string
  unemploymentInsurance: string
  personalIncomeTax: string
  totalDeductions: string
  netSalary: string
  processedAt: string | null
  createdAt: string
  bonusDetails?: BonusDetail[]
  employee: {
    id: string
    employeeCode: string
    fullName: string
    department: { name: string } | null
    position: { name: string } | null
    allowances?: AllowanceDetail[]
  }
}
