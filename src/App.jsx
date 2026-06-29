import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import ProductList from './components/ProductList'
import EditorsPick from './components/EditorsPick'
import GreenBanner from './components/GreenBanner'
import FeaturedPosts from './components/FeaturedPosts'
import Footer from './components/Footer'
import NeuralSection from './components/NeuralSection'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { verifyToken } from './store/actions/clientActions'
import { fetchCategories } from './store/actions/productActions'

function App() {

  const savedUser = localStorage.getItem(

    "user"

  );

  const dispatch = useDispatch();

      useEffect(() => {

        dispatch(

          verifyToken()

        );

        dispatch(

          fetchCategories()
        
        );

      }, []);

  return (
    <>
    <Header/>
    <HeroSlider/>
    <EditorsPick/>
    <ProductList/>
    <GreenBanner />
    <NeuralSection />
    <FeaturedPosts />
    <Footer />
    </>
  )
}

export default App
