import React, { useState } from 'react'
import { Flex } from 'antd'
import { useTheme } from '../../../Context/ThemeContext'
import SimpleDropdown from '../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown'
import './Documents.scss'

const Documents = () => {
  const [selectedDocType, setSelectedDocType] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const { darkMode } = useTheme()
  const isDark = darkMode === 'dark-mode'

  const documentTypes = [
    { value: 'kyc', label: 'KYC Document' },
    { value: 'contract', label: 'Contract Document' },
    { value: 'bank-statement', label: 'Bank Statement' },
    { value: 'proof-of-address', label: 'Proof of Address' },
    { value: 'passport-driving', label: 'Passport / Driving License' }
  ]

  const handleDocTypeChange = (value) => {
    setSelectedDocType(value)
    setSelectedFile(null) // Reset file when document type changes
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    setSelectedFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!selectedDocType || !selectedFile) {
      alert('Please select a document type and upload a file')
      return
    }

    setIsUploading(true)
    
    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('documentType', selectedDocType)
      formData.append('file', selectedFile)
      
      // Here you would typically make an API call to upload the file
      console.log('Uploading document:', {
        type: selectedDocType,
        file: selectedFile.name,
        size: selectedFile.size
      })
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Document uploaded successfully!')
      
      // Reset form
      setSelectedDocType('')
      setSelectedFile(null)
      document.getElementById('fileInput').value = ''
      
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload document. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Flex className={`documents-container ${isDark ? 'dark-mode' : 'light-mode'}`} vertical>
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
          className={`submit-btn ${isUploading ? 'uploading' : ''}`}
          disabled={!selectedDocType || !selectedFile || isUploading}
        >
          {isUploading ? (
            <>
              <span className="spinner"></span>
              Uploading...
            </>
          ) : (
            'Upload Document'
          )}
        </button>
      </form>
    </Flex>
  )
}

export default Documents