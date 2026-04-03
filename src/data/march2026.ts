// V3 Logistics — March 2026 Data
// Source: Cross-referenced from #v3-logistics Slack + Outlook emails (deduplicated)
// Last updated: 2026-04-03

export interface DailyBOLRecord {
  date: string;
  bols: string[];
  count: number;
}

export interface LoadFinancials {
  bolId: string;
  department: "TEN" | "PLE" | "OTHER";
  invoiceAmount: number;
  driverCost: number;
  cogs: number;
  grossProfit: number;
  grossMarginPct: number;
}

// Verified BOL data from Slack + Email cross-reference
export const dailyBOLData: DailyBOLRecord[] = [
  { date: "2026-03-12", bols: ["BOL-63"], count: 1 },
  { date: "2026-03-13", bols: ["BOL-52", "BOL-54", "BOL-56", "BOL-60", "BOL-64"], count: 5 },
  { date: "2026-03-16", bols: ["BOL-59", "BOL-66", "BOL-67", "BOL-68", "BOL-75"], count: 5 },
  { date: "2026-03-19", bols: ["BOL-84", "BOL-85"], count: 2 },
  { date: "2026-03-20", bols: ["BOL-82", "BOL-83", "BOL-86", "BOL-87", "BOL-88", "BOL-89", "BOL-90", "BOL-91"], count: 8 },
  { date: "2026-03-23", bols: ["BOL-92", "BOL-93", "BOL-95", "BOL-96", "BOL-99"], count: 5 },
  { date: "2026-03-24", bols: ["BOL-100", "BOL-102", "BOL-103", "BOL-105", "BOL-106", "BOL-107"], count: 6 },
  { date: "2026-03-25", bols: ["BOL-97", "BOL-98", "BOL-101", "BOL-104", "BOL-108", "BOL-109"], count: 6 },
  { date: "2026-03-26", bols: ["BOL-110", "BOL-111", "BOL-112", "BOL-113", "BOL-114"], count: 5 },
  { date: "2026-03-27", bols: ["BOL-94", "BOL-115", "BOL-118", "BOL-124", "BOL-125"], count: 5 },
  { date: "2026-03-30", bols: ["BOL-128", "BOL-129", "BOL-130", "BOL-132", "BOL-133", "BOL-135", "BOL-136", "BOL-137"], count: 8 },
  { date: "2026-03-31", bols: ["BOL-138", "BOL-139", "BOL-140"], count: 3 },
];

export const TOTAL_BOLS_MARCH = 59;

// PLACEHOLDER financial data — replace with Zoho Books API data
// These are realistic sample figures for oilfield trucking in West Texas
export const loadFinancials: LoadFinancials[] = dailyBOLData.flatMap((day) =>
  day.bols.map((bolId) => {
    // Generate realistic placeholder data
    const baseInvoice = 1800 + Math.floor(Math.random() * 1200); // $1,800–$3,000
    const driverCost = baseInvoice * (0.35 + Math.random() * 0.1); // 35–45% of invoice
    const otherCogs = baseInvoice * (0.15 + Math.random() * 0.05); // 15–20% other COGS
    const totalCogs = driverCost + otherCogs;
    const grossProfit = baseInvoice - totalCogs;
    const grossMarginPct = (grossProfit / baseInvoice) * 100;

    return {
      bolId,
      department: Math.random() > 0.4 ? "TEN" as const : "PLE" as const,
      invoiceAmount: Math.round(baseInvoice * 100) / 100,
      driverCost: Math.round(driverCost * 100) / 100,
      cogs: Math.round(totalCogs * 100) / 100,
      grossProfit: Math.round(grossProfit * 100) / 100,
      grossMarginPct: Math.round(grossMarginPct * 10) / 10,
    };
  })
);

// Summary calculations
export function getMarchSummary() {
  const totalInvoiced = loadFinancials.reduce((sum, l) => sum + l.invoiceAmount, 0);
  const totalCogs = loadFinancials.reduce((sum, l) => sum + l.cogs, 0);
  const totalGrossProfit = loadFinancials.reduce((sum, l) => sum + l.grossProfit, 0);
  const avgGrossMargin = (totalGrossProfit / totalInvoiced) * 100;
  const avgRevenuePerLoad = totalInvoiced / TOTAL_BOLS_MARCH;
  const avgGrossMarginPerLoad = totalGrossProfit / TOTAL_BOLS_MARCH;

  return {
    totalLoads: TOTAL_BOLS_MARCH,
    totalInvoiced: Math.round(totalInvoiced * 100) / 100,
    totalCogs: Math.round(totalCogs * 100) / 100,
    totalGrossProfit: Math.round(totalGrossProfit * 100) / 100,
    avgGrossMarginPct: Math.round(avgGrossMargin * 10) / 10,
    avgRevenuePerLoad: Math.round(avgRevenuePerLoad * 100) / 100,
    avgGrossMarginPerLoad: Math.round(avgGrossMarginPerLoad * 100) / 100,
  };
}

// Weekly aggregation for charts
export function getWeeklyData() {
  const weeks: { week: string; loads: number; revenue: number; grossProfit: number }[] = [];

  // Week 1: Mar 10-14
  const w1Bols = dailyBOLData.filter(d => d.date >= "2026-03-10" && d.date <= "2026-03-14");
  const w1BolIds = w1Bols.flatMap(d => d.bols);
  const w1Financials = loadFinancials.filter(f => w1BolIds.includes(f.bolId));
  weeks.push({
    week: "Mar 10–14",
    loads: w1BolIds.length,
    revenue: Math.round(w1Financials.reduce((s, f) => s + f.invoiceAmount, 0)),
    grossProfit: Math.round(w1Financials.reduce((s, f) => s + f.grossProfit, 0)),
  });

  // Week 2: Mar 16-20
  const w2Bols = dailyBOLData.filter(d => d.date >= "2026-03-16" && d.date <= "2026-03-20");
  const w2BolIds = w2Bols.flatMap(d => d.bols);
  const w2Financials = loadFinancials.filter(f => w2BolIds.includes(f.bolId));
  weeks.push({
    week: "Mar 16–20",
    loads: w2BolIds.length,
    revenue: Math.round(w2Financials.reduce((s, f) => s + f.invoiceAmount, 0)),
    grossProfit: Math.round(w2Financials.reduce((s, f) => s + f.grossProfit, 0)),
  });

  // Week 3: Mar 23-27
  const w3Bols = dailyBOLData.filter(d => d.date >= "2026-03-23" && d.date <= "2026-03-27");
  const w3BolIds = w3Bols.flatMap(d => d.bols);
  const w3Financials = loadFinancials.filter(f => w3BolIds.includes(f.bolId));
  weeks.push({
    week: "Mar 23–27",
    loads: w3BolIds.length,
    revenue: Math.round(w3Financials.reduce((s, f) => s + f.invoiceAmount, 0)),
    grossProfit: Math.round(w3Financials.reduce((s, f) => s + f.grossProfit, 0)),
  });

  // Week 4: Mar 30-31
  const w4Bols = dailyBOLData.filter(d => d.date >= "2026-03-30" && d.date <= "2026-03-31");
  const w4BolIds = w4Bols.flatMap(d => d.bols);
  const w4Financials = loadFinancials.filter(f => w4BolIds.includes(f.bolId));
  weeks.push({
    week: "Mar 30–31",
    loads: w4BolIds.length,
    revenue: Math.round(w4Financials.reduce((s, f) => s + f.invoiceAmount, 0)),
    grossProfit: Math.round(w4Financials.reduce((s, f) => s + f.grossProfit, 0)),
  });

  return weeks;
}
