import { Users, Star, ArrowRight, TrendingUp } from "lucide-react";
import { Club, CATEGORIES, MEMBERSHIP_META } from "../data/clubs";
import { Button } from "./ui/button";

interface ClubCardProps {
  club: Club;
  isJoined: boolean;
  onViewDetails: (clubId: string) => void;
  onJoin?: (clubId: string) => void;
  compact?: boolean;
}

export function ClubCard({ club, isJoined, onViewDetails, onJoin, compact = false }: ClubCardProps) {
  const category = CATEGORIES.find(c => c.name === club.category);
  const membershipMeta = MEMBERSHIP_META[club.membershipType];

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
      onClick={() => onViewDetails(club.id)}
    >
      {/* Cover Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={club.image}
          alt={club.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {club.isTrending && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-500 text-white shadow">
              <TrendingUp size={10} /> Trending
            </span>
          )}
          {!club.applicationOpen && (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-700/80 text-white">
              Closed
            </span>
          )}
        </div>

        {/* Category + Membership Badges */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
          <span
            className="px-2 py-0.5 rounded-full text-xs font-semibold shadow"
            style={{ background: category?.bg, color: category?.color }}
          >
            {category?.emoji} {club.category}
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-semibold shadow"
            style={{ background: "rgba(255,255,255,0.92)", color: membershipMeta.color }}
          >
            {membershipMeta.badge}
          </span>
        </div>

        {/* Club Logo */}
        <div className="absolute -bottom-5 left-4 w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md bg-white border-2 border-white">
          {club.logoEmoji}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-4 pb-4 pt-8">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-gray-900 leading-tight">{club.name}</h3>
          <div className="flex items-center gap-0.5 shrink-0">
            <Star size={11} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-gray-500">{club.rating}</span>
          </div>
        </div>

        {!compact && (
          <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2 flex-1">
            {club.shortDescription}
          </p>
        )}

        <div className="flex items-center gap-3 text-xs text-gray-400 mt-auto mb-3">
          <span className="flex items-center gap-1">
            <Users size={12} />
            {club.memberCount.toLocaleString()} members
          </span>
          <span>•</span>
          <span>Est. {club.foundedYear}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="flex-1 h-8 rounded-xl text-xs font-semibold"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(club.id);
            }}
            style={{ background: "#2F6BFF" }}
          >
            View Details <ArrowRight size={12} />
          </Button>
          {onJoin && (
            <Button
              size="sm"
              variant="outline"
              className={`h-8 px-3 rounded-xl text-xs font-semibold border transition-colors ${isJoined ? "border-green-500 text-green-600 bg-green-50" : "border-gray-200 hover:border-blue-300"}`}
              onClick={(e) => {
                e.stopPropagation();
                if (!isJoined && club.applicationOpen) onJoin(club.id);
              }}
              disabled={!club.applicationOpen && !isJoined}
            >
              {isJoined ? "✓ Joined" : club.applicationOpen ? "+ Join" : "Closed"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
