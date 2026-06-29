import HeroSlider from "../components/HeroSlider";
import EditorsPick from "../components/EditorsPick";
import ProductList from "../components/ProductList";
import GreenBanner from "../components/GreenBanner";
import NeuralSection from "../components/NeuralSection";
import FeaturedPosts from "../components/FeaturedPosts";
import { products } from "../data/products";
import TopCategories from "../components/shop/TopCategories";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <EditorsPick />
      <ProductList 
        products={products}
        showHeader={true}
      />
      <GreenBanner />
      <NeuralSection />
      <FeaturedPosts />
      
    </>
  );
}