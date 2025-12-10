import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchLogs = createAsyncThunk('hydration/fetchLogs', async (_, thunkAPI) => {
  try {
    const res = await api.get('/logs');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data);
  }
});

export const addLog = createAsyncThunk('hydration/addLog', async (logData, thunkAPI) => {
  try {
    const res = await api.post('/logs', logData);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data);
  }
});

export const deleteLog = createAsyncThunk('hydration/deleteLog', async (logId, thunkAPI) => {
    try {
      await api.delete(`/logs/${logId}`);
      return logId;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  });

const initialState = {
  logs: [],
  loading: true,
  error: null,
  dailyTotal: 0
};

const hydrationSlice = createSlice({
  name: 'hydration',
  initialState,
  reducers: {
    socketLogAdded: (state, action) => {
        state.logs.unshift(action.payload);
        state.dailyTotal += action.payload.amount;
    },
    socketLogDeleted: (state, action) => {
        const index = state.logs.findIndex(log => log._id === action.payload);
        if (index !== -1) {
            state.dailyTotal -= state.logs[index].amount;
            state.logs.splice(index, 1);
        }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.logs = action.payload;
        // Simple daily total calc (assuming logs handles date filter or we filter here)
        // For prototype, we'll sum everything returned (assuming default GET /logs is all history or today? API said sorted date, maybe limit?)
        // Let's assume for Dashboard we might want to filter only today
        const today = new Date().setHours(0,0,0,0);
        state.dailyTotal = action.payload
            .filter(log => new Date(log.date).setHours(0,0,0,0) === today)
            .reduce((sum, log) => sum + log.amount, 0);
        state.loading = false;
      })
      .addCase(addLog.fulfilled, (state, action) => {
        state.logs.unshift(action.payload);
        state.dailyTotal += action.payload.amount;
      })
      .addCase(deleteLog.fulfilled, (state, action) => {
        const index = state.logs.findIndex(log => log._id === action.payload);
        if (index !== -1) {
            state.dailyTotal -= state.logs[index].amount;
            state.logs.splice(index, 1);
        }
      });
  }
});

export const { socketLogAdded, socketLogDeleted } = hydrationSlice.actions;
export default hydrationSlice.reducer;
