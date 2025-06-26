import axiosInstance from "../axiosInstance";

export const getUserProfile = async (idToken) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  };

  try {
    const { data } = await axiosInstance.get(
      `auth/settings/my-profile/`,
      config
    );
    return data;
  } catch (error) {
    console.error(
      "Error fetching User Profile ",
      error?.response?.data || error.message
    );
    throw error;
  }
};

export const updateUserProfile = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post(
      `auth/settings/my-profile/`,
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error Updating User:", error);
    throw error;
  }
};

export const getCertificatesList = async (idToken, params = {}) => {
  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    params,
  };

  try {
    const { data } = await axiosInstance.get(
      `/account/certificates-list/`,
      config
    );
    return data;
  } catch (error) {
    console.error(
      "Error fetching certificates list:",
      error?.response?.data || error.message
    );
    throw error;
  }
};
