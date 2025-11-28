import { FC, useState } from 'react'
import CatalogItemList from '../components/CatalogItemList'
import Header from '../components/Header'
import '../styles/pages/Catalog.scss'

const Catalog: FC = () => {
	const [activeCategory, setActiveCategory] = useState<number>(0)
	const categories = [
		'All',
		'Popular',
		'Fantasy',
		'Drama',
		'Crime',
		'Romance',
		'Adventure',
	]

	const ChoiseCategory = (id: number) => {
		setActiveCategory(id)
	}

	return (
		<>
			<Header />
			<div className='wrapper'>
				<div className='catalog'>
					<div className='catalog-title'>
						<h2>Каталог фильмов</h2>
						<ul className='categories'>
							{categories.map((el, index) => (
								<li
									onClick={() => ChoiseCategory(index)}
									className={`${activeCategory === index ? 'active' : ''}`}
									key={el}
								>
									{el}
								</li>
							))}
						</ul>
					</div>
					<div className='catalog-body'>
						<div className='catalog-list'>
							<CatalogItemList activeCategory={categories[activeCategory]} />
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Catalog
