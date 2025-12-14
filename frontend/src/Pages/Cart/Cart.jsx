import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const { cartItem, food_list, removeFromCart, getTotalCartAmount ,url } = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className='cart'>

      <div className="cart-item">
        <div className="cart-item-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index) => {
          const qty = cartItem[item._id] || 0;
          if (qty <= 0) return null;
          const total = item.price * qty;
          return (
            <div key={index}>
              <div className="cart-items-title cart-items-item">
                <img
                  src={(typeof item.image === 'string' && (item.image.startsWith('/assets') || item.image.startsWith('http')))
                    ? item.image
                    : url + '/images/' + item.image}
                  alt={item.name}
                />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{qty}</p>
                <p>${total}</p>
                <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
              </div>
              <hr />
            </div>
          )
        })}
      </div>

      <div className='cart-bottom'>
        <div className='cart-total'>
        <h2>Cart Total</h2>

        <div className="cart-total-details">
          <p>Subtotal</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr />
        <div className="cart-total-details">
          <p>Delivery charge</p>
          <p>${getTotalCartAmount()===0?0:2}</p>
        </div>
        <hr />
        <div className="cart-total-details">
          <b>Total</b>
          <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
        </div>
        <button onClick={()=>navigate('/place-order')}>Place Your Order</button>
        </div>
        <div className='cart-promocode'>
          <div>
            <p>If you have promocode, Enter here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder='promocode' />
              <button>Apply</button>
            </div>
          </div>
        </div>
      </div>

    </div>    
  )
}

export default Cart
