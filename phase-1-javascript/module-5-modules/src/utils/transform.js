// ----------------------------------------------------------------------------
// utils/transform.js — pure data transforms (your Module 3 work, relocated).
// These belong together because they share one job: shaping coin data.
// ----------------------------------------------------------------------------

// TODO: ____ export each of these four functions (add `export` before each).

function searchCoins(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (coin) =>
      coin.name.toLowerCase().includes(q) ||
      coin.symbol.toLowerCase().includes(q),
  );
}

function sortCoins(list, key) {
  const copy = [...list];
  switch (key) {
    case 'price':
      return copy.sort((a, b) => b.current_price - a.current_price);
    case 'change':
      return copy.sort(
        (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
      );
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'market_cap':
    default:
      return copy.sort((a, b) => b.market_cap - a.market_cap);
  }
}

function getStats(list) {
  const totalCap = list.reduce((sum, coin) => sum + coin.market_cap, 0);
  const topGainer =
    list.length === 0
      ? null
      : list.reduce((best, coin) =>
          coin.price_change_percentage_24h > best.price_change_percentage_24h
            ? coin
            : best,
        );
  return { count: list.length, totalCap, topGainer };
}
