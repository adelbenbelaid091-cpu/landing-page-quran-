'use client';

import { useState, useEffect } from 'react';
import { BookOpen, X, Clock, Download } from 'lucide-react';

const DIRECT_LINK = 'https://omg10.com/4/10656840';
const DOWNLOAD_URL = 'https://www.appcreator24.com/app3945825-53snj4';

export default function QuranLandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [showDownloadButton, setShowDownloadButton] = useState(false);

  useEffect(() => {
    if (showModal && !showDownloadButton) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setShowDownloadButton(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showModal, showDownloadButton]);

  const handleDownloadClick = () => {
    // فتح الدايركت لينك
    window.open(DIRECT_LINK, '_blank');
    // إظهار المؤقت
    setShowModal(true);
    setCountdown(5);
    setShowDownloadButton(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-emerald-700">تلاوة القرآن</h1>
          </div>
          <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
            مجاني 100%
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 flex-1">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-right">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
              رفيقك الدائم في
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                {' '}تلاوة القرآن
              </span>
            </h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              تطبيق متكامل للقرآن الكريم يتضمن التلاوات المتعددة، الترجمة، الحفظ، والمزيد. تصميم أنيق وسهل الاستخدام يساعدك على الالتزام بقراءتك اليومية.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={handleDownloadClick}
                className="inline-flex items-center justify-center gap-2 h-14 px-8 text-base font-medium text-white bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 rounded-lg shadow-lg shadow-emerald-500/30 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                حمّل التطبيق الآن
              </button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-[280px] h-[580px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl relative">
              <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-[2.5rem] flex items-center justify-center">
                <div className="text-center p-6">
                  <BookOpen className="w-20 h-20 text-emerald-500 mx-auto mb-4" />
                  <p className="text-slate-700 font-medium text-lg">تطبيق القرآن الكريم</p>
                  <p className="text-slate-500 text-sm mt-2">تلاوة وحفظ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-white/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            مميزات تجعل تجربتك استثنائية
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            صممنا التطبيق بعناية ليكون رفيقاً مثالياً لك في رحلتك مع القرآن الكريم
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'القرآن الكريم كامل', desc: 'تصفح القرآن الكريم كاملاً مع إمكانية الوصول السريع لأي سورة أو آية' },
            { title: 'تلاوات عديدة', desc: 'استمع إلى تلاوات القرآن الكريم بأصوات أشهر القراء في العالم الإسلامي' },
            { title: 'ترجمة متعددة', desc: 'ترجمات للقرآن الكريم بعدة لغات لفهم معاني الآيات بعمق' },
            { title: 'الوضع الليلي', desc: 'واجهة مريحة للعين مع الوضع الليلي للقراءة في الإضاءة المنخفضة' },
            { title: 'الإشارات المرجعية', desc: 'احفظ مواضعك المفضلة وارجع إليها بسهولة في أي وقت' },
            { title: 'تذكير بالقراءة', desc: 'تذكيرات يومية للمحافظة على وردك القرآني المنتظم' },
          ].map((feature, index) => (
            <div key={index} className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ابدأ رحلتك مع القرآن الكريم اليوم
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            انضم لملايين المستخدمين الذين يستفيدون من هذا التطبيق المجاني بالكامل
          </p>
          <button
            onClick={handleDownloadClick}
            className="inline-flex items-center justify-center gap-2 h-14 px-8 text-base font-medium text-emerald-600 bg-white hover:bg-slate-50 rounded-lg shadow-lg transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            حمّل التطبيق الآن مجاناً
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">تلاوة القرآن</span>
            </div>
            <p className="text-sm text-slate-500 text-center">
              جميع الحقوق محفوظة © 2025 - تطبيق تلاوة القرآن الكريم
            </p>
          </div>
        </div>
      </footer>

      {/* Countdown Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Content */}
            <div className="text-center">
              {/* Icon */}
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
                {showDownloadButton ? (
                  <Download className="w-10 h-10 text-white" />
                ) : (
                  <Clock className="w-10 h-10 text-white animate-pulse" />
                )}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {showDownloadButton ? 'جاهز للتحميل!' : 'جاري التحضير...'}
              </h3>

              {/* Description */}
              <p className="text-slate-600 mb-6">
                {showDownloadButton 
                  ? 'رابط التحميل جاهز الآن' 
                  : 'نحضّر رابط التحميل لك، يرجى الانتظار...'
                }
              </p>

              {/* Countdown */}
              {!showDownloadButton && (
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-full border-4 border-emerald-500">
                    <span className="text-4xl font-bold text-emerald-600">
                      {countdown}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">ثواني متبقية</p>
                </div>
              )}

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-1000 ease-in-out"
                    style={{ width: `${showDownloadButton ? 100 : ((5 - countdown) / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Download Button */}
              {showDownloadButton && (
                <button
                  onClick={() => window.open(DOWNLOAD_URL, '_blank')}
                  className="w-full h-14 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white rounded-lg shadow-lg shadow-emerald-500/30 font-medium transition-all"
                >
                  اضغط هنا للتحميل
                </button>
              )}

              {!showDownloadButton && (
                <p className="text-sm text-slate-400">
                  سيظهر زر التحميل بعد انتهاء المؤقت...
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[90] bg-black/30 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
