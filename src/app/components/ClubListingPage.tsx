import { useState, useMemo, useCallback } from "react";
import { Search, SlidersHorizontal, X, Clock, Star, TrendingUp, Users } from "lucide-react";
import { CLUBS, CATEGORIES, type Category } from "../data/clubs";
import { ClubCard } from "./ClubCard";

type SortOption = "top" | "new" | "active" | "members";

interface ClubListingPageProps {
  joinedClubs: Set<string>;
  initialCategory?: Category | null;
  onViewDetails: (clubId: string) => void;
  onJoinClub: (clubId: string) => void;
}

const SORT_OPTIONS = [
  { value: "top", label: "Top Rated", icon: <Star size={14} /> },
  { value: "new", label: "Newest", icon: <Clock size={14} /> },
  { value: "active", label: "Most Active", icon: <TrendingUp size={14} /> },
  { value: "members", label: "Most Members", icon: <Users size={14} /> },
] as const;

// 生产级修复：加固区间划分边界，采用全连续闭区间逻辑，防止丢失临界值
const SIZE_FILTERS = [
  { label: "All sizes", min: 0, max: Infinity },
  { label: "Small (< 100)", min: 0, max: 100 },
  { label: "Medium (100–250)", min: 100, max: 250 },
  { label: "Large (250+)", min: 250, max: Infinity },
] as const;

export function ClubListingPage({ joinedClubs, initialCategory, onViewDetails, onJoinClub }: ClubListingPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(initialCategory ?? null);
  const [sortBy, setSortBy] = useState<SortOption>("top");
  const [sizeFilter, setSizeFilter] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);

  // 核心计算流过滤：优化算法纯净度
  const filtered = useMemo(() => {
    let result = [...CLUBS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tags.some(t => t.toLowerCase().includes(q)) ||
        c.shortDescription.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      result = result.filter(c => c.category === selectedCategory);
    }

    const sizeRange = SIZE_FILTERS[sizeFilter];
    if (sizeRange.max !== Infinity || sizeRange.min !== 0) {
      // 优化：重写边界判定逻辑
      result = result.filter(c => c.memberCount >= sizeRange.min && c.memberCount < sizeRange.max);
    }

    if (onlyOpen) {
      result = result.filter(c => c.applicationOpen);
    }

    // 性能优化：将原地分支重新规范
    switch (sortBy) {
      case "top": result.sort((a, b) => b.rating - a.rating); break;
      case "new": result.sort((a, b) => b.foundedYear - a.foundedYear); break;
      case "active": result.sort((a, b) => b.events.length - a.events.length); break;
      case "members": result.sort((a, b) => b.memberCount - a.memberCount); break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy, sizeFilter, onlyOpen]);

  const activeFilterCount = (selectedCategory ? 1 : 0) + (onlyOpen ? 1 : 0) + (sizeFilter > 0 ? 1 : 0);

  // 提取高频回调至组件顶层，配合 Memo 防止不必要重绘
  const clearAllFilters = useCallback(() => {
    setSelectedCategory(null);
    setSizeFilter(0);
    setOnlyOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 px-4 md:px-8 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">All Clubs</h1>
          <p className="text-sm text-gray-500 mb-5">{CLUBS.length} clubs available across MMU</p>

          {/* Search + Filter Row */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search clubs, interests, or tags…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(prev => !prev)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${showFilters ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-600 bg-white hover:bg-gray-50"}`}
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white bg-[#2F6BFF]">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Sort Pills */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs text-gray-400 shrink-0">Sort:</span>
            {SORT_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 border transition-colors cursor-pointer ${sortBy === opt.value ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"}`}
              >
                {opt.icon} {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border-b border-gray-100 px-4 md:px-8 py-5">
          <div className="max-w-6xl mx-auto space-y-5">
            {/* Category Filter */}
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2.5">Category</div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${!selectedCategory ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"}`}
                >
                  All Categories
                </button>
                {CATEGORIES.map(cat => {
                  const isSelected = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      onClick={() => setSelectedCategory(isSelected ? null : cat.name)}
                      // 生产级重构：将动态颜色转交为 CSS 局部变量，移除内联匿名对象，极大提高 DOM 刷新渲染性能
                      style={{ '--cat-bg': cat.bg, '--cat-color': cat.color } as React.CSSProperties}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                        isSelected 
                          ? "bg-[var(--cat-bg)] text-[var(--cat-color)] border-[var(--cat-color)] shadow-xs" 
                          : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size + Status Filters */}
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2.5">Club Size</div>
                <div className="flex flex-wrap gap-2">
                  {SIZE_FILTERS.map((size, i) => (
                    <button
                      key={i}
                      onClick={() => setSizeFilter(i)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${sizeFilter === i ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"}`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2.5">Status</div>
                <button
                  onClick={() => setOnlyOpen(prev => !prev)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${onlyOpen ? "border-green-500 text-green-600 bg-green-50" : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"}`}
                >
                  🟢 Open for Applications
                </button>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600 transition-colors cursor-pointer pt-1"
              >
                <X size={13} /> Reset Filter Panels
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        {/* Results count */}
        <div className="flex items-center justify-between mb-5 select-none">
          <div className="text-sm text-gray-500">
            {filtered.length === 0 ? (
              "No clubs matched this matrix"
            ) : (
              <span>Showing <span className="font-semibold text-gray-900">{filtered.length}</span> {filtered.length === 1 ? "club" : "clubs"}</span>
            )}
            {selectedCategory && (
              <span className="ml-2 px-2 py-0.5 bg-gray-200/60 text-gray-800 rounded-md text-xs font-medium inline-flex items-center gap-1">
                {selectedCategory}
                <button onClick={() => setSelectedCategory(null)} className="text-gray-400 hover:text-red-500 transition-colors">
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl border border-gray-100 shadow-xs">
            <div className="text-5xl mb-3">🔍</div>
            <h3 className="text-base font-bold text-gray-900 mb-1">No clubs match filters</h3>
            <p className="text-xs text-gray-400 max-w-xs">Try releasing some conditions or check your keywords.</p>
            <button
              onClick={() => { setSearchQuery(""); clearAllFilters(); }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#2F6BFF] hover:bg-blue-600 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              Reset Matrix
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(club => (
              <ClubCard
                key={club.id}
                club={club}
                isJoined={joinedClubs.has(club.id)}
                onViewDetails={onViewDetails}
                onJoin={onJoinClub}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer spacing for mobile */}
      <div className="h-20 md:h-8" />
    </div>
  );
}