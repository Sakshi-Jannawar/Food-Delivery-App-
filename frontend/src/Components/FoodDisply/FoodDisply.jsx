import React, { useContext } from 'react'
import './FoodDisply.css'
import {StoreContext} from '../../Context/StoreContext'
import Fooditem from '../Fooditem/Fooditem'


const FoodDisply = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  const items = category && category !== 'All'
    ? food_list.filter(item => item.category === category)
    : food_list;

  return (
    <div className='food-disply' id='food-disply'>
      <h2>Top dishes for you</h2>
      <div className="food-disply-list">
        {items.map((item) => (
          <Fooditem
            key={item._id}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  )
}

export default FoodDisply
