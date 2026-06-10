import {
  LoanInput,
  LoanResult
} from "@/types/loan";

export function calculateLoan(
  input: LoanInput
): LoanResult {

  const {
    amount,
    interestRate,
    years,
  } = input;

  const monthlyRate =
    interestRate / 100 / 12;

  const totalMonths =
    years * 12;

  // 0利率处理

  if (monthlyRate === 0) {
    const monthlyPayment =
      amount / totalMonths;

    return {
      monthlyPayment,

      totalInterest: 0,

      totalCost: amount,
    };
  }

  const monthlyPayment =
    (amount *
      monthlyRate *
      Math.pow(
        1 + monthlyRate,
        totalMonths
      )) /
    (Math.pow(
      1 + monthlyRate,
      totalMonths
    ) -
      1);

  const totalCost =
    monthlyPayment *
    totalMonths;

  const totalInterest =
    totalCost -
    amount;

  return {
    monthlyPayment,

    totalInterest,

    totalCost,
  };
}