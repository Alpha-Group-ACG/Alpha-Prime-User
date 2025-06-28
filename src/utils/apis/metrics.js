import axiosInstance from "../axiosInstance";

export const getAccountMetrics = async (idToken, id) => {
  const config = {
    headers: idToken
      ? {
          Authorization: `Bearer ${idToken}`,
        }
      : {},
  };

  try {
    const { data } = await axiosInstance.get(`/account/metrics/${id}`, config);
    return data;
  } catch (error) {
    console.error(
      "Error fetching account metrics:",
      error?.response?.data || error?.message
    );
    throw error;
  }
};

export const getBalanceEquity = async (idToken, id) => {
  const config = {
    headers: idToken
      ? {
          Authorization: `Bearer ${idToken}`,
        }
      : {},
  };

  try {
    const { data } = await axiosInstance.get(
      `/account/balance-equity/${id}/`,
      config
    );
    return data;
  } catch (error) {
    console.error(
      "Error fetching balance equity:",
      error?.response?.data || error?.message
    );
    throw error;
  }
};

export const getAccountAnalysis = async (idToken, id) => {
  const config = {
    headers: idToken
      ? {
          Authorization: `Bearer ${idToken}`,
        }
      : {},
  };

  try {
    const { data } = await axiosInstance.get(
      `/account/admin/insight-analysis/${id}`,
      config
    );
    return data;
  } catch (error) {
    console.error(
      "Error fetching account analysis:",
      error?.response?.data || error?.message
    );
    throw error;
  }
};

export const updateAccountMetrics = async (idToken, id, data) => {
  const config = {
    headers: idToken
      ? {
          Authorization: `Bearer ${idToken}`,
        }
      : {},
  };

  try {
    const response = await axiosInstance.patch(
      `/account/update-permission/${id}/`,
      data,
      config
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error updating account metrics:",
      error?.response?.data || error?.message
    );
    throw error;
  }
};



export const getAccountLoginIds = async (idToken, id) => {
  const config = {
    headers: idToken
      ? {
          Authorization: `Bearer ${idToken}`,
        }
      : {},
  };

  try {
    const { data } = await axiosInstance.get(`/account/user-account-names/`, config);
    return data;
  } catch (error) {
    console.error(
      "Error fetching account ids:",
      error?.response?.data || error?.message
    );
    throw error;
  }
};