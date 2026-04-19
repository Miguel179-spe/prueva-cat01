/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  History, 
  Settings, 
  Activity, 
  Search, 
  LayoutDashboard,
  ExternalLink,
  ChevronRight,
  UserPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAVBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview Dashboard', id: 'dashboard' },
  { icon: Users, label: 'Citizen Directory', id: 'directory' },
  { icon: ShieldCheck, label: 'Identity Verification', id: 'verification' },
  { icon: History, label: 'Audit Logs', id: 'logs' },
  { icon: Settings, label: 'API Configuration', id: 'config' },
  { icon: Activity, label: 'System Health', id: 'health' },
];

const CITIZENS = [
  { name: 'Maria Altagracia Sanchez', id: '001-0845672-1', type: 'Standard', location: 'Santo Domingo', updated: '2 mins ago' },
  { name: 'Ricardo Jose Mendez', id: '002-1928374-5', type: 'Standard', location: 'Santiago', updated: '14 mins ago' },
  { name: 'Elena del Pilar Castro', id: '031-4857291-0', type: 'Minor', location: 'Puerto Plata', updated: '1 hour ago' },
  { name: 'Juan Carlos Rosario', id: '101-9283745-6', type: 'Diplomatic', location: 'Santo Domingo', updated: '3 hours ago' },
  { name: 'Sofia Isabel Peralta', id: '402-1234567-8', type: 'Standard', location: 'La Romana', updated: '5 hours ago' },
  { name: 'Fernando Enrique Diaz', id: '001-9876543-2', type: 'Standard', location: 'Bani', updated: 'Yesterday' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex h-screen bg-bg-main overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-bg-side border-r border-border flex flex-col shrink-0">
        <div className="p-8 border-b border-border">
          <div className="flex items-center gap-2 text-brand font-bold tracking-widest text-lg">
            <ShieldCheck className="w-6 h-6" />
            <span>JCE CITIZEN</span>
          </div>
        </div>
        
        <nav className="flex-1 py-6">
          <ul className="space-y-1">
            {NAVBAR_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors relative ${
                    activeTab === item.id 
                      ? 'text-white' 
                      : 'text-text-muted hover:bg-bg-hover hover:text-white'
                  }`}
                >
                  {activeTab === item.id && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute left-0 w-1 h-full bg-brand"
                    />
                  )}
                  <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-brand' : ''}`} />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-bg-side border-b border-border flex items-center justify-between px-8 shrink-0">
          <div className="text-sm">
            <span className="text-text-muted">Environment:</span>
            <span className="text-brand ml-2 font-medium">Production v2.4.0</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-brand transition-colors" />
              <input 
                type="text" 
                placeholder="Search records by ID or Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-border/30 hover:bg-bg-hover focus:bg-bg-hover border-none rounded-lg pl-10 pr-4 py-2 text-sm w-72 focus:ring-1 focus:ring-brand outline-none transition-all text-white placeholder:text-text-muted/50"
              />
            </div>
            <div className="flex items-center gap-2 bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-900/50">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-[10px] text-success font-bold uppercase tracking-wider">API Online</span>
            </div>
          </div>
        </header>

        {/* Panel Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Citizens', value: '10,482,192', color: 'text-text-bright' },
                { label: 'Identity Requests', value: '1,240', color: 'text-text-bright' },
                { label: 'Sync Status', value: 'Healthy', color: 'text-success' },
                { label: 'System Uptime', value: '99.98%', color: 'text-text-bright' },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-bg-card border border-border p-6 rounded-xl hover:border-brand/40 transition-colors group"
                >
                  <div className="text-[10px] text-text-muted uppercase tracking-widest mb-2 font-semibold">{stat.label}</div>
                  <div className={`text-2xl font-semibold tracking-tight ${stat.color}`}>{stat.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Data Section */}
            <div className="bg-bg-card border border-border rounded-xl flex flex-col overflow-hidden shadow-2xl">
              <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-bg-card/50">
                <h3 className="text-text-bright font-medium flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand" />
                  Recent Citizen Activities
                </h3>
                <button className="bg-brand text-bg-main px-4 py-1.5 rounded-lg font-bold text-xs hover:bg-brand/90 transition-all active:scale-95 shadow-lg shadow-brand/10 uppercase tracking-wide">
                  Export Data
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-bg-hover/50 text-left">
                      <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-text-muted font-bold border-b border-border">Full Name</th>
                      <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-text-muted font-bold border-b border-border">Identity ID</th>
                      <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-text-muted font-bold border-b border-border">Type</th>
                      <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-text-muted font-bold border-b border-border">Location</th>
                      <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-text-muted font-bold border-b border-border">Last Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {CITIZENS.map((citizen, i) => (
                      <motion.tr 
                        key={citizen.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1}}
                        transition={{ delay: 0.2 + (i * 0.05) }}
                        className="hover:bg-bg-hover/30 transition-colors group cursor-default"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-text-muted group-hover:bg-brand/20 group-hover:text-brand transition-colors">
                              <Users className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium group-hover:text-white transition-colors">{citizen.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-mono text-text-muted group-hover:text-text-main">{citizen.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                            citizen.type === 'Minor' ? 'border-amber-900/50 text-amber-500 bg-amber-950/20' : 
                            citizen.type === 'Diplomatic' ? 'border-brand/50 text-brand bg-brand/10' :
                            'border-border text-text-muted'
                          }`}>
                            {citizen.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-text-muted">{citizen.location}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 text-[11px] text-text-muted italic">
                            {citizen.updated}
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* System Footer */}
            <footer className="mt-4 flex items-center justify-between text-[10px] text-[#4b5563] uppercase tracking-widest font-semibold border-t border-border/50 pt-6 pb-12">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-brand" /> Backend Node.js Instance: node_prod_v12</span>
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-brand" /> DB: PostgreSQL 14.2</span>
              </div>
              <div>Active Connections: 432</div>
            </footer>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
