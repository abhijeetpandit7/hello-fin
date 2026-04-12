import { calculateAmortization, calculateCompoundGrowth, calculateInflation } from '../src/lib/math';

console.log("--- AMORTIZATION TEST ---");
const loan = calculateAmortization(5000, 5, 100, 1);
console.log(`Initial: ${loan[0].balance}, Result: ${loan[loan.length-1].balance.toFixed(2)} in ${loan[loan.length-1].month} months`);

console.log("\n--- GROWTH TEST ---");
const growth = calculateCompoundGrowth(1000, 100, 7, 10);
console.log(`Initial: ${growth[0].balance}, End (10yr): ${growth[growth.length-1].balance.toFixed(2)}`);

console.log("\n--- INFLATION TEST ---");
const inflation = calculateInflation(1000, 3, 10);
console.log(`Initial: ${inflation[0].purchasingPower}, End (10yr): ${inflation[inflation.length-1].purchasingPower.toFixed(2)}`);
