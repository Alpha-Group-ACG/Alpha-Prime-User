import { deAuthenticate } from "./reducers/authSlice";
import { clearPersistedData } from "./store";

export const deAuthenticates = (dispatch) => {
  dispatch(deAuthenticate());
  clearPersistedData();
};
