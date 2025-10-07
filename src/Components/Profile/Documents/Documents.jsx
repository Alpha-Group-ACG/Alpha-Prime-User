import React, { useState } from "react";
import { Flex } from "antd";
import { useTheme } from "../../../Context/ThemeContext";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import "./Documents.scss";
import { useSelector } from "react-redux";
import { uploadUserDocument } from "../../../utils/apis/documents";
import CustomNotification from "../../../ReusableComponents/CustomNotification/CustomNotification";

const Documents = () => {
  const [selectedDocType, setSelectedDocType] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const { idToken } = useSelector((state) => state.auth);

  const documentTypes = [
    { value: "KYC", label: "KYC Document" },
    { value: "CONTRACT", label: "Contract Document" },
    { value: "BANK_STATEMENT", label: "Bank Statement" },
    { value: "PROOF_OF_ADDRESS", label: "Proof of Address" },
    { value: "PASSPORT", label: "Passport" },
    { value: "DRIVING_LICENSE", label: "Driving License" },
  ];

  const handleDocTypeChange = (value) => {
    setSelectedDocType(value);
    setSelectedFile(null); // Reset file when document type changes
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 10 * 1024 * 1024; // 10 MB in bytes
    if (file.size > maxSize) {
      CustomNotification.show(
        "File size exceeds 10MB limit. Please choose a smaller file.",
        400
      );
      setSelectedFile(null);
      // Reset the input value so user can select again
      document.getElementById("fileInput").value = "";
      return;
    }
    setSelectedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDocType || !selectedFile) {
      CustomNotification.show(
        "Please select a document type and upload a file",
        400
      );
      return;
    }

    setIsUploading(true);

    try {
      await uploadUserDocument({
        idToken,
        docType: selectedDocType,
        file: selectedFile,
      });

      CustomNotification.show("Document uploaded successfully!", 200);

      // Reset form
      setSelectedDocType("");
      setSelectedFile(null);
      document.getElementById("fileInput").value = "";
    } catch (error) {
      console.error("Upload error:", error);
      const msg =
        error?.response?.data?.detail ||
        error?.message ||
        "Failed to upload document. Please try again.";
      CustomNotification.show(msg, 400);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Flex
      className={`documents-container ${isDark ? "dark-mode" : "light-mode"}`}
      vertical
    >
      <div className="documents-header">
        <h2>Document Upload</h2>
        <p>Upload your required documents for verification</p>
      </div>

      <form onSubmit={handleSubmit} className="upload-form">
        <Flex className="form-group" vertical>
          <SimpleDropdown
            label="Select Document Type"
            placeholder="Choose document type..."
            value={selectedDocType}
            onChange={handleDocTypeChange}
            options={documentTypes}
          />
        </Flex>

        <Flex className="form-group" vertical>
          <label htmlFor="fileInput" className="form-label">
            Upload File *
          </label>
          <div className="file-input-container">
            <input
              type="file"
              id="fileInput"
              onChange={handleFileChange}
              className="file-input"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              required
            />
            <div className="file-input-display">
              {selectedFile ? (
                <div className="file-selected">
                  <span className="file-icon">📄</span>
                  <span className="file-name">{selectedFile.name}</span>
                  <span className="file-size">
                    ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
              ) : (
                <div className="file-placeholder">
                  <span className="upload-icon">📁</span>
                  <span>Click to select file or drag and drop</span>
                </div>
              )}
            </div>
          </div>
          <p className="file-hint">
            Supported formats: PDF, JPG, PNG, DOC, DOCX (Max size: 10MB)
          </p>
        </Flex>

        <button
          type="submit"
          className={`submit-btn ${isUploading ? "uploading" : ""}`}
          disabled={!selectedDocType || !selectedFile || isUploading}
        >
          {isUploading ? (
            <>
              <span className="spinner"></span>
              Uploading...
            </>
          ) : (
            "Upload Document"
          )}
        </button>
      </form>
    </Flex>
  );
};

export default Documents;
