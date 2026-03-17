export const Suggestions = () => {
  return (
    <div className="hidden xl:block w-[320px] pt-4 pl-8">
      {/* 自分のプロフィール */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
            <img src="https://picsum.photos/seed/myprofile/200" alt="me" />
          </div>
          <div>
            <p className="text-sm font-semibold">my_account</p>
            <p className="text-sm text-gray-500">My Name</p>
          </div>
        </div>
        <button className="text-xs font-semibold text-blue-500 hover:text-blue-800">切り替える</button>
      </div>

      {/* おすすめセクションの見出し */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-gray-500">おすすめ</span>
        <button className="text-xs font-semibold hover:text-gray-500">すべて見る</button>
      </div>

      {/* おすすめユーザーリスト */}
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((id) => (
          <div key={id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                <img src={`https://picsum.photos/seed/suggest${id}/200`} alt="suggest" />
              </div>
              <div>
                <p className="text-sm font-semibold">suggested_user_{id}</p>
                <p className="text-xs text-gray-500">Instagramで人気</p>
              </div>
            </div>
            <button className="text-xs font-semibold text-blue-500 hover:text-blue-800">フォローする</button>
          </div>
        ))}
      </div>

      {/* フッターリンク */}
      <div className="mt-8 text-xs text-gray-300 uppercase">
        <p>© 2026 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
};