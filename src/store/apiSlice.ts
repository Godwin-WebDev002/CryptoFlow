// store/apiSlice.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Coin } from "../types/crypto";

export const cryptoApi = createApi({
  reducerPath: "cryptoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.coingecko.com/api/v3/" }),
  // ADD THIS LINE:
  tagTypes: ["Coins"],
  endpoints: (builder) => ({
    getMarketData: builder.query<Coin[], string>({
      query: (currency = "usd") =>
        `coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=10&page=1`,
      providesTags: ["Coins"], // Now this 'Coins' string is allowed
    }),
  }),
});

export const { useGetMarketDataQuery } = cryptoApi;
