import axiosInstance from "../axiosInstance";

export const registerUser = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post("/auth/register/", data, config);
    return response;
  } catch (error) {
    console.error("Error registering users:", error);
    throw error;
  }
};

export const userLogin = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post("/auth/login/", data, config);
    return response;
  } catch (error) {
    console.error("Error fetching user login details:", error);
    throw error;
  }
};

export const resetPass = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post(
      "/auth/reset-password/",
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error reseting password:", error);
    throw error;
  }
};

export const changePass = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.post(
      "/auth/change-password/",
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error changing password:", error);
    throw error;
  }
};

export const getProfile = async (idToken) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.get(
      "/auth/settings/my-profile/",
      config
    );
    return response;
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
};
export const updateProfile = async (idToken, data) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    };
    const response = await axiosInstance.patch(
      "/auth/update-profile/",
      data,
      config
    );
    return response;
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }}
  export const refreshToken = async (idToken, data) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      };
      const response = await axiosInstance.post("/auth/refresh/", data, config);
      return response;
    } catch (error) {
      console.error("Error refresh token:", error);
      throw error;
    }
  };
