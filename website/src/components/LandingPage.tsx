import { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  Camera, Home, Building2, Store, MapPin, Video, 
  CheckCircle, Star, Phone, Mail, MapPinned, 
  ChevronLeft, ChevronRight, Send, Smartphone,
  Facebook, Twitter, Instagram, Linkedin,
  BookOpen, ArrowRight, Shield, Clock, Award
} from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const services = [
    {
      icon: Home,
      title: 'تصوير الشقق السكنية',
      description: 'تصوير احترافي للشقق والوحدات السكنية بأحدث المعدات وتقنيات الإضاءة',
      price: 'يبدأ من 500 ريال',
      image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAyMzIzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: Building2,
      title: 'تصوير الفلل والقصور',
      description: 'تصوير شامل للفلل والقصور من الخارج والداخل بجودة عالية',
      price: 'يبدأ من 1200 ريال',
      image: 'https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGV4dGVyaW9yJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MDI4MDM3MXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: Store,
      title: 'تصوير المحلات التجارية',
      description: 'تصوير المحلات والمعارض التجارية لإبراز جمالها وجذب العملاء',
      price: 'يبدأ من 600 ريال',
      image: 'https://images.unsplash.com/photo-1759323321196-2813db509285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXRhaWwlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwMzI2OTk1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: MapPin,
      title: 'تصوير الأراضي والمشاريع',
      description: 'تصوير جوي بالدرون للأراضي والمشاريع العقارية الكبيرة',
      price: 'يبدأ من 800 ريال',
      image: 'https://images.unsplash.com/photo-1764223531702-1614efb82e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBsYW5kJTIwZGV2ZWxvcG1lbnQlMjBkcm9uZXxlbnwxfHx8fDE3NzAzMjY5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: Video,
      title: 'جولات افتراضية 360°',
      description: 'جولات تفاعلية بتقنية 360 درجة للعقارات تمنح تجربة واقعية',
      price: 'يبدأ من 1500 ريال',
      image: 'https://images.unsplash.com/photo-1643264623879-bb85ea39c62a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjBjYW1lcmF8ZW58MXx8fHwxNzcwMjk0Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد السالم',
      role: 'مالك عقار',
      rating: 5,
      comment: 'خدمة احترافية ممتازة! الصور جاءت بجودة عالية جداً وساعدتني في تأجير الشقة بسرعة. أنصح الجميع بالتعامل معهم.',
      avatar: '👨‍💼'
    },
    {
      name: 'فاطمة محمد',
      role: 'وكيلة عقارات',
      rating: 5,
      comment: 'أتعامل معهم بشكل دائم لتصوير العقارات التي أسوّقها. الفريق محترف والصور دائماً تبرز أفضل ما في العقار. خدمة لا مثيل لها!',
      avatar: '👩‍💼'
    },
    {
      name: 'خالد العتيبي',
      role: 'مطور عقاري',
      rating: 5,
      comment: 'استخدمت خدمة التصوير الجوي بالدرون لمشروعي العقاري الكبير. النتيجة كانت أكثر من رائعة وساهمت في جذب المستثمرين بشكل كبير.',
      avatar: '🧑‍💼'
    },
    {
      name: 'سارة الحربي',
      role: 'صاحبة محل تجاري',
      rating: 5,
      comment: 'صوروا محلي التجاري بطريقة احترافية جداً. الصور أظهرت المحل بشكل جميل وجذبت زبائن جدد. سعر ممتاز مقابل الجودة العالية.',
      avatar: '👩'
    },
    {
      name: 'عبدالله القحطاني',
      role: 'مالك فيلا',
      rating: 5,
      comment: 'الجولة الافتراضية 360 درجة كانت مذهلة! ساعدتني في بيع الفيلا لمشتري من خارج المدينة دون الحاجة لزيارتها. شكراً للفريق المحترف.',
      avatar: '🧔'
    }
  ];

  const features = [
    {
      icon: Camera,
      title: 'معدات احترافية',
      description: 'نستخدم أحدث الكاميرات والعدسات والإضاءة المحترفة'
    },
    {
      icon: Clock,
      title: 'تسليم سريع',
      description: 'نسلم الصور المعالجة خلال 24-48 ساعة من التصوير'
    },
    {
      icon: Award,
      title: 'جودة عالية',
      description: 'صور بجودة احترافية عالية جاهزة للنشر والتسويق'
    },
    {
      icon: Shield,
      title: 'ضمان الجودة',
      description: 'نضمن رضاك الكامل أو نعيد التصوير مجاناً'
    }
  ];

  const blogPosts = [
    {
      slug: 'real-estate-photography-guide',
      title: 'دليل شامل لتصوير العقارات الاحترافي: تقنيات وأسرار النجاح',
      excerpt: 'تعرف على أفضل تقنيات تصوير العقارات المستخدمة عالمياً وكيف يمكن أن تساعدك في بيع أو تأجير عقارك بسرعة',
      date: '٢٠٢٦/٠٢/٠٥',
      category: 'دليل التصوير',
      readTime: '10 دقائق'
    },
    {
      slug: 'web-development-best-practices',
      title: 'أفضل ممارسات تطوير الويب الحديثة مع Hoska Dev',
      excerpt: 'استكشف أحدث تقنيات وممارسات تطوير الويب من خبراء Hoska Dev وكيف يمكن تطبيقها في مشاريعك',
      date: '٢٠٢٦/٠٢/٠٤',
      category: 'تطوير الويب',
      readTime: '12 دقيقة'
    },
    {
      slug: 'mobile-app-development-2026',
      title: 'مستقبل تطوير تطبيقات الموبايل في 2026: رؤية Hoska Dev',
      excerpt: 'نظرة شاملة على أحدث اتجاهات تطوير التطبيقات وكيف تساعد Hoska Dev الشركات في تحقيق أهدافها الرقمية',
      date: '٢٠٢٦/٠٢/٠٣',
      category: 'تطبيقات الجوال',
      readTime: '11 دقيقة'
    }
  ];

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // محاكاة إرسال النموذج
    setTimeout(() => {
      setFormStatus('sent');
      setContactForm({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-2xl flex items-center justify-center">
                <span className="text-2xl">🏰</span>
              </div>
              <div>
                <h1 className="text-xl text-[#171710] font-bold">SARL AMOURI BEETON</h1>
                <p className="text-xs text-gray-600">تصوير عقارات احترافي</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-[#171710] transition-colors">الخدمات</a>
              <a href="#about" className="text-gray-700 hover:text-[#171710] transition-colors">من نحن</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#171710] transition-colors">آراء العملاء</a>
              <button
                onClick={() => navigate('/blog')}
                className="text-gray-700 hover:text-[#171710] transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-4 h-4" />
                المدونة
              </button>
              <a href="#contact" className="text-gray-700 hover:text-[#171710] transition-colors">تواصل معنا</a>
              <button
                onClick={() => navigate('/app')}
                className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-[#171710]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-[#f0fafa] via-white to-[#f0fafa]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] px-4 py-2 rounded-full mb-6">
                <span className="text-[#171710] text-sm font-medium">✨ الخيار الأول في المملكة</span>
              </div>
              <h1 className="text-5xl md:text-6xl text-[#171710] mb-6 leading-tight">
                صوّر عقارك
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#171710] to-[#d1eded]">
                  قبل الكراء أو الشراء
                </span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                نقدم خدمات تصوير عقاري احترافية بأحدث التقنيات والمعدات. اجعل عقارك يبرز بصور عالية الجودة تجذب المشترين والمستأجرين.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/app')}
                  className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  احجز الآن
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#services"
                  className="bg-white text-[#171710] px-8 py-4 rounded-xl border-2 border-[#d1eded] hover:border-[#171710] transition-all"
                >
                  استكشف الخدمات
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <div className="text-3xl text-[#171710] font-bold">500+</div>
                  <div className="text-sm text-gray-600">عقار مصوّر</div>
                </div>
                <div>
                  <div className="text-3xl text-[#171710] font-bold">350+</div>
                  <div className="text-sm text-gray-600">عميل راضٍ</div>
                </div>
                <div>
                  <div className="text-3xl text-[#171710] font-bold">5.0</div>
                  <div className="text-sm text-gray-600">تقييم العملاء</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAyMzIzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="تصوير عقارات احترافي"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center">
                      <Camera className="w-6 h-6 text-[#171710]" />
                    </div>
                    <div>
                      <div className="text-[#171710] font-medium">تصوير احترافي</div>
                      <div className="text-sm text-gray-600">بأحدث المعدات</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-3xl -z-10" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#171710] mb-4">لماذا تختار خدماتنا؟</h2>
            <p className="text-gray-600 text-lg">نقدم خدمات متميزة بمعايير عالمية</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#f0fafa] to-white p-8 rounded-2xl border-2 border-[#d1eded] hover:border-[#171710] transition-all hover:shadow-xl"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-[#171710] mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-[#f0fafa]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#171710] mb-4">خدماتنا المتميزة</h2>
            <p className="text-gray-600 text-lg">حلول تصوير متكاملة لجميع أنواع العقارات</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-[#d1eded]"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="w-6 h-6 text-[#171710]" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl text-[#171710] mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#171710] font-medium">{service.price}</span>
                      <button
                        onClick={() => navigate('/app')}
                        className="text-[#171710] hover:text-[#0a0a08] transition-colors flex items-center gap-1"
                      >
                        احجز الآن
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-[#171710] mb-6">من نحن</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                <strong>SARL AMOURI BEETON</strong> هي شركة رائدة في مجال التصوير العقاري الاحترافي في المملكة العربية السعودية. نمتلك فريقاً من المصورين المحترفين المتخصصين في إبراز جمال العقارات بأفضل صورة ممكنة.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                نستخدم أحدث التقنيات والمعدات في التصوير، بما في ذلك الكاميرات الاحترافية عالية الدقة، تقنيات الإضاءة المتطورة، والتصوير الجوي بالدرون، لنقدم لعملائنا صوراً تساعدهم في تسويق عقاراتهم بفعالية.
              </p>
              <div className="space-y-4">
                {['خبرة واسعة في التصوير العقاري', 'فريق محترف ومدرب', 'معدات حديثة ومتطورة', 'أسعار تنافسية وجودة عالية'].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-[#171710]" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGV4dGVyaW9yJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3MDI4MDM3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عقار"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1759323321196-2813db509285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXRhaWwlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwMzI2OTk1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عقار"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1764223531702-1614efb82e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXJpYWwlMjBsYW5kJTIwZGV2ZWxvcG1lbnQlMjBkcm9uZXxlbnwxfHx8fDE3NzAzMjY5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عقار"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1643264623879-bb85ea39c62a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjBjYW1lcmF8ZW58MXx8fHwxNzcwMjk0Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عقار"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-[#f0fafa] to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#171710] mb-4">آراء عملائنا</h2>
            <p className="text-gray-600 text-lg">ما يقوله عملاؤنا عن خدماتنا</p>
          </div>

          <div className="relative">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-[#d1eded]">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-full flex items-center justify-center text-3xl">
                  {testimonials[activeTestimonial].avatar}
                </div>
                <div>
                  <h3 className="text-xl text-[#171710] font-medium">
                    {testimonials[activeTestimonial].name}
                  </h3>
                  <p className="text-gray-600">{testimonials[activeTestimonial].role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#171710] text-[#171710]" />
                ))}
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                "{testimonials[activeTestimonial].comment}"
              </p>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                  className="w-10 h-10 bg-[#d1eded] hover:bg-[#171710] hover:text-white rounded-full flex items-center justify-center transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === activeTestimonial ? 'w-8 bg-[#171710]' : 'bg-[#d1eded]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                  className="w-10 h-10 bg-[#d1eded] hover:bg-[#171710] hover:text-white rounded-full flex items-center justify-center transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl text-[#171710] mb-4">مدونتنا</h2>
              <p className="text-gray-600 text-lg">أحدث المقالات والنصائح في عالم التصوير والتقنية</p>
            </div>
            <button
              onClick={() => navigate('/blog')}
              className="hidden md:flex items-center gap-2 text-[#171710] hover:text-[#0a0a08] transition-colors"
            >
              عرض المزيد
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="bg-gradient-to-br from-[#f0fafa] to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105 border-2 border-[#d1eded] hover:border-[#171710]"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#d1eded] text-[#171710] text-xs px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-600">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl text-[#171710] mb-3 leading-tight">{post.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <div className="flex items-center gap-1 text-[#171710]">
                      اقرأ المزيد
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate('/blog')}
            className="md:hidden w-full mt-8 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            عرض جميع المقالات
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block w-20 h-20 bg-[#d1eded] rounded-3xl flex items-center justify-center mb-6">
            <Smartphone className="w-10 h-10 text-[#171710]" />
          </div>
          <h2 className="text-4xl mb-4">حمّل تطبيقنا الآن</h2>
          <p className="text-xl text-[#d1eded] mb-8 max-w-2xl mx-auto">
            احجز خدمات التصوير العقاري بكل سهولة من خلال تطبيقنا المتاح على جميع المنصات
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-[#171710] px-8 py-4 rounded-xl hover:shadow-2xl transition-all flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <div className="text-right">
                <div className="text-xs">متاح على</div>
                <div className="font-medium">App Store</div>
              </div>
            </button>
            <button className="bg-white text-[#171710] px-8 py-4 rounded-xl hover:shadow-2xl transition-all flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm10.84-7.32l5.49-5.49c.48-.48.48-1.28 0-1.76L14.15 1.2 3.54 11.81l10.3 1.37zm7.8-5.49l-2.23-1.33-2.77 2.77 2.77 2.77 2.23-1.33c.8-.48.8-1.61 0-2.09zM3.54 12.19L14.15 22.8l5.18-4.73c.48-.48.48-1.28 0-1.76l-5.49-5.49-10.3 1.37z"/>
              </svg>
              <div className="text-right">
                <div className="text-xs">حمّل من</div>
                <div className="font-medium">Google Play</div>
              </div>
            </button>
          </div>
          <p className="text-[#d1eded] text-sm mt-6">* التطبيق قيد التطوير وسيكون متاحاً قريباً</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-[#f0fafa]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#171710] mb-4">تواصل معنا</h2>
            <p className="text-gray-600 text-lg">نحن هنا للإجابة على استفساراتك</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-[#d1eded]">
              <h3 className="text-2xl text-[#171710] mb-6">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmitContact} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الاسم</label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                    placeholder="أدخل اسمك"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                    placeholder="example@sarlamouribeeton.shop"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                    placeholder="+966 50 000 0000"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الرسالة</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors resize-none"
                    rows={5}
                    placeholder="اكتب رسالتك هنا..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {formStatus === 'sending' ? 'جارٍ الإرسال...' : formStatus === 'sent' ? '✓ تم الإرسال' : 'إرسال'}
                  {formStatus === 'idle' && <Send className="w-5 h-5" />}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-8">
                <h3 className="text-2xl text-[#171710] mb-6">معلومات التواصل</h3>
                <div className="space-y-5">
                  <a
                    href="tel:+966500000000"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">الهاتف</p>
                      <p className="text-[#171710] font-medium">+966 50 000 0000</p>
                    </div>
                  </a>

                  <a
                    href="mailto:info@sarlamouribeeton.shop"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                      <p className="text-[#171710] font-medium">info@sarlamouribeeton.shop</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                      <MapPinned className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">الموقع</p>
                      <p className="text-[#171710] font-medium">الرياض، المملكة العربية السعودية</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-[#d1eded]">
                <h3 className="text-xl text-[#171710] mb-4">تابعنا على</h3>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Facebook className="w-6 h-6 text-[#171710]" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Twitter className="w-6 h-6 text-[#171710]" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Instagram className="w-6 h-6 text-[#171710]" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Linkedin className="w-6 h-6 text-[#171710]" />
                  </a>
                </div>
              </div>

              {/* Powered By */}
              <div className="bg-gradient-to-r from-[#171710] to-[#0a0a08] rounded-2xl p-6 text-white">
                <p className="text-sm text-[#d1eded] mb-2">تطبيق مصمم ومطوّر بواسطة</p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-bold hover:text-[#d1eded] transition-colors flex items-center gap-2"
                >
                  Hoska Dev
                  <ArrowRight className="w-5 h-5" />
                </a>
                <p className="text-sm text-[#d1eded] mt-2">شريكك في التحول الرقمي</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🏰</span>
                <span className="text-xl font-bold">SARL AMOURI BEETON</span>
              </div>
              <p className="text-[#d1eded] text-sm leading-relaxed">
                تصوير عقارات احترافي بأحدث التقنيات لخدمة السوق العقاري السعودي
              </p>
            </div>

            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">من نحن</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><button onClick={() => navigate('/blog')} className="hover:text-white transition-colors">المدونة</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li>تصوير الشقق السكنية</li>
                <li>تصوير الفلل والقصور</li>
                <li>تصوير المحلات التجارية</li>
                <li>التصوير الجوي بالدرون</li>
                <li>جولات افتراضية 360°</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-[#d1eded]">
                <li>info@sarlamouribeeton.shop</li>
                <li>+966 50 000 0000</li>
                <li>الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#d1eded] text-sm">
              © 2026 SARL AMOURI BEETON. جميع الحقوق محفوظة.
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d1eded] text-sm hover:text-white transition-colors flex items-center gap-2"
            >
              تطوير بواسطة Hoska Dev
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
