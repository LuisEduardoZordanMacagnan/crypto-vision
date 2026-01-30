const CoinItem = ({ coin }) => {
  return (
    <div className="coin-row">
      <span>{coin.market_cap_rank}</span>
      <div className="coin-info">
        <img src={coin.image} alt={coin.name} />
        <strong>{coin.name}</strong>
        <small>{coin.symbol.toUpperCase()}</small>
      </div>
      <p>R${coin.current_price.toLocaleString()}</p>
      
      <p className={coin.price_change_percentage_24h < 0 ? 'red' : 'green'}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
      
      <p className="mkt-cap">R${coin.market_cap.toLocaleString()}</p>
    </div>
  );
};
export default CoinItem;