import { useState, useCallback } from "react";
import { MapPin, Clock, Calendar, CheckCircle } from "lucide-react";
import { ClubEvent } from "../data/clubs";

const EVENT_TYPE_STYLES: Record<string, { bg: string; color: string }> = {
  Workshop: { bg: "#EEF3FF", color: "#2F6BFF" },
  Competition: { bg: "#FFF7ED", color: "#D97706" },
  Social: { bg: "#ECFDF5", color: "#059669" },
  Training: { bg: "#F3EEFF", color: "#7C3AED" },
  Seminar: { bg: "#ECFEFF", color: "#0891B2" },
  Performance: { bg: "#FFF1F2", color: "#E11D48" },
  Meetup: { bg: "#F8FAFC", color: "#64748B" },
};

interface EventCardProps {
  event: ClubEvent;
  clubName?: string;
  clubEmoji?: string;
  compact?: boolean;
  // 🛠️ AI增量新增：全兼容状态流接收管道，与最顶层 App.tsx 牢牢锁死对接
  clubId?: string;
  registeredEvents?: { eventId: string; clubId: string; registeredAt: string }[];
  onRegisterEvent?: (eventId: string, clubId: string) => void;
}

export function EventCard({ 
  event, clubName, clubEmoji, compact = false,
  clubId = "", registeredEvents = [], onRegisterEvent 
}: EventCardProps) {
  
  // 🛠️ AI新增：局部控制当前卡片表单弹窗的开关状态
  const [modalOpen, setModalOpen] = useState(false);

  const typeStyle = EVENT_TYPE_STYLES[event.type] ?? { bg: "#F8FAFC", color: "#64748B" };

  // 保留原汁原味的 React 日期格式化核心，绝不破坏原有计算
  const dateObj = new Date(event.date);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString("en-US", { month: "short" });
  const weekday = dateObj.toLocaleString("en-US", { weekday: "short" });
  const fullYear = dateObj.getFullYear();

  // 🛠️ AI新增：根据全局总线计算当前活动卡片是否已经被预约成功
  const isSlotted = registeredEvents.some(re => re.eventId === event.id);

  const handleCardClick = useCallback(() => {
    setModalOpen(true);
  }, []);

  const handleConfirmRegistration = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); // 严格阻断手势事件外溢，防止干扰到父级 Tab 切换
    if (onRegisterEvent) {
      onRegisterEvent(event.id, clubId || "mmu-organization");
    }
    setModalOpen(false);
  }, [event.id, clubId, onRegisterEvent]);

  // ==========================================
  // 情况 A：详情页底部的 Compact 迷你卡片列表
  // ==========================================
  if (compact) {
    return (
      <>
        <div 
          onClick={handleCardClick}
          className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 hover:bg-blue-50/20 active:bg-blue-50/40 transition-all cursor-pointer relative group"
        >
          {/* Date block */}
          <div className="w-10 shrink-0 text-center select-none">
            <div className="text-xs text-gray-400 uppercase leading-none">{month}</div>
            <div className="text-lg font-bold text-gray-900 leading-tight mt-0.5">{day}</div>
          </div>
          <div className="flex-1 min-w-0 pr-20">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className="text-xs font-semibold text-gray-900 group-hover:text-[#2F6BFF] transition-colors truncate">{event.title}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium shrink-0" style={{ background: typeStyle.bg, color: typeStyle.color }}>
                {event.type}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
              {clubEmoji && <span className="select-none">{clubEmoji}</span>}
              {clubName && <span className="truncate">{clubName}</span>}
              {!clubName && (
                <>
                  <Clock size={10} />
                  <span>{event.time}</span>
                  <span>·</span>
                  <MapPin size={10} />
                  <span className="truncate">{event.location}</span>
                </>
              )}
            </div>
          </div>

          {/* 🛠️ AI新增：Compact 状态下的右侧注册交互展现状态机 */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none">
            {isSlotted ? (
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-200/30 text-[10px] font-black tracking-tight flex items-center gap-0.5">
                ✓ Slotted
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2F6BFF] group-hover:bg-[#2F6BFF] group-hover:text-white transition-all text-[10px] font-bold tracking-tight">
                Register
              </span>
            )}
          </div>
        </div>

        {modalOpen && <RenderModalOverlay />}
      </>
    );
  }

  // ==========================================
  // 情况 B：Events 标签页下的全量标准卡片列表
  // ==========================================
  return (
    <>
      <div 
        onClick={handleCardClick}
        className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          {/* Date block */}
          <div className="w-14 shrink-0 flex flex-col items-center justify-center bg-gray-50 rounded-xl py-2 px-1 select-none">
            <div className="text-xs text-gray-400 uppercase tracking-wide">{weekday}</div>
            <div className="text-2xl font-bold text-gray-900 leading-none my-0.5">{day}</div>
            <div className="text-xs text-blue-600 font-medium">{month}</div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: typeStyle.bg, color: typeStyle.color }}>
                {event.type}
              </span>
            </div>
            <h4 className="text-sm font-semibold text-gray-900 mb-1 leading-snug group-hover:text-[#2F6BFF] transition-colors">{event.title}</h4>
            <p className="text-xs text-gray-500 mb-2 line-clamp-2">{event.description}</p>
            <div className="flex flex-col gap-0.5 select-none">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <Clock size={11} />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <MapPin size={11} />
                <span className="truncate">{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 🛠️ AI新增：标准模式下的右侧自适应按钮联动状态机 */}
        <div className="sm:text-right shrink-0 select-none self-end sm:self-center">
          {isSlotted ? (
            <div className="px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-200/40 flex items-center gap-1">
              <CheckCircle size={13} /> Slotted
            </div>
          ) : (
            <button className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#2F6BFF] group-hover:bg-blue-600 shadow-2xs cursor-pointer border-0 transition-colors">
              Apply Seat Now
            </button>
          )}
        </div>
      </div>

      {modalOpen && <RenderModalOverlay />}
    </>
  );

  // ==========================================
  // 🛠️ AI新增：通用高保真招新报名弹出画布 (Local Modal Layer)
  // ==========================================
  function RenderModalOverlay() {
    return (
      <div 
        className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 backdrop-blur-xs select-none"
        onClick={(e) => { e.stopPropagation(); setModalOpen(false); }}
      >
        <div 
          className="bg-white rounded-3xl w-84 sm:w-96 overflow-hidden shadow-2xl border border-gray-100 p-6 space-y-4 animate-[cardModalUp_200ms_ease-out]"
          onClick={(e) => e.stopPropagation()}
        >
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes cardModalUp {
              from { transform: translateY(12px); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
          `}} />

          {/* Header info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2F6BFF] flex items-center justify-center font-bold text-xl">
              {clubEmoji || "🎯"}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide truncate">{clubName || "MMU Organization"}</div>
              <h3 className="text-sm font-black text-gray-900 truncate mt-0.5">{event.title}</h3>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Core metadata */}
          <div className="space-y-2.5 bg-gray-50/60 p-3.5 rounded-2xl border border-gray-50">
            <div className="flex items-center gap-2.5 text-xs text-gray-600 font-medium">
              <Calendar size={13} className="text-gray-400" />
              <span>Date: <strong className="text-gray-800">{event.date} ({weekday})</strong></span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-gray-600 font-medium">
              <Clock size={13} className="text-gray-400" />
              <span>Time: <strong className="text-gray-800">{event.time}</strong></span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-gray-600 font-medium">
              <MapPin size={13} className="text-gray-400" />
              <span>Location: <strong className="text-gray-800 truncate">{event.location || "Cyberjaya Hub"}</strong></span>
            </div>
          </div>

          {/* Description desc */}
          <div className="text-[11px] text-gray-400 leading-normal font-medium px-1">
            {event.description || "Join this active organization campaign to level up your credentials and expand your campus network!"}
          </div>

          {/* Actions button strip */}
          <div className="flex items-center gap-2 pt-2">
            <button 
              onClick={(e) => { e.stopPropagation(); setModalOpen(false); }} 
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer bg-transparent border-0"
            >
              Cancel
            </button>
            
            {isSlotted ? (
              <div className="flex-[1.5] py-2.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200/30 flex items-center justify-center gap-1">
                <CheckCircle size={13} /> You are Slotted
              </div>
            ) : (
              <button 
                onClick={handleConfirmRegistration} 
                className="flex-[1.5] py-2.5 rounded-xl text-xs font-bold text-white bg-[#2F6BFF] hover:bg-blue-600 transition-colors shadow-xs cursor-pointer border-0"
              >
                Confirm Registration
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}