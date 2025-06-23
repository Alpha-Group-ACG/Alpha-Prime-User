import axiosInstance from "../axiosInstance";

export const getAccountList = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    console.log("Fetching account list with config:", config);

    const response = await axiosInstance.get(`/account/list/`, config);
    return response?.data;
  } catch (error) {
    console.error(
      "Error fetching Account Lists:",
      error.response?.data || error.message
    );
    throw error;
  }
};
