import React from 'react'
import { assets } from '../../assets'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <div className='Sidebar'>
        <div className="sidebar-options">
            <NavLink to="/add" className={({isActive}) => `sidebar-option${isActive ? ' active' : ''}`}>
            <img src={assets.add_icon} alt="" />
              <p>Add Items</p>
            </NavLink>

            <NavLink to="/list" className={({isActive}) => `sidebar-option${isActive ? ' active' : ''}`}>
              <img src={assets.order_icon} alt="" />
              <p>List Items</p>
            </NavLink>

            <NavLink to="/orders" className={({isActive}) => `sidebar-option${isActive ? ' active' : ''}`}>
              <img src={assets.order_icon} alt="" />
              <p>Orders</p>
            </NavLink>

        </div>
      
    </div>
  )
}

export default Sidebar
