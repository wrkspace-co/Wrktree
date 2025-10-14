import React from 'react'
import YouTube from 'react-youtube'

export default function VideoMain() {

  const options = {
    width: '100%',
    height: '100%',
    playerVars: {
      controls: 0,
      rel: 0,
    },
  };

  return (
    <div className="flex w-full px-3">
      <YouTube className="w-full aspect-video" videoId="Oflbho9ZG2U" opts={options} />
    </div>
  )
}
