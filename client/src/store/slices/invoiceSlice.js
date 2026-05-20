import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axiosConfig';

export const createNewInvoice = createAsyncThunk('invoice/create', async (invoiceData, thunkAPI) => {
  try {
    const response = await API.post('/invoices/createInvoice', invoiceData);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState: {
    invoices: [],
    loading: false,
    success: false,
  },
  reducers: {
    resetStatus: (state) => { state.success = false; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createNewInvoice.pending, (state) => { state.loading = true; })
      .addCase(createNewInvoice.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.invoices.push(action.payload);
      })
      .addCase(createNewInvoice.rejected, (state) => { state.loading = false; });
  },
});

export const { resetStatus } = invoiceSlice.actions;
export default invoiceSlice.reducer;