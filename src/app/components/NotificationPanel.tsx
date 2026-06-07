import { useEffect, useRef, useCallback } from "react";
import { Bell, Check, X, ExternalLink } from "lucide-react";
import { type Notification } from "../data/clubs"; 

type Page = "home" | "listing" | "detail" | "dashboard";

interface NotificationPanelProps {
  notifications: Notification[];
  onMarkAllRead: () => void;
  onClose: () => void;
  onNavigate: (page: Page) => void;
}

export function NotificationPanel({ notifications, onMarkAllRead, onClose, onNavigate }: NotificationPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current && 
        document.body.contains(target) && 
        !panelRef.current.contains(target)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handlePanelClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  // AI新增：重构事件传递，直接打通外部状态管道，确保点击后未读红点能立刻清空消失
  const handleMarkAll = useCallback((e: React.MouseEvent) => {
    onMarkAllRead();
  }, [onMarkAllRead]);

  // AI新增：直接触发虚拟路由跳转大权，打通 View All 响应链路
  const handleViewAll = useCallback((e: React.MouseEvent) => {
    onNavigate("dashboard");
    onClose();
  }, [onNavigate, onClose]);

  // AI新增：独立添加单项通知的智能解析跳转逻辑，不影响现有社团列表结构
  const handleItemClick = useCallback((notifId: number) => {
    if (notifId === 1 || notifId === 4) {
      onNavigate("listing"); // 导向 Explore 招新列表
    } else if (notifId === 2) {
      onNavigate("dashboard"); // 导向运动会日程大盘
    } else {
      onNavigate("dashboard");
    }
    onClose(); // 顺畅关闭当前弹窗
  }, [onNavigate, onClose]);

  return (
    <div
      ref={panelRef}
      // ⚠️ 物理降级：将包裹层的面板级别冒泡阻止降级，给按钮提供专属点击通道
      onMouseDown={handlePanelClick} 
      className="absolute right-0 top-full mt-2 z-[9999] pointer-events-auto bg-white rounded-2xl w-80 shadow-[0_12px_32px_rgba(0,0,0,0.15)] border border-black/5 animate-[notifSlideIn_200ms_ease-out] overflow-hidden"
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes notifSlideIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}} />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 select-none">
        <div className="flex items-center gap-2">
          <Bell size={15} className="text-gray-600" />
          <span className="text-sm font-bold text-gray-900">Notifications</span>
          {unreadCount > 0 && (
            <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white bg-[#2F6BFF]">
              {unreadCount}
            </span>
          )}
        </div>
        <button onClick={onClose} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors cursor-pointer">
          <X size={14} />
        </button>
      </div>

      {/* Notification List */}
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center px-4 select-none">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <Bell size={20} className="text-gray-300" />
          </div>
          <div className="text-sm font-semibold text-gray-700 mb-1">No new notifications</div>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto divide-y divide-gray-50 scrollbar-none">
          {notifications.map(notif => (
            <div
              key={notif.id}
              // AI新增：安全注入单项通知项的点击路由事件，引导学生进入对应社团页面
              onClick={() => handleItemClick(notif.id)}
              className={`flex gap-3 px-4 py-3.5 hover:bg-blue-50/40 transition-all cursor-pointer relative group ${notif.unread ? "bg-blue-50/20" : ""}`}
            >
              <div className="relative shrink-0 mt-0.5 select-none">
                <span className="text-lg">{notif.emoji}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs leading-snug ${notif.unread ? "font-bold text-gray-900" : "font-medium text-gray-700"} group-hover:text-[#2F6BFF] transition-colors`}>
                  {notif.title}
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">{notif.desc}</p>
                <p className="text-[10px] text-gray-300 mt-1 select-none">{notif.time}</p>
              </div>
              {notif.unread && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-xs" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-gray-50/50 select-none">
        {unreadCount > 0 ? (
          <button
            onClick={handleMarkAll}
            className="flex items-center gap-1.5 text-xs font-bold text-[#2F6BFF] hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-0 outline-none"
          >
            <Check size={12} /> Mark all as read
          </button>
        ) : (
          <div className="text-[11px] text-gray-300 font-semibold flex items-center gap-1">
            <Check size={12} /> All caught up
          </div>
        )}
        
        <button 
          onClick={handleViewAll}
          className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors cursor-pointer ml-auto bg-transparent border-0 outline-none"
        >
          View All <ExternalLink size={11} />
        </button>
      </div>
    </div>
  );
}