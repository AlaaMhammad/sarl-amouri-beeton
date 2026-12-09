import { Link } from 'react-router';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { blogPosts } from '../data/blogPosts';

export function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fafa] to-white" dir="rtl">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏰</span>
              </div>
              <span className="text-xl font-semibold text-[#171710]">SARL AMOURI BEETON</span>
            </Link>
            <Link 
              to="/" 
              className="text-gray-700 hover:text-[#171710] transition-colors flex items-center gap-2"
            >
              <ArrowRight className="w-5 h-5" />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-4">مدونة التقنية</h1>
            <p className="text-xl text-[#d1eded] mb-2">
              مقالات تقنية متخصصة في تطوير التطبيقات والبرمجة
            </p>
            <p className="text-lg text-[#d1eded]">
              من فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-semibold">Hoska Dev</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link 
                  to={`/blog/${post.slug}`}
                  className="block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-[#d1eded] hover:border-[#171710] h-full"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-[#171710] text-white px-3 py-1 rounded-lg text-sm">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-[#171710] mb-3 line-clamp-2 hover:text-[#0a0a08]">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{post.author}</span>
                        <span className="text-[#171710] font-semibold">اقرأ المزيد ←</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Hoska Dev Section */}
      <section className="py-16 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#171710] mb-4">من نحن؟</h2>
          <p className="text-lg text-gray-700 mb-6">
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#171710] hover:underline font-bold">Hoska Dev</a> هي شركة متخصصة في تطوير تطبيقات الويب والهواتف المحمولة باستخدام أحدث التقنيات.
          </p>
          <p className="text-gray-700 mb-8">
            نقدم خدمات تطوير احترافية للشركات والأفراد، ونساعدك في تحويل أفكارك إلى منتجات رقمية ناجحة.
          </p>
          <a 
            href="https://hoskadev.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-lg font-semibold"
          >
            زر موقعنا
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171710] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-[#d1eded]">
            <p>
              © 2026 SARL AMOURI BEETON. جميع الحقوق محفوظة. 
              <span className="mx-2">|</span>
              تطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#d1eded] transition-colors font-semibold">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
