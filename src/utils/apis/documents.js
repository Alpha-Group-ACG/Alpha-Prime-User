import axiosInstance from "../axiosInstance";

// Upload user document
export const uploadUserDocument = async ({ idToken, docType, file }) => {
  const formData = new FormData();
  formData.append("doc_type", docType);
  formData.append("file", file);

  const config = {
    headers: {
      Authorization: `Bearer ${idToken}`,
      "Content-Type": "multipart/form-data",
    },
  };

  const response = await axiosInstance.post(
    "/user/documents/upload/",
    formData,
    config
  );
  return response?.data ?? response;
};

export default uploadUserDocument;


