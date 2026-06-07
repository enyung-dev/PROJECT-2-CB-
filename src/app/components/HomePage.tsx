import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Search, ArrowRight, Sparkles, Users, TrendingUp, ChevronRight, Star, Zap, X } from "lucide-react";
import { Button } from "./ui/button";
import { ClubCard } from "./ClubCard";
import { CLUBS, CATEGORIES, FEATURED_CLUBS, TRENDING_CLUBS, type Category } from "../data/clubs";

type Page = "home" | "listing" | "detail" | "dashboard";

// 🛠️ 生产级修复：严格纠正此处接口类型的语法错误，将 = 修正为 :
interface HomePageProps {
  joinedClubs: Set<string>;
  onViewDetails: (clubId: string) => void;
  onJoinClub: (clubId: string) => void;
  onNavigate: (page: Page, category?: Category) => void;
}

const STATS = [
  { value: "50+", label: "Active Clubs", icon: "🏆" },
  { value: "3,200+", label: "Student Members", icon: "👥" },
  { value: "120+", label: "Events This Semester", icon: "🗓️" },
  { value: "6", label: "Club Categories", icon: "✨" },
] as const;

const CATEGORY_KEYWORDS: Record<string, Category> = {
  technology: "Tech", tech: "Tech", coding: "Tech", programming: "Tech",
  robotics: "Tech", ai: "Tech", software: "Tech", developer: "Tech", computer: "Tech",
  sports: "Sports", basketball: "Sports", football: "Sports", badminton: "Sports",
  esports: "Sports", gaming: "Sports", game: "Sports", fitness: "Sports", athletics: "Sports",
  arts: "Arts", photography: "Arts", music: "Arts", design: "Arts", drama: "Arts",
  theatre: "Arts", film: "Arts", creative: "Arts", art: "Arts",
  business: "Business", entrepreneurship: "Business", marketing: "Business",
  finance: "Business", investment: "Business", startup: "Business", econ: "Business",
  culture: "Culture", cultural: "Culture", dance: "Culture", heritage: "Culture",
  language: "Culture", debate: "Culture", diversity: "Culture",
  volunteer: "Volunteer", community: "Volunteer", welfare: "Volunteer",
  environment: "Volunteer", green: "Volunteer", social: "Volunteer",
} as const;

function getSearchResults(query: string) {
  if (!query.trim()) return { clubs: [], matchedCategory: null as Category | null };
  const q = query.toLowerCase().trim();
  const matchedCategory = CATEGORY_KEYWORDS[q] ?? null;

  const clubs = CLUBS.filter(c => {
    if (matchedCategory) return c.category === matchedCategory;
    return (
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q)) ||
      c.shortDescription.toLowerCase().includes(q)
    );
  });

  return { clubs, matchedCategory };
}

export function HomePage({ joinedClubs, onViewDetails, onJoinClub, onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [committedSearch, setCommittedSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const { clubs: suggestedClubs, matchedCategory: suggestCategory } = useMemo(() => getSearchResults(searchQuery), [searchQuery]);
  const { clubs: searchResults, matchedCategory } = useMemo(() => getSearchResults(committedSearch), [committedSearch]);

  const handleSearch = useCallback((query: string) => {
    if (!query.trim()) return;
    setCommittedSearch(query);
    setDropdownOpen(false);
    
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch(searchQuery);
    if (e.key === "Escape") {
      setSearchQuery("");
      setDropdownOpen(false);
    }
  }, [searchQuery, handleSearch]);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setCommittedSearch("");
    setDropdownOpen(false);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      {/* Hero Section */}
      <section className="relative overflow-visible px-4 md:px-8 py-16 md:py-24 bg-gradient-to-br from-[#0F1A3E] via-[#1B2B6B] to-[#2F6BFF]">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2 bg-[radial-gradient(circle,_#7C3AED,_transparent)]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 translate-y-1/3 -translate-x-1/3 bg-[radial-gradient(circle,_#2F6BFF,_transparent)]" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Pill label */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 text-blue-200 bg-white/10 border border-white/15">
            <Sparkles size={12} className="text-yellow-400" />
            Semester 2026 / 2 — Now Recruiting!
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Discover Your Community<br />
            <span className="bg-gradient-to-r from-[#93C5FD] to-[#C4B5FD] bg-clip-text text-transparent">
              at MMU
            </span>
          </h1>

          <p className="text-blue-200 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Explore clubs, connect with people, and grow your university life
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-6 z-20" ref={searchRef}>
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search clubs, interests, or categories…"
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setDropdownOpen(true); }}
              onFocus={() => setDropdownOpen(true)}
              onKeyDown={handleKeyDown}
              className="w-full pl-12 pr-24 py-3.5 rounded-2xl text-gray-900 text-sm outline-none shadow-xl placeholder:text-gray-400 bg-white border border-transparent focus:border-blue-400/50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <button onClick={clearSearch} className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
                  <X size={14} />
                </button>
              )}
              <button
                onClick={() => handleSearch(searchQuery)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-colors bg-[#2F6BFF] hover:bg-blue-600"
              >
                Search
              </button>
            </div>

            {/* Dropdown Suggestions */}
            {dropdownOpen && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-30">
                {suggestedClubs.length > 0 ? (
                  <>
                    {suggestCategory && (
                      <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 text-left">
                        <span className="text-xs text-gray-500">Showing clubs in </span>
                        <span className="text-xs font-semibold text-gray-700">{suggestCategory}</span>
                      </div>
                    )}
                    {suggestedClubs.slice(0, 6).map(club => (
                      <button
                        key={club.id}
                        onClick={() => {
                          setDropdownOpen(false);
                          setSearchQuery("");
                          onViewDetails(club.id);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left border-b border-gray-50 last:border-0 cursor-pointer"
                      >
                        <span className="text-xl shrink-0 select-none">{club.logoEmoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-900 truncate">{club.name}</div>
                          <div className="text-xs text-gray-400">{club.category} • {club.memberCount.toLocaleString()} members</div>
                        </div>
                        <span className="text-xs text-[#2F6BFF] font-medium shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">View →</span>
                      </button>
                    ))}
                    <button
                      onClick={() => handleSearch(searchQuery)}
                      className="w-full px-4 py-3 text-xs font-medium text-center hover:bg-gray-50 transition-colors text-[#2F6BFF] border-t border-gray-50 cursor-pointer"
                    >
                      See all results for "{searchQuery}" →
                    </button>
                  </>
                ) : (
                  <div className="px-4 py-5 text-center">
                    <div className="text-2xl mb-1">🔍</div>
                    <p className="text-sm font-semibold text-gray-700">No clubs found for "{searchQuery}"</p>
                    <p className="text-xs text-gray-400 mt-1">Try a different keyword or browse categories below.</p>
                    <button
                      onClick={() => { clearSearch(); onNavigate("listing"); }}
                      className="mt-3 text-xs font-medium px-4 py-2 rounded-xl text-white bg-[#2F6BFF] hover:bg-blue-600 transition-colors cursor-pointer"
                    >
                      Browse Categories
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Hero Buttons */}
          <div className="flex items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-xl px-6 font-semibold text-white shadow-lg bg-gradient-to-r from-[#2F6BFF] to-[#7C3AED] hover:opacity-95 transition-opacity cursor-pointer"
              onClick={() => onNavigate("listing")}
            >
              Join a Club <ArrowRight size={16} />
            </Button>
            <button
              onClick={() => onNavigate("dashboard")}
              className="inline-flex items-center px-6 h-11 rounded-xl text-sm font-semibold border transition-all cursor-pointer bg-[#2F6BFF]/10 border-[#2F6BFF] text-[#2F6BFF] hover:bg-[#2F6BFF] hover:text-white hover:shadow-[0_8px_24px_rgba(47,107,255,0.2)] active:scale-98"
            >
              My Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="flex items-center gap-3 justify-center md:justify-start select-none">
              <span className="text-xl">{stat.icon}</span>
              <div>
                <div className="text-base font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-14 space-y-14">

        {/* Search Results Section */}
        {committedSearch && (
          <section ref={resultsRef} className="scroll-mt-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Search results for "{committedSearch}"
                  {matchedCategory && <span className="text-[#2F6BFF]"> — {matchedCategory}</span>}
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {searchResults.length > 0 ? `${searchResults.length} club${searchResults.length !== 1 ? "s" : ""} found` : "No clubs matched this search"}
                </p>
              </div>
              <button onClick={clearSearch} className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 transition-colors cursor-pointer">
                <X size={14} /> Clear
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {searchResults.map(club => (
                  <ClubCard
                    key={club.id}
                    club={club}
                    isJoined={joinedClubs.has(club.id)}
                    onViewDetails={onViewDetails}
                    onJoin={onJoinClub}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-gray-100 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No clubs found</h3>
                <p className="text-sm text-gray-500 mb-5 max-w-sm">
                  No clubs matched "{committedSearch}". Try another keyword or browse by category.
                </p>
                <Button
                  className="text-white rounded-xl font-semibold bg-[#2F6BFF] hover:bg-blue-600 transition-colors"
                  onClick={() => { clearSearch(); onNavigate("listing"); }}
                >
                  Browse Categories
                </Button>
              </div>
            )}
          </section>
        )}

        {/* Categories Grid */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Browse by Category</h2>
            <p className="text-sm text-gray-500 mt-0.5">Find your passion area</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat.name}
                onClick={() => onNavigate("listing", cat.name)}
                style={{ '--cat-bg': cat.bg, '--cat-color': cat.color } as React.CSSProperties}
                className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 bg-white hover:shadow-md hover:bg-[var(--cat-bg)] transition-all duration-200 text-center cursor-pointer"
              >
                <span className="text-3xl select-none group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="text-sm font-semibold text-gray-900">{cat.name}</span>
                <span className="text-xs text-gray-400 leading-tight">{cat.description}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Clubs */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Featured Clubs</h2>
              <p className="text-sm text-gray-500 mt-0.5">Hand-picked by the MMU Clubs team</p>
            </div>
            <button
              onClick={() => onNavigate("listing")}
              className="flex items-center gap-1 text-sm font-medium text-[#2F6BFF] hover:underline cursor-pointer"
            >
              View all <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_CLUBS.map(club => (
              <ClubCard
                key={club.id}
                club={club}
                isJoined={joinedClubs.has(club.id)}
                onViewDetails={onViewDetails}
                onJoin={onJoinClub}
              />
            ))}
          </div>
        </section>

        {/* Trending Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-orange-600 bg-orange-100 select-none">
                <TrendingUp size={14} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Trending This Week</h2>
                <p className="text-sm text-gray-500">Clubs everyone's talking about</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("listing")}
              className="flex items-center gap-1 text-sm font-medium text-[#2F6BFF] hover:underline cursor-pointer"
            >
              See more <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRENDING_CLUBS.map((club, i) => (
              <button
                key={club.id}
                onClick={() => onViewDetails(club.id)}
                className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all text-left cursor-pointer"
              >
                <div className="text-3xl font-black text-gray-100 w-8 shrink-0 select-none group-hover:text-blue-100 transition-colors">
                  {i + 1}
                </div>
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-gray-50">
                  <img src={club.image} alt={club.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-gray-900 truncate mb-0.5">{club.name}</div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Users size={11} />{club.memberCount}</span>
                    <span className="flex items-center gap-1"><Star size={11} className="text-yellow-400 fill-yellow-400" />{club.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{club.shortDescription}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-400 transition-colors shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section>
          <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-white bg-gradient-to-r from-[#0F1A3E] via-[#2F6BFF] to-[#7C3AED]">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 -translate-y-1/2 translate-x-1/4 bg-[radial-gradient(circle,_#ffffff,_transparent)]" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4 select-none">
                <Zap size={20} className="text-yellow-400" />
                <span className="text-sm font-semibold text-yellow-400">New clubs open for recruitment!</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to find your tribe?</h2>
              <p className="text-blue-200 mb-6 max-w-xl">
                Over 50 clubs are actively looking for new members. Browse all clubs, filter by interest, and find your perfect match.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-white font-bold rounded-xl hover:bg-blue-50 shadow-lg text-[#2F6BFF] cursor-pointer"
                  onClick={() => onNavigate("listing")}
                >
                  Browse All Clubs <ArrowRight size={16} />
                </Button>
                <button
                  onClick={() => onNavigate("dashboard")}
                  className="inline-flex items-center px-6 h-11 rounded-xl text-sm font-semibold border transition-all cursor-pointer bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  View My Dashboard
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Footer spacing for mobile bottom nav */}
      <div className="h-20 md:h-8" />
    </div>
  );
}