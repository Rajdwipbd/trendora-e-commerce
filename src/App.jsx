import './App.css';
import Card from './components/Card';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import { useEffect, useState } from 'react';
import Footer from './page/Footer';
import FilterSection from './components/FilterSection';
import SocialLinks from './components/SocialLinks';
import Modal2 from './Modal2';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [searchText, setSearchText] = useState("");

  const [cartData, setcartData] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const toggleDarkMode = () => {
  setDarkMode(!darkMode);
};
  const handleCartData = (product) => {
    setcartData([...cartData, product]);
  };

  const handleRemoveFromCart = (id) => {
    setcartData(cartData.filter((item) => item.id !== id));
  };

  const totalPrice = cartData.reduce(
    (total, product) => total + product.price,
    0
  );

  useEffect(() => {
    fetch('products.json')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  const handleFilter = (minPrice, maxPrice) => {
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;

    const result = products.filter(
      (product) =>
        product.price >= min &&
        product.price <= max
    );

    setFilteredProducts(result);
  };

  const handleSearch = (text) => {
    setSearchText(text);

    const result = products.filter((product) =>
      product.name.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredProducts(result);
  };

  const handleDetails = (product) => {
    setSelectedProduct(product);
    setIsDetailsOpen(true);
  };

  return (
    <>
     <div  className={darkMode ? "dark bg-gray-900 text-blue-500 min-h-screen" : ""}>
       <Navbar
        cartData={cartData}
        totalPrice={totalPrice}
        handleRemoveFromCart={handleRemoveFromCart}
        handleSearch={handleSearch}
        toggleDarkMode={toggleDarkMode}
        darkMode={darkMode}
      />
      

      <Banner />

      <main className="flex my-3 items-start">

       <section className="hidden md:w-2/5 md:block sticky top-20 self-start">
  <FilterSection handleFilter={handleFilter} />
  <br />

  <div className='mx-2'>
    <fieldset className="fieldset">
      <legend className="fieldset-legend">Category</legend>
      <select defaultValue="Pick a browser" className="select">
        <option disabled={true}>Pick a Category</option>
        <option>Electronics</option>
        <option>Computer accessories</option>
        <option>gadget</option>
      </select>
      <span className="label">Optional</span>
    </fieldset>
  </div>
  
</section>

        <section>
          <p className='text-2xl text-center underline my-2'>My product</p>
          <section className="grid md:grid-cols-3 gap-4 mx-4">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              product={product}
              handleCartData={handleCartData}
              handleDetails={handleDetails}
            />
          ))}
        </section>
        </section>

      </main>

      <SocialLinks />
      <Footer />

      <Modal2
        product={selectedProduct}
        isOpen={isDetailsOpen}
        setIsOpen={setIsDetailsOpen}
      />
     </div>
    </>
  );
}

export default App;