import React, { useState, useMemo } from 'react'
import {
  Anchor, BarChart2, BookOpen, Box, ChevronDown, ChevronRight,
  ClipboardList, DollarSign, Fish, Home, LogOut, Menu, Moon, Sun,
  TrendingUp, Users, ShieldCheck, Link, X
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts'

// ─── Demo accounts ───────────────────────────────────────────────────────────
const ACCOUNTS = {
  admin:    { password: 'kaskazi', role: 'admin',    label: 'System Administrator' },
  senior:   { password: 'shimoni', role: 'senior',   label: 'Senior Staff' },
  investor: { password: 'pwani',   role: 'investor',  label: 'Investor' },
}

// ─── Demo data ────────────────────────────────────────────────────────────────
const TRIPS = [
  { id:'T-041', departure:'2024-05-28', return:'2024-06-04', zone:'Pemba Channel', captain:'Juma Bakari', crew:8, status:'completed', catch_kg:4820, revenue:482000 },
  { id:'T-042', departure:'2024-06-08', return:'2024-06-15', zone:'Malindi Banks', captain:'Rashid Otieno', crew:9, status:'completed', catch_kg:3610, revenue:379050 },
  { id:'T-043', departure:'2024-06-19', return:'2024-06-26', zone:'Shimoni Ridge', captain:'Juma Bakari', crew:8, status:'at-sea', catch_kg:null, revenue:null },
  { id:'T-040', departure:'2024-05-14', return:'2024-05-21', zone:'Kilifi Shelf',  captain:'Ali Hassan',  crew:7, status:'completed', catch_kg:5240, revenue:549200 },
  { id:'T-039', departure:'2024-05-01', return:'2024-05-08', zone:'Pemba Channel', captain:'Rashid Otieno', crew:9, status:'completed', catch_kg:3980, revenue:418900 },
]

const CATCH = [
  { id:'C-201', trip:'T-041', species:'Yellowfin Tuna',  kg:1840, grade:'A', price_kg:110, total:202400, landed:'2024-06-04' },
  { id:'C-202', trip:'T-041', species:'Kingfish',         kg:920,  grade:'A', price_kg:95,  total:87400,  landed:'2024-06-04' },
  { id:'C-203', trip:'T-041', species:'Mahi-Mahi',        kg:740,  grade:'B', price_kg:80,  total:59200,  landed:'2024-06-04' },
  { id:'C-204', trip:'T-041', species:'Sailfish',         kg:440,  grade:'A', price_kg:120, total:52800,  landed:'2024-06-04' },
  { id:'C-205', trip:'T-041', species:'Wahoo',            kg:880,  grade:'B', price_kg:92,  total:80960,  landed:'2024-06-04' },
  { id:'C-206', trip:'T-042', species:'Yellowfin Tuna',  kg:1620, grade:'A', price_kg:110, total:178200, landed:'2024-06-15' },
  { id:'C-207', trip:'T-042', species:'Marlin',           kg:580,  grade:'A', price_kg:130, total:75400,  landed:'2024-06-15' },
  { id:'C-208', trip:'T-042', species:'Kingfish',         kg:840,  grade:'B', price_kg:88,  total:73920,  landed:'2024-06-15' },
  { id:'C-209', trip:'T-040', species:'Yellowfin Tuna',  kg:2480, grade:'A', price_kg:110, total:272800, landed:'2024-05-21' },
  { id:'C-210', trip:'T-040', species:'Wahoo',            kg:1240, grade:'A', price_kg:98,  total:121520, landed:'2024-05-21' },
]

const INVENTORY = [
  { id:'INV-01', item:'Yellowfin Tuna (whole)',  qty_kg:620,  unit:'kg', temp_c:-18, bay:'A-2', best_before:'2024-08-04', status:'ok' },
  { id:'INV-02', item:'Kingfish fillets',        qty_kg:340,  unit:'kg', temp_c:-18, bay:'A-3', best_before:'2024-07-28', status:'ok' },
  { id:'INV-03', item:'Mahi-Mahi (gutted)',       qty_kg:180,  unit:'kg', temp_c:-18, bay:'B-1', best_before:'2024-07-20', status:'ok' },
  { id:'INV-04', item:'Sailfish steaks',          qty_kg:90,   unit:'kg', temp_c:-20, bay:'B-2', best_before:'2024-09-04', status:'ok' },
  { id:'INV-05', item:'Wahoo portions',           qty_kg:210,  unit:'kg', temp_c:-18, bay:'C-1', best_before:'2024-07-15', status:'warn' },
  { id:'INV-06', item:'Marlin (whole)',            qty_kg:120,  unit:'kg', temp_c:-20, bay:'C-2', best_before:'2024-08-15', status:'ok' },
  { id:'INV-07', item:'Bait – Sardines',          qty_kg:800,  unit:'kg', temp_c:-10, bay:'D-1', best_before:'2024-07-01', status:'warn' },
]

const SALES = [
  { id:'SI-2401', date:'2024-06-05', customer:'Nairobi Gourmet Suppliers', items:'Yellowfin Tuna 600kg, Kingfish 400kg', total:118000, status:'paid',    due:'2024-06-20' },
  { id:'SI-2402', date:'2024-06-06', customer:'Mombasa Sea Foods Ltd',     items:'Mahi-Mahi 500kg',                      total:44500,  status:'paid',    due:'2024-06-21' },
  { id:'SI-2403', date:'2024-06-07', customer:'Shimoni Resort & Spa',      items:'Sailfish steaks 80kg, Wahoo 120kg',   total:18840,  status:'paid',    due:'2024-06-22' },
  { id:'SI-2404', date:'2024-06-16', customer:'Export Buyers – Dubai',     items:'Yellowfin Tuna 900kg',                total:117000, status:'overdue', due:'2024-07-01' },
  { id:'SI-2405', date:'2024-06-17', customer:'Nairobi Gourmet Suppliers', items:'Marlin 300kg, Kingfish 240kg',        total:60120,  status:'pending', due:'2024-07-02' },
  { id:'SI-2406', date:'2024-05-22', customer:'Mombasa Sea Foods Ltd',     items:'Yellowfin Tuna 1200kg, Wahoo 500kg', total:181000, status:'paid',    due:'2024-06-06' },
]

const CREW = [
  { id:'CR-01', name:'Juma Bakari',   role:'Captain',          since:'2019-03', cert:'Class 1 OOW', status:'on-trip',  wage_pm:85000 },
  { id:'CR-02', name:'Rashid Otieno', role:'Captain (2nd)',    since:'2021-07', cert:'Class 2 OOW', status:'on-leave', wage_pm:72000 },
  { id:'CR-03', name:'Ali Hassan',    role:'Chief Engineer',   since:'2020-01', cert:'Engineer II', status:'standby',  wage_pm:68000 },
  { id:'CR-04', name:'Hamisi Mwangi', role:'Deck Bosun',       since:'2022-03', cert:'STCW',        status:'on-trip',  wage_pm:42000 },
  { id:'CR-05', name:'Suleiman Dau',  role:'Fishing Master',   since:'2021-11', cert:'Fishing I',   status:'on-trip',  wage_pm:55000 },
  { id:'CR-06', name:'Omar Khalid',   role:'AB Seaman',        since:'2023-01', cert:'STCW Basic',  status:'on-trip',  wage_pm:28000 },
  { id:'CR-07', name:'Peter Mwenda',  role:'AB Seaman',        since:'2022-09', cert:'STCW Basic',  status:'on-trip',  wage_pm:28000 },
  { id:'CR-08', name:'Yusuf Waweru',  role:'Cook',             since:'2020-06', cert:'Basic Safety', status:'on-trip', wage_pm:25000 },
  { id:'CR-09', name:'Fatuma Karisa', role:'Accounts Officer', since:'2023-05', cert:'CPA-K I',     status:'ashore',   wage_pm:38000 },
]

const COMPLIANCE = [
  { id:'LIC-01', item:'Fishing Licence (KFS)',         issued:'2024-01-15', expiry:'2024-12-31', authority:'Kenya Fisheries Service', status:'valid' },
  { id:'LIC-02', item:'Vessel Registration (KNBS)',    issued:'2023-03-01', expiry:'2026-03-01', authority:'Kenya Maritime Authority',  status:'valid' },
  { id:'LIC-03', item:'Safety Management Certificate', issued:'2022-09-10', expiry:'2027-09-10', authority:'KMA',                      status:'valid' },
  { id:'LIC-04', item:'Radio Licence',                 issued:'2024-02-01', expiry:'2024-12-31', authority:'CA Kenya',                 status:'valid' },
  { id:'LIC-05', item:'EEZ Access Permit (Tanzania)',  issued:'2024-01-20', expiry:'2024-07-19', authority:'TAFIRI',                   status:'expiring' },
  { id:'LIC-06', item:'IOTC Catch Quota',              issued:'2024-01-01', expiry:'2024-12-31', authority:'IOTC',                     status:'valid' },
  { id:'LIC-07', item:'Crew Medical Certificates',     issued:'2024-01-08', expiry:'2025-01-08', authority:'KMA Medical',              status:'valid' },
]

const TRACEABILITY = [
  { batch:'BAT-2401', species:'Yellowfin Tuna', trip:'T-041', caught:'2024-06-02', landed:'2024-06-04', cold_chain:'−18°C / unbroken', processed:'2024-06-05', sold_to:'Nairobi Gourmet Suppliers', cert:'MSC-CoC verified' },
  { batch:'BAT-2402', species:'Kingfish',        trip:'T-041', caught:'2024-06-01', landed:'2024-06-04', cold_chain:'−18°C / unbroken', processed:'2024-06-05', sold_to:'Nairobi Gourmet Suppliers', cert:'—' },
  { batch:'BAT-2403', species:'Mahi-Mahi',       trip:'T-041', caught:'2024-06-03', landed:'2024-06-04', cold_chain:'−18°C / unbroken', processed:'2024-06-06', sold_to:'Mombasa Sea Foods Ltd', cert:'—' },
  { batch:'BAT-2404', species:'Yellowfin Tuna', trip:'T-042', caught:'2024-06-13', landed:'2024-06-15', cold_chain:'−18°C / unbroken', processed:'2024-06-16', sold_to:'Export Buyers – Dubai', cert:'EU IUU verified' },
]

const MARKET = [
  { species:'Yellowfin Tuna', local_kes:110, dubai_usd:9.20, tokyo_usd:18.40, trend:'up',   note:'Strong export demand Q2' },
  { species:'Kingfish',        local_kes:95,  dubai_usd:7.80, tokyo_usd:null,  trend:'flat', note:'Domestic market stable' },
  { species:'Mahi-Mahi',       local_kes:80,  dubai_usd:6.50, tokyo_usd:9.00,  trend:'up',   note:'Growing EU appetite' },
  { species:'Sailfish',        local_kes:120, dubai_usd:10.50, tokyo_usd:22.00, trend:'flat', note:'Sport-fishing premium holds' },
  { species:'Wahoo',           local_kes:92,  dubai_usd:7.20, tokyo_usd:null,  trend:'down', note:'Over-supply Mombasa port' },
  { species:'Marlin',          local_kes:130, dubai_usd:11.00, tokyo_usd:25.00, trend:'up',  note:'Trophy export growing' },
]

const MONTHLY_CATCH = [
  { m:'Jan', kg:4200 }, { m:'Feb', kg:3800 }, { m:'Mar', kg:5100 },
  { m:'Apr', kg:4600 }, { m:'May', kg:9220 }, { m:'Jun', kg:8430 },
]
const MONTHLY_REV = [
  { m:'Jan', rev:420000 }, { m:'Feb', rev:361000 }, { m:'Mar', rev:510000 },
  { m:'Apr', rev:480000 }, { m:'May', rev:968100 }, { m:'Jun', rev:861050 },
]
const SPECIES_BREAKDOWN = [
  { name:'Yellowfin Tuna', pct:42 }, { name:'Kingfish', pct:18 },
  { name:'Wahoo', pct:14 }, { name:'Mahi-Mahi', pct:12 },
  { name:'Marlin', pct:8 }, { name:'Sailfish', pct:6 },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat('en-KE').format(n)
const fmtKes = (n) => `KES ${fmt(n)}`
const fmtKg  = (n) => n == null ? '—' : `${fmt(n)} kg`

const StatusTag = ({ s }) => {
  const map = {
    completed: ['tag-green','Completed'], 'at-sea':['tag-blue','At Sea'],
    paid:['tag-green','Paid'], overdue:['tag-red','Overdue'], pending:['tag-amber','Pending'],
    ok:['tag-green','OK'], warn:['tag-amber','Expiring'], valid:['tag-green','Valid'],
    expiring:['tag-amber','Expiring'], expired:['tag-red','Expired'],
    'on-trip':['tag-blue','On Trip'], 'on-leave':['tag-amber','On Leave'],
    standby:['tag-gray','Standby'], ashore:['tag-gray','Ashore'],
    up:['tag-green','↑'], flat:['tag-gray','→'], down:['tag-red','↓'],
  }
  const [cls, lbl] = map[s] || ['tag-gray', s]
  return <span className={`tag ${cls}`}>{lbl}</span>
}

// ─── Styles helpers ───────────────────────────────────────────────────────────
const card = {
  background: 'var(--surface)', border: '1px solid var(--border)',
  borderRadius: 'var(--radius)', padding: '20px',
}
const cardHdr = { fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 14 }
const bigNum  = { fontFamily: 'var(--font-mono)', fontSize: 26, fontWeight: 500, color: 'var(--text)', lineHeight: 1.2 }
const subLabel = { fontSize: 12, color: 'var(--text2)', marginTop: 4 }

// ─── Stat card ────────────────────────────────────────────────────────────────
const Stat = ({ label, value, sub, accent }) => (
  <div style={{ ...card, borderLeft: `3px solid ${accent || 'var(--border2)'}` }}>
    <div style={cardHdr}>{label}</div>
    <div style={bigNum}>{value}</div>
    {sub && <div style={subLabel}>{sub}</div>}
  </div>
)

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const ChartTip = ({ active, payload, label, prefix = '' }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:4, padding:'8px 12px', fontFamily:'var(--font-mono)', fontSize:12 }}>
      <div style={{ color:'var(--text2)', marginBottom:4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color }}>{prefix}{fmt(p.value)}</div>
      ))}
    </div>
  )
}

// ─── Modules ──────────────────────────────────────────────────────────────────

function Dashboard() {
  const totalRev = TRIPS.filter(t=>t.status==='completed').reduce((s,t)=>s+(t.revenue||0),0)
  const totalKg  = TRIPS.filter(t=>t.status==='completed').reduce((s,t)=>s+(t.catch_kg||0),0)
  const pending  = SALES.filter(s=>s.status!=='paid').reduce((s,x)=>s+x.total,0)
  return (
    <div>
      <h2 style={{ fontFamily:'var(--font-ui)', fontSize:20, fontWeight:700, marginBottom:20 }}>MV Kaskazi — Operations Overview</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:24 }}>
        <Stat label="YTD Revenue" value={fmtKes(totalRev)} sub="6 completed trips" accent="var(--teal)" />
        <Stat label="Total Landed" value={fmtKg(totalKg)} sub="5 trips avg 4,370 kg" accent="var(--blue)" />
        <Stat label="Receivables" value={fmtKes(pending)} sub="2 invoices outstanding" accent="var(--accent)" />
        <Stat label="Active Trip" value="T-043" sub="Shimoni Ridge · Day 4" accent="var(--red)" />
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:24 }}>
        <div style={card}>
          <div style={cardHdr}>Monthly Catch (kg)</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MONTHLY_CATCH}>
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4a9cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4a9cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <Tooltip content={<ChartTip prefix="" />} />
              <Area type="monotone" dataKey="kg" stroke="#4a9cf6" fill="url(#cg)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={card}>
          <div style={cardHdr}>Monthly Revenue (KES)</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={MONTHLY_REV}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000}k`}/>
              <Tooltip content={<ChartTip prefix="KES " />} />
              <Bar dataKey="rev" fill="var(--teal)" radius={[3,3,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={card}>
        <div style={cardHdr}>Recent Trips</div>
        <table>
          <thead><tr><th>ID</th><th>Zone</th><th>Captain</th><th>Departure</th><th>Return</th><th>Catch</th><th>Revenue</th><th>Status</th></tr></thead>
          <tbody>
            {TRIPS.slice(0,4).map(t=>(
              <tr key={t.id}>
                <td className="mono">{t.id}</td>
                <td>{t.zone}</td>
                <td>{t.captain}</td>
                <td className="mono">{t.departure}</td>
                <td className="mono">{t.status==='at-sea'?'In progress':t.return}</td>
                <td className="mono">{fmtKg(t.catch_kg)}</td>
                <td className="mono">{t.revenue?fmtKes(t.revenue):'—'}</td>
                <td><StatusTag s={t.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Trips() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Fishing Trips</h2>
      <div style={card}>
        <table>
          <thead><tr><th>Trip ID</th><th>Zone</th><th>Captain</th><th>Crew</th><th>Departure</th><th>Return</th><th>Catch</th><th>Revenue</th><th>Status</th></tr></thead>
          <tbody>
            {TRIPS.map(t=>(
              <tr key={t.id}>
                <td className="mono">{t.id}</td>
                <td>{t.zone}</td>
                <td>{t.captain}</td>
                <td className="mono">{t.crew}</td>
                <td className="mono">{t.departure}</td>
                <td className="mono">{t.status==='at-sea'?'—':t.return}</td>
                <td className="mono">{fmtKg(t.catch_kg)}</td>
                <td className="mono">{t.revenue?fmtKes(t.revenue):'—'}</td>
                <td><StatusTag s={t.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Catch() {
  const total = CATCH.reduce((s,c)=>s+c.kg,0)
  const rev   = CATCH.reduce((s,c)=>s+c.total,0)
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Catch Records</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Total Landed" value={fmtKg(total)} accent="var(--blue)" />
        <Stat label="Catch Value" value={fmtKes(rev)} accent="var(--teal)" />
        <Stat label="Records" value={CATCH.length} sub="last 3 trips" accent="var(--accent)" />
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>Batch</th><th>Trip</th><th>Species</th><th>Weight</th><th>Grade</th><th>Price/kg</th><th>Total</th><th>Landed</th></tr></thead>
          <tbody>
            {CATCH.map(c=>(
              <tr key={c.id}>
                <td className="mono">{c.id}</td>
                <td className="mono">{c.trip}</td>
                <td>{c.species}</td>
                <td className="mono">{fmtKg(c.kg)}</td>
                <td><span className={`tag ${c.grade==='A'?'tag-green':'tag-amber'}`}>{c.grade}</span></td>
                <td className="mono">KES {c.price_kg}</td>
                <td className="mono">{fmtKes(c.total)}</td>
                <td className="mono">{c.landed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Inventory() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Cold-Chain Inventory</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Total Stock" value={fmtKg(INVENTORY.reduce((s,i)=>s+i.qty_kg,0))} accent="var(--blue)" />
        <Stat label="Bays in Use" value={`${INVENTORY.length} / 12`} accent="var(--teal)" />
        <Stat label="Alerts" value={INVENTORY.filter(i=>i.status==='warn').length} sub="items need attention" accent="var(--accent)" />
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>ID</th><th>Item</th><th>Qty</th><th>Temp</th><th>Bay</th><th>Best Before</th><th>Status</th></tr></thead>
          <tbody>
            {INVENTORY.map(i=>(
              <tr key={i.id}>
                <td className="mono">{i.id}</td>
                <td>{i.item}</td>
                <td className="mono">{i.qty_kg} kg</td>
                <td className="mono">{i.temp_c}°C</td>
                <td className="mono">{i.bay}</td>
                <td className="mono">{i.best_before}</td>
                <td><StatusTag s={i.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Sales() {
  const paidTotal   = SALES.filter(s=>s.status==='paid').reduce((a,s)=>a+s.total,0)
  const pendingTotal= SALES.filter(s=>s.status!=='paid').reduce((a,s)=>a+s.total,0)
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Sales</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Total Invoiced" value={fmtKes(SALES.reduce((a,s)=>a+s.total,0))} accent="var(--teal)" />
        <Stat label="Collected" value={fmtKes(paidTotal)} accent="var(--blue)" />
        <Stat label="Outstanding" value={fmtKes(pendingTotal)} sub={`${SALES.filter(s=>s.status!=='paid').length} invoices`} accent="var(--accent)" />
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Due</th><th>Status</th></tr></thead>
          <tbody>
            {SALES.map(s=>(
              <tr key={s.id}>
                <td className="mono">{s.id}</td>
                <td className="mono">{s.date}</td>
                <td>{s.customer}</td>
                <td style={{ maxWidth:200, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', color:'var(--text2)', fontSize:12 }}>{s.items}</td>
                <td className="mono">{fmtKes(s.total)}</td>
                <td className="mono">{s.due}</td>
                <td><StatusTag s={s.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Receivables() {
  const outstanding = SALES.filter(s=>s.status!=='paid')
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Receivables</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Overdue" value={fmtKes(SALES.filter(s=>s.status==='overdue').reduce((a,s)=>a+s.total,0))} accent="var(--red)" />
        <Stat label="Pending" value={fmtKes(SALES.filter(s=>s.status==='pending').reduce((a,s)=>a+s.total,0))} accent="var(--accent)" />
      </div>
      {outstanding.length === 0
        ? <div style={{ ...card, textAlign:'center', color:'var(--text2)', padding:40 }}>All invoices settled</div>
        : <div style={card}>
            <table>
              <thead><tr><th>Invoice</th><th>Customer</th><th>Total</th><th>Due Date</th><th>Status</th><th>Days</th></tr></thead>
              <tbody>
                {outstanding.map(s=>{
                  const days = Math.round((new Date(s.due)-new Date('2024-07-05'))/86400000)
                  return (
                    <tr key={s.id}>
                      <td className="mono">{s.id}</td>
                      <td>{s.customer}</td>
                      <td className="mono">{fmtKes(s.total)}</td>
                      <td className="mono">{s.due}</td>
                      <td><StatusTag s={s.status}/></td>
                      <td className="mono" style={{ color: days<0?'var(--red)':'var(--text2)' }}>{Math.abs(days)} {days<0?'overdue':'to go'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
      }
    </div>
  )
}

function Finance() {
  const totalRev = TRIPS.filter(t=>t.revenue).reduce((s,t)=>s+t.revenue,0)
  const expenses = { fuel:380000, crew_wages:441000, maintenance:95000, port_fees:48000, provisions:32000, other:28000 }
  const totalExp = Object.values(expenses).reduce((a,b)=>a+b,0)
  const profit   = totalRev - totalExp
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Finance — YTD Summary</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:24 }}>
        <Stat label="Gross Revenue" value={fmtKes(totalRev)} accent="var(--teal)" />
        <Stat label="Total Expenses" value={fmtKes(totalExp)} accent="var(--red)" />
        <Stat label="Net Profit" value={fmtKes(profit)} sub={`${((profit/totalRev)*100).toFixed(1)}% margin`} accent="var(--blue)" />
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div style={card}>
          <div style={cardHdr}>Expense Breakdown</div>
          <table>
            <thead><tr><th>Category</th><th>Amount</th><th>Share</th></tr></thead>
            <tbody>
              {Object.entries(expenses).map(([k,v])=>(
                <tr key={k}>
                  <td style={{ textTransform:'capitalize' }}>{k.replace('_',' ')}</td>
                  <td className="mono">{fmtKes(v)}</td>
                  <td className="mono" style={{ color:'var(--text2)' }}>{((v/totalExp)*100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={card}>
          <div style={cardHdr}>Revenue vs Expenses (Monthly)</div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={MONTHLY_REV}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'var(--text3)', fontSize:11, fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000}k`}/>
              <Tooltip content={<ChartTip prefix="KES " />} />
              <Line type="monotone" dataKey="rev" stroke="var(--teal)" strokeWidth={2} dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function CrewModule() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Crew</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Total Crew" value={CREW.length} accent="var(--blue)" />
        <Stat label="At Sea" value={CREW.filter(c=>c.status==='on-trip').length} accent="var(--teal)" />
        <Stat label="Monthly Payroll" value={fmtKes(CREW.reduce((s,c)=>s+c.wage_pm,0))} accent="var(--accent)" />
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Certification</th><th>Since</th><th>Wage/Mo</th><th>Status</th></tr></thead>
          <tbody>
            {CREW.map(c=>(
              <tr key={c.id}>
                <td className="mono">{c.id}</td>
                <td style={{ fontWeight:500 }}>{c.name}</td>
                <td>{c.role}</td>
                <td style={{ color:'var(--text2)', fontSize:12 }}>{c.cert}</td>
                <td className="mono">{c.since}</td>
                <td className="mono">{fmtKes(c.wage_pm)}</td>
                <td><StatusTag s={c.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Compliance() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Compliance & Licences</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        <Stat label="Valid" value={COMPLIANCE.filter(c=>c.status==='valid').length} accent="var(--teal)" />
        <Stat label="Expiring Soon" value={COMPLIANCE.filter(c=>c.status==='expiring').length} accent="var(--accent)" />
        <Stat label="Expired" value={COMPLIANCE.filter(c=>c.status==='expired').length} accent="var(--red)" />
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>ID</th><th>Licence / Certificate</th><th>Issued</th><th>Expiry</th><th>Authority</th><th>Status</th></tr></thead>
          <tbody>
            {COMPLIANCE.map(c=>(
              <tr key={c.id}>
                <td className="mono">{c.id}</td>
                <td style={{ fontWeight:500 }}>{c.item}</td>
                <td className="mono">{c.issued}</td>
                <td className="mono">{c.expiry}</td>
                <td style={{ color:'var(--text2)', fontSize:12 }}>{c.authority}</td>
                <td><StatusTag s={c.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Traceability() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Catch Traceability</h2>
      <div style={card}>
        <table>
          <thead><tr><th>Batch</th><th>Species</th><th>Trip</th><th>Caught</th><th>Landed</th><th>Cold Chain</th><th>Sold To</th><th>Cert</th></tr></thead>
          <tbody>
            {TRACEABILITY.map(t=>(
              <tr key={t.batch}>
                <td className="mono">{t.batch}</td>
                <td style={{ fontWeight:500 }}>{t.species}</td>
                <td className="mono">{t.trip}</td>
                <td className="mono">{t.caught}</td>
                <td className="mono">{t.landed}</td>
                <td style={{ color:'var(--teal)', fontSize:12, fontFamily:'var(--font-mono)' }}>{t.cold_chain}</td>
                <td>{t.sold_to}</td>
                <td style={{ color:'var(--text2)', fontSize:12 }}>{t.cert}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MarketIntel() {
  return (
    <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Market Intelligence</h2>
      <div style={{ marginBottom:20, color:'var(--text2)', fontSize:12, fontFamily:'var(--font-mono)' }}>
        Reference prices as of 2024-06-23 · KES/kg (local) · USD/kg (export)
      </div>
      <div style={card}>
        <table>
          <thead><tr><th>Species</th><th>Local (KES/kg)</th><th>Dubai (USD/kg)</th><th>Tokyo (USD/kg)</th><th>Trend</th><th>Note</th></tr></thead>
          <tbody>
            {MARKET.map(m=>(
              <tr key={m.species}>
                <td style={{ fontWeight:500 }}>{m.species}</td>
                <td className="mono">{m.local_kes}</td>
                <td className="mono">{m.dubai_usd ?? '—'}</td>
                <td className="mono">{m.tokyo_usd ?? '—'}</td>
                <td><StatusTag s={m.trend}/></td>
                <td style={{ color:'var(--text2)', fontSize:12 }}>{m.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop:20 }}>
        <div style={card}>
          <div style={cardHdr}>Species Mix — YTD by Weight</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={SPECIES_BREAKDOWN} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false}/>
              <XAxis type="number" tick={{fill:'var(--text3)',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
              <YAxis dataKey="name" type="category" width={120} tick={{fill:'var(--text2)',fontSize:11,fontFamily:'var(--font-mono)'}} axisLine={false} tickLine={false}/>
              <Tooltip content={<ChartTip prefix="" />} />
              <Bar dataKey="pct" fill="var(--blue)" radius={[0,3,3,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// ─── Navigation config ────────────────────────────────────────────────────────
const NAV = [
  { id:'dashboard',    label:'Dashboard',      icon:Home,         roles:['admin','senior','investor'] },
  { id:'trips',        label:'Trips',           icon:Anchor,       roles:['admin','senior'] },
  { id:'catch',        label:'Catch',           icon:Fish,         roles:['admin','senior'] },
  { id:'inventory',    label:'Inventory',       icon:Box,          roles:['admin','senior'] },
  { id:'sales',        label:'Sales',           icon:ClipboardList,roles:['admin','senior'] },
  { id:'receivables',  label:'Receivables',     icon:DollarSign,   roles:['admin','senior'] },
  { id:'finance',      label:'Finance',         icon:BarChart2,    roles:['admin','senior','investor'] },
  { id:'crew',         label:'Crew',            icon:Users,        roles:['admin','senior'] },
  { id:'compliance',   label:'Compliance',      icon:ShieldCheck,  roles:['admin','senior'] },
  { id:'traceability', label:'Traceability',    icon:Link,         roles:['admin','senior'] },
  { id:'market',       label:'Market Intel',    icon:TrendingUp,   roles:['admin','senior','investor'] },
]

const VIEWS = {
  dashboard: Dashboard, trips: Trips, catch: Catch, inventory: Inventory,
  sales: Sales, receivables: Receivables, finance: Finance,
  crew: CrewModule, compliance: Compliance, traceability: Traceability,
  market: MarketIntel,
}

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setTimeout(() => {
      const acct = ACCOUNTS[username.trim()]
      if (acct && acct.password === password) {
        onLogin({ username: username.trim(), role: acct.role, label: acct.label })
      } else {
        setError('Invalid credentials')
        setLoading(false)
      }
    }, 400)
  }

  const inp = {
    display: 'block', width: '100%',
    padding: '10px 12px', marginBottom: 12,
    background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', color: 'var(--text)',
    fontFamily: 'var(--font-mono)', fontSize: 14,
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,160,.07) 0%, transparent 60%)',
    }}>
      <div style={{ width: 360 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <div style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', width:52, height:52, background:'rgba(34,211,160,.1)', border:'1px solid rgba(34,211,160,.3)', borderRadius:12, marginBottom:16 }}>
            <Anchor size={26} color="var(--teal)" />
          </div>
          <div style={{ fontFamily:'var(--font-ui)', fontSize:22, fontWeight:800, letterSpacing:'-.02em' }}>PWANI DEEP SEA</div>
          <div style={{ color:'var(--text2)', fontSize:12, fontFamily:'var(--font-mono)', marginTop:4 }}>MV KASKAZI · SHIMONI, KENYA</div>
        </div>

        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:28 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:20, color:'var(--text2)' }}>Sign in to Operations Console</div>
          <form onSubmit={submit}>
            <input style={inp} placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} autoComplete="username"/>
            <input style={inp} type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/>
            {error && <div style={{ color:'var(--red)', fontSize:12, fontFamily:'var(--font-mono)', marginBottom:10 }}>{error}</div>}
            <button type="submit" disabled={loading} style={{
              width:'100%', padding:'11px', background:'var(--teal)', color:'#07111f',
              borderRadius:'var(--radius)', fontFamily:'var(--font-ui)', fontWeight:700,
              fontSize:14, opacity: loading ? .6 : 1, transition:'opacity .2s',
            }}>
              {loading ? 'Authenticating…' : 'Sign In'}
            </button>
          </form>
          <div style={{ marginTop:20, padding:'14px', background:'var(--surface2)', borderRadius:'var(--radius)' }}>
            <div style={{ fontSize:11, fontWeight:700, color:'var(--text3)', letterSpacing:'.08em', textTransform:'uppercase', marginBottom:8 }}>Demo Accounts</div>
            {Object.entries(ACCOUNTS).map(([u,{label}])=>(
              <div key={u} style={{ display:'flex', justifyContent:'space-between', fontSize:12, fontFamily:'var(--font-mono)', color:'var(--text2)', marginBottom:4 }}>
                <span style={{ color:'var(--accent2)' }}>{u}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [user,    setUser]    = useState(null)
  const [page,    setPage]    = useState('dashboard')
  const [theme,   setTheme]   = useState('dark')
  const [navOpen, setNavOpen] = useState(true)

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next === 'light' ? 'light' : '')
  }

  const logout = () => { setUser(null); setPage('dashboard') }

  if (!user) return <LoginScreen onLogin={setUser} />

  const allowedNav = NAV.filter(n => n.roles.includes(user.role))
  const View = VIEWS[page] || Dashboard

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      {/* Sidebar */}
      <nav style={{
        width: navOpen ? 'var(--nav-w)' : 56, flexShrink:0,
        background:'var(--surface)', borderRight:'1px solid var(--border)',
        display:'flex', flexDirection:'column', transition:'width .2s ease',
        overflow:'hidden',
      }}>
        {/* Sidebar header */}
        <div style={{ padding:'14px 12px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:10, minWidth:220 }}>
          <div style={{ flexShrink:0, width:32, height:32, background:'rgba(34,211,160,.12)', border:'1px solid rgba(34,211,160,.25)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Anchor size={16} color="var(--teal)" />
          </div>
          {navOpen && (
            <div style={{ overflow:'hidden' }}>
              <div style={{ fontWeight:800, fontSize:13, letterSpacing:'-.01em', whiteSpace:'nowrap' }}>PWANI DEEP SEA</div>
              <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)', whiteSpace:'nowrap' }}>MV KASKAZI</div>
            </div>
          )}
        </div>

        {/* Nav items */}
        <div style={{ flex:1, overflowY:'auto', padding:'8px 0' }}>
          {allowedNav.map(n => {
            const Icon = n.icon
            const active = page === n.id
            return (
              <button key={n.id} onClick={()=>setPage(n.id)} style={{
                display:'flex', alignItems:'center', gap:10,
                width:'100%', padding:'9px 16px',
                background: active ? 'rgba(34,211,160,.1)' : 'none',
                borderLeft: active ? '2px solid var(--teal)' : '2px solid transparent',
                color: active ? 'var(--teal)' : 'var(--text2)',
                fontSize:13, fontWeight: active ? 600 : 400,
                transition:'all .15s', cursor:'pointer', whiteSpace:'nowrap',
              }}>
                <Icon size={16} style={{ flexShrink:0 }}/>
                {navOpen && <span>{n.label}</span>}
              </button>
            )
          })}
        </div>

        {/* Sidebar footer */}
        <div style={{ borderTop:'1px solid var(--border)', padding:'10px 12px' }}>
          {navOpen && (
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:12, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user.username}</div>
              <div style={{ fontSize:11, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{user.label}</div>
            </div>
          )}
          <button onClick={logout} style={{ display:'flex', alignItems:'center', gap:8, color:'var(--text3)', fontSize:12, padding:'4px 0' }}>
            <LogOut size={14}/>{navOpen && 'Sign out'}
          </button>
        </div>
      </nav>

      {/* Main */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        {/* Topbar */}
        <div style={{ height:'var(--top-h)', borderBottom:'1px solid var(--border)', background:'var(--surface)', display:'flex', alignItems:'center', padding:'0 20px', gap:12, flexShrink:0 }}>
          <button onClick={()=>setNavOpen(o=>!o)} style={{ color:'var(--text3)', display:'flex', alignItems:'center' }}>
            <Menu size={18}/>
          </button>
          <div style={{ flex:1 }}/>
          <div style={{ fontSize:11, fontFamily:'var(--font-mono)', color:'var(--text3)' }}>T-043 · AT SEA · DAY 4</div>
          <div style={{ width:1, height:16, background:'var(--border)' }}/>
          <button onClick={toggleTheme} style={{ color:'var(--text2)', display:'flex', alignItems:'center', padding:4 }}>
            {theme==='dark' ? <Sun size={16}/> : <Moon size={16}/>}
          </button>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflowY:'auto', padding:24 }}>
          <View />
        </div>
      </div>
    </div>
  )
}
