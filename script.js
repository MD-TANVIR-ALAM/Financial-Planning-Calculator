const $ = (id) => document.getElementById(id);
const number = (id) => Math.max(0, Number($(id).value) || 0);
const currency = (value, symbol) => `${symbol} ${Math.round(value).toLocaleString('en-IN')}`;
const setText = (id, value) => { $(id).textContent = value; };
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function futureValue(principal, monthly, annualRate, years) {
  const months = Math.round(years * 12);
  const monthlyRate = annualRate / 100 / 12;
  if (months <= 0) return principal;
  if (monthlyRate === 0) return principal + monthly * months;
  const growthFactor = Math.pow(1 + monthlyRate, months);
  return principal * growthFactor + monthly * ((growthFactor - 1) / monthlyRate);
}
function formatDuration(months) {
  if (!Number.isFinite(months)) return 'Payment too low';
  const years = Math.floor(months / 12), remainingMonths = months % 12;
  if (years === 0) return `${remainingMonths} month${remainingMonths === 1 ? '' : 's'}`;
  return `${years} year${years === 1 ? '' : 's'}${remainingMonths ? `, ${remainingMonths} mo.` : ''}`;
}
function debtPayoff(balance, annualRate, payment) {
  if (balance <= 0) return { months: 0, interest: 0, message: 'No outstanding debt entered.' };
  const rate = annualRate / 100 / 12;
  if (payment <= balance * rate) return { months: Infinity, interest: Infinity, message: 'Your payment does not cover the estimated monthly interest. Increase the payment to reduce the balance.' };
  let remaining = balance, interestTotal = 0, months = 0;
  while (remaining > 0.005 && months < 1200) {
    const interest = remaining * rate;
    interestTotal += interest;
    remaining = Math.max(0, remaining + interest - payment);
    months++;
  }
  return { months, interest: interestTotal, message: `Estimated payoff in ${formatDuration(months)} with approximately ${currency(interestTotal, '')} in interest.` };
}

function calculateRetirement() {
  const currentAge = number('currentAge'), retirementAge = number('retirementAge');
  const savings = number('currentSavings'), monthly = number('retirementMonthly'), rate = number('retirementRate');
  const symbol = $('retirementCurrency').value;
  if (retirementAge <= currentAge) { alert('Retirement age must be greater than current age.'); return; }
  if (currentAge > 100 || retirementAge > 110 || rate > 100) { alert('Please check the age and return rate values.'); return; }
  const years = retirementAge - currentAge, months = years * 12;
  const total = futureValue(savings, monthly, rate, years);
  const contributions = monthly * months, growth = Math.max(0, total - savings - contributions);
  setText('retirementTotal', currency(total, symbol));
  setText('retirementSummary', `Based on ${years} years of saving at an assumed ${rate}% annual return.`);
  setText('retirementStarting', currency(savings, symbol));
  setText('retirementContributions', currency(contributions, symbol));
  setText('retirementGrowth', currency(growth, symbol));
  setText('retirementYears', `${years} years`);
  const denominator = Math.max(total - savings, 1);
  $('retirementContributionBar').style.width = `${clamp(contributions / denominator * 100, 0, 100)}%`;
  $('retirementGrowthBar').style.width = `${clamp(growth / denominator * 100, 0, 100)}%`;
}
function calculateBudget() {
  const income = number('income'), housing = number('housing'), living = number('living'), other = number('otherExpenses');
  const balance = number('debtBalance'), rate = number('debtRate'), payment = number('debtPayment'), symbol = $('budgetCurrency').value;
  if (rate > 100) { alert('Please enter a debt interest rate of 100% or less.'); return; }
  const expenses = housing + living + other, remaining = income - expenses - payment;
  const committed = expenses + payment, percent = income > 0 ? committed / income * 100 : 0;
  const payoff = debtPayoff(balance, rate, payment);
  setText('budgetRemaining', currency(remaining, symbol));
  setText('budgetSummary', remaining >= 0 ? 'This is the estimated amount left after the expenses and debt payment entered.' : 'Your entered expenses and debt payment are higher than your monthly income.');
  setText('budgetExpenses', currency(expenses, symbol));
  setText('budgetDebtPay', currency(payment, symbol));
  setText('budgetPercent', `${Math.round(percent)}% of income`);
  $('budgetMeterFill').style.width = `${clamp(percent, 0, 100)}%`;
  setText('debtFreeTime', balance <= 0 ? 'No debt' : formatDuration(payoff.months));
  setText('debtInterest', Number.isFinite(payoff.interest) ? currency(payoff.interest, symbol) : 'Not achievable');
  setText('debtCallout', balance <= 0 ? 'You have entered no outstanding debt.' : payoff.message);
  $('budgetRemaining').style.color = remaining < 0 ? '#ffd18a' : '#ffffff';
}
function calculateInvestment() {
  const initial = number('initialInvestment'), monthly = number('monthlyInvestment'), rate = number('investmentRate');
  const years = number('investmentYears'), goal = number('investmentGoal'), symbol = $('investmentCurrency').value;
  if (years <= 0 || years > 80 || rate > 100) { alert('Please enter a period from 1 to 80 years and a return rate no higher than 100%.'); return; }
  const total = futureValue(initial, monthly, rate, years);
  const paid = initial + monthly * years * 12, growth = Math.max(0, total - paid);
  const progress = goal > 0 ? total / goal * 100 : 0;
  setText('investmentTotal', currency(total, symbol));
  setText('investmentSummary', `A ${years}-year projection using an assumed ${rate}% annual return, compounded monthly.`);
  setText('investmentPaid', currency(paid, symbol));
  setText('investmentGrowth', currency(growth, symbol));
  setText('investmentTarget', goal > 0 ? currency(goal, symbol) : 'No target entered');
  setText('goalPercent', `${Math.round(progress)}%`);
  $('goalTrackFill').style.width = `${clamp(progress, 0, 100)}%`;
  const status = $('goalStatus');
  if (goal <= 0) status.innerHTML = '<span>◎</span><b>Add a target amount to track your goal.</b>';
  else if (total >= goal) status.innerHTML = '<span>✓</span><b>Projected value reaches your target.</b>';
  else status.innerHTML = '<span>↗</span><b>Projected value is below your target.</b>';
}

$('retirementForm').addEventListener('submit', e => { e.preventDefault(); calculateRetirement(); });
$('budgetForm').addEventListener('submit', e => { e.preventDefault(); calculateBudget(); });
$('investmentForm').addEventListener('submit', e => { e.preventDefault(); calculateInvestment(); });

document.querySelectorAll('.tool-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tool-tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
  document.querySelectorAll('.calculator-panel').forEach(panel => { const active = panel.id === tab.dataset.target; panel.classList.toggle('active', active); panel.hidden = !active; });
}));
$('menuToggle').addEventListener('click', () => {
  const nav = $('mainNav'), opened = nav.classList.toggle('open');
  $('menuToggle').setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => $('mainNav').classList.remove('open')));
$('year').textContent = new Date().getFullYear();

// Show useful example calculations immediately on first load.
calculateRetirement();
calculateBudget();
calculateInvestment();
