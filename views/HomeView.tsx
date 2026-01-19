
import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import MarketplacePromo from '../components/MarketplacePromo';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import TrustBar from '../components/TrustBar';
import Newsletter from '../components/Newsletter';
import { ViewType } from '../App';

interface HomeViewProps {
  setView: (view: ViewType) => void;
  addToCart: (product: any) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView, addToCart }) => {
  return (
    <>
      <Hero />
      <Categories />
      <MarketplacePromo />
      <FeaturedProducts addToCart={addToCart} onGoToProduct={() => setView('product')} />
      <Testimonials />
      <FAQ />
      <TrustBar />
      <Newsletter />
    </>
  );
};

export default HomeView;
