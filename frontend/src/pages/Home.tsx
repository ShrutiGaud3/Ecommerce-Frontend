import React from 'react';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { PromoStrip } from '../components/home/PromoStrip';
import { TrendingNow } from '../components/home/TrendingNow';
import { DealsOfTheDay } from '../components/home/DealsOfTheDay';
import { EditorialPromo } from '../components/home/EditorialPromo';
import { TrendingOffers } from '../components/home/TrendingOffers';
import { CampaignBanner } from '../components/home/CampaignBanner';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { NewArrivals } from '../components/home/NewArrivals';
import { AboutUs } from '../components/home/AboutUs';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { Newsletter } from '../components/home/Newsletter';

export const Home: React.FC = () => {
  return (
    <main className="w-full">
      <HeroCarousel />
      <PromoStrip />
      <TrendingNow />
      <DealsOfTheDay />
      <EditorialPromo />
      <TrendingOffers />
      <CampaignBanner />
      <CategoryGrid />
      <NewArrivals />
      <AboutUs />
      <CustomerReviews />
      <Newsletter />
    </main>
  );
};
