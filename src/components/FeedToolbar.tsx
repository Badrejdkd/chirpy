import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sortMode: SortMode;
  onSortModeChange: (mode: SortMode) => void;
}

const SORT_OPTIONS: Array<{ mode: SortMode; label: string }> = [
  { mode: "recent", label: "Récents" },
  { mode: "popular", label: "Populaires" },
];

// Aucun état ici : la barre affiche ce qu'elle reçoit et prévient App des changements.
export function FeedToolbar({ query, onQueryChange, sortMode, onSortModeChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">
        Rechercher dans le fil
      </label>
      <input
        id="feed-search"
        type="search"
        className="feed-toolbar__search"
        placeholder="Rechercher dans le fil"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <div className="segmented" role="group" aria-label="Trier le fil">
        {SORT_OPTIONS.map(({ mode, label }) => (
          <button
            key={mode}
            type="button"
            className="segmented__btn"
            aria-pressed={sortMode === mode}
            onClick={() => onSortModeChange(mode)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
