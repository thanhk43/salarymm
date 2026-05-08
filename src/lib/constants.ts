export const bonusTypeLabels: Record<string, string> = {
  MONTHLY: 'Hàng tháng',
  QUARTERLY: 'Quý',
  ANNUAL: 'Năm',
  TET: 'Tết',
  PROJECT: 'Dự án',
  PERFORMANCE: 'Hiệu suất',
  OTHER: 'Khác',
}

export const allowanceTypeLabels: Record<string, string> = {
  lunch: 'Ăn trưa',
  transport: 'Đi lại',
  phone: 'Điện thoại',
  housing: 'Nhà ở',
}

export const payrollStatusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  DRAFT: { label: 'Nháp', variant: 'secondary' },
  CONFIRMED: { label: 'Đã xác nhận', variant: 'outline' },
  PAID: { label: 'Đã thanh toán', variant: 'default' },
}
