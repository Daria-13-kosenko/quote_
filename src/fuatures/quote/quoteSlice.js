import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchRandomQuote = createAsyncThunk(
  'quote/fetchRandomQuote',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://dummyjson.com/quotes/random')
      return response.data
    } catch (error) {
      return rejectWithValue(error?.message || 'Error')
    }
  },
)

const initialState = {
  quote: '',
  author: '',
  status: 'idle',
  error: null,
}

const quoteSlice = createSlice({
  name: 'quote',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomQuote.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchRandomQuote.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.quote = action.payload.quote
        state.author = action.payload.author
      })
      .addCase(fetchRandomQuote.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Не удалось загрузить'
      })
  },
})

export default quoteSlice.reducer
