import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axiosConfig';

// --- 1. Register Action (Missing in your previous code) ---
export const register = createAsyncThunk('auth/register', async (userData, thunkAPI) => {
  try {
    const response = await API.post('/auth/register', userData);
    if (response.data) {
      localStorage.setItem('profileInfo', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "Registration failed";
    return thunkAPI.rejectWithValue(message);
  }
});

// --- 2. Login Action ---
export const login = createAsyncThunk('auth/login', async (userData, thunkAPI) => {
  try {
    const response = await API.post('/auth/login', userData);
    if (response.data) {
      localStorage.setItem('profileInfo', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "Login failed";
    return thunkAPI.rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    profile: JSON.parse(localStorage.getItem('profileInfo')) || null,
    isLoading: false,
    error: null,
  },
  reducers: {
    // Error saaf karne ke liye action
    resetError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      localStorage.removeItem('profileInfo');
      state.profile = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register Cases
      .addCase(register.pending, (state) => { state.isLoading = true; })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login Cases
      .addCase(login.pending, (state) => { state.isLoading = true; })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});


export const { logout, resetError } = authSlice.actions;
export default authSlice.reducer;