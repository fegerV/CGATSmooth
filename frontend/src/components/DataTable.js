import React from 'react';
import { useTranslation } from 'react-i18next';

const DataTable = ({ originalData, smoothedData }) => {
  const { t } = useTranslation();

  if (!originalData || !smoothedData) return null;

  const getCMYKFields = (data) => {
    if (!data || !data.fields) return [];
    return data.fields.filter(field => field.startsWith('CMYK_'));
  };

  const getCellValue = (row, field) => {
    if (typeof row[field] === 'object' && row[field] !== null) {
      return row[field].smoothed || row[field].original || 0;
    }
    return row[field] || 0;
  };

  const getDifference = (originalRow, smoothedRow, field) => {
    const original = originalRow[field] || 0;
    const smoothed = smoothedRow[field] || 0;
    return smoothed - original;
  };

  const getChangeColor = (difference) => {
    if (Math.abs(difference) < 0.01) return 'text-gray-600';
    if (difference > 0) return 'text-green-600 font-semibold';
    return 'text-red-600 font-semibold';
  };

  const cmykFields = getCMYKFields(originalData);
  const maxRows = Math.min(10, originalData.data.length); // Show first 10 rows

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">{t('dataTable.title')}</h2>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t('dataTable.sampleId')}
              </th>
              {cmykFields.map(field => (
                <th key={field} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {field}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {originalData.data.slice(0, maxRows).map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row.SAMPLE_ID || index + 1}
                </td>
                {cmykFields.map(field => {
                  const original = getCellValue(row, field);
                  const smoothed = getCellValue(smoothedData.data[index], field);
                  const difference = getDifference(row, smoothedData.data[index], field);
                  
                  return (
                    <td key={field} className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex flex-col">
                        <span className="text-gray-600">
                          {original.toFixed(3)}
                        </span>
                        <span className={getChangeColor(difference)}>
                          {difference !== 0 && (
                            <>
                              {smoothed.toFixed(3)}
                              <span className="text-xs ml-1">
                                ({difference > 0 ? '+' : ''}{difference.toFixed(3)})
                              </span>
                            </>
                          )}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {originalData.data.length > maxRows && (
        <p className="text-sm text-gray-500 mt-4">
          Showing first {maxRows} of {originalData.data.length} rows
        </p>
      )}
    </div>
  );
};

export default DataTable;