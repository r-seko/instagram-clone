"use client";

import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";

// ダミーのユーザーデータ
const ALL_USERS = [
    { id: 1, username: "alex_coder", name: "Alex", image: "https://picsum.photos/seed/1/200" },
    { id: 2, username: "beatrice_design", name: "Beatrice", image: "https://picsum.photos/seed/2/200" },
    { id: 3, username: "casper_js", name: "Casper", image: "https://picsum.photos/seed/3/200" },
    { id: 4, username: "daisy_flower", name: "Daisy", image: "https://picsum.photos/seed/4/200" },
    { id: 5, username: "ethan_dev", name: "Ethan", image: "https://picsum.photos/seed/5/200" },
];

export default function SearchPage() {
    const [query, setQuery] = useState("");

    // 入力された文字(query)が含まれるユーザーだけに絞り込む
    const filteredUsers = ALL_USERS.filter((user) =>
        user.username.toLowerCase().includes(query.toLowerCase()) ||
        user.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="max-w-[600px] mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold mb-6">検索</h1>

            {/* 検索入力エリア */}
            <div className="relative mb-8">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                    <SearchIcon size={18} />
                </div>
                <input
                    type="text"
                    placeholder="検索"
                    className="w-full bg-gray-100 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-gray-300"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            {/* 検索結果リスト */}
            <div className="space-y-4">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <div key={user.id} className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition">
                            <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                                <img src={user.image} alt={user.username} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{user.username}</p>
                                <p className="text-sm text-gray-500">{user.name}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 py-10">ユーザーが見つかりませんでした</p>
                )}
            </div>
        </div>
    );
}