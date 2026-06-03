import './App.css'
import Card from './components/Card'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import { useEffect, useState } from 'react'
import Footer from './page/Footer'

function App() {
  const [myProducts,setMyProducts]=useState([]);
  // fetch data 
  useEffect(()=>{
    fetch("products.json")
    .then(res=>res.json())
    .then(data=>setMyProducts(data))
  },[])

  return (
    <>
    <div>
      <Navbar/>
      <Banner/>

      <main className='flex my-6 '>
         <section className='hidden md:w-1/4 md:block'>
          <h2>Filter section</h2>        
         </section>
        
         <section className='grid md:grid-cols-3 gap-4 mx-4 '>         
          {
            myProducts.map(product=>
            <div >
              <Card product={product}/>
            </div>)
          }
         </section>
      </main>
      <Footer/>
    </div>
   
    
     </>
  )
}

export default App
