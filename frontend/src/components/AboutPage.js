import React from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Zap, BarChart3, Download, Globe, Palette, TrendingUp, CheckCircle2 } from 'lucide-react';

const AboutPage = ({ onClose }) => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <FileText className="w-8 h-8" />,
      titleKey: 'about.features.parsing.title',
      descKey: 'about.features.parsing.description'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      titleKey: 'about.features.smoothing.title',
      descKey: 'about.features.smoothing.description'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      titleKey: 'about.features.visualization.title',
      descKey: 'about.features.visualization.description'
    },
    {
      icon: <Download className="w-8 h-8" />,
      titleKey: 'about.features.export.title',
      descKey: 'about.features.export.description'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      titleKey: 'about.features.multilang.title',
      descKey: 'about.features.multilang.description'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      titleKey: 'about.features.realtime.title',
      descKey: 'about.features.realtime.description'
    }
  ];

  const techStack = [
    { category: t('about.techStack.frontend'), items: ['React 18', 'Recharts', 'Tailwind CSS', 'React-i18next', 'Axios'] },
    { category: t('about.techStack.backend'), items: ['FastAPI', 'Python', 'NumPy', 'SciPy', 'Uvicorn'] },
    { category: t('about.techStack.deployment'), items: ['Docker', 'Docker Compose'] }
  ];

  const usageSteps = [
    { number: '01', key: 'about.usage.step1' },
    { number: '02', key: 'about.usage.step2' },
    { number: '03', key: 'about.usage.step3' },
    { number: '04', key: 'about.usage.step4' }
  ];

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-t-lg">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center mb-4">
                  <Palette className="w-10 h-10 mr-3" />
                  <h1 className="text-4xl font-bold">{t('title')}</h1>
                </div>
                <p className="text-xl text-blue-100">{t('subtitle')}</p>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 text-3xl font-light leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Description */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('about.description.title')}</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                {t('about.description.text1')}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {t('about.description.text2')}
              </p>
            </section>

            {/* Features Grid */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('about.features.title')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg border border-blue-100 hover:shadow-lg transition-shadow"
                  >
                    <div className="text-blue-600 mb-4">{feature.icon}</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-gray-600">
                      {t(feature.descKey)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* How to Use */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('about.usage.title')}</h2>
              <div className="space-y-4">
                {usageSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-6">
                      {step.number}
                    </div>
                    <div className="flex-1 pt-3">
                      <p className="text-lg text-gray-700">{t(step.key)}</p>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-green-500 mt-3 ml-4" />
                  </div>
                ))}
              </div>
            </section>

            {/* Technology Stack */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('about.techStack.title')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {techStack.map((stack, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-blue-600 mb-4">{stack.category}</h3>
                    <ul className="space-y-2">
                      {stack.items.map((item, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('about.architecture.title')}</h2>
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-8 rounded-lg border border-gray-200">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center justify-center">
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-blue-600">
                      <p className="font-semibold text-gray-900">React Frontend</p>
                      <p className="text-sm text-gray-600">User Interface</p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="text-blue-600 text-2xl">↓ HTTP/REST API ↓</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <p className="font-semibold text-gray-900">FastAPI Backend</p>
                      <p className="text-sm text-gray-600">Business Logic</p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="text-green-600 text-2xl">↓ Processing Pipeline ↓</div>
                  </div>
                  <div className="flex items-center justify-center space-x-4">
                    <div className="bg-white px-4 py-3 rounded-lg shadow-md border border-purple-400">
                      <p className="text-sm font-semibold text-gray-900">Parser</p>
                    </div>
                    <div className="text-purple-600">→</div>
                    <div className="bg-white px-4 py-3 rounded-lg shadow-md border border-purple-400">
                      <p className="text-sm font-semibold text-gray-900">Smoothing</p>
                    </div>
                    <div className="text-purple-600">→</div>
                    <div className="bg-white px-4 py-3 rounded-lg shadow-md border border-purple-400">
                      <p className="text-sm font-semibold text-gray-900">Writer</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <section className="text-center">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">{t('about.footer.title')}</h3>
                <p className="text-blue-100">{t('about.footer.description')}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
