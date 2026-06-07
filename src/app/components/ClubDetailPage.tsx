import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Users, Star, Calendar, Mail, Instagram, Linkedin, Github, Twitter, CheckCircle2, Clock, MapPin, Share2, Bookmark, ExternalLink, Twitch } from "lucide-react";
import { type Club, CATEGORIES, CLUBS, MEMBERSHIP_META } from "../data/clubs";
import { Button } from "./ui/button";
import { EventCard } from "./EventCard";
import { ClubCard } from "./ClubCard";
import { JoinModal } from "./JoinModal";

type Tab = "about" | "events" | "members";

interface ClubDetailPageProps {
  club: Club;
  isJoined: boolean;
  isPending: boolean;
  joinedClubs: Set<string>;
  pendingClubs: Set<string>;
  onJoin: (clubId: string, type: "joined" | "pending") => void;
  onBack: () => void;
  onViewDetails: (clubId: string) => void;
  onJoinClub: (clubId: string) => void;
  // 🛠️ AI增量新增：在 Props 接口上开通类型绿卡，与 App.tsx 彻底对齐
  registeredEvents?: { eventId: string; clubId: string; registeredAt: string }[];
  onRegisterEvent?: (eventId: string, clubId: string) => void;
}

const PLATFORM_MAP = {
  instagram: { icon: <Instagram size={16} />, color: "text-[#E11D48] bg-[#E11D48]/10 border-[#E11D48]/20" },
  linkedin: { icon: <Linkedin size={16} />, color: "text-[#0A66C2] bg-[#0A66C2]/10 border-[#0A66C2]/20" },
  github: { icon: <Github size={16} />, color: "text-[#1F2937] bg-[#1F2937]/10 border-[#1F2937]/20" },
  twitter: { icon: <Twitter size={16} />, color: "text-[#1D9BF0] bg-[#1D9BF0]/10 border-[#1D9BF0]/20" },
  twitch: { icon: <Twitch size={16} />, color: "text-[#9147FF] bg-[#9147FF]/10 border-[#9147FF]/20" },
} as const;

export function ClubDetailPage({ 
  club, isJoined, isPending, joinedClubs, pendingClubs, 
  onJoin, onBack, onViewDetails, onJoinClub,
  registeredEvents = [], onRegisterEvent // 🛠️ AI增量接取
}: ClubDetailPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>("about");
  const [bookmarked, setBookmarked] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  const category = useMemo(() => CATEGORIES.find(c => c.name === club.category), [club.category]);
  const membershipMeta = useMemo(() => MEMBERSHIP_META[club.membershipType], [club.membershipType]);
  
  const similarClubs = useMemo(() => {
    return CLUBS.filter(c => c.id !== club.id && c.category === club.category).slice(0, 3);
  }, [club.id, club.category]);

  const joinButtonConfig = useMemo(() => {
    if (isJoined) {
      return { 
        label: "✓ Active Member", 
        disabled: true, 
        className: "bg-emerald-50 text-emerald-600 border border-emerald-200" 
      };
    }
    if (isPending) {
      return { 
        label: "⏳ Pending Committee Review", 
        disabled: true, 
        className: "bg-amber-50 text-amber-700 border border-amber-200" 
      };
    }
    if (!club.applicationOpen) {
      return { 
        label: "Applications Closed", 
        disabled: true, 
        className: "bg-gray-100 text-gray-400 border border-transparent" 
      };
    }
    return { 
      label: membershipMeta.buttonLabel, 
      disabled: false, 
      className: "bg-gradient-to-r from-[#2F6BFF] to-[#7C3AED] text-white hover:opacity-95 shadow-md hover:shadow-lg active:scale-98" 
    };
  }, [isJoined, isPending, club.applicationOpen, membershipMeta]);

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    if (window.scrollY > 200) {
      requestAnimationFrame(() => {
        mainContentRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, []);

  const handleJoinSuccess = useCallback((clubId: string, type: "joined" | "pending") => {
    onJoin(clubId, type);
    setShowJoinModal(false);
  }, [onJoin]);

  const handleSimilarClubJoin = useCallback((targetClubId: string) => {
    const target = CLUBS.find(c => c.id === targetClubId);
    if (!target) return;
    if (target.membershipType === "open" && target.applicationOpen) {
      onJoinClub(targetClubId);
    } else {
      onViewDetails(targetClubId);
    }
  }, [onJoinClub, onViewDetails]);

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      {/* Hero Banner */}
      <div className="relative h-52 md:h-72 overflow-hidden select-none">
        <img src={club.bannerImage} alt={club.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/80" />

        <button
          onClick={onBack}
          className="absolute top-4 left-4 flex items-center gap-2 text-white bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-black/50 transition-all cursor-pointer border-0"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setBookmarked(prev => !prev)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer border-0 ${bookmarked ? "bg-amber-400 text-amber-950 shadow-md" : "bg-black/30 text-white hover:bg-black/50"}`}
          >
            <Bookmark size={15} fill={bookmarked ? "currentColor" : "none"} />
          </button>
          <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all cursor-pointer border-0">
            <Share2 size={15} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-4 md:px-8 pb-5 md:pb-6">
          <div className="flex items-end gap-4 max-w-5xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-xl border-2 border-white shrink-0">
              {club.logoEmoji}
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-xs" style={{ background: category?.bg, color: category?.color }}>
                  {category?.emoji} {club.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-xs" style={{ background: membershipMeta.bg, color: membershipMeta.color }}>
                  {membershipMeta.badge} {membershipMeta.label}
                </span>
                {club.isTrending && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-linear-to-r from-orange-500 to-red-500 text-white shadow-xs">🔥 Trending</span>
                )}
              </div>
              <h1 className="text-xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-md truncate">{club.name}</h1>
              <div className="flex items-center gap-3 text-white/90 text-xs mt-1.5">
                <span className="flex items-center gap-1"><Users size={12} />{club.memberCount.toLocaleString()} students</span>
                <span className="flex items-center gap-1"><Star size={12} className="text-amber-400 fill-amber-400" />{club.rating}</span>
                <span className="opacity-75">Founded {club.foundedYear}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Tab + Join Bar */}
      <div ref={mainContentRef} className="bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs sticky top-0 z-30 scroll-mt-4">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {(["about", "events", "members"] as Tab[]).map(tab => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all capitalize cursor-pointer border-0 ${activeTab === tab ? "text-[#2F6BFF] bg-blue-50" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"}`}
              >
                {tab}
                {tab === "events" && <span className="ml-1 opacity-60">({club.events.length})</span>}
              </button>
            ))}
          </div>

          <button
            onClick={() => !joinButtonConfig.disabled && setShowJoinModal(true)}
            disabled={joinButtonConfig.disabled}
            className={`rounded-xl px-5 text-xs h-9 font-bold transition-all shrink-0 cursor-pointer border-0 ${joinButtonConfig.className}`}
          >
            {joinButtonConfig.label}
          </button>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Block */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === "about" && (
              <>
                {/* About Panel */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                  <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider text-gray-400">About the Club</h2>
                  <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{club.longDescription}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {club.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#2F6BFF] transition-colors cursor-default">#{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Membership Rules */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                  <h2 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider text-gray-400">Membership Onboarding</h2>
                  <div className="flex items-center gap-3.5 p-4 rounded-xl mb-4" style={{ background: membershipMeta.bg }}>
                    <span className="text-2xl select-none">{membershipMeta.badge}</span>
                    <div className="flex-1">
                      <div className="text-sm font-bold" style={{ color: membershipMeta.color }}>{membershipMeta.label}</div>
                      <div className="text-xs text-gray-600/80 mt-0.5 leading-normal">
                        {club.membershipType === "open" && "Open structure — Instantly approved upon submittal. Welcome to the workspace!"}
                        {club.membershipType === "application" && "Selective screening — Managed by committee board. Expect feedback loop within 3–5 days."}
                        {club.membershipType === "paid" && `Financial commitment — Requires standard tier fee of ${club.membershipFee ?? "RM20/semester"} for ledger ledger bookkeeping.`}
                      </div>
                    </div>
                  </div>
                  
                  {!isJoined && !isPending && club.applicationOpen && (
                    <button
                      onClick={() => setShowJoinModal(true)}
                      className="w-full py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#2F6BFF] to-[#7C3AED] hover:opacity-95 shadow-xs cursor-pointer transition-all text-center border-0"
                    >
                      Process Onboarding Form
                    </button>
                  )}
                </div>

                {/* Benefits */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                  <h2 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider text-gray-400">Exclusive Privileges</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {club.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2.5 p-1">
                        <CheckCircle2 size={15} className="text-[#2F6BFF] shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-700 font-medium leading-relaxed">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Events Preview */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-gray-400">Upcoming Activities</h2>
                    <button onClick={() => handleTabChange("events")} className="text-xs font-bold text-[#2F6BFF] hover:underline cursor-pointer border-0 bg-transparent">
                      See Schedule ({club.events.length})
                    </button>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {club.events.slice(0, 3).map(event => (
                      // 🛠️ AI增量新增：把全局活动状态总线和注册拦截器往下投递
                      <EventCard 
                        key={event.id} 
                        event={event} 
                        clubId={club.id}
                        clubName={club.name}
                        clubEmoji={club.logoEmoji}
                        registeredEvents={registeredEvents}
                        onRegisterEvent={onRegisterEvent}
                        compact 
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === "events" && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">All Slated Events ({club.events.length})</h2>
                {club.events.map(event => (
                  // 🛠️ AI增量新增：大列表同步进行全兼容数据总线投递
                  <EventCard 
                    key={event.id} 
                    event={event} 
                    clubId={club.id}
                    clubName={club.name}
                    clubEmoji={club.logoEmoji}
                    registeredEvents={registeredEvents}
                    onRegisterEvent={onRegisterEvent}
                  />
                ))}
              </div>
            )}

            {activeTab === "members" && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                <h2 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider text-gray-400">Executive Committee</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { role: "President", name: "Izzat Haziq", emoji: "👑" },
                    { role: "Vice President", name: "Priya Nair", emoji: "⚡" },
                    { role: "Secretary", name: "Jun Wei", emoji: "📋" },
                    { role: "Treasurer", name: "Alya Rahman", emoji: "💰" },
                    { role: "Advisor", name: club.advisor, emoji: "🎓" },
                  ].map(member => (
                    <div key={member.role} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100/50">
                      <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-lg border border-gray-100 shrink-0 select-none">
                        {member.emoji}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gray-900 truncate">{member.name}</div>
                        <div className="text-[10px] font-semibold text-gray-400 mt-0.5">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Block */}
          <div className="space-y-5">
            {/* Quick Specs */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Operations Meta</h3>
              <div className="space-y-4">
                {[
                  { icon: <Clock size={13} />, label: "Meeting Schedule", value: club.meetingSchedule },
                  { icon: <Users size={13} />, label: "Current Volume", value: `${club.memberCount.toLocaleString()} Actives` },
                  { icon: <Calendar size={13} />, label: "Charter Year", value: `Established ${club.foundedYear}` },
                  { icon: <MapPin size={13} />, label: "Gateway Status", value: club.applicationOpen ? "🟢 Recruiting Cycle Open" : "🔴 Applications Suspended" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0 bg-[#EEF3FF] text-[#2F6BFF]">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-400 font-semibold">{item.label}</div>
                      <div className="text-xs font-bold text-gray-800 leading-tight mt-0.5">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Communication Gateways */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Contact Directories</h3>
              <a
                href={`mailto:${club.contactEmail}`}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-all group mb-3 decoration-none"
              >
                <Mail size={15} className="text-gray-400 group-hover:text-[#2F6BFF]" />
                <span className="text-xs text-gray-600 group-hover:text-[#2F6BFF] font-medium truncate">{club.contactEmail}</span>
              </a>
              <div className="space-y-2">
                {club.socialLinks.map(link => {
                  const platformKey = link.platform.toLowerCase() as keyof typeof PLATFORM_MAP;
                  const config = PLATFORM_MAP[platformKey] ?? { icon: <ExternalLink size={15} />, color: "text-gray-500 bg-gray-50" };
                  return (
                    <a
                      key={link.platform}
                      href="#social-link"
                      onClick={e => e.preventDefault()}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100/80 transition-all border border-transparent group decoration-none"
                    >
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center border ${config.color}`}>{config.icon}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gray-700">{link.platform}</div>
                        <div className="text-[10px] text-gray-400 font-medium">{link.handle}</div>
                      </div>
                      <ExternalLink size={12} className="ml-auto text-gray-300 group-hover:text-gray-400" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Similar Area */}
        {similarClubs.length > 0 && (
          <div className="mt-12 border-t border-gray-100 pt-8">
            <h2 className="text-base font-bold text-gray-900 mb-5">Similar Clubs in {club.category} Group</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {similarClubs.map(c => (
                <ClubCard
                  key={c.id}
                  club={c}
                  isJoined={joinedClubs.has(c.id)}
                  onViewDetails={onViewDetails}
                  onJoin={handleSimilarClubJoin}
                  compact
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Onboarding Render Trigger */}
      {showJoinModal && (
        <JoinModal
          club={club}
          onClose={() => setShowJoinModal(false)}
          onSuccess={handleJoinSuccess}
        />
      )}
    </div>
  );
}