import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar"; // 今作ったサイドバーを読み込む

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Instagram Clone",
  description: "Built with Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <div className="flex">
          <Sidebar />
          {/* 余白の調整：
            - モバイル: 余白なし (pb-16でボトムバーの分だけ下に隙間を作る)
            - md(中画面): 左に 20 (w-20分)
            - lg(大画面): 左に 64 (w-64分)
          */}
          <main className="flex-1 min-h-screen bg-white pb-16 md:pb-0 md:ml-20 lg:ml-64">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}