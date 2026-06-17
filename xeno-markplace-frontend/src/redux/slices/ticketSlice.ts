import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "@redux/store";
import { InitialState, ReduxState } from "@api/common";
import { ITicket, userTicketApi } from "@api/userTicketApi";
import { NFTDetail } from "@api/nftApi";

type TicketState = {
  tickets: ReduxState<ITicket>;
};

const initialState: TicketState = {
  tickets: InitialState,
};

export const getTickets = createAsyncThunk<ITicket, { ticketId: number }>(
  "markets/nfts/ticket/balance/",
  async (params, { rejectWithValue }) => {
    try {
      const response = await userTicketApi.getTickets({
        ticketId: params.ticketId,
      });
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue(err.response.data);
    }
  }
);

export const useTicket = createAsyncThunk<
  NFTDetail,
  {
    ticketId: number;
    nftSalePackageId: number;
    beforeCall?: () => void;
    error?: (err: any) => void;
    success?: (data: any) => void;
    endCall?: () => void;
  }
>("markets/nfts/ticket/use", async (params, { rejectWithValue }) => {
  try {
    params?.beforeCall?.();
    const result = await userTicketApi.useTickets({
      ticketId: params.ticketId,
      nftSalePackageId: params.nftSalePackageId,
    });
    params?.success?.(result);
    return result;
  } catch (err: any) {
    params?.error?.(err.response?.errors || err);
    if (!err.response) {
      throw err;
    }
    return rejectWithValue(err.response.data);
  } finally {
    params?.endCall?.();
  }
});

const ticketSlice = createSlice({
  name: "tickets",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTickets.pending, (state, action) => {
        state.tickets.loading = true;
        state.tickets.currentRequestId = action.meta.requestId;
      })
      .addCase(getTickets.fulfilled, (state, { payload, ...action }) => {
        state.tickets.error = false;
        state.tickets.params = action.meta.arg;
        state.tickets.loading = false;
        state.tickets.data = payload;
      })
      .addCase(getTickets.rejected, (state) => {
        state.tickets.loading = false;
        state.tickets.error = true;
      });
  },
});

export const selectTickets = (state: RootState) => state.ticket.tickets;

export default ticketSlice.reducer;
