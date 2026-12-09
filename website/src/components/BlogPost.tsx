import { useParams, useNavigate } from 'react-router';
import { ArrowRight, ChevronRight, Clock, Share2, Facebook, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import { blogArticles } from '../data/blogArticles';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const article = blogArticles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl text-[#171710] mb-4">المقال غير موجود</h1>
          <button
            onClick={() => navigate('/blog')}
            className="text-[#171710] hover:text-[#0a0a08] transition-colors flex items-center gap-2 mx-auto"
          >
            <ChevronRight className="w-5 h-5" />
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = article.title;
    
    const shareUrls: { [key: string]: string } = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`
    };

    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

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
              onClick={() => navigate('/blog')}
              className="text-gray-700 hover:text-[#171710] transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-5 h-5" />
              المدونة
            </button>
          </div>
        </div>
      </header>

      {/* Article Header */}
      <article className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] text-[#171710] text-sm px-4 py-2 rounded-full">
              {article.category}
            </span>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              {article.readTime}
            </div>
            <span className="text-gray-500">{article.date}</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl text-[#171710] mb-8 leading-tight">
            {article.title}
          </h1>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-12 pb-8 border-b-2 border-[#d1eded]">
            <div className="flex items-center gap-2 text-gray-700">
              <Share2 className="w-5 h-5" />
              <span className="text-sm">شارك المقال:</span>
            </div>
            <button
              onClick={() => handleShare('facebook')}
              className="w-10 h-10 bg-[#d1eded] hover:bg-[#171710] hover:text-white rounded-full flex items-center justify-center transition-all"
            >
              <Facebook className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="w-10 h-10 bg-[#d1eded] hover:bg-[#171710] hover:text-white rounded-full flex items-center justify-center transition-all"
            >
              <Twitter className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className="w-10 h-10 bg-[#d1eded] hover:bg-[#171710] hover:text-white rounded-full flex items-center justify-center transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </button>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            {article.content.map((section, index) => (
              <div key={index} className="mb-12">
                {section.type === 'paragraph' && (
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {section.text}
                  </p>
                )}
                
                {section.type === 'heading' && (
                  <h2 className="text-3xl text-[#171710] mb-6 mt-12">
                    {section.text}
                  </h2>
                )}
                
                {section.type === 'subheading' && (
                  <h3 className="text-2xl text-[#171710] mb-4 mt-8">
                    {section.text}
                  </h3>
                )}
                
                {section.type === 'list' && section.items && (
                  <ul className="space-y-3 mb-6">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-700 text-lg">
                        <span className="w-2 h-2 bg-[#171710] rounded-full mt-2.5 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {section.type === 'quote' && (
                  <blockquote className="border-r-4 border-[#171710] pr-6 py-4 bg-gradient-to-l from-[#f0fafa] to-white rounded-l-xl mb-6">
                    <p className="text-xl text-gray-700 italic leading-relaxed">
                      "{section.text}"
                    </p>
                  </blockquote>
                )}
                
                {section.type === 'link' && section.url && section.linkText && (
                  <a
                    href={section.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all my-6"
                  >
                    <ExternalLink className="w-5 h-5" />
                    {section.linkText}
                  </a>
                )}
                
                {section.type === 'callout' && (
                  <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-8 mb-6 border-2 border-[#d1eded]">
                    <p className="text-lg text-gray-800 leading-relaxed">
                      💡 <strong>نصيحة:</strong> {section.text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Hoska Dev CTA */}
          <div className="mt-16 bg-gradient-to-r from-[#171710] to-[#0a0a08] rounded-3xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl mb-4">هل تبحث عن خدمات تطوير احترافية؟</h3>
                <p className="text-[#d1eded] text-lg leading-relaxed mb-6">
                  تواصل مع <strong>Hoska Dev</strong> - شريكك في التحول الرقمي. نقدم حلول تطوير الويب والتطبيقات بأعلى معايير الجودة.
                </p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#171710] px-6 py-3 rounded-xl hover:shadow-2xl transition-all"
                >
                  زيارة موقع Hoska Dev
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <span className="text-lg">تطوير مواقع وتطبيقات متطورة</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">💼</span>
                  </div>
                  <span className="text-lg">حلول أعمال رقمية متكاملة</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <span className="text-lg">أداء عالي وتجربة مستخدم مميزة</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16">
            <h3 className="text-2xl text-[#171710] mb-8">مقالات ذات صلة</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {blogArticles
                .filter(a => a.slug !== slug)
                .slice(0, 2)
                .map((relatedArticle, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      navigate(`/blog/${relatedArticle.slug}`);
                      window.scrollTo(0, 0);
                    }}
                    className="bg-gradient-to-br from-[#f0fafa] to-white rounded-2xl p-6 border-2 border-[#d1eded] hover:border-[#171710] cursor-pointer transition-all hover:shadow-xl"
                  >
                    <span className="bg-[#d1eded] text-[#171710] text-xs px-3 py-1 rounded-full">
                      {relatedArticle.category}
                    </span>
                    <h4 className="text-xl text-[#171710] mt-4 mb-3">
                      {relatedArticle.title}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{relatedArticle.readTime}</span>
                      <div className="flex items-center gap-1 text-[#171710]">
                        اقرأ المزيد
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Back to Blog */}
          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-[#171710] hover:text-[#0a0a08] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
              العودة لجميع المقالات
            </button>
          </div>
        </div>
      </article>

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
