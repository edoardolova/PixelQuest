import { useState } from 'react';
import './App.css';
import * as bootstrap from 'bootstrap';
import HomePage from './pages/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router';
import { SearchProvider } from './contexts/SearchContext'; 
import DefaultLayout from './layouts/DefaultLayout';
import About from './pages/About';
import SearchPage from './pages/SearchPage';
import { HomeProvider } from './contexts/HomeContext';
import { GameCarouselProvider } from './contexts/GameCarouselContext';
import DetailPage from './pages/DetailPage';

function App() {
  const [cartItems, setCartItems] = useState([]);

  function addCartItems(item) {
    const newCartItems = [...cartItems, item];
    setCartItems(newCartItems);
    console.log(cartItems);
  }

  function removeCartItem(id) {
    const newCartItems = cartItems.filter(item => item.id !== id);
    setCartItems(newCartItems);
  }

  function buyAll() {
    setCartItems([]);
  }

  return (
    <BrowserRouter>
      {/* Qui avvolgiamo tutto nel SearchProvider */}
      <SearchProvider>
        <HomeProvider>
          <GameCarouselProvider>
            <Routes>
              <Route
                element={
                  <DefaultLayout
                    cartItems={cartItems}
                    removeCartItem={removeCartItem}
                    buyAll={buyAll}
                  />
                }
              >
                <Route path='/' element={<HomePage onAddCartItems={addCartItems} />} />
                <Route path='/about' element={<About />} />
                <Route path='/search' element={<SearchPage onAddCartItems={addCartItems}/>} />
                <Route path='/detail/:id' element={<DetailPage onAddCartItems={addCartItems}/>} />
              </Route>
            </Routes>

          </GameCarouselProvider>

        </HomeProvider>
      </SearchProvider>
    </BrowserRouter>
  );
}

export default App;
