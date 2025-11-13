// Write your code here
import Slider from 'react-slick'

import './index.css'

const PlanetItem = props => {
  const {planetsList} = props
  console.log(planetsList)

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true, 
    speed: 500, 
    arrows: true,
  }

  return (
    <div className="slider-container">
      <h1 className="planet-head">PLANETS</h1>
      <Slider {...settings}>
        {planetsList.map(each => (
          <div className="item-container">
            <h1 className="heading">{each.name}</h1>
            <img src={each.imageUrl} alt={`planet ${each.name}`} className="image" />
            <p className="description">{each.description}</p>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default PlanetItem
