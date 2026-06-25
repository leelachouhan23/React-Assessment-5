import { useQuery } from "@tanstack/react-query";
import { getCoins } from "../api/cryptoApi";
import CoinCard from "../components/CoinCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const Dashboard = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ["coins"],
    queryFn: getCoins,
    staleTime: 300000,
  });

  if (isPending) return <Loader />;

  if (error) return <ErrorMessage message={error.message} />;

  return (
    <>
      <h1>Top Cryptocurrencies</h1>

      <div className="coin-container">
        {data.map((coin) => (
          <CoinCard key={coin.id} coin={coin} />
        ))}
      </div>
    </>
  );
};

export default Dashboard;