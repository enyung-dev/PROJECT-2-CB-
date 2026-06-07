import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { Home, Grid3X3, User, Bell, Settings, LogOut } from "lucide-react";
import { NotificationPanel } from "./NotificationPanel"; 
import { type Notification } from "../data/clubs";

type Page = "home" | "listing" | "detail" | "dashboard" | "admin";

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  joinedCount: number;
  notifications: Notification[];
  onMarkAllRead: () => void;
  onLogout: () => void;
  onNavigateToProfile: () => void;
}

export function Navigation({ currentPage, onNavigate, joinedCount, notifications, onMarkAllRead, onLogout, onNavigateToProfile }: NavigationProps) {
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  
  // 💡 核心重要部分 1：物理隔离大屏与小屏的 DOM 引用，彻底解决 Ref 覆盖死锁
  const desktopSettingsRef = useRef<HTMLDivElement>(null);
  const mobileSettingsRef = useRef<HTMLDivElement>(null);

  const unreadCount = useMemo(() => notifications.filter(n => n.unread).length, [notifications]);

  // 💡 核心重要部分 2：全局外界点击拦截器的联合越界算法与边界防御
  useEffect(() => {
    const handleClickOutsideSettings = (e: MouseEvent) => {
      const target = e.target as Node;
      // 边界防御：如果目标节点不存在，直接安全退出
      if (!target) return;

      // 边界防御：安全访问 current，计算点击目标是否在对应容器内
      const inDesktop = desktopSettingsRef.current?.contains(target);
      const inMobile = mobileSettingsRef.current?.contains(target);

      // 逻辑核心：只有既不在大屏齿轮区，也不在小屏齿轮区，才执行关闭
      if (!inDesktop && !inMobile) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutsideSettings);
    return () => document.removeEventListener("mousedown", handleClickOutsideSettings);
  }, []);

  const handleBellClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifOpen(prev => !prev);
    setSettingsOpen(false); 
  }, []);

  // 💡 核心重要部分 3：强制阻断冒泡，由 onClick 独占状态机的翻转控制权
  const handleSettingsClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSettingsOpen(prev => !prev);
    setNotifOpen(false); 
  }, []);

  const handleCloseNotif = useCallback(() => {
    setNotifOpen(false);
  }, []);

  const handleMarkAllRead = useCallback(() => {
    onMarkAllRead();
  }, [onMarkAllRead]);

  const handleSystemLogout = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSettingsOpen(false);
    onLogout();
  }, [onLogout]);

  const handleProfileClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSettingsOpen(false);
    onNavigateToProfile();
  }, [onNavigateToProfile]);

  return (
    <>
      {/* ================= 大屏端导航 (Desktop Top Navigation) ================= */}
      <nav className="hidden md:flex sticky top-0 z-50 items-center justify-between px-8 h-16 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm select-none">
        
        {/* Logo Section */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 cursor-pointer group bg-transparent border-0 outline-none"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden shadow-2xs transition-transform group-hover:scale-102">
            <img src="/logo.jpeg" alt="MMU CLUB HUB Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-black text-slate-900 tracking-tight leading-none uppercase">MMU CLUB HUB</span>
            <span className="text-[10px] font-bold text-blue-500 tracking-wide leading-none mt-1">University Club Connect</span>
          </div>
        </button>

        {/* Center Nav Links */}
        <div className="flex items-center gap-1">
          {(["home", "listing", "dashboard"] as const).map((page) => {
            const isActive = currentPage === page;
            const labelMap = { home: "Home", listing: "Explore Clubs", dashboard: "Dashboard" };
            return (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border-0 ${
                  isActive 
                    ? "text-[#2F6BFF] bg-blue-50/80 shadow-2xs" 
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                {labelMap[page]}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          
          {/* 💡 核心重要部分 4：大屏专属容器绑定 desktopSettingsRef */}
          <div className="relative isolate" ref={desktopSettingsRef}>
            <button 
              onClick={handleSettingsClick}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all border-0 bg-transparent cursor-pointer ${settingsOpen ? "bg-blue-50 text-[#2F6BFF] shadow-xs" : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}`}
              title="System Settings"
            >
              <Settings size={16} className={settingsOpen ? "animate-spin" : ""} />
            </button>

            {/* Dropdown Box Overlay */}
            {settingsOpen && (
              <div className="absolute right-0 top-full mt-2 z-[99999] bg-white rounded-2xl w-48 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.15)] border border-black/5 animate-[settingsSlideIn_200ms_ease-out] flex flex-col gap-1">
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes settingsSlideIn {
                    from { opacity: 0; transform: translateY(-6px) scale(0.98); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                  }
                `}} />
                <div className="text-[9px] font-black text-gray-400 uppercase tracking-wider pl-2.5 py-1">Account Actions</div>
                
                <button 
                  onClick={handleProfileClick}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors text-left border-0 bg-transparent cursor-pointer"
                >
                  <User size={13} className="text-gray-400" /> My Profile
                </button>

                <hr className="border-gray-50 my-1" />

                <button 
                  onClick={handleSystemLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-black text-red-500 hover:text-red-600 hover:bg-red-50/60 rounded-xl transition-colors text-left border-0 bg-transparent cursor-pointer"
                >
                  <LogOut size={13} /> Log Out System
                </button>
              </div>
            )}
          </div>

          {/* Notification Bell */}
          <div className="relative isolate">
            <button
              onClick={handleBellClick}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all relative cursor-pointer border-0 ${notifOpen ? "bg-blue-50 text-[#2F6BFF] shadow-xs" : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}`}
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-black text-white flex items-center justify-center bg-red-500 shadow-xs border border-white animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <NotificationPanel
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onClose={handleCloseNotif}
                onNavigate={onNavigate} 
                {...{
                  onNavigatePage: onNavigate,
                  onPageChange: onNavigate,
                  changePage: onNavigate
                }}
              />
            )}
          </div>

          {/* Profile Badge Wrapper */}
          <button
            onClick={() => onNavigate("dashboard")}
            className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-gray-100 hover:bg-gray-50/80 transition-all cursor-pointer shadow-2xs active:scale-98 bg-white"
          >
            <div className="w-6 h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center bg-gradient-to-br from-[#2F6BFF] to-[#7C3AED]">
              S
            </div>
            <span className="text-xs font-bold text-gray-700">Student</span>
            {joinedCount > 0 && (
              <span className="text-[10px] px-1.5 py-0 h-4.5 rounded-full flex items-center font-bold bg-blue-50 text-[#2F6BFF] border border-blue-100/50">
                {joinedCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* ================= 移动端/小屏端导航 (Mobile Top Bar) ================= */}
      <nav className="md:hidden sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-white/95 backdrop-blur-md border-b border-gray-100 select-none">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2 cursor-pointer bg-transparent border-0">
          <div className="w-7 h-7 rounded-lg overflow-hidden shadow-2xs">
            <img src="/logo.jpeg" alt="MMU CLUB HUB Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xs font-black text-gray-900 uppercase tracking-tight">MMU CLUB HUB</span>
        </button>

        {/* 💡 核心重要部分 5：小屏专属容器绑定 mobileSettingsRef */}
        <div className="flex items-center gap-1.5" ref={mobileSettingsRef}>
          <button 
            onClick={handleSettingsClick}
            className={`w-8 h-8 rounded-xl flex items-center justify-center border-0 bg-transparent cursor-pointer ${settingsOpen ? "bg-blue-50 text-[#2F6BFF]" : "text-gray-400"}`}
          >
            <Settings size={15} />
          </button>

          {settingsOpen && (
            <div className="absolute right-12 top-12 z-[99999] bg-white rounded-2xl w-44 p-3 shadow-xl border border-gray-100 flex flex-col gap-1 animate-fade-in">
              <div className="text-[9px] font-black text-gray-400 uppercase tracking-wider pl-2 pb-1">Account Actions</div>
              
              <button 
                onClick={handleProfileClick}
                className="w-full flex items-center gap-2 p-2 text-xs font-bold text-gray-600 rounded-xl hover:bg-gray-50 text-left border-0 bg-transparent cursor-pointer"
              >
                <User size={13} className="text-gray-400" /> My Profile
              </button>

              <hr className="border-gray-50 my-0.5" />

              <button 
                onClick={handleSystemLogout}
                className="w-full flex items-center gap-2 p-2 text-xs font-black text-red-500 rounded-xl hover:bg-red-50 text-left border-0 bg-transparent cursor-pointer"
              >
                <LogOut size={12} /> Log Out System
              </button>
            </div>
          )}

          <div className="relative isolate">
            <button
              onClick={handleBellClick}
              className={`relative w-9 h-9 flex items-center justify-center rounded-xl transition-all cursor-pointer border-0 ${notifOpen ? "bg-blue-50 text-[#2F6BFF]" : "text-gray-400"}`}
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full text-[8px] font-black text-white flex items-center justify-center bg-red-500 border border-white shadow-xs">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {notifOpen && (
              <NotificationPanel
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onClose={handleCloseNotif}
                onNavigate={onNavigate}
                {...{
                  onNavigatePage: onNavigate,
                  onPageChange: onNavigate,
                  changePage: onNavigate
                }}
              />
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl" style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}>
        <MobileNavItem icon={<Home size={18} />} label="Home" active={currentPage === "home"} onClick={() => onNavigate("home")} />
        <MobileNavItem icon={<Grid3X3 size={18} />} label="Explore" active={currentPage === "listing"} onClick={() => onNavigate("listing")} />
        <MobileNavItem icon={<User size={18} />} label="Dashboard" active={currentPage === "dashboard"} onClick={() => onNavigate("dashboard")} />
      </nav>
    </>
  );
}

interface MobileNavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

function MobileNavItem({ icon, label, active, onClick }: MobileNavItemProps) {
  return (
    <button 
      onClick={onClick} 
      className={`flex flex-col items-center gap-0.5 py-2 px-5 transition-all cursor-pointer bg-transparent border-0 outline-none ${active ? "text-[#2F6BFF]" : "text-gray-400 hover:text-gray-600"}`}
    >
      <span className={`transition-transform duration-200 ${active ? "scale-108 text-[#2F6BFF]" : ""}`}>{icon}</span>
      <span className={`text-[10px] font-bold tracking-tight transition-colors ${active ? "text-gray-800" : "text-gray-400"}`}>{label}</span>
      {active && <span className="w-1 h-1 rounded-full bg-[#2F6BFF] mt-0.5 animate-pulse"></span>}
    </button>
  );
}