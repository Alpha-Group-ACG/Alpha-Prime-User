import axiosInstance from "../axiosInstance";

// 1. Fetch Funded Account Stats
export const getFundedAccountStats = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(
      `/account/funded-account-stats/`,
      config
    );
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Funded Account Stats:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// 2. Fetch Lots PnL
export const getLotsPnL = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(`/account/lots-pnl/`, config);
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Lots PnL:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// 3. Fetch Qualified Account List
export const getQualifiedAccountList = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(
      `/account/qualified-list/`,
      config
    );
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Qualified Account List:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// 4. Fetch Performance Chart
export const getPerformanceChart = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(
      `/account/performance-chart/`,
      config
    );
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Performance Chart:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// 5. Fetch Account Statistics
export const getAccountStatistics = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(
      `/account/account-statitics/`,
      config
    );
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Account Statistics:",
      error.response?.data || error.message
    );
    throw error;
  }
};
