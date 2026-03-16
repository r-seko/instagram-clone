import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar"; // 今作ったサイドバーを読み込む

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Instagram Clone",
  description: "Built with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <div className="flex">
          {/* 左側に固定のサイドバー */}
          <Sidebar />
          
          {/* 右側のメインコンテンツエリア
            ml-64 (margin-left: 16rem) を指定することで、
            固定配置されているサイドバーと重ならないようにします。
          */}
          <main className="ml-64 flex-1 min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
