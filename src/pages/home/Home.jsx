import React from 'react';
import Banner from './Banner';
import HeroSection from './HeroSection';
import TrendingProducts from '../shop/TrendingProducts';
import { FaWhatsapp } from 'react-icons/fa';

const Home = () => {
  const phone = '96897531116';

  const whatsappLink = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(
    'مرحباً، أود الاستفسار عن منتجات OZ7 Cafe'
  )}`;

  return (
    <>
      <Banner />
      <HeroSection />
      <TrendingProducts />

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110 hover:bg-green-600"
      >
        <FaWhatsapp size={34} />
      </a>
    </>
  );
};

export default Home;