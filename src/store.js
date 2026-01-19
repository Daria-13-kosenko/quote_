import { configureStore } from '@reduxjs/toolkit'
import quoteReducer from './fuatures/quote/quoteSlice'

const store = configureStore({
  reducer: {
    quote: quoteReducer,
  },
})

export default store
