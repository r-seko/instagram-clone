import { DUMMY_POSTS } from "@/lib/dummy-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

// 1. 関数の前に「async」を付ける
export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
    // 2. paramsを「await」して中身を取り出す
    const { id } = await params;

    // デバッグ用：ターミナル（VS Codeの下）に表示されます
    console.log("現在探しているID:", id);

    // 3. データの比較
    const post = DUMMY_POSTS.find((p) => String(p.id) === String(id));

    if (!post) {
        return notFound();
    }

    return (
        <div className="max-w-[935px] mx-auto py-8 px-4">
            {/* 戻るリンク */}
            <Link href="/" className="flex items-center gap-2 mb-6 text-gray-500 hover:text-black transition">
                <ChevronLeft size={24} />
                <span className="font-semibold">投稿</span>
            </Link>

            <div className="flex flex-col md:flex-row border border-gray-200 bg-white rounded-sm overflow-hidden">
                {/* 左側：画像 */}
                <div className="md:w-[60%] bg-black flex items-center justify-center min-h-[300px]">
                    <img src={post.postImage} alt="post" className="w-full object-contain" />
                </div>

                {/* 右側：詳細 */}
                <div className="md:w-[40%] p-4 flex flex-col">
                    <div className="flex items-center gap-3 pb-4 border-b">
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                            <img src={post.userImage} alt={post.username} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-sm font-semibold">{post.username}</span>
                    </div>

                    <div className="flex-1 py-4">
                        <p className="text-sm">
                            <span className="font-semibold mr-2">{post.username}</span>
                            {post.caption}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}