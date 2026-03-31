import Link from "next/link";
import { Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Leaf className="h-6 w-6 text-emerald-600" />
          <span>NatureCure</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/search"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            검색
          </Link>
          <Link
            href="/recommend"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            맞춤 추천
          </Link>
        </nav>
      </div>
    </header>
  );
}
