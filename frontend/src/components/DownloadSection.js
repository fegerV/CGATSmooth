import React from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';

const DownloadSection = ({ sessionId, filename, downloadUrl }) => {
  const { t } = useTranslation();

  if (!downloadUrl) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Download className="w-6 h-6 mr-2 text-green-600" />
        <h2 className="text-xl font-semibold">{t('downloadSection.title')}</h2>
      </div>
      
      <p className="text-gray-600 mb-4">
        {t('downloadSection.fileReady')}
      </p>
      
      <a
        href={downloadUrl}
        download={filename}
        className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors"
      >
        <Download className="w-5 h-5 mr-2" />
        {t('downloadSection.downloadFile')}
      </a>
    </div>
  );
};

export default DownloadSection;