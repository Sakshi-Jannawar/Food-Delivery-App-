import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = useState("Home");

    const {getTotalCartAmount,token,setToken} = useContext(StoreContext)

    const navigate = useNavigate();

    const logout = () =>{
      setToken("");
      localStorage.removeItem("token");
      navigate("/")
    }

  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} alt="" className="logo" /></Link>

      <ul className="navbar-menu">
        <li className={menu === "Home" ? "active" : ""}>
          <Link to='/' onClick={() => setMenu("Home")}>Home</Link>
        </li>
        <li className={menu === "Menu" ? "active" : ""}>
          <Link to='/#explore-menu' onClick={() => setMenu("Menu")}>Menu</Link>
        </li>
        <li className={menu === "Mobile app" ? "active" : ""}>
          <Link to='/#app-download' onClick={() => setMenu("Mobile app")}>Mobile app</Link>
        </li>
        <li className={menu === "Contact us" ? "active" : ""}>
          <Link to='/#footer' onClick={() => setMenu("Contact us")}>Contact us</Link>
        </li>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {!token ? <button onClick={()=>setShowLogin(true)}>sign in </button>
        :<div className='navbar-profile'>
          <img src={assets.profile_icon} alt="" />
          <ul className="navbar-profile-dropdown">
            <li><img src={assets.bag_icon} alt="" />Orders</li>
            <hr />
            <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li>
          </ul> 
        </div>
        }
      </div> 
    </div>
  )
}

export default Navbar