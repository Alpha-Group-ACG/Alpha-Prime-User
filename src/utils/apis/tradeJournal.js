import axiosInstance from "../axiosInstance";

export const getTradeJournal = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(`/account/trade-journal/`, config);
    return response;
  } catch (error) {
    console.error(
      "Error fetching  Trade Journal",
      error.response?.data || error.message
    );
    throw error;
  }
};
export const createTradeJournal = async (idToken, data) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  };

  try {
    const response = await axiosInstance.post(
      `/account/trade-journal/`,
      data,
      config
    );
    return response;
  } catch (error) {
    console.error(
      "Error fetching  Trade Journal",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const updateTradeJournal = async (idToken, data, params, id) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
      params,
    };
    const response = await axiosInstance.put(
      `account/trade-journal/${id}`, //2
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error updating trading journal:", error);
    throw error;
  }
};
