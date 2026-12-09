import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-[#d1eded] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center">
              <UserIcon className="w-6 h-6 text-[#171710]" />
            </div>
            <div>
              <h1 className="text-2xl">معلومات الحساب</h1>
              <p className="text-[#d1eded] text-sm">تعديل بياناتك الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#d1eded]">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-3">
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="w-24 h-24 rounded-full border-4 border-[#d1eded] shadow-lg"
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute bottom-0 right-0 w-8 h-8 bg-[#171710] rounded-full flex items-center justify-center shadow-lg hover:bg-[#0a0a08] transition-colors"
              >
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <p className="text-sm text-gray-600">انقر لتغيير الصورة</p>
          </div>

          {/* Image Picker */}
          {showImagePicker && (
            <div className="mb-6 p-4 bg-[#d1eded] bg-opacity-20 rounded-xl">
              <h3 className="text-sm text-[#171710] mb-3">اختر صورة:</h3>
              <div className="grid grid-cols-4 gap-3">
                {avatarOptions.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(url)}
                    className={`relative rounded-full overflow-hidden hover:ring-4 hover:ring-[#d1eded] transition-all ${
                      formData.photoURL === url ? 'ring-4 ring-[#171710]' : ''
                    }`}
                  >
                    <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Name Input */}
          <div className="mb-5">
            <label className="block text-sm text-gray-700 mb-2">الاسم الكامل</label>
            <div className="relative">
              <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                placeholder="الاسم الكامل"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-5">
            <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                placeholder="example@sarlamouribeeton.shop"
              />
            </div>
          </div>

          {/* Phone Input (Optional) */}
          <div className="mb-5">
            <label className="block text-sm text-gray-700 mb-2">رقم الجوال (اختياري)</label>
            <div className="relative">
              <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                placeholder="+966 5X XXX XXXX"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            <span>حفظ التغييرات</span>
          </button>
        </div>

        {/* Security Info */}
        <div className="mt-6 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-5 border-2 border-[#d1eded]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-[#171710]" />
            </div>
            <div>
              <h3 className="text-[#171710] font-medium mb-1">أمان البيانات</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                جميع بياناتك محفوظة بكل آمن ومشفر. نحن نحترم خصوصيتك ولا نشارك معلوماتك مع أي طرف ثالث.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}