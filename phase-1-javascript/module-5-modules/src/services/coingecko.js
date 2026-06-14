// ----------------------------------------------------------------------------
// services/coingecko.js — everything about talking to the CoinGecko API lives
// here. "services" = the boundary between our app and the outside world.
// If the API changes, this is the ONLY file we touch.
// ----------------------------------------------------------------------------

const API_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&price_change_percentage=24h';

// TODO: ____ export this function so main.js can call it.
async function fetchCoins() {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}
