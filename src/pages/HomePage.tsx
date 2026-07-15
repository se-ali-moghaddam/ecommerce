import Hero from '../components/home/Hero';
import Marquee from '../components/home/Marquee';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Categories from '../components/home/Categories';
import Reviews from '../components/home/Reviews';
import Newsletter from '../components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <Categories />
      <Reviews />
      <Newsletter />
    </>
  );
}
