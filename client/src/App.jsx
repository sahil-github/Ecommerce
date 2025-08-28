import { useState } from 'react'
import './App.css'
import Navbar from "./Components/Navbar";
import Hero from './Components/hero';
import Card from './Components/card';
import Footer from './Components/footer';

function App() {
 const cardsContainerStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    gap: '10px',
    flexWrap: 'wrap',
    padding: '20px'
  };
  return (
    <>
      <Navbar />
      <div style={{ padding: '1rem' }}>
      </div>
         <Hero/>
       <div style={cardsContainerStyle}>
  <Card
    image="\images\blabla.jpg"
    title="Sweatshirt for men"
    description="Trillion Half Zipper Solid Sweatshirt"
    buttonText="Buy Now"
  />
  <Card
    image=""
    title="Full Sleeve for men"
    description="Comfortable and Stylish"
    buttonText="Buy Now"
  />
  <Card
    image=""
    title="Hoodie for men"
    description="Warm and Trendy Hoodie"
    buttonText="Buy Now"
  />
  <Card
    image=""
    title="Hoodie for men"
    description="Warm and Trendy Hoodie"
    buttonText="Buy Now"
  />
  <Card
    image=""
    title="Hoodie for men"
    description="Warm and Trendy Hoodie"
    buttonText="Buy Now"
  />
</div>

<div>
  <Footer />
</div>
    </>
  )
}

export default App
