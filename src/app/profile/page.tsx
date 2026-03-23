import { Settings, Grid, Bookmark, Tag } from "lucide-react";
import { DUMMY_POSTS } from "@/lib/dummy-data";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="max-w-[935px] mx-auto py-8 px-4">
      {/* ユーザー情報ヘッダー */}
      <div className="flex items-center gap-8 md:gap-20 mb-12 pb-8 border-b border-gray-200">
        <div className="w-20 h-20 md:w-40 md:h-40 rounded-full bg-gray-200 overflow-hidden shrink-0">
          <img src="https://picsum.photos/seed/myprofile/400" alt="profile" className="w-full h-full object-cover" />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-4 flex-wrap">
            <h2 className="text-xl font-light">my_account</h2>
            <button className="bg-gray-100 hover:bg-gray-200 px-4 py-1.5 rounded-lg text-sm font-semibold">
              プロフィールを編集
            </button>
            <Settings className="cursor-pointer" size={24} />
          </div>

          <div className="flex gap-6 text-sm">
            <span>投稿 <b>0</b> 件</span>
            <span>フォロワー <b>1.2k</b> 人</span>
            <span>フォロー中 <b>500</b> 人</span>
          </div>

          <div className="text-sm font-semibold">My Name</div>
          <div className="text-sm">Web Developer / Next.js Enthusiast 🚀</div>
        </div>
      </div>

      {/* タブ切り替えバー */}
      <div className="flex justify-center gap-12 border-t border-gray-200 -mt-8 mb-4">
        <div className="flex items-center gap-1 border-t border-black py-4 cursor-pointer">
          <Grid size={12} />
          <span className="text-xs font-semibold tracking-widest uppercase">投稿</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400 py-4 cursor-pointer">
          <Bookmark size={12} />
          <span className="text-xs font-semibold tracking-widest uppercase">保存済み</span>
        </div>
        <div className="flex items-center gap-1 text-gray-400 py-4 cursor-pointer">
          <Tag size={12} />
          <span className="text-xs font-semibold tracking-widest uppercase">タグ付けされている人</span>
        </div>
      </div>

      {/* 投稿グリッド*/}
      <div className="grid grid-cols-3 gap-1 md:gap-8">
        {DUMMY_POSTS.map((post) => (
          <Link key={post.id} href={`/p/${post.id}`}>
            <div className="aspect-square bg-gray-100 relative group cursor-pointer overflow-hidden">
              <img
                src={post.postImage}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt="post"
              />
              {/* ホバー時にオーバーレイを表示 */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-6 font-bold">
                <span className="flex items-center gap-1">❤️ {post.likes}</span>
                <span className="flex items-center gap-1">💬 12</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}