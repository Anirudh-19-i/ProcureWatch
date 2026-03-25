import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Mock Data ---
const VENDORS = [
  { id: "v1", name: "Global Infra Solutions", totalContracts: 45, winRate: 0.85, riskScore: 78, region: "North" },
  { id: "v2", name: "TechBuild Systems", totalContracts: 12, winRate: 0.35, riskScore: 12, region: "South" },
  { id: "v3", name: "Prime Supplies Co.", totalContracts: 30, winRate: 0.70, riskScore: 65, region: "East" },
  { id: "v4", name: "Apex Construction", totalContracts: 8, winRate: 0.25, riskScore: 5, region: "West" },
  { id: "v5", name: "Metro Logistics", totalContracts: 22, winRate: 0.55, riskScore: 40, region: "North" },
];

const TENDERS = [
  {
    id: "T-2024-001",
    title: "Smart City Traffic Management System",
    department: "Urban Development",
    budget: 12000000,
    winningBid: 11850000,
    vendorId: "v1",
    date: "2024-01-15",
    biddersCount: 2,
    riskLevel: "High",
    riskFactors: ["Single-bid tender", "Price 15% above average", "Vendor win rate > 80%"],
    status: "Awarded"
  },
  {
    id: "T-2024-002",
    title: "Public Health Center Renovation",
    department: "Health & Family Welfare",
    budget: 4500000,
    winningBid: 4200000,
    vendorId: "v2",
    date: "2024-02-10",
    biddersCount: 8,
    riskLevel: "Low",
    riskFactors: [],
    status: "Awarded"
  },
  {
    id: "T-2024-003",
    title: "E-Governance Portal Upgrade",
    department: "Information Technology",
    budget: 8500000,
    winningBid: 8450000,
    vendorId: "v1",
    date: "2024-02-28",
    biddersCount: 3,
    riskLevel: "Moderate",
    riskFactors: ["Repeated vendor win", "Last-minute approval"],
    status: "Awarded"
  },
  {
    id: "T-2024-004",
    title: "Rural Electrification Project Phase IV",
    department: "Power & Energy",
    budget: 25000000,
    winningBid: 24800000,
    vendorId: "v3",
    date: "2024-03-05",
    biddersCount: 2,
    riskLevel: "High",
    riskFactors: ["Unusually high pricing", "Vendor favoritism suspected"],
    status: "Awarded"
  },
  {
    id: "T-2024-005",
    title: "School Textbook Printing & Distribution",
    department: "Education",
    budget: 3200000,
    winningBid: 2900000,
    vendorId: "v5",
    date: "2024-03-12",
    biddersCount: 12,
    riskLevel: "Low",
    riskFactors: [],
    status: "Awarded"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---
  app.get("/api/dashboard/stats", (req, res) => {
    const totalSpending = TENDERS.reduce((acc, t) => acc + t.winningBid, 0);
    const highRiskCount = TENDERS.filter(t => t.riskLevel === "High").length;
    const avgBidders = TENDERS.reduce((acc, t) => acc + t.biddersCount, 0) / TENDERS.length;
    
    res.json({
      totalSpending,
      highRiskCount,
      avgBidders: avgBidders.toFixed(1),
      totalTenders: TENDERS.length
    });
  });

  app.get("/api/tenders", (req, res) => {
    res.json(TENDERS);
  });

  app.get("/api/tenders/:id", (req, res) => {
    const tender = TENDERS.find(t => t.id === req.params.id);
    if (!tender) return res.status(404).json({ error: "Tender not found" });
    const vendor = VENDORS.find(v => v.id === tender.vendorId);
    res.json({ ...tender, vendor });
  });

  app.get("/api/vendors", (req, res) => {
    res.json(VENDORS);
  });

  app.get("/api/vendors/:id", (req, res) => {
    const vendor = VENDORS.find(v => v.id === req.params.id);
    if (!vendor) return res.status(404).json({ error: "Vendor not found" });
    const contracts = TENDERS.filter(t => t.vendorId === vendor.id);
    res.json({ ...vendor, contracts });
  });

  // --- Vite / Static Files ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
