"use client";

import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex h-[70vh] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                {/* アイコンを回転させる */}
                <Loader2 className="h-10 w-10 animate-spin text-gray-300" strokeWidth={1} />

                <p className="text-sm text-gray-400 font-medium tracking-widest uppercase">
                    Loading...
                </p>
            </div>
        </div>
    );
}