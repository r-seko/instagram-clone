import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, User, LogOut } from "lucide-react";
import Link from "next/link";

const navItems = [
  { icon: Home, label: "ホーム", href: "/" },
  { icon: Search, label: "検索", href: "/search" },
  { icon: Compass, label: "発見", href: "/explore" },
  { icon: Film, label: "リール", href: "/reels" },
  { icon: MessageCircle, label: "メッセージ", href: "/messages" },
  { icon: Heart, label: "通知", href: "/notifications" },
  { icon: PlusSquare, label: "作成", href: "/create" },
  { icon: User, label: "プロフィール", href: "/profile" },
];

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 flex h-full w-64 flex-col border-r bg-white p-4">
      {/* ロゴエリア */}
      <div className="mb-10 px-4 py-8 text-2xl font-bold italic tracking-tighter">
        Instagram
      </div>
      
      {/* ナビゲーション */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-4 rounded-lg px-4 py-3 transition-all duration-200 hover:bg-gray-100 active:scale-95"
          >
            <item.icon size={26} />
            <span className="text-md hidden lg:block">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* その他メニュー（下部に固定） */}
      <div className="mt-auto">
        <button className="flex w-full items-center gap-4 rounded-lg px-4 py-3 hover:bg-gray-100">
          <LogOut size={26} />
          <span className="text-md hidden lg:block">ログアウト</span>
        </button>
      </div>
    </aside>
  );
};
