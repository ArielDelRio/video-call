import { Action, State } from "./types";

export function fileTransferReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SIDEBAR_OPEN":
      return { ...state, sidebarOpen: true };
    case "SIDEBAR_CLOSE":
      return { ...state, sidebarOpen: false };
    case "SIDEBAR_TOGGLE":
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "ADD_TRANSFER": {
      const exists = state.transfers.some((t) => t.bid === action.payload.bid);
      const transfers = exists
        ? state.transfers.map((t) =>
            t.bid === action.payload.bid ? action.payload : t
          )
        : [action.payload, ...state.transfers];
      return { ...state, transfers };
    }
    case "REMOVE_FILE": {
      const { bid, fileId } = action.payload;

      const transfers = state.transfers.map((t) => {
        if (t.bid === bid) {
          return {
            ...t,
            files: t.files.filter((f) => f.id !== fileId),
          };
        }
        return t;
      });

      if (transfers.some((t) => t.bid === bid && t.files.length === 0)) {
        return {
          ...state,
          transfers: transfers.filter((t) => t.bid !== bid),
        };
      }

      return { ...state, transfers };
    }
    case "RESET":
      return {
        ...state,
        loading: false,
        error: null,
        transfers: [],
      };
    default:
      return state;
  }
}

export const getInitialState = (): State => ({
  sidebarOpen: false,
  loading: false,
  error: null,
  transfers: [],
});
