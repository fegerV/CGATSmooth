import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import FileUpload from './components/FileUpload';
import SmoothingControls from './components/SmoothingControls';
import CurveVisualization from './components/CurveVisualization';
import DataTable from './components/DataTable';
import DownloadSection from './components/DownloadSection';
import LanguageSelector from './components/LanguageSelector';
import AboutPage from './components/AboutPage';
import { FileText, AlertCircle, Sparkles, ShieldCheck, LineChart, Download } from 'lucide-react';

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
  const [showAbout, setShowAbout] = useState(false);

  const heroHighlights = [
    { icon: Sparkles, key: 'hero.highlights.algorithm' },
    { icon: ShieldCheck, key: 'hero.highlights.quality' },
    { icon: LineChart, key: 'hero.highlights.analysis' },
    { icon: Download, key: 'hero.highlights.delivery' }
  ];

  const heroMetrics = [
    { value: '250+', labelKey: 'hero.metrics.curves.label', descriptionKey: 'hero.metrics.curves.description' },
    { value: '0.5s', labelKey: 'hero.metrics.speed.label', descriptionKey: 'hero.metrics.speed.description' },
    { value: '2', labelKey: 'hero.metrics.formats.label', descriptionKey: 'hero.metrics.formats.description' }
  ];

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

  const scrollToUpload = () => {
    const uploadSection = document.getElementById('upload-section');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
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
              <button
                onClick={() => setShowAbout(true)}
                className="text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                {t('about.title')}
              </button>
              {sessionId && (
                <button
                  onClick={resetApp}
                  className="text-sm text-gray-600 hover:text-gray-900 underline"
                >
                  {t('actions.reset')}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <p className="uppercase text-sm tracking-widest text-blue-100 mb-3">
                {t('hero.eyebrow')}
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {t('hero.title')}
              </h2>
              <p className="text-lg text-blue-100 leading-relaxed mb-6">
                {t('hero.description')}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToUpload}
                  className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-md shadow hover:bg-blue-50 transition"
                >
                  {t('hero.ctaPrimary')}
                </button>
                <button
                  onClick={() => setShowAbout(true)}
                  className="border border-white text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition"
                >
                  {t('hero.ctaSecondary')}
                </button>
              </div>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {heroMetrics.map((metric, index) => (
                  <div key={index} className="bg-white/10 p-4 rounded-lg border border-white/20">
                    <p className="text-3xl font-bold text-white">{metric.value}</p>
                    <p className="text-sm uppercase tracking-wide text-blue-100">
                      {t(metric.labelKey)}
                    </p>
                    <p className="text-sm text-blue-100 mt-2">
                      {t(metric.descriptionKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur">
              <h3 className="text-2xl font-semibold text-white mb-6">
                {t('hero.highlights.title')}
              </h3>
              <div className="space-y-4">
                {heroHighlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start bg-white/5 rounded-xl p-4 hover:bg-white/10 transition"
                    >
                      <div className="p-3 bg-white/10 rounded-lg mr-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {t(`${item.key}.title`)}
                        </p>
                        <p className="text-sm text-blue-100">
                          {t(`${item.key}.description`)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6 flex items-center">
            <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
            <span className="text-red-800">{error}</span>
          </div>
        )}

        <section id="upload-section" className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <FileUpload onFileUpload={handleFileUpload} loading={loading} />
          {originalData && (
            <SmoothingControls
              smoothness={smoothness}
              onSmoothnessChange={setSmoothness}
              onApplySmoothing={handleApplySmoothing}
              loading={loading}
            />
          )}
        </section>

        {(originalData || smoothedData) && (
          <section className="mb-10">
            <CurveVisualization 
              originalData={originalData} 
              smoothedData={smoothedData} 
            />
          </section>
        )}

        {originalData && smoothedData && (
          <section className="mb-10">
            <DataTable 
              originalData={originalData} 
              smoothedData={smoothedData} 
            />
          </section>
        )}

        {downloadUrl && (
          <section>
            <DownloadSection 
              sessionId={sessionId}
              filename={filename}
              downloadUrl={downloadUrl}
            />
          </section>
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

      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}
    </div>
  );
}

export default App;
