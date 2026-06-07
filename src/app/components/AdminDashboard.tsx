import React, { useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import { type Notification } from "../data/clubs";

interface AdminDashboardProps {
  currentUser: { id: string; role: "student" | "admin" } | null;
  totalClubs: number;
  onNavigateHome: () => void;
  onBroadcast: (notification: Notification) => void;
}

export function AdminDashboard({ currentUser, totalClubs, onNavigateHome, onBroadcast }: AdminDashboardProps) {
  // 边界防御：硬核权限物理拦截。防止普通学生通过 DOM 挂载黑入此组件
  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <div className="text-4xl">⛔</div>
          <h2 className="text-lg font-black text-gray-900">403 Unauthorized</h2>
          <p className="text-xs text-gray-500">Your security clearance does not permit access to this module.</p>
          <button onClick={onNavigateHome} className="px-4 py-2 bg-blue-500 text-white rounded-lg text-xs font-bold border-0 cursor-pointer">Return to Dashboard</button>
        </div>
      </div>
    );
  }

  // 职责剥离：原先污染 App.tsx 的管理端局部状态，现在安全收敛于组件内部
  const [adminBroadcastText, setAdminBroadcastText] = useState<string>("");
  const [adminClubInput, setAdminClubInput] = useState<string>("");
  const [mockPendingApplications, setMockPendingApplications] = useState([
    { id: "req-1", studentName: "Alex Tan", studentId: "1211100452", targetClub: "MMU Robotics Society", date: "2026-06-04" },
    { id: "req-2", studentName: "Sarah Lim", studentId: "1221101988", targetClub: "Photography Society", date: "2026-06-05" }
  ]);

  const handleCreateClub = useCallback(() => {
    const input = adminClubInput.trim();
    if (!input) {
      toast.error("Please specify a valid organization title."); // 替换了 alert
      return;
    }
    toast.success(`Organization "${input}" deployed successfully.`);
    setAdminClubInput("");
  }, [adminClubInput]);

  const handleBroadcast = useCallback(() => {
    const text = adminBroadcastText.trim();
    if (!text) {
      toast.error("Broadcast content cannot be empty.");
      return;
    }
    onBroadcast({
      id: Date.now(),
      emoji: "📢",
      title: "Campus Broadcast",
      desc: text,
      time: "Just now",
      unread: true,
    });
    toast.success("Broadcast transmitted to all users.");
    setAdminBroadcastText("");
  }, [adminBroadcastText, onBroadcast]);

  const handleApproveRequest = useCallback((id: string, name: string) => {
    setMockPendingApplications(prev => prev.filter(item => item.id !== id));
    toast.success(`${name}'s application has been approved.`);
  }, []);

  const handleRejectRequest = useCallback((id: string) => {
    setMockPendingApplications(prev => prev.filter(item => item.id !== id));
    toast.error("Application rejected.");
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-6 animate-fade-in select-none">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-3xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-black tracking-wide flex items-center gap-2">🛡️ SYSTEM ADMINISTRATION</h2>
          <p className="text-xs text-slate-400 mt-1">Operator: {currentUser.id} • Root clearance active</p>
        </div>
        <button 
          onClick={onNavigateHome}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-xs font-bold text-white border-0 cursor-pointer self-start sm:self-center"
        >
          Go to Student Portal →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Organizations", value: totalClubs, icon: "🏆", bg: "bg-blue-50 text-blue-600 border border-blue-100/50" },
          { label: "Pending Reviews", value: mockPendingApplications.length, icon: "⏳", bg: "bg-amber-50 text-amber-700 border border-amber-100/50" },
          { label: "General Ledger", value: "RM 24,560.00", icon: "💰", bg: "bg-emerald-50 text-emerald-700 border border-emerald-100/50" }
        ].map((card, i) => (
          <div key={i} className={`p-5 rounded-2xl flex items-center gap-4 shadow-2xs ${card.bg}`}>
            <span className="text-2xl shrink-0">{card.icon}</span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-gray-400/90 leading-none">{card.label}</div>
              <div className="text-lg font-black leading-none mt-2 text-slate-800">{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <span>⏳ Active Application Queue</span>
              <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[9px] font-black">{mockPendingApplications.length} Pending</span>
            </h3>
            
            {mockPendingApplications.length === 0 ? (
              <div className="text-center py-8 text-xs font-bold text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-100">
                ✓ Queue is empty. All clear.
              </div>
            ) : (
              <div className="divide-y divide-gray-50 border border-gray-100 rounded-xl overflow-hidden bg-white">
                {mockPendingApplications.map((req) => (
                  <div key={req.id} className="p-4 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/50 transition-colors">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-gray-900 flex items-center gap-2">
                        <span>{req.studentName}</span>
                        <span className="text-[10px] text-gray-400 font-medium">({req.studentId})</span>
                      </div>
                      <div className="text-[10px] font-semibold text-[#2F6BFF] mt-1">Applying for: {req.targetClub}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        onClick={() => handleApproveRequest(req.id, req.studentName)}
                        className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleRejectRequest(req.id)}
                        className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors border-0 cursor-pointer"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between space-y-3">
              <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">Create New Club</h3>
              </div>
              <input 
                type="text" 
                value={adminClubInput}
                onChange={(e) => setAdminClubInput(e.target.value)}
                placeholder="e.g. MMU AI League" 
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500 transition-all text-gray-800" 
              />
              <button onClick={handleCreateClub} className="w-full py-2.5 bg-gradient-to-r from-slate-900 to-indigo-950 hover:opacity-95 text-white rounded-xl text-xs font-bold border-0 cursor-pointer transition-all shadow-2xs">
                Deploy Club
              </button>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between space-y-3">
              <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">System Broadcast</h3>
              </div>
              <input 
                type="text" 
                value={adminBroadcastText}
                onChange={(e) => setAdminBroadcastText(e.target.value)}
                placeholder="Message content..." 
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500 transition-all text-gray-800" 
              />
              <button onClick={handleBroadcast} className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-xs font-bold border-0 cursor-pointer transition-all shadow-2xs">
                Send Alert
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">💵 Recent Transactions</h3>
            <div className="space-y-2.5 max-h-[310px] overflow-y-auto pr-1">
              {[
                { title: "Basketball Club Fee", user: "John Doe", amount: "+ RM 20.00", date: "Today, 10:24 AM", type: "in" },
                { title: "Photography Workshop Kit", user: "Society Fund", amount: "- RM 150.00", date: "Yesterday", type: "out" },
                { title: "Anime Guild Entry Ledger", user: "Lee S.", amount: "+ RM 15.00", date: "02 Jun 2026", type: "in" },
              ].map((tx, idx) => (
                <div key={idx} className="p-3 bg-slate-50/70 border border-gray-50 rounded-xl flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-gray-800">{tx.title}</div>
                    <div className="text-[10px] text-gray-400 font-medium mt-0.5">{tx.user} • {tx.date}</div>
                  </div>
                  <span className={`font-black text-[11px] shrink-0 ${tx.type === "in" ? "text-emerald-600" : "text-rose-500"}`}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}