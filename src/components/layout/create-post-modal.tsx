"use client";

import { X, ImagePlus } from "lucide-react";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreatePostModal = ({ isOpen, onClose }: CreatePostModalProps) => {
  // 開いていない時は何も表示しない
  if (!isOpen) return null;

  return (
    // 背景（オーバーレイ）：ここをクリックしても閉じられるようにする
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200">
      {/* 閉じるボタン */}
      <button onClick={onClose} className="absolute right-4 top-4 text-white hover:text-gray-300">
        <X size={32} />
      </button>

      {/* モーダル本体 */}
      <div 
        className="w-full max-w-[500px] overflow-hidden rounded-xl bg-white shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} // 中身をクリックしても閉じないようにする
      >
        <div className="border-b border-gray-200 p-3 text-center font-semibold text-sm">
          新規投稿を作成
        </div>
        
        <div className="flex h-[400px] flex-col items-center justify-center gap-4 p-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 border border-gray-200">
            <ImagePlus size={40} className="text-gray-400" />
          </div>
          <p className="text-xl font-light">写真や動画をここにドラッグ</p>
          <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 transition">
            コンピューターから選択
          </button>
        </div>
      </div>
    </div>
  );
};