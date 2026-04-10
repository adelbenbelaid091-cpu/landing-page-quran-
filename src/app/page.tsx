'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Moon, Sun, PlayCircle, Download, Star, Users, Clock, Heart, Mic, Languages, BookMarked, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

const appScreens = [
  { name: 'الشاشة الرئيسية', image: '/upload/photo_2026-04-10_14-34-46.jpg' },
  { name: 'قائمة السور', image: '/upload/photo_2026-04-10_14-31-43 (2).jpg' },
  { name: 'صفحة القراءة', image: '/upload/photo_2026-04-10_14-31-43.jpg' },
  { name: 'الأجزاء', image: '/upload/photo_2026-04-10_14-31-42 (2).jpg' },
  { name: 'الحفظ والمفضلة', image: '/upload/photo_2026-04-10_14-31-42.jpg' },
  { name: 'الإعدادات', image: '/upload/photo_2026-04-10_14-31-41.jpg' },
  { name: 'شاشة التطبيق', image: '/upload/photo_2026-03-14_17-46-45.jpg' },
];

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'القرآن الكريم كامل',
    description: 'تصفح القرآن الكريم كاملاً مع إمكانية الوصول السريع لأي سورة أو آية',
    color: 'bg-emerald-500'
  },
  {
    icon: <Mic className="w-6 h-6" />,
    title: 'تلاوات عديدة',
    description: 'استمع إلى تلاوات القرآن الكريم بأصوات أشهر القراء في العالم الإسلامي',
    color: 'bg-blue-500'
  },
  {
    icon: <Languages className="w-6 h-6" />,
    title: 'ترجمة متعددة',
    description: 'ترجمات للقرآن الكريم بعدة لغات لفهم معاني الآيات بعمق',
    color: 'bg-purple-500'
  },
  {
    icon: <Moon className="w-6 h-6" />,
    title: 'الوضع الليلي',
    description: 'واجهة مريحة للعين مع الوضع الليلي للقراءة في الإضاءة المنخفضة',
    color: 'bg-indigo-500'
  },
  {
    icon: <BookMarked className="w-6 h-6" />,
    title: 'الإشارات المرجعية',
    description: 'احفظ مواضعك المفضلة وارجع إليها بسهولة في أي وقت',
    color: 'bg-amber-500'
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'تذكير بالقراءة',
    description: 'تذكيرات يومية للمحافظة على وردك القرآني المنتظم',
    color: 'bg-rose-500'
  },
];

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'مستخدم',
    content: 'تطبيق رائع وسهل الاستخدام، ساعدني كثيراً في حفظ القرآن الكريم.',
    rating: 5
  },
  {
    name: 'فاطمة علي',
    role: 'معلمة قرآن',
    content: 'أستخدم التطبيق في تعليم طلابي، الواجهة واضحة والتنظيم ممتاز.',
    rating: 5
  },
  {
    name: 'عبدالرحمن سالم',
    role: 'حافظ للقرآن',
    content: 'أفضل تطبيق قرآن استخدمته، التلاوات عالية الجودة والميزات كثيرة.',
    rating: 5
  },
];

const stats = [
  { icon: <Users className="w-8 h-8" />, value: '1M+', label: 'مستخدم نشط' },
  { icon: <Star className="w-8 h-8" />, value: '4.9', label: 'تقييم التطبيق' },
  { icon: <Download className="w-8 h-8" />, value: '2M+', label: 'تحميل' },
  { icon: <Heart className="w-8 h-8" />, value: '100%', label: 'مجاني تماماً' },
];

export default function QuranLandingPage() {
  const [mounted, setMounted] = useState(false);
  const [activeScreen, setActiveScreen] = useState(0);

  useEffect(() => {
    setMounted(true);
    // Auto-rotate screens
    const interval = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % appScreens.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">تلاوة القرآن</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              المميزات
            </a>
            <a href="#screens" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              شاشات التطبيق
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              آراء المستخدمين
            </a>
          </nav>
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
            مجاني 100%
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 flex-1">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-right">
            <Badge className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0 mb-4">
              <Sparkles className="w-3 h-3 ml-2" />
              تطبيق القرآن الكريم الشامل
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900 dark:text-white">
              رفيقك الدائم في
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400">
                {' '}تلاوة القرآن
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0">
              تطبيق متكامل للقرآن الكريم يتضمن التلاوات المتعددة، الترجمة، الحفظ، والمزيد. تصميم أنيق وسهل الاستخدام يساعدك على الالتزام بقراءتك اليومية.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center lg:items-start p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="text-emerald-600 dark:text-emerald-400 mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg shadow-emerald-500/30 gap-2 h-14 text-base px-8">
                <Download className="w-5 h-5" />
                حمّل التطبيق الآن
              </Button>
              <Button size="lg" variant="outline" className="h-14 text-base px-8 border-2 border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500">
                <PlayCircle className="w-5 h-5 ml-2" />
                شاهد العرض
              </Button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-[280px] h-[580px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl shadow-emerald-500/20 relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-3xl z-10"></div>
                
                {/* Screen */}
                <div className="w-full h-full bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden relative">
                  {appScreens.map((screen, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        index === activeScreen ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={screen.image}
                        alt={screen.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-slate-800 dark:to-slate-700">
                              <div class="text-center p-6">
                                <BookOpen class="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                                <p class="text-slate-600 dark:text-slate-300 font-medium">${screen.name}</p>
                              </div>
                            </div>
                          `;
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl opacity-20 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20 bg-white/50 dark:bg-slate-900/50">
        <div className="text-center mb-16">
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 mb-4">
            المميزات
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            مميزات تجعل تجربتك استثنائية
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            صممنا التطبيق بعناية ليكون رفيقاً مثالياً لك في رحلتك مع القرآن الكريم
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-800 hover:-translate-y-1">
              <CardHeader>
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl text-slate-900 dark:text-white mt-4">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-base text-slate-600 dark:text-slate-300">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Screens Section */}
      <section id="screens" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 mb-4">
            شاشات التطبيق
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            تصفح واجهة التطبيق
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            واجهة عصرية وسهلة الاستخدام مصممة بعناية لتجربة قراءة مريحة
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {appScreens.map((screen, index) => (
            <div
              key={index}
              className="relative group cursor-pointer"
              onClick={() => setActiveScreen(index)}
            >
              <div className="aspect-[9/19] bg-slate-100 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-emerald-400">
                <img
                  src={screen.image}
                  alt={screen.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-slate-800 dark:to-slate-700 p-4">
                        <div class="text-center">
                          <BookOpen class="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                          <p class="text-xs text-slate-600 dark:text-slate-300 font-medium">${screen.name}</p>
                        </div>
                      </div>
                    `;
                  }}
                />
              </div>
              <p className="text-center mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                {screen.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="container mx-auto px-4 py-20 bg-gradient-to-b from-emerald-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="text-center mb-16">
          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 mb-4">
            آراء المستخدمين
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            ماذا يقول مستخدمونا
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            آراء حقيقية من مستخدمين استفادوا من التطبيق
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl shadow-emerald-500/30 relative overflow-hidden">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ابدأ رحلتك مع القرآن الكريم اليوم
            </h2>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
              انضم لملايين المستخدمين الذين يستفيدون من هذا التطبيق المجاني بالكامل
            </p>
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-slate-50 h-14 text-base px-8 shadow-lg">
              <Download className="w-5 h-5 ml-2" />
              حمّل التطبيق الآن مجاناً
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">تلاوة القرآن</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
              جميع الحقوق محفوظة © 2025 - تطبيق تلاوة القرآن الكريم
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
