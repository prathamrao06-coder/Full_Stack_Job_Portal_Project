import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../services/api'
import { clearToken, clearUser, getToken, getUser, setToken, setUser } from '../utils/storage'

export const registerUser = createAsyncThunk('auth/register', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/register', payload)
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Registration failed' })
  }
})

export const loginUser = createAsyncThunk('auth/login', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/login', payload)
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Login failed' })
  }
})

const initialState = {
  token: getToken(),
  user: getUser(),
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.user = null
      clearToken()
      clearUser()
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = 'succeeded'
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.message || 'Registration failed'
      })
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const token = action.payload?.access || action.payload?.token
        const user = action.payload?.user || null
        state.token = token || null
        state.user = user
        if (token) setToken(token)
        if (user) setUser(user)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.detail || action.payload?.message || 'Login failed'
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer

