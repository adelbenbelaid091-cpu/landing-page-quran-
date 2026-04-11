'use client';

import { useEffect, useState } from 'react';
import { Download, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';

const DOWNLOAD_URL = 'https://www.appcreator24.com/app3945825-53snj4';

export default function DownloadPage() {
  const [countdown, setCountdown] = useState(5);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsReady(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isReady) {
      // Auto-open download link when ready
      const autoDownloadTimer = setTimeout(() => {
        window.open(DOWNLOAD_URL, '_blank');
      }, 500);
      return () => clearTimeout(autoDownloadTimer);
    }
  }, [isReady]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
      <Card className="w-full max-w-md shadow-2xl border-emerald-100 dark:border-emerald-900">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/30">
            {isReady ? (
              <CheckCircle2 className="w-10 h-10 text-white" />
            ) : (
              <Clock className="w-10 h-10 text-white animate-pulse" />
            )}
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
            {isReady ? 'جاهز للتحميل!' : 'جاري التحضير...'}
          </CardTitle>
          <CardDescription className="text-base text-slate-600 dark:text-slate-300">
            {isReady 
              ? 'رابط التحميل جاهز الآن' 
              : 'نحضّر رابط التحميل لك، يرجى الانتظار...'
            }
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Countdown Timer */}
          {!isReady && (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900 dark:to-emerald-950 rounded-full border-4 border-emerald-500 dark:border-emerald-600">
                <span className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                  {countdown}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                ثواني متبقية
              </p>
            </div>
          )}

          {/* Download Button */}
          {isReady && (
            <div className="space-y-3">
              <Button 
                onClick={() => window.open(DOWNLOAD_URL, '_blank')}
                className="w-full h-14 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/30 gap-2 text-base"
              >
                <Download className="w-5 h-5" />
                اضغط هنا للتحميل
                <ArrowRight className="w-5 h-5 mr-2" />
              </Button>
              
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                إذا لم يبدأ التحميل تلقائياً، اضغط على الزر أعلاه
              </p>
            </div>
          )}

          {/* Progress Bar */}
          <div className="relative pt-2">
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-1000 ease-in-out"
                style={{ width: `${isReady ? 100 : ((5 - countdown) / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link href="/">
              <Button variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400">
                العودة للصفحة الرئيسية
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
