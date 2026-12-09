import { useState } from 'react';
import { Link } from 'react-router';
import { User } from '../AppMain';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@sarlamouribeeton.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fafa] via-[#d1eded] to-[#f0fafa] flex items-center justify-center p-4" dir="rtl">
      {/* Back to Website Button */}
      <Link 
        to="/" 
        className="fixed top-4 right-4 md:top-8 md:right-8 flex items-center gap-2 text-gray-700 hover:text-[#171710] transition-colors bg-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl z-50"
      >
        <ArrowRight className="w-5 h-5" />
        <span>العودة للموقع</span>
      </Link>

      <div className="max-w-md w-full my-8">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-3xl flex items-center justify-center shadow-2xl">
              <span className="text-5xl">🏰</span>
            </div>
          </div>
          <h1 className="text-3xl text-[#171710] mb-2">SARL AMOURI BEETON</h1>
          <p className="text-gray-600">تصوير عقارات احترافي</p>
          <p className="text-sm text-gray-500 mt-2">قبل الكراء أو الشراء</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl text-[#171710] mb-6 text-center">تسجيل الدخول</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors bg-white"
                  placeholder="example@sarlamouribeeton.shop"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors bg-white"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#171710] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#d1eded] text-[#171710] focus:ring-[#171710]"
                />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#171710] hover:underline"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              دخول
            </button>
          </form>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            ليس لديك حساب؟{' '}
            <button
              onClick={onSignUp}
              className="text-[#171710] font-medium hover:underline"
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex justify-center gap-4 mt-8 text-xs text-gray-500">
          <button onClick={onPrivacy} className="hover:text-[#171710] hover:underline">
            سياسة الخصوصية
          </button>
          <span>•</span>
          <button onClick={onTerms} className="hover:text-[#171710] hover:underline">
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}