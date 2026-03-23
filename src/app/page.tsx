import { Post } from "@/components/layout/post";
import { Suggestions } from "@/components/layout/suggestions";
import { DUMMY_POSTS } from "@/lib/dummy-data";

export default function Home() {
  return (
    // 全体を中央寄せにし、Suggestionsを並べるために flex を使用
    <div className="flex justify-center gap-8 py-8 px-4">
      {/* メインフィード */}
      <div className="max-w-[600px] w-full">
        {/* ストーリーズ（後で作り込みます） */}
        <div className="h-24 mb-8 border-b border-gray-200 flex items-center gap-4 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 p-[2px] shrink-0">
              <div className="w-full h-full rounded-full bg-white p-[2px]">
                <div className="w-full h-full rounded-full bg-gray-200" />
              </div>
            </div>
          ))}
        </div>

        {/* 投稿一覧 */}
        <div className="flex flex-col">
          {DUMMY_POSTS.map((post) => (
            <Post key={post.id} {...post} />
          ))}
        </div>
      </div>

      {/* 右側のサイドバー（画面が狭いときは非表示） */}
      <Suggestions />
    </div>
  );
}