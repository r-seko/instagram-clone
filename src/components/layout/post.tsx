"use client"; // ← 動き（クリック等）を扱うために必須！

import { useState } from "react"; // 状態を管理するフック
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import Link from "next/link";

interface PostProps {
  id: string;
  username: string;
  userImage: string;
  postImage: string;
  likes: number;
  caption: string;
}

export const Post = ({ id, username, userImage, postImage, likes, caption }: PostProps) => {
  // 「いいね！」の状態を管理する（初期値は false）
  const [isLiked, setIsLiked] = useState(false);
  // 「いいね数」を管理する
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikeCount(likeCount - 1);
    } else {
      setIsLiked(true);
      setLikeCount(likeCount + 1);
    }
  };

  return (
    <div className="mb-8 border border-gray-200 rounded-sm bg-white">
      {/* ヘッダー部分は前回と同じ */}
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
            <img src={userImage} alt={username} className="w-full h-full object-cover" />
          </div>
          <span className="text-sm font-semibold">{username}</span>
        </div>
        <MoreHorizontal size={20} className="cursor-pointer" />
      </div>

      {/* 投稿画像（ダブルクリックでいいね！もできます） */}
      <Link href={`/p/${id}`}> { }
        <div className="aspect-square bg-gray-100 overflow-hidden select-none" onDoubleClick={handleLike}>
          <img src={postImage} alt="post" className="w-full h-full object-cover" />
        </div>
      </Link>

      {/* アクションボタン */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            {/* isLikedの状態によって色とアイコンを変える */}
            <button onClick={handleLike} className="transition-transform active:scale-125">
              <Heart
                size={24}
                className={isLiked ? "fill-red-500 text-red-500" : "hover:text-gray-500"}
              />
            </button>
            <MessageCircle size={24} className="hover:text-gray-500 cursor-pointer" />
            <Send size={24} className="hover:text-gray-500 cursor-pointer" />
          </div>
          <Bookmark size={24} className="hover:text-gray-500 cursor-pointer" />
        </div>

        <p className="text-sm font-semibold mb-1">いいね！ {likeCount.toLocaleString()}件</p>
        <p className="text-sm">
          <span className="font-semibold mr-2">{username}</span>
          {caption}
        </p>
      </div>
    </div>
  );
};