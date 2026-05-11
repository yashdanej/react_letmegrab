import React from 'react'

const Loading = () => {
  return (
    <div className="h-screen flex justify-center items-center bg-black/30 backdrop-blur-md fixed inset-0 z-50">
      
      <div className="bg-white/70 border border-white/40 shadow-2xl rounded-3xl p-10 flex gap-6">
        
        <div className="loader">
          <svg viewBox="0 0 80 80">
            <circle r="32" cy="40" cx="40"></circle>
          </svg>
        </div>

        <div className="loader triangle">
          <svg viewBox="0 0 86 80">
            <polygon points="43 8 79 72 7 72"></polygon>
          </svg>
        </div>

        <div className="loader">
          <svg viewBox="0 0 80 80">
            <rect height="64" width="64" y="8" x="8"></rect>
          </svg>
        </div>

      </div>

    </div>
  )
}

export default Loading