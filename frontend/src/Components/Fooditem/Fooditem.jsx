import React, { useContext } from 'react'
import './Fooditem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext';

const Fooditem = ({id, name, price, description, image}) => {

  const { cartItem, addToCart, removeFromCart } = useContext(StoreContext);
  const imgSrc = image;

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img
          className='food-item-image'
          src={imgSrc}
          alt=""
          onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src = assets.header_img; }}
        />
        {!cartItem[id]
        ? <img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt='add to cart' />
        : <div className='food-item-counter'>
            <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="decrease" />
            <p>{cartItem[id]}</p>
            <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt='increase' />
          </div>
        }



      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  )
}

export default Fooditem

