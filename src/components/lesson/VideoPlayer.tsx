import React from 'react'

interface VideoPlayerProps {
  youtubeId: string
  title?: string
}

export function VideoPlayer({ youtubeId, title }: VideoPlayerProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-slate-100">
        {title || 'Video da Aula'}
      </h2>

      <div className="relative w-full bg-slate-900 dark:bg-slate-950 rounded-xl overflow-hidden shadow-medium">
        {/* 16:9 aspect ratio */}
        <div className="aspect-video">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            title={title || 'Video aula'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}
