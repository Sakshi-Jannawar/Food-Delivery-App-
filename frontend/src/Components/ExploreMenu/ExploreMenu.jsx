import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
import { assets } from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our Menu</h1>  
      
      <p className="explore-menu-text">
        Our menu offers a variety of delicious options to satisfy every craving. From savory appetizers to mouth-watering entrees and decadent desserts, there's something for everyone to enjoy.
      </p>

      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          return (


            <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
              <img
                className={category===item.menu_name?"active":""}
                src={item.menu_image}
                alt={item.menu_name}
                onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src = assets.header_img; }}
              />
              <p>{item.menu_name}</p>
            </div>
          )
        })}
      </div>
        <hr />
    </div>
  )
}

export default ExploreMenu