import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CoinItem from './components/CoinItem';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false'
        );
        setCoins(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Erro na API:", error);
      }
    };
    fetchData();
  }, []);

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crypto-app">
      <header className="header">
        <h1>Crypto Vision</h1>
        <SearchBar setSearch={setSearch} />
      </header>

      {loading ? (
        <div className="loader">Carregando mercado...</div>
      ) : (
        <div className="coin-container">
          <div className="coin-header">
            <span>#</span>
            <span>Moeda</span>
            <span>Preço</span>
            <span>24h %</span>
            <span className="mkt-cap">Capitalização de Mercado</span>
          </div>
          {filteredCoins.map(coin => (
            <CoinItem key={coin.id} coin={coin} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;