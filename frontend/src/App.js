import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import FileUpload from './components/FileUpload';
import SmoothingControls from './components/SmoothingControls';
import CurveVisualization from './components/CurveVisualization';
import DataTable from './components/DataTable';
import DownloadSection from './components/DownloadSection';
import LanguageSelector from './components/LanguageSelector';
import { FileText, Settings, BarChart3, Download, AlertCircle } from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const { t } = useTranslation();
  
  const [sessionId, setSessionId] = useState(null);
  const [originalData, setOriginalData] = useState(null);
  const [smoothedData, setSmoothedData] = useState(null);
  const [smoothness, setSmoothness] = useState(1.0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [filename, setFilename] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setSessionId(response.data.session_id);
      setOriginalData(response.data.data);
      setSmoothedData(null);
      setDownloadUrl(null);
      setFilename(file.name);
      
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.detail || t('errors.uploadFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleApplySmoothing = async () => {
    if (!sessionId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/smooth`, {
        session_id: sessionId,
        smoothness: smoothness,
      });
      
      setSmoothedData(response.data.smoothed_data);
      setDownloadUrl(`${API_BASE_URL}/download/${sessionId}`);
      setFilename(response.data.output_filename);
      
    } catch (err) {
      console.error('Smoothing error:', err);
      setError(err.response?.data?.detail || t('errors.smoothingFailed'));
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setSessionId(null);
    setOriginalData(null);
    setSmoothedData(null);
    setSmoothness(1.0);
    setError(null);
    setDownloadUrl(null);
    setFilename(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <FileText className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
                <p className="text-sm text-gray-600">{t('subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              {sessionId && (
                <button
                  onClick={resetApp}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6 flex items-center">
            <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
            <span className="text-red-800">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* File Upload */}
          <FileUpload onFileUpload={handleFileUpload} loading={loading} />
          
          {/* Smoothing Controls */}
          {originalData && (
            <SmoothingControls
              smoothness={smoothness}
              onSmoothnessChange={setSmoothness}
              onApplySmoothing={handleApplySmoothing}
              loading={loading}
            />
          )}
        </div>

        {/* Visualization */}
        {(originalData || smoothedData) && (
          <div className="mb-8">
            <CurveVisualization 
              originalData={originalData} 
              smoothedData={smoothedData} 
            />
          </div>
        )}

        {/* Data Table */}
        {originalData && smoothedData && (
          <div className="mb-8">
            <DataTable 
              originalData={originalData} 
              smoothedData={smoothedData} 
            />
          </div>
        )}

        {/* Download Section */}
        {downloadUrl && (
          <DownloadSection 
            sessionId={sessionId}
            filename={filename}
            downloadUrl={downloadUrl}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            CGATS Curve Smoother - Professional color profile linearization tool
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;