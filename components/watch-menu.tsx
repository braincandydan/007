'use client'

export function WatchMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="relative w-96 h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-8 border-gray-700 shadow-2xl flex items-center justify-center">
        {/* Watch face */}
        <div className="absolute inset-8 bg-gradient-to-br from-green-900/40 to-black rounded-full border-4 border-green-800/50">
          {/* Menu content */}
          <div className="flex flex-col items-center justify-center h-full text-green-400 font-mono">
            <div className="text-2xl font-bold mb-6 text-green-300">007 WATCH</div>
            <div className="space-y-3 text-sm">
              <div className="hover:text-green-200 cursor-pointer">▸ MISSION BRIEFING</div>
              <div className="hover:text-green-200 cursor-pointer">▸ OBJECTIVES</div>
              <div className="hover:text-green-200 cursor-pointer">▸ INVENTORY</div>
              <div className="hover:text-green-200 cursor-pointer">▸ SETTINGS</div>
            </div>
            <div className="mt-8 text-xs text-green-600">
              Press SPACE or ESC to close
            </div>
          </div>
        </div>

        {/* Watch crown */}
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-8 bg-gray-700 rounded-r-lg"></div>
      </div>
    </div>
  )
}
