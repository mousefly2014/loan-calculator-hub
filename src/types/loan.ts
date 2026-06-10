export interface LoanInput {
  amount: number;
  interestRate: number;
  years: number;
}

export interface LoanResult {
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
}