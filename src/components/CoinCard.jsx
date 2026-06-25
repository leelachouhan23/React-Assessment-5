import { Link } from "react-router-dom";

const CoinCard = ({ coin }) => {
  return (
    <Link to={`/coin/${coin.id}`} className="coin-card">
      <div className="coin-top">
        <img src={coin.image} alt={coin.name} />

        <div className="coin-info">
          <h3>{coin.name}</h3>
          <span>{coin.symbol.toUpperCase()}</span>
        </div>
      </div>

      <div className="coin-price">
        ${coin.current_price.toLocaleString()}
      </div>

      <div
        className={
          coin.price_change_percentage_24h >= 0
            ? "positive"
            : "negative"
        }
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </div>
    </Link>
  );
};

export default CoinCard;