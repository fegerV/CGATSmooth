import React from 'react';
import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';

const SmoothingControls = ({ smoothness, onSmoothnessChange, onApplySmoothing, loading }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Settings className="w-6 h-6 mr-2 text-blue-600" />
        <h2 className="text-xl font-semibold">{t('smoothingSection.title')}</h2>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('smoothingSection.smoothness')}: {smoothness.toFixed(1)}
        </label>
        
        <input
          type="range"
          min="0.1"
          max="10.0"
          step="0.1"
          value={smoothness}
          onChange={(e) => onSmoothnessChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          disabled={loading}
        />
        
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0.1 ({t('smoothingSection.smoothnessDescription').split(',')[0]})</span>
          <span>10.0 ({t('smoothingSection.smoothnessDescription').split(',')[1]})</span>
        </div>
        
        <p className="text-sm text-gray-600 mt-2">
          {t('smoothingSection.smoothnessDescription')}
        </p>
      </div>
      
      <button
        onClick={onApplySmoothing}
        disabled={loading}
        className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
      >
        {loading ? t('smoothingSection.applying') : t('smoothingSection.applySmoothing')}
      </button>
    </div>
  );
};

export default SmoothingControls;