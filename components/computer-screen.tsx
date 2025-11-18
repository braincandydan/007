'use client'

export function ComputerScreen({
  computerId,
  onClose,
}: {
  computerId: number
  onClose: () => void
}) {
  const computerContent = [
    {
      title: 'PROJECTS',
      content: 'Your project portfolio content goes here...',
    },
    {
      title: 'ABOUT',
      content: 'Information about you goes here...',
    },
    {
      title: 'SKILLS',
      content: 'Your skills and expertise go here...',
    },
    {
      title: 'CONTACT',
      content: 'Contact information goes here...',
    },
  ]

  const content = computerContent[computerId]

  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-8">
      <div className="w-full max-w-4xl h-[80vh] bg-gradient-to-br from-gray-900 to-black border-8 border-gray-700 rounded-lg shadow-2xl overflow-hidden">
        {/* CRT screen effect */}
        <div className="w-full h-full bg-green-950/20 p-8 font-mono text-green-400 overflow-auto">
          {/* Header */}
          <div className="border-b-2 border-green-600 pb-4 mb-6">
            <div className="text-3xl font-bold text-green-300 mb-2">
              {content.title}
            </div>
            <div className="text-xs text-green-600">
              COMPUTER TERMINAL {computerId + 1} // CLASSIFIED
            </div>
          </div>

          {/* Content */}
          <div className="text-lg leading-relaxed">
            {content.content}
          </div>

          {/* Placeholder for actual content */}
          <div className="mt-8 p-6 bg-green-950/30 border border-green-800 rounded">
            <div className="text-sm text-green-500">
              <div className="mb-2">&gt; SYSTEM READY</div>
              <div className="mb-2">&gt; AWAITING INPUT...</div>
              <div className="text-green-600">
                [Replace this with your actual portfolio content]
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-xs text-green-600 text-center">
            Press ESC to exit terminal
          </div>
        </div>
      </div>
    </div>
  )
}
