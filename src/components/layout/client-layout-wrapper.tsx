"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/login";

    return (
        <div className="flex">
            {/* ログイン画面以外でサイドバーを表示 */}
            {!isLoginPage && <Sidebar />}

            {/* ログイン画面なら余白なし、それ以外は左に余白（md:pl-64） */}
            <main className={`flex-1 ${isLoginPage ? "pl-0" : "md:pl-64"}`}>
                {children}
            </main>
        </div>
    );
}