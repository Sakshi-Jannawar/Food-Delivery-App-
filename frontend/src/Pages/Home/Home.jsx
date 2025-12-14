import React, { useEffect, useState } from 'react';
import './Home.css';
import Header from '../../Components/Header/Header';
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu';
import FoodDisply from '../../Components/FoodDisply/FoodDisply';
import AppDownload from '../../Components/AppDownload/AppDownload';
import { useLocation } from 'react-router-dom';

export const Home = () => {
  
  const [category, setCategory] = useState('All');
  const location = useLocation();

  // Scroll to hash targets after route change and mount
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');

    let attempts = 0;
    const maxAttempts = 10;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < maxAttempts) {
        attempts += 1;
        requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
  }, [location]);

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisply category={category} />
      <AppDownload/>
    </div>
  );
};
