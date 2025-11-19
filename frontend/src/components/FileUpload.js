import React from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, FileText } from 'lucide-react';

const FileUpload = ({ onFileUpload, loading }) => {
  const { t } = useTranslation();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Upload className="w-6 h-6 mr-2 text-blue-600" />
        <h2 className="text-xl font-semibold">{t('uploadSection.title')}</h2>
      </div>
      
      <p className="text-gray-600 mb-4">{t('uploadSection.description')}</p>
      
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        
        <p className="text-gray-600 mb-2">
          {t('uploadSection.dragDrop')}
        </p>
        
        <p className="text-sm text-gray-500 mb-4">
          {t('uploadSection.supportedFormats')}
        </p>
        
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          disabled={loading}
        >
          {loading ? t('uploadSection.uploading') : t('uploadSection.selectFile')}
        </button>
        
        <input
          id="file-input"
          type="file"
          accept=".txt,.cgats"
          onChange={handleFileChange}
          className="hidden"
          disabled={loading}
        />
      </div>
    </div>
  );
};

export default FileUpload;