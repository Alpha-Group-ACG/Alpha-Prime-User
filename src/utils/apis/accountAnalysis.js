import axiosInstance from "../axiosInstance";

export const getAccountAnalysis = async (idToken, id) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  };

  try {
    const response = await axiosInstance.get(
      `account/admin/insight-analysis/${id}`,
      config
    );
    return response;
  } catch (error) {
    console.error(
      "Error fetching Account List ",
      error.response?.data || error.message
    );
    throw error;
  }
};
