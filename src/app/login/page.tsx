"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Facebook } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter(); // 初期化

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // 本来はここで認証APIを叩きますが、今は「成功した体」で進めます
        router.push("/");
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-[350px] space-y-3">
                {/* メインボックス */}
                <div className="bg-white border border-gray-300 p-10 flex flex-col items-center">
                    <h1 className="text-4xl font-bold italic mb-10">Instagram</h1>

                    <form onSubmit={handleSubmit} className="w-full space-y-2">
                        <input
                            type="text"
                            placeholder="電話番号、ユーザーネーム、メールアドレス"
                            className="w-full px-2 py-2 text-xs bg-gray-50 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-400"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            placeholder="パスワード"
                            className="w-full px-2 py-2 text-xs bg-gray-50 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-400"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {/* 【修正箇所】閉じタグを </div> から </button> に直しました */}
                        <button
                            type="submit"
                            disabled={!email || !password}
                            className="w-full bg-blue-500 text-white py-1.5 rounded-lg text-sm font-semibold disabled:opacity-50 mt-2 hover:bg-blue-600 transition"
                        >
                            ログイン
                        </button>
                    </form>

                    <div className="flex items-center w-full my-6">
                        <div className="flex-1 h-[1px] bg-gray-300"></div>
                        <span className="px-4 text-[13px] font-semibold text-gray-500 uppercase">または</span>
                        <div className="flex-1 h-[1px] bg-gray-300"></div>
                    </div>

                    <button className="flex items-center gap-2 text-[#385185] font-semibold text-sm">
                        <Facebook size={20} fill="#385185" />
                        Facebookでログイン
                    </button>

                    <p className="text-xs text-[#00376b] mt-4 cursor-pointer">パスワードを忘れた場合</p>
                </div>

                {/* 下のボックス */}
                <div className="bg-white border border-gray-300 p-6 text-center">
                    <p className="text-sm">
                        アカウントをお持ちでないですか？{" "}
                        <Link href="#" className="text-blue-500 font-semibold">登録する</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}