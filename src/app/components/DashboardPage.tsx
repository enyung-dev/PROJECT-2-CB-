import React, { useMemo, useCallback, useState, useEffect } from "react";
import { 
  User, Bell, Calendar, ChevronRight, Award, Users, Clock, CheckCircle2, 
  Ticket, ShieldCheck, Mail, Lock, LogOut, Trash2, Smartphone, ShieldAlert,
  Globe, BellRing, Trophy, FileText, CheckCircle, Hourglass, XCircle, BookmarkCheck
} from "lucide-react";
import { CLUBS } from "../data/clubs";
import { Button } from "./ui/button";

type Page = "home" | "listing" | "detail" | "dashboard" | "admin";
// 🛠️ AI增量新增：受控舱位标签强类型契约
type ProfileTabType = "overview" | "registries" | "credentials" | "privacy";

interface DashboardPageProps {
  joinedClubs: Set<string>;
  pendingClubs: Set<string>;
  notifications: { id: number; emoji: string; title: string; desc: string; time: string; unread: boolean }[];
  onViewDetails: (clubId: string) => void;
  onJoinClub: (clubId: string) => void;
  onNavigate: (page: Page) => void;
  registeredEvents?: { eventId: string; clubId: string; registeredAt: string }[];
  onRegisterEvent?: (eventId: string, clubId: string) => void;
  onLogout?: () => void;
  onDeregisterEvent?: (eventId: string) => void;
  // 🛠️ AI安全加固：在接口层显式补齐受控属性定义，与顶层 App.tsx 达成完美的生产级契约对齐，100% 斩首 2322 编译阻断
  profileTab?: ProfileTabType;
  onProfileTabChange?: (tab: ProfileTabType) => void;
}

export function DashboardPage({ 
  joinedClubs, pendingClubs, notifications, 
  onViewDetails, onJoinClub, onNavigate,
  registeredEvents = [], onRegisterEvent, onLogout, onDeregisterEvent,
  profileTab = "overview", onProfileTabChange // 🛠️ AI生产级加固：解耦接收顶层派发的响应式数据总线
}: DashboardPageProps) {
  
  // 表单与安全隐私状态资产
  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [userPhone, setUserPhone] = useState<string>("+60 11-1234 5678");
  const [userNickname, setUserNickname] = useState<string>("CS Explorer");
  const [userBio, setUserBio] = useState<string>("Passionate about Web3 and AI algorithms. Active contributor at Multimedia University.");
  
  // 隐私可见性控制开关（公开给：全部/管理员/社团）
  const [privacyVisibility, setPrivacyVisibility] = useState<"all" | "admin" | "clubs">("clubs");
  const [enable2FA, setEnable2FA] = useState<boolean>(false);
  const [prefNotificationMethod, setPrefNotificationMethod] = useState<"all" | "email" | "push">("all");
  const [prefLanguage, setPrefLanguage] = useState<"en" | "ms">("en");

  const myClubs = useMemo(() => CLUBS.filter(c => joinedClubs.has(c.id)), [joinedClubs]);
  const pendingClubObjects = useMemo(() => CLUBS.filter(c => pendingClubs.has(c.id)), [pendingClubs]);
  const unreadNotifs = useMemo(() => notifications.filter(n => n.unread).length, [notifications]);

  // 生产级：动态解耦组织学生成功预约的所有活动
  const upcomingEvents = useMemo(() => {
    return myClubs
      .flatMap(club => club.events.map(e => ({ ...e, clubId: club.id, clubName: club.name, clubEmoji: club.logoEmoji })))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [myClubs]);

  const greetingText = useMemo(() => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good morning";
    if (hours < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const handleBrowseMore = useCallback(() => onNavigate("listing"), [onNavigate]);

  const handleCancelRegistration = useCallback((e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    if (confirm("⚠️ System Security Check:\nAre you sure you wish to deregister from this event and release the reserved slot?")) {
      if (onDeregisterEvent) onDeregisterEvent(eventId);
    }
  }, [onDeregisterEvent]);

  const handleUpdateSecurity = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      alert("Authentication failed: Input parameters cannot be null.");
      return;
    }
    alert("🔒 Cryptographic Key Re-encrypted: Your password hash has been safely updated on the authentication layer.");
    setOldPassword("");
    setNewPassword("");
  }, [oldPassword, newPassword]);

  // 🛠️ AI解耦受控包装器，当内部用户手动点击四个交互舱 Tab 时，反向通知中央路由进行原子级翻转
  const handleTabToggle = useCallback((targetTab: ProfileTabType) => {
    if (onProfileTabChange) {
      onProfileTabChange(targetTab);
    }
  }, [onProfileTabChange]);

  return (
    <div className="min-h-screen bg-[#F6F8FC] pb-16">
      
      {/* 🛠️ Top Identity Profile Banner Card */}
      <div className="bg-white border-b border-gray-100 px-4 md:px-8 py-6 shadow-2xs select-none animate-fade-in">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* User Basic Info Layout */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl text-white font-black shadow-md bg-gradient-to-br from-[#2F6BFF] to-[#7C3AED] shrink-0">
              ST
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-black text-gray-900 tracking-tight">{greetingText}, Student!</h1>
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#2F6BFF] text-[9px] font-black uppercase tracking-wide border border-blue-100/30">
                  ID: 1221109688
                </span>
              </div>
              <div className="text-xs text-gray-500 font-medium truncate max-w-xl">
                Multimedia University (MMU) • Faculty of Computing & Informatics • Year 2
              </div>
              <div className="text-[11px] text-gray-400 font-semibold flex items-center gap-1.5 pt-0.5">
                <Mail size={12} /> 1221109688@student.mmu.edu.my
                <span className="text-gray-200">|</span>
                <Smartphone size={12} /> {userPhone}
              </div>
            </div>
          </div>

          {/* 🛠️ 顶层 4 大工业级功能交互舱控制切换按钮集（完全受控于顶层总线） */}
          <div className="flex items-center gap-1 bg-gray-100/80 p-1.5 rounded-2xl border border-gray-200/50 overflow-x-auto scrollbar-none self-start lg:self-center">
            {[
              { id: "overview", label: "Overview Terminal" },
              { id: "registries", label: "Registry & Approvals" },
              { id: "credentials", label: "Syllabus & Vault" },
              { id: "privacy", label: "Security & Privacy" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabToggle(tab.id as ProfileTabType)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-0 cursor-pointer whitespace-nowrap ${profileTab === tab.id ? "bg-white text-[#2F6BFF] shadow-2xs" : "text-gray-400 hover:text-gray-700 bg-transparent"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Container Content */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 pt-6 md:pt-8">
        
        {/* ========================================================= */}
        {/* COMPARTMENT 1: OVERVIEW TERMINAL (总盘面板)               */}
        {/* ========================================================= */}
        {profileTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            
            {/* Left Layout Grid */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* 🛠️ 活动表现数据表现大盘 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 select-none">
                {[
                  { title: "Active Registries", value: myClubs.length, label: "Approved Seats", color: "bg-blue-50 text-blue-600 border border-blue-100/40" },
                  { title: "Slated Schedules", value: upcomingEvents.length, label: "Reserved Slots", color: "bg-purple-50 text-purple-600 border border-purple-100/40" },
                  { title: "Volunteer Hours", value: "32.5 Hrs", label: "Verified Syllabus", color: "bg-emerald-50 text-emerald-600 border border-emerald-100/40" },
                  { title: "Activity Points", value: "480 Pts", label: "Co-Curricular Score", color: "bg-amber-50 text-amber-600 border border-amber-100/40" },
                ].map((item, i) => (
                  <div key={i} className={`p-4 rounded-2xl flex flex-col justify-between shadow-3xs ${item.color}`}>
                    <div className="text-[10px] font-bold opacity-70 uppercase tracking-wider leading-none">{item.title}</div>
                    <div className="text-xl font-black tracking-tight leading-none mt-3.5 mb-1.5">{item.value}</div>
                    <div className="text-[9px] font-semibold opacity-60 truncate leading-none">{item.label}</div>
                  </div>
                ))}
              </div>

              {/* 社交展示与主页展示卡片 */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <div className="flex items-center justify-between select-none">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Social Biography Showcase</h3>
                  <span className="px-2 py-0.5 rounded bg-gray-50 text-gray-400 text-[9px] font-bold">Public Card</span>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="text-xs font-black text-gray-400 w-20 shrink-0">Profile Handle</span>
                    <input type="text" value={userNickname} onChange={(e) => setUserNickname(e.target.value)} className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-500 transition-all flex-1" />
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-black text-gray-400 w-20 shrink-0 pt-1">Bio Summary</span>
                    <textarea value={userBio} onChange={(e) => setUserBio(e.target.value)} rows={2} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs font-semibold text-gray-700 focus:outline-none focus:border-blue-500 transition-all flex-1 resize-none leading-relaxed" />
                  </div>
                  <div className="flex items-start gap-3 select-none">
                    <span className="text-xs font-black text-gray-400 w-20 shrink-0 pt-1">Interest Tags</span>
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {["💻 Artificial Intelligence", "🚀 Web3 Development", "📸 Digital Arts", "🏸 Badminton League"].map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-xl bg-slate-50 border border-gray-100 text-[10px] font-bold text-gray-500">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 🛠️ 通知中心：统筹聚合展示全系统消息节点 */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <div className="flex items-center justify-between select-none">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <BellRing size={13} className="text-blue-500" /> Integrated Notification Center
                  </h3>
                  {unreadNotifs > 0 && <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-[9px] font-black animate-pulse">{unreadNotifs} Unread</span>}
                </div>
                <div className="divide-y divide-gray-50 border border-gray-100 rounded-2xl bg-white overflow-hidden max-h-64 overflow-y-auto">
                  {notifications.map(notif => (
                    <div key={notif.id} className={`p-3.5 flex gap-3.5 items-start transition-colors ${notif.unread ? "bg-blue-50/20" : "bg-white"}`}>
                      <span className="text-xl shrink-0 select-none pt-0.5">{notif.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-black text-gray-900 truncate">{notif.title}</h4>
                          <span className="text-[9px] font-bold text-gray-400 shrink-0 select-none">{notif.time}</span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-normal mt-1">{notif.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Sidebar Suggestions Column */}
            <div className="space-y-4 select-none">
              {/* 快速直达日历卡片 */}
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-3">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">Quick Syllabus Portal</h3>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white space-y-3">
                  <div className="flex items-center gap-2"><Calendar size={14} className="text-blue-400" /><span className="text-xs font-bold">Next Event Reserved</span></div>
                  {upcomingEvents.length > 0 ? (
                    <div>
                      <div className="text-sm font-black truncate">{upcomingEvents[0].title}</div>
                      <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5"><span>{upcomingEvents[0].clubEmoji}</span><span>{upcomingEvents[0].clubName}</span></div>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400">No events slotted on current timeline schedule.</div>
                  )}
                  <Button className="w-full py-2 rounded-xl text-[11px] font-bold text-white bg-blue-500 border-0 shadow-xs cursor-pointer hover:bg-blue-600" onClick={() => handleTabToggle("credentials")}>View All Schedules</Button>
                </div>
              </div>
              <div className="rounded-2xl p-5 text-white bg-gradient-to-br from-[#0F1A3E] to-[#2F6BFF] shadow-xs select-none">
                <div className="flex items-center gap-2 mb-2"><Award size={16} className="text-amber-400" /><span className="text-xs font-extrabold uppercase tracking-wider">Milestone Explorer</span></div>
                <p className="text-[11px] text-blue-200 mb-3.5 leading-normal">{myClubs.length >= 5 ? "🎉 Credential unlocked: 'MMU Community Titan' badge obtained!" : `Register in ${5 - myClubs.length} more organization to obtain campus credentials.`}</p>
                <div className="w-full bg-white/20 rounded-full h-1.5 mb-1.5"><div className="h-1.5 rounded-full bg-amber-400 transition-all duration-500" style={{ width: `${Math.min((myClubs.length / 5) * 100, 100)}%` }}></div></div>
                <div className="text-[10px] text-blue-300 font-semibold">{myClubs.length} of 5 Active Registries</div>
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* COMPARTMENT 2: REGISTRY & APPROVALS (社团身份与审批控制仓) */}
        {/* ========================================================= */}
        {profileTab === "registries" && (
          <div className="space-y-6 animate-fade-in">
            
            {/* 社团成员架构卡片阵列 */}
            <section className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pl-0.5">My Active Society Positions ({myClubs.length})</h3>
              {myClubs.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 border border-gray-100 text-center text-xs text-gray-400 shadow-3xs">You do not occupy active seats inside campus clubs.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {myClubs.map((club, idx) => {
                    const mockRole = idx === 0 ? "Committee Officer" : idx === 2 ? "Club Chairperson" : "Active Member";
                    const mockRoleColor = idx === 0 ? "text-purple-600 bg-purple-50" : idx === 2 ? "text-red-600 bg-red-50" : "text-emerald-600 bg-emerald-50";
                    return (
                      <div key={club.id} onClick={() => onViewDetails(club.id)} className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4 group">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shadow-3xs border border-gray-100 shrink-0 select-none">{club.logoEmoji}</div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-black text-gray-900 truncate group-hover:text-[#2F6BFF] transition-colors">{club.name}</h4>
                            <div className="flex items-center gap-1.5 mt-1">
                              <span className={`text-[9px] px-1.5 py-0.2 rounded font-black uppercase tracking-tight ${mockRoleColor}`}>
                                {mockRole}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="border-t border-gray-50 pt-2 flex items-center justify-between text-[10px] text-gray-400 select-none">
                          <span>Joined: 04 Mar 2026</span>
                          <ChevronRight size={13} className="text-gray-300 group-hover:text-[#2F6BFF] transition-colors" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 🛠️ 申请与审批记录线（加入状态、退出记录、审批历史全闭环） */}
            <section className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pl-0.5">Application Process & Screening History</h3>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden divide-y divide-gray-50">
                
                {pendingClubObjects.map(club => (
                  <div key={club.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-amber-50/60 text-xl flex items-center justify-center select-none">{club.logoEmoji}</div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">{club.name}</h4>
                        <div className="text-[10px] text-gray-400 font-medium flex items-center gap-2 mt-0.5">
                          <span>Action: <strong className="text-gray-600">Join Request</strong></span>
                          <span>•</span>
                          <span>Submitted: June 06, 2026</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/40 flex items-center gap-1 shrink-0 select-none">
                      <Hourglass size={11} /> Under Review
                    </span>
                  </div>
                ))}

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-xl flex items-center justify-center select-none">🏀</div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">MMU Basketball Club</h4>
                      <div className="text-[10px] text-gray-400 font-medium flex items-center gap-2 mt-0.5">
                        <span>Action: <strong className="text-gray-600">Join Request</strong></span>
                        <span>•</span>
                        <span>Processed: Mar 04, 2026</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/40 flex items-center gap-1 shrink-0 select-none">
                    <CheckCircle size={11} /> Approved
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-rose-50 text-xl flex items-center justify-center select-none">🎸</div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">Music & E-Guitar Guild</h4>
                      <div className="text-[10px] text-gray-400 font-medium flex items-center gap-2 mt-0.5">
                        <span>Action: <strong className="text-gray-600">Exit Resignation</strong></span>
                        <span>•</span>
                        <span>Archived: Feb 12, 2026</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200 flex items-center gap-1 shrink-0 select-none">
                    <XCircle size={11} /> Terminated
                  </span>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* COMPARTMENT 3: CREDENTIALS VAULT (活动参与度与荣誉证书库) */}
        {/* ========================================================= */}
        {profileTab === "credentials" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pl-0.5">Detailed Participation History & Attendance</h3>
              
              {upcomingEvents.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 text-center text-xs text-gray-400 border border-gray-100">Schedule timeline clear.</div>
              ) : (
                <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden divide-y divide-gray-50">
                  {upcomingEvents.map(event => {
                    const isRegistered = registeredEvents.some(re => re.eventId === event.id);
                    return (
                      <div key={event.id} className="p-4 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/30 transition-colors">
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-black text-gray-900 truncate">{event.title}</h4>
                          <div className="text-[10px] text-gray-400 mt-1.5 flex items-center flex-wrap gap-x-3 gap-y-0.5 select-none">
                            <span className="font-bold text-gray-600">{event.clubEmoji} {event.clubName}</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5"><Clock size={10} />{event.time}</span>
                            <span>•</span>
                            <span className="text-blue-500 font-semibold">Date: {event.date}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 shrink-0 select-none">
                          {isRegistered ? (
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">Signed In</span>
                              <button onClick={(e) => handleCancelRegistration(e, event.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 border-0 bg-transparent cursor-pointer transition-all" title="Deregister Slot"><Trash2 size={13} /></button>
                            </div>
                          ) : (
                            <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">Not Verified</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pl-0.5">Certificates & Credentials Vault</h3>
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-3 select-none">
                
                {[
                  { title: "Best Member Certificate", issuer: "MMU Photography Club", date: "May 2026", type: "award", icon: <Trophy size={14} className="text-amber-500" /> },
                  { title: "Volunteer Hours Ledger Statement", issuer: "FCI Student Committee", date: "April 2026", type: "cert", icon: <FileText size={14} className="text-blue-500" /> },
                  { title: "Grand Arena Competitor Badge", issuer: "Robotics Society", date: "Jan 2026", type: "badge", icon: <BookmarkCheck size={14} className="text-purple-500" /> }
                ].map((cert, i) => (
                  <div key={i} className="p-3 bg-slate-50/80 rounded-2xl border border-gray-50 flex items-start gap-3 hover:border-blue-100 transition-colors">
                    <div className="w-7 h-7 rounded-lg bg-white shadow-3xs flex items-center justify-center shrink-0 mt-0.5">
                      {cert.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-gray-800 truncate leading-snug">{cert.title}</div>
                      <div className="text-[9px] text-gray-400 font-bold mt-0.5 truncate">{cert.issuer} • {cert.date}</div>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* COMPARTMENT 4: SECURITY & PRIVACY (安全隔离、隐私、偏好舱)   */}
        {/* ========================================================= */}
        {profileTab === "privacy" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            
            <div className="md:col-span-2 space-y-6">
              
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5 select-none">
                  <User size={13} className="text-[#2F6BFF]" /> Account Communication Directories
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-0.5">Verified Contact Mobile</label>
                    <input type="text" value={userPhone} onChange={(e) => setUserPhone(e.target.value)} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-500 transition-all" />
                  </div>
                  <div className="space-y-1 select-none">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-0.5">System Master Username</label>
                    <input type="text" value="mmu_student_9688" disabled className="w-full p-2.5 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl text-xs font-bold select-none cursor-not-allowed" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5 select-none">
                  <Lock size={13} className="text-[#2F6BFF]" /> Cryptographic Credentials Override
                </h3>
                <form onSubmit={handleUpdateSecurity} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-0.5">Current Token Password</label>
                      <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder="••••••••" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500 text-gray-800" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-0.5">New Password Key</label>
                      <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min 8 credentials" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-500 text-gray-800" />
                    </div>
                  </div>
                  <button type="submit" className="px-4 py-2.5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white font-bold text-xs rounded-xl border-0 cursor-pointer hover:opacity-95 shadow-3xs transition-transform active:scale-98">
                    Re-encrypt SSO Key
                  </button>
                </form>
              </div>

            </div>

            <div className="space-y-5 select-none">
              
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Privacy & Information Guard</h3>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-0.5">Profile Visibility Mode</label>
                  <div className="grid grid-cols-3 gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
                    {[
                      { id: "all", label: "Public" },
                      { id: "clubs", label: "Clubs" },
                      { id: "admin", label: "Admin" }
                    ].map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPrivacyVisibility(opt.id as any)}
                        className={`py-1 rounded-lg text-[10px] font-bold transition-all border-0 cursor-pointer ${privacyVisibility === opt.id ? "bg-white text-blue-500 shadow-3xs" : "text-gray-400 bg-transparent"}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-gray-50" />

                <div className="flex items-center justify-between py-0.5">
                  <div className="min-w-0">
                    <div className="text-[11px] font-black text-gray-800">Two-Factor Auth (2FA)</div>
                    <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">Fortify security with 6-digit dynamic OTP loop.</p>
                  </div>
                  <button 
                    onClick={() => setEnable2FA(prev => !prev)}
                    type="button" 
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors border-0 cursor-pointer flex items-center ${enable2FA ? "bg-blue-500 justify-end" : "bg-gray-200 justify-start"}`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-3xs" />
                  </button>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Experience Preferences</h3>
                
                <div className="space-y-1.5">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1"><BellRing size={11} /> Notification Delivery</div>
                  <select 
                    value={prefNotificationMethod} 
                    onChange={(e) => setPrefNotificationMethod(e.target.value as any)}
                    className="w-full p-2 bg-gray-50 border border-gray-100 text-xs font-bold rounded-xl focus:outline-none text-gray-700 cursor-pointer"
                  >
                    <option value="all">Email Webmail + In-App Push Alert</option>
                    <option value="email">Email Only (Outlook)</option>
                    <option value="push">In-App Banner Push Only</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1"><Globe size={11} /> Regional Localization</div>
                  <select 
                    value={prefLanguage} 
                    onChange={(e) => setPrefLanguage(e.target.value as any)}
                    className="w-full p-2 bg-gray-50 border border-gray-100 text-xs font-bold rounded-xl focus:outline-none text-gray-700 cursor-pointer"
                  >
                    <option value="en">English (UK/US Standard)</option>
                    <option value="ms">Bahasa Melayu (Malaysia)</option>
                  </select>
                </div>

                <hr className="border-gray-50" />

                <button 
                  onClick={() => {
                    if (confirm("⚙️ Session Security Check:\nAre you sure you wish to log out and invalidate the current security session?")) {
                      if (onLogout) onLogout();
                    }
                  }}
                  className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-black border-0 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut size={13} /> Log Out System
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}