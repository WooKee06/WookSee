import { FC } from 'react'
import { Route, Routes } from 'react-router-dom'
import Catalog from './pages/Catalog'
import Home from './pages/Home'
import MovieItem from './pages/MovieItem'
import './styles/pages/MovieItem.scss'

const App: FC = () => {
	return (
		<>
			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/movies' element={<Catalog />} />
				<Route path='/movies/:id' element={<MovieItem />} />
			</Routes>
		</>
	)
}

export default App
