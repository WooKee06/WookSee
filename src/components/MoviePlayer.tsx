import { FC } from 'react'

interface MoviePlayerProps {
	videoUrl?: string
}

const MoviePlayer: FC<MoviePlayerProps> = ({ videoUrl }) => {
	return (
		<div className='MoviePlayer'>
			<iframe src={videoUrl}></iframe>
		</div>
	)
}

export default MoviePlayer
