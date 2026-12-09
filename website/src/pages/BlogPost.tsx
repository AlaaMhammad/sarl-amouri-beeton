import { useParams, Link } from 'react-router';
import { ArrowRight, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { blogPosts } from '../data/blogPosts';
import ReactMarkdown from 'react-markdown';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#171710] mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#171710] hover:underline">العودة للمدونة</Link>
        </div>
      </div>
    );
  }

  const shareUrl = `https://sarlamouribeeton.shop/blog/${post.slug}`;

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏰</span>
              </div>
              <span className="text-xl font-semibold text-[#171710]">SARL AMOURI BEETON</span>
            </Link>
            <Link 
              to="/blog" 
              className="text-gray-700 hover:text-[#171710] transition-colors flex items-center gap-2"
            >
              <ArrowRight className="w-5 h-5" />
              المدونة
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          {/* Category Badge */}
          <div className="inline-block bg-[#d1eded] text-[#171710] px-4 py-2 rounded-lg text-sm font-semibold mb-6">
            {post.category}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#171710] mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-2 text-gray-600">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
            <span className="text-gray-700 font-semibold flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              شارك المقال:
            </span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#1877f2] text-white rounded-lg flex items-center justify-center hover:bg-[#166fe5] transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#1da1f2] text-white rounded-lg flex items-center justify-center hover:bg-[#1a8cd8] transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#0077b5] text-white rounded-lg flex items-center justify-center hover:bg-[#006399] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ node, ...props }) => <h1 className="text-4xl font-bold text-[#171710] mt-8 mb-4" {...props} />,
                h2: ({ node, ...props }) => <h2 className="text-3xl font-bold text-[#171710] mt-8 mb-4" {...props} />,
                h3: ({ node, ...props }) => <h3 className="text-2xl font-bold text-[#171710] mt-6 mb-3" {...props} />,
                h4: ({ node, ...props }) => <h4 className="text-xl font-bold text-[#171710] mt-4 mb-2" {...props} />,
                p: ({ node, ...props }) => <p className="text-gray-700 leading-relaxed mb-4" {...props} />,
                a: ({ node, ...props }) => <a className="text-[#171710] hover:text-[#0a0a08] underline font-semibold" target="_blank" rel="noopener noreferrer" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-4 text-gray-700" {...props} />,
                ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-4 text-gray-700" {...props} />,
                li: ({ node, ...props }) => <li className="mb-2" {...props} />,
                code: ({ node, inline, ...props }: any) => 
                  inline ? (
                    <code className="bg-[#f0fafa] text-[#171710] px-2 py-1 rounded text-sm font-mono" {...props} />
                  ) : (
                    <code className="block bg-[#171710] text-[#d1eded] p-4 rounded-xl overflow-x-auto text-sm font-mono my-4" {...props} />
                  ),
                pre: ({ node, ...props }) => <pre className="my-4" {...props} />,
                blockquote: ({ node, ...props }) => (
                  <blockquote className="border-r-4 border-[#d1eded] pr-4 py-2 my-4 italic text-gray-600" {...props} />
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </motion.div>

        {/* About Hoska Dev CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-3xl p-8 md:p-12 text-center"
        >
          <h3 className="text-3xl font-bold text-[#171710] mb-4">هل أعجبك المقال؟</h3>
          <p className="text-lg text-gray-700 mb-6">
            تابع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#171710] hover:underline font-bold">Hoska Dev</a> للمزيد من المقالات التقنية المتخصصة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-lg font-semibold"
            >
              زر موقع Hoska Dev
            </a>
            <Link 
              to="/blog"
              className="border-2 border-[#171710] text-[#171710] px-8 py-4 rounded-xl hover:bg-[#171710] hover:text-white transition-all text-lg font-semibold"
            >
              المزيد من المقالات
            </Link>
          </div>
        </motion.div>

        {/* Related Posts */}
        <div className="mt-16 mb-16">
          <h3 className="text-2xl font-bold text-[#171710] mb-8">مقالات ذات صلة</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts
              .filter(p => p.slug !== post.slug)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-[#d1eded] hover:border-[#171710]"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-[#171710] mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{new Date(relatedPost.date).toLocaleDateString('ar-SA')}</span>
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-[#171710] text-white py-12 mt-16">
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
