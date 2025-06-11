import axiosInstance from "../axiosInstance";

export const getFundingEval = async (idToken, params = {}, id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(
      `/account/funding-evaluation/`,
      config
    );
    return response;
  } catch (error) {
    console.error(
      "Error fetching Funding eval",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getAccountList = async (idToken, params = {}, id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const response = await axiosInstance.get(`/account/list/`, config);
    return response;
  } catch (error) {
    console.error(
      "Error fetching Account List ",
      error.response?.data || error.message
    );
    throw error;
  }
};
