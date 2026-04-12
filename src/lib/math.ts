/**
 * FINANCIAL MATH ENGINE
 * Pure, deterministic TypeScript functions for core financial calculations.
 * All functions return arrays of data points (timelines) for visualization.
 */

export interface AmortizationPoint {
  month: number;
  balance: number;
  totalPaid: number;
  totalInterest: number;
}

/**
 * Calculates a loan amortization timeline with optional extra payments.
 */
export function calculateAmortization(
  principal: number,
  annualRate: number,
  extraMonthlyPayment: number = 0,
  termInYears: number = 30
): AmortizationPoint[] {
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = termInYears * 12;
  
  // Calculate standard monthly payment (EMI)
  const standardPayment = 
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  const timeline: AmortizationPoint[] = [];
  let currentBalance = principal;
  let totalPaid = 0;
  let totalInterest = 0;

  // Add starting point
  timeline.push({
    month: 0,
    balance: currentBalance,
    totalPaid: 0,
    totalInterest: 0,
  });

  for (let month = 1; month <= numberOfPayments; month++) {
    if (currentBalance <= 0) break;

    const interestForMonth = currentBalance * monthlyRate;
    let principalForMonth = standardPayment - interestForMonth + extraMonthlyPayment;

    if (principalForMonth > currentBalance) {
      principalForMonth = currentBalance;
    }

    currentBalance -= principalForMonth;
    totalInterest += interestForMonth;
    totalPaid += (principalForMonth + interestForMonth);

    // Keep data points manageable: capture every month if < 5 years, every quarter if < 10, else every year
    // But for animations, we want enough resolution. Let's do every 3 months for better performance.
    if (month % 3 === 0 || currentBalance <= 0) {
      timeline.push({
        month,
        balance: Math.max(0, currentBalance),
        totalPaid,
        totalInterest,
      });
    }
  }

  return timeline;
}

export interface GrowthPoint {
  year: number;
  balance: number;
  totalContributions: number;
}

/**
 * Calculates compound growth over time.
 */
export function calculateCompoundGrowth(
  initialInvestment: number,
  monthlyContribution: number,
  annualReturn: number,
  years: number
): GrowthPoint[] {
  const monthlyRate = annualReturn / 100 / 12;
  const timeline: GrowthPoint[] = [];
  
  let currentBalance = initialInvestment;
  let totalContributions = initialInvestment;

  timeline.push({
    year: 0,
    balance: initialInvestment,
    totalContributions: initialInvestment,
  });

  for (let year = 1; year <= years; year++) {
    // Calculate 12 months of growth
    for (let m = 0; m < 12; m++) {
      currentBalance = (currentBalance + monthlyContribution) * (1 + monthlyRate);
      totalContributions += monthlyContribution;
    }

    timeline.push({
      year,
      balance: currentBalance,
      totalContributions,
    });
  }

  return timeline;
}

export interface InflationPoint {
  year: number;
  purchasingPower: number;
}

/**
 * Calculates loss of purchasing power due to inflation.
 */
export function calculateInflation(
  principal: number,
  inflationRate: number,
  years: number
): InflationPoint[] {
  const rate = inflationRate / 100;
  const timeline: InflationPoint[] = [];

  for (let year = 0; year <= years; year++) {
    // Formula: V = P / (1+r)^t
    const purchasingPower = principal / Math.pow(1 + rate, year);
    
    timeline.push({
      year,
      purchasingPower,
    });
  }

  return timeline;
}
