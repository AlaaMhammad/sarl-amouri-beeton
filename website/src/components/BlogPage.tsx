import { useNavigate } from 'react-router';
import { ArrowRight, Clock, ChevronRight, BookOpen, Code, Smartphone } from 'lucide-react';

export function BlogPage() {
  const navigate = useNavigate();

  const blogPosts = [
    {
      slug: 'real-estate-photography-guide',
      title: 'دليل شامل لتصوير العقارات الاحترافي: تقنيات وأسرار النجاح',
      excerpt: 'تعرف على أفضل تقنيات تصوير العقارات المستخدمة عالمياً وكيف يمكن أن تساعدك في بيع أو تأجير عقارك بسرعة',
      date: '٢٠٢٦/٠٢/٠٥',
      category: 'دليل التصوير',
      readTime: '10 دقائق',
      image: 'https://images.unsplash.com/photo-1643264623879-bb85ea39c62a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjBjYW1lcmF8ZW58MXx8fHwxNzcwMjk0Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      icon: BookOpen
    },
    {
      slug: 'web-development-best-practices',
      title: 'أفضل ممارسات تطوير الويب الحديثة مع Hoska Dev',
      excerpt: 'استكشف أحدث تقنيات وممارسات تطوير الويب من خبراء Hoska Dev وكيف يمكن تطبيقها في مشاريعك',
      date: '٢٠٢٦/٠٢/٠٤',
      category: 'تطوير الويب',
      readTime: '12 دقيقة',
      image: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGV4dGVyaW9yJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MDI4MDM3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      icon: Code
    },
    {
      slug: 'mobile-app-development-2026',
      title: 'مستقبل تطوير تطبيقات الموبايل في 2026: رؤية Hoska Dev',
      excerpt: 'نظرة شاملة على أحدث اتجاهات تطوير التطبيقات وكيف تساعد Hoska Dev الشركات في تحقيق أهدافها الرقمية',
      date: '٢٠٢٦/٠٢/٠٣',
      category: 'تطبيقات الجوال',
      readTime: '11 دقيقة',
      image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAyMzIzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      icon: Smartphone
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-2xl flex items-center justify-center">
                <span className="text-2xl">🏰</span>
              </div>
              <div>
                <h1 className="text-xl text-[#171710] font-bold">SARL AMOURI BEETON</h1>
                <p className="text-xs text-gray-600">مدونة التصوير والتقنية</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/')}
              className="text-gray-700 hover:text-[#171710] transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-5 h-5" />
              العودة للرئيسية
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-[#f0fafa] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] px-4 py-2 rounded-full mb-6">
            <span className="text-[#171710] text-sm font-medium">📚 مدونتنا</span>
          </div>
          <h1 className="text-5xl text-[#171710] mb-6">مقالات ونصائح احترافية</h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            اكتشف أحدث التقنيات والنصائح في عالم التصوير العقاري وتطوير التطبيقات
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {blogPosts.map((post, index) => {
              const Icon = post.icon;
              return (
                <div
                  key={index}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:scale-[1.02] border-2 border-[#d1eded] hover:border-[#171710]"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative h-64 md:h-auto overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                        <Icon className="w-8 h-8 text-[#171710]" />
                      </div>
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] text-[#171710] text-sm px-4 py-2 rounded-full">
                          {post.category}
                        </span>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </div>
                      </div>
                      <h2 className="text-3xl text-[#171710] mb-4 leading-tight hover:text-[#0a0a08] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">{post.date}</span>
                        <div className="flex items-center gap-2 text-[#171710] font-medium">
                          اقرأ المقال الكامل
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-4">هل تحتاج خدمات تصوير عقاري؟</h2>
          <p className="text-xl text-[#d1eded] mb-8">
            احجز الآن واحصل على صور احترافية لعقارك
          </p>
          <button
            onClick={() => navigate('/app')}
            className="bg-white text-[#171710] px-8 py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            احجز خدمة التصوير
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171710] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">🏰</span>
            <span className="text-xl font-bold">SARL AMOURI BEETON</span>
          </div>
          <p className="text-[#d1eded] text-sm mb-4">
            © 2026 SARL AMOURI BEETON. جميع الحقوق محفوظة.
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d1eded] text-sm hover:text-white transition-colors inline-flex items-center gap-2"
          >
            تطوير بواسطة Hoska Dev
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
