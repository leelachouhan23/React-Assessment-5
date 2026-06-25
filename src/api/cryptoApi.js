const BASE_URL = "https://api.coingecko.com/api/v3";

export const getCoins = async () => {
  const response = await fetch(
    `${BASE_URL}/coins/markets?vs_currency=usd`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coins");
  }

  return response.json();
};

export const getCoinDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}/coins/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coin details");
  }

  return response.json();
};