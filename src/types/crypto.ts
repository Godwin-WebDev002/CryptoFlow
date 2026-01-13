// types/crypto.ts
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
}

export interface WatchlistState {
  favorites: string[]; // Array of coin IDs
  toggleFavorite: (id: string) => void;
}
