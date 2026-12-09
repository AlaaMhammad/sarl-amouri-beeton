import { ArrowLeft, Camera, Building, Home, MapPin, Eye, Star, Download, CheckCircle, Play } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function LandingPage() {
  const services = [
    {
      icon: Home,
      title: 'شقق سكنية',
      description: 'تصوير احترافي للشقق السكنية بجودة عالية',
      price: 'من 800 ريال',
      color: '#171710'
    },
    {
      icon: Building,
      title: 'فلل وقصور',
      description: 'تصوير فلل وقصور بأحدث التقنيات',
      price: 'من 2500 ريال',
      color: '#d1eded'
    },
    {
      icon: Building,
      title: 'محلات تجارية',
      description: 'تصوير احترافي للمحلات والمعارض',
      price: 'من 1200 ريال',
      color: '#171710'
    },
    {
      icon: MapPin,
      title: 'أراضي ومشاريع',
      description: 'تصوير جوي بالدرون للأراضي والمشاريع',
      price: 'من 1800 ريال',
      color: '#d1eded'
    },
    {
      icon: Eye,
      title: 'جولات افتراضية 360°',
      description: 'جولات افتراضية تفاعلية بتقنية 360 درجة',
      price: 'من 3500 ريال',
      color: '#171710'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد السعيد',
      role: 'وكيل عقاري',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      text: 'خدمة ممتازة وجودة تصوير عالية جداً. ساعدتني كثيراً في تسويق العقارات بشكل احترافي. فريق محترف وملتزم بالمواعيد.',
      rating: 5
    },
    {
      name: 'فاطمة المطيري',
      role: 'مالكة عقارات',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: 'أفضل شركة تصوير عقاري تعاملت معها. الصور خيالية والجولة الافتراضية 360 درجة أبهرت جميع العملاء المحتملين.',
      rating: 5
    },
    {
      name: 'خالد الدوسري',
      role: 'مطور عقاري',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'التصوير الجوي بالدرون للمشروع كان رائعاً. جودة احترافية وأسعار منافسة. أنصح بهم بشدة لأي شخص يبحث عن خدمات تصوير عقاري.',
      rating: 5
    },
    {
      name: 'نورة العتيبي',
      role: 'مستثمرة عقارية',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: 'سرعة في التنفيذ واحترافية في العمل. الصور ساعدتني في بيع العقار بسرعة وبسعر أفضل من المتوقع. شكراً للفريق الرائع!',
      rating: 5
    }
  ];

  const features = [
    { icon: Camera, title: 'معدات احترافية', description: 'أحدث الكاميرات والمعدات' },
    { icon: CheckCircle, title: 'جودة عالية', description: 'صور بدقة 4K وأعلى' },
    { icon: CheckCircle, title: 'تسليم سريع', description: 'خلال 24-48 ساعة' },
    { icon: CheckCircle, title: 'أسعار منافسة', description: 'أفضل الأسعار في السوق' }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏰</span>
              </div>
              <span className="text-xl font-semibold text-[#171710]">SARL AMOURI BEETON</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-gray-700 hover:text-[#171710] transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#171710] transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-[#171710] transition-colors">المدونة</Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#171710] transition-colors">تواصل معنا</Link>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all"
              >
                دخول التطبيق
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-[#f0fafa] via-[#d1eded] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-[#171710] mb-6 leading-tight">
                تصوير عقاري<br />احترافي
              </h1>
              <p className="text-xl text-gray-700 mb-4">
                صور عقارك قبل الكراء أو الشراء بجودة عالية
              </p>
              <p className="text-lg text-gray-600 mb-8">
                نقدم خدمات تصوير احترافية للعقارات بأحدث التقنيات والمعدات
              </p>
              <div className="flex gap-4">
                <Link 
                  to="/app" 
                  className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-lg flex items-center gap-2"
                >
                  احجز الآن
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <a 
                  href="#services" 
                  className="border-2 border-[#171710] text-[#171710] px-8 py-4 rounded-xl hover:bg-[#171710] hover:text-white transition-all text-lg"
                >
                  اكتشف الخدمات
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1756435292384-1bf32eff7baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcwMzI4MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="تصوير عقاري"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center">
                    <Camera className="w-6 h-6 text-[#171710]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#171710]">+500</p>
                    <p className="text-sm text-gray-600">عقار مصور</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#171710]" />
                </div>
                <h3 className="text-lg font-semibold text-[#171710] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-white to-[#f0fafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#171710] mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نقدم مجموعة شاملة من خدمات التصوير العقاري</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-[#d1eded] hover:border-[#171710]"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6`} style={{ backgroundColor: service.color === '#171710' ? '#d1eded' : '#171710' }}>
                  <service.icon className="w-8 h-8" style={{ color: service.color === '#171710' ? '#171710' : '#d1eded' }} />
                </div>
                <h3 className="text-2xl font-bold text-[#171710] mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-xl font-bold text-[#171710] mb-4">{service.price}</p>
                <Link 
                  to="/app" 
                  className="block text-center bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all"
                >
                  احجز الآن
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#171710] mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">تجارب حقيقية من عملائنا السعداء</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#f0fafa] to-[#d1eded] rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-[#171710]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#171710] text-[#171710]" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">ابدأ الآن</h2>
            <p className="text-xl mb-8 text-[#d1eded]">احجز خدمة التصوير العقاري بكل سهولة</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/app" 
                className="bg-white text-[#171710] px-10 py-4 rounded-xl hover:shadow-xl transition-all text-lg font-semibold flex items-center gap-2"
              >
                <Play className="w-6 h-6" />
                دخول التطبيق
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-white text-white px-10 py-4 rounded-xl hover:bg-white hover:text-[#171710] transition-all text-lg font-semibold"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171710] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#d1eded] rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🏰</span>
                </div>
                <span className="text-lg font-semibold">SARL AMOURI BEETON</span>
              </div>
              <p className="text-[#d1eded] text-sm">تصوير عقاري احترافي قبل الكراء أو الشراء</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">الخدمات</h3>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li>شقق سكنية</li>
                <li>فلل وقصور</li>
                <li>محلات تجارية</li>
                <li>أراضي ومشاريع</li>
                <li>جولات افتراضية 360°</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li>info@sarlamouribeeton.shop</li>
                <li>+966 50 000 0000</li>
                <li>sarlamouribeeton.shop</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#d1eded]/20 pt-8 text-center text-sm text-[#d1eded]">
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
