import { useState, useCallback, useMemo, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast"; // 🛠️ 引入非阻塞全局通知架构
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { ClubListingPage } from "./components/ClubListingPage";
import { ClubDetailPage } from "./components/ClubDetailPage";
import { DashboardPage } from "./components/DashboardPage";
import { LoginPage } from "./components/LoginPage";
import { AdminDashboard } from "./components/AdminDashboard"; // 🛠️ 引入解耦后的管理大盘
import { CLUBS, type Category, type Notification, DEFAULT_NOTIFICATIONS, DEFAULT_REGISTERED_EVENTS, type RegisteredEvent } from "./data/clubs";

export type Page = "home" | "listing" | "detail" | "dashboard" | "admin"; 
export type ProfileTabType = "overview" | "registries" | "credentials" | "privacy";

// 🛠️ 泛型安全缓存读取器：统一防御 JSON 解析异常边界
function getSafeSessionData<T>(key: string, fallback: T): T {
  try {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<{ id: string; role: "student" | "admin" } | null>(() => 
    getSafeSessionData("mmu_hub_session", null)
  );

  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [currentProfileTab, setCurrentProfileTab] = useState<ProfileTabType>("overview");
  
  // 🛠️ 架构级重构：将 Set 降级为原生 string[] 数组以完美支持序列化和 React 状态监控
  const [joinedClubsList, setJoinedClubsList] = useState<string[]>(() => 
    getSafeSessionData("mmu_joined_clubs", ["mmu-basketball", "mmu-photography"])
  );
  const [pendingClubsList, setPendingClubsList] = useState<string[]>(() => 
    getSafeSessionData("mmu_pending_clubs", ["mmu-debate"])
  );

  // 🛠️ 桥接模式：基于数组派生出下游组件所需的 Set 契约，保证下游组件 O(1) 查找且完全不破坏现有接口
  const joinedClubs = useMemo(() => new Set(joinedClubsList), [joinedClubsList]);
  const pendingClubs = useMemo(() => new Set(pendingClubsList), [pendingClubsList]);

  // 监听器：实时向本地存储落盘数据
  useEffect(() => {
    sessionStorage.setItem("mmu_joined_clubs", JSON.stringify(joinedClubsList));
  }, [joinedClubsList]);
  
  useEffect(() => {
    sessionStorage.setItem("mmu_pending_clubs", JSON.stringify(pendingClubsList));
  }, [pendingClubsList]);

  const [notifications, setNotifications] = useState<Notification[]>(() => [...DEFAULT_NOTIFICATIONS]);
  const [registeredEvents, setRegisteredEvents] = useState<RegisteredEvent[]>(() => [...DEFAULT_REGISTERED_EVENTS]);

  const handleLogout = useCallback(() => {
    sessionStorage.clear(); // 彻底清理安全凭证
    setCurrentUser(null);
    setCurrentPage("home"); 
    setSelectedClubId(null);
    setSelectedCategory(null);
    setCurrentProfileTab("overview");
    toast("Session terminated securely.", { icon: "🔒" });
  }, []);

  const handleLoginSuccess = useCallback((id: string, role: "student" | "admin") => {
    const sessionData = { id, role };
    sessionStorage.setItem("mmu_hub_session", JSON.stringify(sessionData));
    setCurrentUser(sessionData);
    setCurrentPage(role === "admin" ? "admin" : "home");
    toast.success(`Welcome back, ${role === "admin" ? 'Administrator' : 'Student'}!`);
  }, []);

  const handleNavigate = useCallback((page: Page, category?: Category) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    } else if (page !== "listing") {
      setSelectedCategory(null);
    }
    if (page === "dashboard") setCurrentProfileTab("overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleNavigateToProfile = useCallback(() => {
    setCurrentProfileTab("privacy");
    setCurrentPage("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleViewDetails = useCallback((clubId: string) => {
    setSelectedClubId(clubId);
    setCurrentPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // 🛠️ 性能与竞态修复：移除了导致撕裂的 setTimeout，采用 React Batching 原子化执行状态与路由变更
  const handleJoinResult = useCallback((clubId: string, type: "joined" | "pending") => {
    if (type === "joined") {
      setJoinedClubsList(prev => prev.includes(clubId) ? prev : [...prev, clubId]);
      setPendingClubsList(prev => prev.filter(id => id !== clubId));
      toast.success("Successfully joined the organization!");
    } else {
      setPendingClubsList(prev => prev.includes(clubId) ? prev : [...prev, clubId]);
      toast("Application submitted for review.", { icon: "⏳" });
    }
    setCurrentProfileTab("overview");
    setCurrentPage("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleQuickJoin = useCallback((clubId: string) => {
    setJoinedClubsList(prev => prev.includes(clubId) ? prev : [...prev, clubId]);
    toast.success("Joined instantly via Express slot.");
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  }, []);

  const handleRegisterEvent = useCallback((eventId: string, clubId: string) => {
    setRegisteredEvents(prev => {
      if (prev.some(re => re.eventId === eventId)) return prev;
      return [...prev, { eventId, clubId, registeredAt: new Date().toISOString().split('T')[0] }];
    });
    toast.success("Event slot reserved!");
  }, []);

  const handleDeregisterEvent = useCallback((eventId: string) => {
    setRegisteredEvents(prev => prev.filter(re => re.eventId !== eventId));
    toast.success("Reservation cancelled successfully.");
  }, []);

  const handleGlobalBroadcast = useCallback((notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  }, []);

  // 🛠️ 性能修复：使用 useMemo 缓存高成本的查找操作，防止每次状态重绘时产生 O(N) 消耗
  const selectedClub = useMemo(() => {
    return selectedClubId ? CLUBS.find(c => c.id === selectedClubId) ?? null : null;
  }, [selectedClubId]);

  if (!currentUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* 🛠️ 挂载 Toast 全局容器 */}
      <Toaster position="top-center" toastOptions={{ style: { fontSize: '12px', fontWeight: 'bold', borderRadius: '12px' } }} />

      <div className="relative z-[99999] pointer-events-auto">
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          joinedCount={joinedClubs.size}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onLogout={handleLogout}
          onNavigateToProfile={handleNavigateToProfile}
        />
      </div>

      <main className="w-full relative z-10">
        
        {/* 🛠️ 巨石组件拆解：将超长的管理页提取为清爽的独立组件 */}
        {currentPage === "admin" && (
          <AdminDashboard 
            currentUser={currentUser} 
            totalClubs={CLUBS.length}
            onNavigateHome={() => handleNavigate("home")}
            onBroadcast={handleGlobalBroadcast}
          />
        )}

        {currentPage === "home" && (
          <HomePage joinedClubs={joinedClubs} onViewDetails={handleViewDetails} onJoinClub={handleQuickJoin} onNavigate={handleNavigate} />
        )}
        {currentPage === "listing" && (
          <ClubListingPage joinedClubs={joinedClubs} initialCategory={selectedCategory} onViewDetails={handleViewDetails} onJoinClub={handleQuickJoin} />
        )}
        {currentPage === "detail" && selectedClub && (
          <ClubDetailPage club={selectedClub} isJoined={joinedClubs.has(selectedClub.id)} isPending={pendingClubs.has(selectedClub.id)} joinedClubs={joinedClubs} pendingClubs={pendingClubs} onJoin={handleJoinResult} onBack={() => handleNavigate("listing")} onViewDetails={handleViewDetails} onJoinClub={handleQuickJoin} registeredEvents={registeredEvents} onRegisterEvent={handleRegisterEvent} />
        )}
        {currentPage === "dashboard" && (
          <DashboardPage 
            joinedClubs={joinedClubs} 
            pendingClubs={pendingClubs} 
            notifications={notifications} 
            onViewDetails={handleViewDetails} 
            onJoinClub={handleQuickJoin} 
            onNavigate={handleNavigate} 
            registeredEvents={registeredEvents} 
            onRegisterEvent={handleRegisterEvent}
            onLogout={handleLogout}
            onDeregisterEvent={handleDeregisterEvent}
            profileTab={currentProfileTab}
            onProfileTabChange={setCurrentProfileTab}
          />
        )}
      </main>
    </div>
  );
}