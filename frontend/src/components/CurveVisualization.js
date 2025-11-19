import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTranslation } from 'react-i18next';
import { BarChart3 } from 'lucide-react';

const CurveVisualization = ({ originalData, smoothedData }) => {
  const { t } = useTranslation();

  const prepareChartData = (data) => {
    if (!data || !data.data) return [];
    
    return data.data.map((row, index) => {
      const point = {
        index: index,
        sampleId: row.SAMPLE_ID || index + 1
      };
      
      // Add CMYK values
      if (row.CMYK_C !== undefined) point.C = row.CMYK_C;
      if (row.CMYK_M !== undefined) point.M = row.CMYK_M;
      if (row.CMYK_Y !== undefined) point.Y = row.CMYK_Y;
      if (row.CMYK_K !== undefined) point.K = row.CMYK_K;
      
      return point;
    });
  };

  const originalChartData = prepareChartData(originalData);
  const smoothedChartData = prepareChartData(smoothedData);

  const colors = {
    C: '#0066CC',
    M: '#CC0066',
    Y: '#FFCC00',
    K: '#333333'
  };

  const renderChart = (data, title) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="sampleId" 
            label={{ value: t('dataTable.sampleId'), position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            label={{ value: 'Value', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip />
          <Legend />
          {data.length > 0 && data[0].C !== undefined && (
            <Line type="monotone" dataKey="C" stroke={colors.C} name="Cyan" strokeWidth={2} dot={false} />
          )}
          {data.length > 0 && data[0].M !== undefined && (
            <Line type="monotone" dataKey="M" stroke={colors.M} name="Magenta" strokeWidth={2} dot={false} />
          )}
          {data.length > 0 && data[0].Y !== undefined && (
            <Line type="monotone" dataKey="Y" stroke={colors.Y} name="Yellow" strokeWidth={2} dot={false} />
          )}
          {data.length > 0 && data[0].K !== undefined && (
            <Line type="monotone" dataKey="K" stroke={colors.K} name="Black" strokeWidth={2} dot={false} />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <BarChart3 className="w-6 h-6 mr-2 text-blue-600" />
        <h2 className="text-xl font-semibold">{t('visualizationSection.title')}</h2>
      </div>
      
      {originalData && (
        renderChart(originalChartData, t('visualizationSection.originalCurves'))
      )}
      
      {smoothedData && (
        renderChart(smoothedChartData, t('visualizationSection.smoothedCurves'))
      )}
    </div>
  );
};

export default CurveVisualization;