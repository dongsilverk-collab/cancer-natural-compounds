"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SearchResult } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  defaultValue?: string;
  size?: "default" | "large";
  className?: string;
  autoFocus?: boolean;
}

export function SearchBar({
  defaultValue = "",
  size = "default",
  className,
  autoFocus,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length === 0) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=6`);
      const data = await res.json();
      setSuggestions(data.results || []);
    } catch {
      setSuggestions([]);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    setSelectedIndex(-1);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(value), 300);
  };

  const navigate = (result?: SearchResult) => {
    setShowSuggestions(false);
    if (result) {
      const prefix =
        result.type === "compound"
          ? "/compound"
          : result.type === "mechanism"
            ? "/mechanism"
            : "/search?q=";
      if (result.type === "cancer") {
        router.push(`/search?q=${encodeURIComponent(result.title)}`);
      } else {
        router.push(`${prefix}/${result.id}`);
      }
    } else if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        navigate(suggestions[selectedIndex]);
      } else {
        navigate();
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const typeLabels: Record<string, string> = {
    compound: "천연물",
    mechanism: "기전",
    cancer: "암종",
  };

  const typeColors: Record<string, string> = {
    compound: "bg-emerald-100 text-emerald-700",
    mechanism: "bg-blue-100 text-blue-700",
    cancer: "bg-purple-100 text-purple-700",
  };

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        <Search
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
            size === "large" ? "h-5 w-5" : "h-4 w-4"
          )}
        />
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder="암 기전, 천연물, 또는 암 종류를 검색하세요..."
          autoFocus={autoFocus}
          className={cn(
            "pl-10 pr-10",
            size === "large" && "h-14 text-lg rounded-xl"
          )}
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setSuggestions([]);
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg z-50 overflow-hidden">
          {suggestions.map((result, index) => (
            <button
              key={`${result.type}-${result.id}`}
              className={cn(
                "w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors",
                selectedIndex === index && "bg-gray-50"
              )}
              onMouseDown={() => navigate(result)}
            >
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded font-medium",
                  typeColors[result.type]
                )}
              >
                {typeLabels[result.type]}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{result.title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {result.titleEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
