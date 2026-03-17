"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, User, LogOut } from "lucide-react";
import Link from "next/link";
import { CreatePostModal } from "./create-post-modal";

const navItems = [
  { icon: Home, label: "ホーム", href: "/" },
  { icon: Search, label: "検索", href: "/search" },
  { icon: Compass, label: "発見", href: "/explore" },
  { icon: Film, label: "リール", href: "/reels" },
  { icon: MessageCircle, label: "メッセージ", href: "/messages" },
  { icon: PlusSquare, label: "作成", href: "/create" },
  { icon: Heart, label: "通知", href: "/notifications" },
  { icon: User, label: "プロフィール", href: "/profile" },
];

export const Sidebar = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* モバイル用ナビゲーション */}
      <nav className="fixed bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t bg-white px-4 md:hidden">
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          return item.label === "作成" ? (
            <button key={item.label} onClick={() => setIsCreateModalOpen(true)} className="p-2">
              <item.icon size={28} />
            </button>
          ) : (
            <Link key={item.label} href={item.href} className={`p-2 ${isActive ? "scale-110" : ""}`}>
              <item.icon size={28} strokeWidth={isActive ? 3 : 2} />
            </Link>
          )
        })}
        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
          <img src="https://picsum.photos/seed/my/200" alt="profile" />
        </div>
      </nav>

      {/* --- PC用サイドバー --- */}
      <aside className="fixed left-0 top-0 z-50 hidden h-full flex-col border-r bg-white p-4 md:flex md:w-20 lg:w-64">
        <div className="mb-10 px-4 py-8">
          <h1 className="text-2xl font-bold italic hidden lg:block">Instagram</h1>
          <div className="lg:hidden text-2xl">📸</div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            // 【追加】判定ロジック
            const isActive = pathname === item.href;

            return item.label === "作成" ? (
              <button
                key={item.label}
                onClick={() => setIsCreateModalOpen(true)}
                className="flex w-full items-center gap-4 rounded-lg px-4 py-3 transition-all hover:bg-gray-100"
              >
                <item.icon size={26} />
                <span className="text-md hidden lg:block">{item.label}</span>
              </button>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-4 rounded-lg px-4 py-3 transition-all hover:bg-gray-100 ${isActive ? "font-bold" : "font-normal"
                  }`}
              >
                {/* 【変更】isActiveなら線の太さを太く(strokeWidth)する */}
                <item.icon size={26} strokeWidth={isActive ? 3 : 2} />
                <span className="text-md hidden lg:block">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto">
          <button className="flex w-full items-center gap-4 rounded-lg px-4 py-3 hover:bg-gray-100">
            <LogOut size={26} />
            <span className="text-md hidden lg:block">ログアウト</span>
          </button>
        </div>
      </aside>
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </>
  );
};