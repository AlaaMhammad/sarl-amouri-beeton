import { useState } from 'react';
import { Link } from 'react-router';
import { Mail, Phone, MapPin, Send, ArrowRight, MessageSquare, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // محاكاة إرسال الفورم
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // إعادة تعيين النموذج بعد 3 ثوانٍ
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'الهاتف',
      content: '+966 50 000 0000',
      link: 'tel:+966500000000'
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      content: 'info@sarlamouribeeton.shop',
      link: 'mailto:info@sarlamouribeeton.shop'
    },
    {
      icon: MapPin,
      title: 'الموقع',
      content: 'المملكة العربية السعودية',
      link: '#'
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      content: 'السبت - الخميس: 8 صباحاً - 6 مساءً',
      link: '#'
    }
  ];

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
            <MessageSquare className="w-16 h-16 mx-auto mb-6 text-[#d1eded]" />
            <h1 className="text-5xl font-bold mb-4">تواصل معنا</h1>
            <p className="text-xl text-[#d1eded]">نحن هنا للإجابة على جميع استفساراتك</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-2 border-[#d1eded] hover:border-[#171710] group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <info.icon className="w-6 h-6 text-[#171710]" />
                </div>
                <h3 className="text-lg font-bold text-[#171710] mb-2">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.content}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-[#d1eded]"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#171710] mb-4">أرسل لنا رسالة</h2>
              <p className="text-gray-600">املأ النموذج وسنتواصل معك في أقرب وقت</p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#171710] mb-2">تم إرسال رسالتك بنجاح!</h3>
                <p className="text-gray-600">سنتواصل معك قريباً</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ا��بريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                      placeholder="+966 50 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الموضوع *
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="residential">تصوير شقق سكنية</option>
                      <option value="villas">تصوير فلل وقصور</option>
                      <option value="commercial">تصوير محلات تجارية</option>
                      <option value="lands">تصوير أراضي ومشاريع</option>
                      <option value="virtual">جولات افتراضية 360°</option>
                      <option value="inquiry">استفسار عام</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-4 rounded-xl hover:shadow-xl transition-all text-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      إرسال الرسالة
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-3xl p-16 text-center">
            <MapPin className="w-16 h-16 text-[#171710] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#171710] mb-2">نخدم جميع مناطق المملكة</h3>
            <p className="text-gray-700">نقدم خدماتنا في جميع أنحاء المملكة العربية السعودية</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">جاهز للبدء؟</h2>
          <p className="text-xl text-[#d1eded] mb-8">احجز خدمة التصوير العقاري الآن</p>
          <Link 
            to="/app" 
            className="inline-block bg-white text-[#171710] px-10 py-4 rounded-xl hover:shadow-xl transition-all text-lg font-semibold"
          >
            دخول التطبيق
          </Link>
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
