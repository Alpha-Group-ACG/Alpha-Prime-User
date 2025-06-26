import axiosInstance from "../axiosInstance";

export const getPayoutList = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };
  try {
    const response = await axiosInstance.get(`/user/payout/list/`, config);
    return response;
  } catch (error) {
    console.error(
      "Error fetching Payout LIst",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getEligibleAccount = async (idToken) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  };
  try {
    const response = await axiosInstance.get(
      `/user/payout/eligible-accounts/`,
      config
    );
    return response;
  } catch (error) {
    console.error(
      "Error fetching Payout Eligible Account",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const payoutRequest = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post(
      "/user/payout/request/",
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error fetching payout request", error);
    throw error;
  }
};
// POST and GET for /user/api/deel/
export const verificationPostRequest = async (idToken, data, path) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post(
      `/user/api/${path}/`,
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error in Deel POST request", error);
    throw error;
  }
};

// POST and GET for /user/api/wire/

export const paymentGetRequest = async (idToken, path) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },  
    };
    const response = await axiosInstance.get(`/user/api/${path}/`, config);
    return response;
  } catch (error) {
    console.error("Error in Wire GET request", error);
    throw error;
  }
};
