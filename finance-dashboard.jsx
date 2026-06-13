import React, { useState, useEffect, useRef, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const palette = {
  navy: "#0B1120",
  surface: "#141B2D",
  card: "#1C2540",
  cardHover: "#212D4A",
  indigo: "#6366F1",
  indigoLight: "#818CF8",
  mint: "#10B981",
  mintLight: "#34D399",
  amber: "#F59E0B",
  amberLight: "#FCD34D",
  rose: "#F43F5E",
  roseLight: "#FB7185",
  muted: "#8892B0",
  text: "#E2E8F0",
  textDim: "#94A3B8",
};

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: "10px 12px",
  color: palette.text,
  outline: "none",
  fontSize: 13,
};

const buttonStyle = {
  border: "none",
  borderRadius: 12,
  padding: "10px 12px",
  background: "linear-gradient(135deg, rgba(99,102,241,0.95), rgba(16,185,129,0.95))",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700,
  fontSize: 13,
};

const monthlyData = [
  { month: "Jan", income: 8200, expense: 5100, savings: 3100 },
  { month: "Feb", income: 7800, expense: 4800, savings: 3000 },
  { month: "Mar", income: 9100, expense: 5500, savings: 3600 },
  { month: "Apr", income: 8600, expense: 6200, savings: 2400 },
  { month: "May", income: 10200, expense: 5800, savings: 4400 },
  { month: "Jun", income: 9500, expense: 5200, savings: 4300 },
  { month: "Jul", income: 11000, expense: 6100, savings: 4900 },
  { month: "Aug", income: 10400, expense: 5900, savings: 4500 },
  { month: "Sep", income: 12100, expense: 6800, savings: 5300 },
  { month: "Oct", income: 11500, expense: 7100, savings: 4400 },
  { month: "Nov", income: 13200, expense: 7500, savings: 5700 },
  { month: "Dec", income: 14500, expense: 8200, savings: 6300 },
];

const categoryData = [
  { name: "Housing", value: 2200, color: palette.indigo },
  { name: "Food", value: 1100, color: palette.mint },
  { name: "Transport", value: 650, color: palette.amber },
  { name: "Health", value: 480, color: palette.rose },
  { name: "Entertainment", value: 320, color: "#A78BFA" },
  { name: "Others", value: 450, color: "#38BDF8" },
];

const initialTransactions = [
  { id: 1, name: "Netflix Subscription", category: "Entertainment", date: "Jun 12", amount: -15.99, icon: "🎬" },
  { id: 2, name: "Salary Deposit", category: "Income", date: "Jun 10", amount: 14500, icon: "💼" },
  { id: 3, name: "Grocery Store", category: "Food", date: "Jun 9", amount: -124.5, icon: "🛒" },
  { id: 4, name: "Electric Bill", category: "Utilities", date: "Jun 8", amount: -89.0, icon: "⚡" },
  { id: 5, name: "Coffee Shop", category: "Food", date: "Jun 7", amount: -6.8, icon: "☕" },
  { id: 6, name: "Freelance Payment", category: "Income", date: "Jun 6", amount: 850, icon: "💻" },
  { id: 7, name: "Gym Membership", category: "Health", date: "Jun 5", amount: -45.0, icon: "🏋️" },
  { id: 8, name: "Online Shopping", category: "Shopping", date: "Jun 4", amount: -234.99, icon: "🛍️" },
];

const initialBudgets = [
  { name: "Housing", spent: 2200, limit: 2500, icon: "🏠", color: palette.indigo },
  { name: "Food & Dining", spent: 1100, limit: 1200, icon: "🍔", color: palette.mint },
  { name: "Transportation", spent: 650, limit: 800, icon: "🚗", color: palette.amber },
  { name: "Healthcare", spent: 480, limit: 600, icon: "🏥", color: palette.rose },
  { name: "Entertainment", spent: 320, limit: 400, icon: "🎭", color: "#A78BFA" },
  { name: "Shopping", spent: 890, limit: 700, icon: "🛍️", color: "#38BDF8" },
];

const goals = [
  { name: "Emergency Fund", current: 8500, target: 12000, color: palette.mint },
  { name: "Vacation Trip", current: 2200, target: 5000, color: palette.indigo },
  { name: "New Laptop", current: 900, target: 1500, color: palette.amber },
];

function AnimatedNumber({ value, prefix = "", suffix = "", duration = 1500 }) {
  const [display, setDisplay] = useState(0);
  const start = useRef(0);
  const raf = useRef(null);

  useEffect(() => {
    const startTime = performance.now();
    const from = start.current;
    const to = value;
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(from + (to - from) * ease));
      if (progress < 1) raf.current = requestAnimationFrame(step);
      else start.current = to;
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  return (
    <span>
      {prefix}{display.toLocaleString()}{suffix}
    </span>
  );
}

function ProgressBar({ value, max, color, animated = true }) {
  const [width, setWidth] = useState(0);
  const pct = Math.min((value / max) * 100, 100);
  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 200);
    return () => clearTimeout(t);
  }, [pct]);
  return (
    <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 8, height: 8, overflow: "hidden" }}>
      <div style={{
        height: "100%",
        width: animated ? `${width}%` : `${pct}%`,
        background: `linear-gradient(90deg, ${color}, ${color}aa)`,
        borderRadius: 8,
        transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)",
        boxShadow: `0 0 12px ${color}66`,
      }} />
    </div>
  );
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "transactions", label: "Transactions", icon: "↕" },
  { id: "budget", label: "Budget", icon: "◎" },
  { id: "goals", label: "Goals", icon: "◈" },
  { id: "reports", label: "Reports", icon: "≋" },
];

function Sidebar({ active, onNav }) {
  return (
    <div style={{
      width: 230,
      minHeight: "100vh",
      background: palette.surface,
      borderRight: `1px solid rgba(99,102,241,0.15)`,
      display: "flex",
      flexDirection: "column",
      padding: "28px 0",
      flexShrink: 0,
    }}>
      <div style={{ padding: "0 24px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 20px #6366F155",
          }}>💎</div>
          <div>
            <div style={{ color: palette.text, fontWeight: 700, fontSize: 16, letterSpacing: "-0.3px" }}>FinanceAI</div>
            <div style={{ color: palette.textDim, fontSize: 11, marginTop: 1 }}>Smart Dashboard</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "0 12px" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => onNav(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12,
            padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer",
            marginBottom: 4,
            background: active === item.id ? "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(139,92,246,0.15))" : "transparent",
            color: active === item.id ? palette.indigoLight : palette.muted,
            fontSize: 14, fontWeight: active === item.id ? 600 : 400,
            borderLeft: active === item.id ? `3px solid ${palette.indigo}` : "3px solid transparent",
            transition: "all 0.2s ease",
            textAlign: "left",
          }}>
            <span style={{ fontSize: 18, lineHeight: 1 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: "0 16px" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(16,185,129,0.1))",
          border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 14, padding: "16px",
        }}>
          <div style={{ fontSize: 12, color: palette.textDim, marginBottom: 8 }}>Monthly Score</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: palette.mint, fontFamily: "monospace" }}>92<span style={{ fontSize: 14, color: palette.textDim, fontWeight: 400 }}>/100</span></div>
          <ProgressBar value={92} max={100} color={palette.mint} />
          <div style={{ fontSize: 11, color: palette.textDim, marginTop: 6 }}>Excellent financial health!</div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color, prefix = "$", trend }) {
  return (
    <div style={{
      background: palette.card,
      border: `1px solid rgba(255,255,255,0.06)`,
      borderRadius: 16, padding: "20px 22px",
      flex: 1, minWidth: 0,
      position: "relative", overflow: "hidden",
      transition: "transform 0.2s, border-color 0.2s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = `${color}44`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
    >
      <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `${color}18`, filter: "blur(20px)" }} />
      <div style={{ fontSize: 12, color: palette.textDim, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: palette.text, fontFamily: "monospace", lineHeight: 1.1 }}>
        {prefix}<AnimatedNumber value={value} />
      </div>
      {sub && <div style={{ fontSize: 12, color: trend === "up" ? palette.mint : trend === "down" ? palette.rose : palette.textDim, marginTop: 6, display: "flex", alignItems: "center", gap: 4 }}>
        {trend === "up" ? "▲" : trend === "down" ? "▼" : "●"} {sub}
      </div>}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${color}, transparent)`, borderRadius: "0 0 16px 16px" }} />
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: palette.card, border: `1px solid rgba(99,102,241,0.3)`, borderRadius: 10, padding: "10px 14px", fontSize: 13 }}>
      <div style={{ color: palette.textDim, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>${p.value?.toLocaleString()}</strong>
        </div>
      ))}
    </div>
  );
};

function DashboardView({ transactions }) {
  const [period, setPeriod] = useState("monthly");

  const periodData = useMemo(() => ({
    monthly: { label: "Monthly", balance: 48720, income: 14500, expense: 8200, savings: 6300, note: "This month is trending above your usual savings pace." },
    quarterly: { label: "Quarterly", balance: 148500, income: 43000, expense: 24500, savings: 18500, note: "Quarterly cash flow is strong with steady expenses." },
    yearly: { label: "Yearly", balance: 585000, income: 174000, expense: 98000, savings: 76000, note: "Year-to-date savings are tracking well above target." },
  }), []);

  const current = periodData[period];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ color: palette.text, fontWeight: 800, fontSize: 26, margin: 0, letterSpacing: "-0.5px" }}>
            Good morning, Alex 👋
          </h1>
          <p style={{ color: palette.textDim, margin: "4px 0 0", fontSize: 14 }}>Here's your financial overview for June 2026</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(periodData).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setPeriod(key)}
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 999,
                padding: "8px 12px",
                background: period === key ? "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(16,185,129,0.12))" : "rgba(255,255,255,0.04)",
                color: period === key ? palette.text : palette.textDim,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard label="Total Balance" value={current.balance} sub={current.note} color={palette.indigo} trend="up" />
        <StatCard label="Monthly Income" value={current.income} sub="Tap a period to compare views" color={palette.mint} trend="up" />
        <StatCard label="Monthly Expenses" value={current.expense} sub="Live update from filters" color={palette.amber} trend="down" />
        <StatCard label="Total Savings" value={current.savings} sub="Ready to review your plan" color={palette.rose} trend="up" />
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 2, background: palette.card, borderRadius: 16, padding: 22, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: palette.text, marginBottom: 16 }}>Income vs Expenses</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={palette.mint} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={palette.mint} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={palette.indigo} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={palette.indigo} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: palette.textDim, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: palette.textDim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke={palette.mint} strokeWidth={2.5} fill="url(#incomeGrad)" dot={false} />
              <Area type="monotone" dataKey="expense" name="Expense" stroke={palette.indigo} strokeWidth={2.5} fill="url(#expenseGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: 1, background: palette.card, borderRadius: 16, padding: 22, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: palette.text, marginBottom: 4 }}>Spending by Category</div>
          <PieChart width={200} height={180} style={{ margin: "0 auto", display: "block" }}>
            <Pie data={categoryData} cx={100} cy={90} innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
              {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
            <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ background: palette.card, border: `1px solid ${palette.indigo}44`, borderRadius: 8, fontSize: 12 }} />
          </PieChart>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
            {categoryData.slice(0, 4).map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.color }} />
                  <span style={{ color: palette.textDim }}>{c.name}</span>
                </div>
                <span style={{ color: palette.text, fontWeight: 600 }}>${c.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 1, background: palette.card, borderRadius: 16, padding: 22, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: palette.text, marginBottom: 16 }}>Savings Goals</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {goals.map((g, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: palette.text }}>{g.name}</span>
                  <span style={{ fontSize: 12, color: palette.textDim, fontFamily: "monospace" }}>
                    ${g.current.toLocaleString()} / ${g.target.toLocaleString()}
                  </span>
                </div>
                <ProgressBar value={g.current} max={g.target} color={g.color} />
                <div style={{ fontSize: 11, color: palette.textDim, marginTop: 4 }}>
                  {Math.round((g.current / g.target) * 100)}% complete
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, background: palette.card, borderRadius: 16, padding: 22, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: palette.text }}>Recent Transactions</span>
            <span style={{ fontSize: 12, color: palette.indigo, cursor: "pointer" }}>View all →</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {transactions.slice(0, 5).map(tx => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                    {tx.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: palette.text, fontWeight: 500 }}>{tx.name}</div>
                    <div style={{ fontSize: 11, color: palette.textDim }}>{tx.date} · {tx.category}</div>
                  </div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "monospace", color: tx.amount > 0 ? palette.mint : palette.rose }}>
                  {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TransactionsView({ transactions, setTransactions }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [draft, setDraft] = useState({ name: "", category: "Food", amount: "", date: "", icon: "💳" });
  const categories = ["All", "Income", "Food", "Utilities", "Health", "Entertainment", "Shopping"];

  const filtered = useMemo(() => {
    const byCategory = filter === "All" ? transactions : transactions.filter((t) => t.category === filter);
    const byQuery = byCategory.filter((t) => `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()));

    return [...byQuery].sort((a, b) => (sortBy === "amount" ? b.amount - a.amount : a.id - b.id));
  }, [filter, query, sortBy]);

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.amount) return;

    const amount = Number(draft.amount);
    const newTransaction = {
      id: Date.now(),
      name: draft.name.trim(),
      category: draft.category || "Food",
      date: draft.date || "Today",
      amount: Number.isFinite(amount) ? amount : 0,
      icon: draft.icon.trim() || "💳",
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setDraft({ name: "", category: draft.category, amount: "", date: "", icon: "💳" });
  };

  return (
    <div>
      <h1 style={{ color: palette.text, fontWeight: 800, fontSize: 24, margin: "0 0 20px", letterSpacing: "-0.5px" }}>Transactions</h1>
      <div style={{ background: palette.card, borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", padding: 18, marginBottom: 18 }}>
        <div style={{ color: palette.text, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Tambah transaksi baru</div>
        <form onSubmit={handleAddTransaction} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
          <input value={draft.name} onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))} placeholder="Nama transaksi" style={inputStyle} />
          <input value={draft.amount} onChange={(e) => setDraft((prev) => ({ ...prev, amount: e.target.value }))} type="number" step="0.01" placeholder="Jumlah" style={inputStyle} />
          <input value={draft.date} onChange={(e) => setDraft((prev) => ({ ...prev, date: e.target.value }))} placeholder="Tanggal (contoh Jun 15)" style={inputStyle} />
          <input value={draft.icon} onChange={(e) => setDraft((prev) => ({ ...prev, icon: e.target.value }))} placeholder="Emoji" style={inputStyle} />
          <select value={draft.category} onChange={(e) => setDraft((prev) => ({ ...prev, category: e.target.value }))} style={inputStyle}>
            {categories.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button type="submit" style={buttonStyle}>Tambah Transaksi</button>
        </form>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari transaksi atau kategori..."
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12,
            padding: "10px 12px",
            color: palette.text,
            outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 13,
                background: filter === c ? palette.indigo : "rgba(255,255,255,0.07)",
                color: filter === c ? "#fff" : palette.muted,
                transition: "all 0.2s",
              }}>{c}</button>
            ))}
          </div>
          <button
            onClick={() => setSortBy(sortBy === "date" ? "amount" : "date")}
            style={{
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 999,
              padding: "8px 12px",
              background: "rgba(255,255,255,0.04)",
              color: palette.text,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Urutkan: {sortBy === "date" ? "Tanggal" : "Jumlah"}
          </button>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, color: palette.textDim, fontSize: 12 }}>
        <span>{filtered.length} transaksi ditampilkan</span>
        <span>Filter aktif: {filter}</span>
      </div>
      <div style={{ background: palette.card, borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        {filtered.map((tx, i) => (
          <div key={tx.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "16px 20px",
            borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
            transition: "background 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                {tx.icon}
              </div>
              <div>
                <div style={{ color: palette.text, fontWeight: 600, fontSize: 14 }}>{tx.name}</div>
                <div style={{ color: palette.textDim, fontSize: 12, marginTop: 2 }}>{tx.date} · {tx.category}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "monospace", color: tx.amount > 0 ? palette.mint : palette.rose }}>
                {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: palette.textDim, marginTop: 2 }}>
                {tx.amount > 0 ? "Credit" : "Debit"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BudgetView({ budgets, setBudgets }) {
  const [showRiskOnly, setShowRiskOnly] = useState(false);
  const [activeBudget, setActiveBudget] = useState("Housing");
  const [draft, setDraft] = useState({ name: "", limit: "", icon: "💸", color: palette.indigo });

  const visibleBudgets = showRiskOnly ? budgets.filter((b) => b.spent > b.limit) : budgets;
  const totalSpent = budgets.reduce((sum, item) => sum + item.spent, 0);
  const totalLimit = budgets.reduce((sum, item) => sum + item.limit, 0);

  const handleAddBudget = (e) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.limit) return;

    const limit = Number(draft.limit);
    if (!Number.isFinite(limit) || limit <= 0) return;

    setBudgets((prev) => [
      ...prev,
      {
        name: draft.name.trim(),
        spent: 0,
        limit,
        icon: draft.icon.trim() || "💸",
        color: draft.color || palette.indigo,
      },
    ]);
    setDraft({ name: "", limit: "", icon: "💸", color: palette.indigo });
    setActiveBudget(draft.name.trim());
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ color: palette.text, fontWeight: 800, fontSize: 24, margin: 0, letterSpacing: "-0.5px" }}>Budget Overview</h1>
          <p style={{ color: palette.textDim, margin: "6px 0 0", fontSize: 13 }}>Klik kartu untuk fokus pada kategori tertentu dan gunakan tombol untuk melihat area yang perlu perhatian.</p>
        </div>
        <button
          onClick={() => setShowRiskOnly((prev) => !prev)}
          style={{
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: 999,
            padding: "8px 12px",
            background: showRiskOnly ? "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(244,63,94,0.12))" : "rgba(255,255,255,0.04)",
            color: palette.text,
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {showRiskOnly ? "Tampilkan semua" : "Tampilkan yang over budget"}
        </button>
      </div>

      <div style={{ background: palette.card, borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", padding: 18, marginBottom: 18 }}>
        <div style={{ color: palette.text, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Tambah budget baru</div>
        <form onSubmit={handleAddBudget} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
          <input value={draft.name} onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))} placeholder="Nama budget" style={inputStyle} />
          <input value={draft.limit} onChange={(e) => setDraft((prev) => ({ ...prev, limit: e.target.value }))} type="number" min="1" placeholder="Batas budget" style={inputStyle} />
          <input value={draft.icon} onChange={(e) => setDraft((prev) => ({ ...prev, icon: e.target.value }))} placeholder="Emoji" style={inputStyle} />
          <input value={draft.color} onChange={(e) => setDraft((prev) => ({ ...prev, color: e.target.value }))} type="color" style={{ ...inputStyle, minHeight: 40, padding: "4px" }} />
          <button type="submit" style={buttonStyle}>Tambah Budget</button>
        </form>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 18 }}>
        <div style={{ background: palette.card, borderRadius: 16, padding: 18, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ color: palette.textDim, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Total Belanja</div>
          <div style={{ color: palette.text, fontSize: 24, fontWeight: 800, fontFamily: "monospace", marginTop: 6 }}>${totalSpent.toLocaleString()}</div>
          <div style={{ color: palette.textDim, fontSize: 12, marginTop: 6 }}>Dari target ${totalLimit.toLocaleString()}</div>
        </div>
        <div style={{ background: palette.card, borderRadius: 16, padding: 18, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ color: palette.textDim, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>Kategori Fokus</div>
          <div style={{ color: palette.text, fontSize: 20, fontWeight: 800, marginTop: 6 }}>{activeBudget}</div>
          <div style={{ color: palette.textDim, fontSize: 12, marginTop: 6 }}>Klik salah satu kartu untuk melihat detail yang fokus.</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {visibleBudgets.map((b, i) => {
          const pct = (b.spent / b.limit) * 100;
          const over = pct > 100;
          return (
            <div key={i} style={{
              background: palette.card, borderRadius: 16, padding: 20,
              border: `1px solid ${activeBudget === b.name ? palette.indigo : over ? palette.rose + "44" : "rgba(255,255,255,0.06)"}`,
              transition: "transform 0.2s",
              boxShadow: activeBudget === b.name ? `0 0 0 1px ${palette.indigo}33 inset` : "none",
              cursor: "pointer",
            }}
              onClick={() => setActiveBudget(b.name)}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "none"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{b.icon}</span>
                  <span style={{ color: palette.text, fontWeight: 600, fontSize: 14 }}>{b.name}</span>
                </div>
                {over && <span style={{ fontSize: 11, background: palette.rose + "22", color: palette.rose, padding: "2px 8px", borderRadius: 20 }}>Over budget</span>}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: over ? palette.rose : palette.text, fontFamily: "monospace" }}>${b.spent.toLocaleString()}</span>
                <span style={{ fontSize: 13, color: palette.textDim, alignSelf: "flex-end" }}>/ ${b.limit.toLocaleString()}</span>
              </div>
              <ProgressBar value={Math.min(b.spent, b.limit)} max={b.limit} color={over ? palette.rose : b.color} />
              <div style={{ fontSize: 12, color: palette.textDim, marginTop: 6 }}>
                {over ? `$${(b.spent - b.limit).toLocaleString()} over budget` : `$${(b.limit - b.spent).toLocaleString()} remaining`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GoalsView() {
  const [allGoals, setAllGoals] = useState([
    ...goals,
    { name: "Home Down Payment", current: 15000, target: 50000, color: "#A78BFA" },
    { name: "Investment Portfolio", current: 22000, target: 100000, color: "#38BDF8" },
  ]);

  const addToGoal = (index, amount = 250) => {
    setAllGoals((prev) => prev.map((goal, i) =>
      i === index ? { ...goal, current: Math.min(goal.target, goal.current + amount) } : goal
    ));
  };

  const totalSaved = allGoals.reduce((sum, goal) => sum + goal.current, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ color: palette.text, fontWeight: 800, fontSize: 24, margin: 0, letterSpacing: "-0.5px" }}>Financial Goals</h1>
          <p style={{ color: palette.textDim, margin: "6px 0 0", fontSize: 13 }}>Tambahkan dana simulasi untuk melihat progres target yang berubah langsung di halaman.</p>
        </div>
        <div style={{ background: palette.card, borderRadius: 14, padding: "10px 12px", border: "1px solid rgba(255,255,255,0.06)", color: palette.text, fontSize: 13 }}>
          Total tersimpan: <strong>${totalSaved.toLocaleString()}</strong>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {allGoals.map((g, i) => (
          <div key={i} style={{
            background: palette.card, borderRadius: 16, padding: 22,
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex", alignItems: "center", gap: 24,
            transition: "transform 0.2s, border-color 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.borderColor = `${g.color}44`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
          >
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: `${g.color}22`, display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${g.color}66`, flexShrink: 0 }}>
              <span style={{ fontSize: 24 }}>🎯</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: palette.text, fontWeight: 600, fontSize: 15 }}>{g.name}</span>
                <span style={{ color: g.color, fontWeight: 700, fontFamily: "monospace" }}>
                  {Math.round((g.current / g.target) * 100)}%
                </span>
              </div>
              <ProgressBar value={g.current} max={g.target} color={g.color} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, color: palette.textDim }}>${g.current.toLocaleString()} saved</span>
                <span style={{ fontSize: 12, color: palette.textDim }}>Goal: ${g.target.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                <button
                  onClick={() => addToGoal(i, 250)}
                  style={{
                    border: "none",
                    borderRadius: 999,
                    padding: "8px 10px",
                    background: "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(16,185,129,0.18))",
                    color: palette.text,
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  + $250
                </button>
                <button
                  onClick={() => addToGoal(i, 500)}
                  style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 999,
                    padding: "8px 10px",
                    background: "rgba(255,255,255,0.04)",
                    color: palette.textDim,
                    cursor: "pointer",
                    fontSize: 12,
                  }}
                >
                  + $500
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsView() {
  const [focus, setFocus] = useState("Savings");

  const focusTable = {
    Income: { title: "Income Trend", accent: palette.mint, note: "Pendapatan berada di atas target tahunan." },
    Expenses: { title: "Expense Trend", accent: palette.indigo, note: "Pengeluaran tetap terkendali pada level normal." },
    Savings: { title: "Savings Trend", accent: palette.amber, note: "Tabungan bulanan konsisten naik dari bulan ke bulan." },
  };

  const currentFocus = focusTable[focus];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
        <div>
          <h1 style={{ color: palette.text, fontWeight: 800, fontSize: 24, margin: 0, letterSpacing: "-0.5px" }}>Annual Reports</h1>
          <p style={{ color: palette.textDim, margin: "6px 0 0", fontSize: 13 }}>Pilih fokus laporan untuk menyorot metrik yang paling Anda ingin tinjau.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.keys(focusTable).map((item) => (
            <button
              key={item}
              onClick={() => setFocus(item)}
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 999,
                padding: "8px 12px",
                background: focus === item ? `linear-gradient(135deg, ${focusTable[item].accent}33, rgba(255,255,255,0.04))` : "rgba(255,255,255,0.04)",
                color: focus === item ? palette.text : palette.textDim,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div style={{ background: palette.card, borderRadius: 16, padding: 22, border: "1px solid rgba(255,255,255,0.06)", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 12, color: palette.textDim, textTransform: "uppercase", letterSpacing: "0.5px" }}>Fokus Laporan</div>
            <div style={{ fontSize: 18, color: palette.text, fontWeight: 700, marginTop: 4 }}>{currentFocus.title}</div>
          </div>
          <div style={{ border: `1px solid ${currentFocus.accent}33`, borderRadius: 999, padding: "6px 10px", color: currentFocus.accent, fontSize: 12, background: `${currentFocus.accent}18` }}>
            {currentFocus.note}
          </div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: palette.text, marginBottom: 16 }}>Monthly Savings 2026</div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: palette.textDim, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: palette.textDim, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" name="Income" fill={palette.mint} radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill={palette.indigo} radius={[4, 4, 0, 0]} />
            <Bar dataKey="savings" name="Savings" fill={palette.amber} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { label: "Total Income YTD", value: "$118,900", trend: "+14.2%", up: true, color: palette.mint },
          { label: "Total Expenses YTD", value: "$70,200", trend: "-2.8%", up: false, color: palette.indigo },
          { label: "Net Savings YTD", value: "$48,700", trend: "+28.1%", up: true, color: palette.amber },
          { label: "Avg Monthly Save", value: "$5,250", trend: "+5.4%", up: true, color: palette.rose },
        ].map((item, i) => (
          <div key={i} style={{ background: palette.card, borderRadius: 14, padding: 18, border: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 12, color: palette.textDim, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: palette.text, fontFamily: "monospace" }}>{item.value}</div>
            <div style={{ fontSize: 13, color: item.up ? palette.mint : palette.rose, marginTop: 4 }}>
              {item.up ? "▲" : "▼"} {item.trend} from last year
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [budgets, setBudgets] = useState(initialBudgets);

  const views = {
    dashboard: <DashboardView transactions={transactions} />,
    transactions: <TransactionsView transactions={transactions} setTransactions={setTransactions} />,
    budget: <BudgetView budgets={budgets} setBudgets={setBudgets} />,
    goals: <GoalsView />,
    reports: <ReportsView />,
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: palette.navy,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      color: palette.text,
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 4px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        .page-enter { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>

      <Sidebar active={activeNav} onNav={setActiveNav} />

      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto", maxWidth: "calc(100vw - 230px)" }}>
        <div key={activeNav} className="page-enter">
          {views[activeNav]}
        </div>
      </main>
    </div>
  );
}
