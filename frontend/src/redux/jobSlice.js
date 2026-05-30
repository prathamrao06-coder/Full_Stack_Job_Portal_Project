import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api } from '../services/api'

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (params, thunkAPI) => {
  try {
    const res = await api.get('/jobs', { params })
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Failed to fetch jobs' })
  }
})

export const searchJobs = createAsyncThunk('jobs/searchJobs', async (q, thunkAPI) => {
  try {
    const res = await api.get('/jobs/search', { params: { q } })
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Search failed' })
  }
})

export const fetchDashboard = createAsyncThunk('jobs/fetchDashboard', async (_, thunkAPI) => {
  try {
    const res = await api.get('/dashboard')
    return res.data
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Failed to load dashboard' })
  }
})

export const toggleSaveJob = createAsyncThunk('jobs/toggleSaveJob', async (jobId, thunkAPI) => {
  try {
    const res = await api.post(`/jobs/${jobId}/save`)
    return { jobId, saved: !!res.data?.saved }
  } catch (err) {
    return thunkAPI.rejectWithValue(err?.response?.data || { message: 'Failed to update saved job' })
  }
})

const initialState = {
  items: [],
  count: 0,
  page: 1,
  pageSize: 8,
  status: 'idle',
  error: null,
  savedJobIds: [],
  dashboard: {
    profile: null,
    applied_jobs: [],
    saved_jobs: [],
  },
}

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setPage(state, action) {
      state.page = action.payload
    },
    setPageSize(state, action) {
      state.pageSize = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Supports both DRF pagination ({count, results}) and plain arrays.
        if (Array.isArray(action.payload)) {
          state.items = action.payload
          state.count = action.payload.length
        } else {
          state.items = action.payload?.results || []
          state.count = action.payload?.count ?? state.items.length
        }
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to fetch jobs'
      })
      .addCase(searchJobs.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(searchJobs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload?.results || action.payload || []
        state.count = action.payload?.count ?? state.items.length
      })
      .addCase(searchJobs.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.message || 'Search failed'
      })
      .addCase(fetchDashboard.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.dashboard = {
          profile: action.payload?.profile || null,
          applied_jobs: action.payload?.applied_jobs || [],
          saved_jobs: action.payload?.saved_jobs || [],
        }
        state.savedJobIds = (action.payload?.saved_jobs || []).map((item) => item.job.id)
      })
      .addCase(fetchDashboard.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.message || 'Failed to load dashboard'
      })
      .addCase(toggleSaveJob.fulfilled, (state, action) => {
        const { jobId, saved } = action.payload
        if (saved) {
          if (!state.savedJobIds.includes(jobId)) state.savedJobIds.push(jobId)
        } else {
          state.savedJobIds = state.savedJobIds.filter((id) => id !== jobId)
        }
      })
  },
})

export const { setPage, setPageSize } = jobSlice.actions
export default jobSlice.reducer

