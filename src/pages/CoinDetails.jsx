import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getCoinDetails } from "../api/cryptoApi";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function CoinDetails() {
  const params = useParams();
  const navigate = useNavigate();

  const query = useQuery({
    queryKey: ["coin", params.id],
    queryFn: () => getCoinDetails(params.id),
    staleTime: 300000,
    refetchInterval: 10000,
  });

  if (query.isPending) {
    return <Loader />;
  }

  if (query.error) {
    return <ErrorMessage message={query.error.message} />;
  }

  const coin = query.data;

  return (
    <div className="details">
      <button onClick={() => navigate("/")}>
        Back to Dashboard
      </button>

      <div className="details-header">
        <img src={coin.image.large} alt={coin.name} />

        <div>
          <h2>{coin.name}</h2>
          <p>{coin.symbol.toUpperCase()}</p>
        </div>
      </div>

      <div className="info-row">
        <p>Current Price</p>
        <p>${coin.market_data.current_price.usd}</p>
      </div>

      <div className="info-row">
        <p>Market Cap</p>
        <p>${coin.market_data.market_cap.usd}</p>
      </div>

      <div className="info-row">
        <p>Rank</p>
        <p>{coin.market_cap_rank}</p>
      </div>

      <div className="info-row">
        <p>24h High</p>
        <p>${coin.market_data.high_24h.usd}</p>
      </div>

      <div className="info-row">
        <p>24h Low</p>
        <p>${coin.market_data.low_24h.usd}</p>
      </div>

      <h3>Description</h3>

      <p>
        {coin.description.en
          ? coin.description.en.slice(0, 300)
          : "No Description Available"}
      </p>
    </div>
  );
}

export default CoinDetails;