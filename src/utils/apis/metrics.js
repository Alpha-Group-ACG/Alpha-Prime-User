import axiosInstance from "../axiosInstance";

export const getAccountMetrics = async (idToken, params = {}, id) => {
  if (!idToken) {
    console.error("Missing ID Token — cannot fetch account metrics.");
    return;
  }

  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    console.log("Fetching account metrics with config:", config);

    const response = await axiosInstance.get(`/account/metrics/${id}`, config);
    return response;
  } catch (error) {
    console.error(
      "Error fetching Account Metrics:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getBalanceEquity = async (idToken, id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  };

  try {
    console.log("Fetching account metrics with config:", config);

    const response = await axiosInstance.get(
      `/account/balance-equity/${id}`,
      config
    );
    return response;
  } catch (error) {
    console.error(
      "Error fetching Account Metrics:",
      error.response?.data || error.message
    );
    throw error;
  }
};
