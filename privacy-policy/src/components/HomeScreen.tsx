import { Camera, Building, Home, Store, MapPin, Video, TrendingUp, Clock } from 'lucide-react';
import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#171710] via-[#2a2a20] to-[#171710] text-white p-8 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-[#d1eded] to-[#b8d9d9] rounded-2xl flex items-center justify-center shadow-xl">
            <span className="text-4xl">🏰</span>
          </div>
          <div>
            <h1 className="text-2xl">SARL AMOURI BEETON</h1>
            <p className="text-[#d1eded] text-sm">تصوير عقارات احترافي</p>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Camera className="w-6 h-6 text-[#d1eded]" />
            <h2 className="text-lg">احجز خدمة تصوير الآن</h2>
          </div>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            خدمات تصوير عقاري احترافية بأحدث التقنيات لشقق، فلل، محلات تجارية وأراضي قبل الكراء أو الشراء
          </p>
          <button
            onClick={onSelectService}
            className="w-full bg-gradient-to-r from-[#d1eded] to-[#b8d9d9] text-[#171710] py-3 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] font-medium"
          >
            اختر نوع العقار
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 -mt-8 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#d1eded]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#d1eded] to-[#b8d9d9] rounded-full flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-[#171710]" />
              </div>
              <p className="text-2xl text-[#171710] mb-1">{pendingOrders.length}</p>
              <p className="text-xs text-gray-600 text-center">قيد الانتظار</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#d1eded]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#171710] to-[#0a0a08] rounded-full flex items-center justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl text-[#171710] mb-1">{inProgressOrders.length}</p>
              <p className="text-xs text-gray-600 text-center">جاري التنفيذ</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#d1eded]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#d1eded] to-[#b8d9d9] rounded-full flex items-center justify-center mb-2">
                <Camera className="w-5 h-5 text-[#171710]" />
              </div>
              <p className="text-2xl text-[#171710] mb-1">{orders.length}</p>
              <p className="text-xs text-gray-600 text-center">إجمالي الحجوزات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-[#171710] mb-4">خدماتنا</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-5 border-2 border-[#d1eded] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Building className="w-6 h-6 text-[#171710]" />
            </div>
            <h3 className="text-[#171710] font-medium mb-1">شقق سكنية</h3>
            <p className="text-xs text-gray-700">تصوير احترافي للشقق</p>
          </div>

          <div className="bg-gradient-to-br from-[#e0f5f5] to-[#d1eded] rounded-2xl p-5 border-2 border-[#d1eded] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Home className="w-6 h-6 text-[#171710]" />
            </div>
            <h3 className="text-[#171710] font-medium mb-1">فلل وقصور</h3>
            <p className="text-xs text-gray-700">جولات افتراضية 360</p>
          </div>

          <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-5 border-2 border-[#d1eded] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Store className="w-6 h-6 text-[#171710]" />
            </div>
            <h3 className="text-[#171710] font-medium mb-1">محلات تجارية</h3>
            <p className="text-xs text-gray-700">تصوير المحلات والمعارض</p>
          </div>

          <div className="bg-gradient-to-br from-[#e0f5f5] to-[#d1eded] rounded-2xl p-5 border-2 border-[#d1eded] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <MapPin className="w-6 h-6 text-[#171710]" />
            </div>
            <h3 className="text-[#171710] font-medium mb-1">أراضي ومشاريع</h3>
            <p className="text-xs text-gray-700">تصوير جوي بالدرون</p>
          </div>

          <div className="col-span-2 bg-gradient-to-r from-[#171710] to-[#0a0a08] rounded-2xl p-5 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center shadow-md">
                <Video className="w-6 h-6 text-[#171710]" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">جولات افتراضية 360°</h3>
                <p className="text-xs text-[#d1eded]">تجربة تفاعلية كاملة للعقار</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-[#171710]">آخر الحجوزات</h2>
            <button
              onClick={onViewHistory}
              className="text-sm text-[#171710] hover:underline"
            >
              عرض الكل
            </button>
          </div>
          
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl p-4 shadow-md border-2 border-[#d1eded] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-[#171710] font-medium mb-1">{order.details}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {order.address}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === 'pending' ? 'bg-[#d1eded] text-[#171710]' :
                    order.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status === 'pending' ? 'قيد الانتظار' :
                     order.status === 'in-progress' ? 'جاري التنفيذ' :
                     order.status === 'completed' ? 'مكتمل' : 'ملغي'}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{order.date} - {order.time}</span>
                  <span className="text-[#171710] font-medium">{order.price} ر.س</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-6 border-2 border-[#d1eded]">
          <h3 className="text-[#171710] font-medium mb-3 flex items-center gap-2">
            <Camera className="w-5 h-5" />
            لماذا SARL AMOURI BEETON؟
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
              تصوير احترافي بأحدث المعدات
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
              جولات افتراضية 360 درجة
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
              تصوير جوي بالدرون للمشاريع الكبيرة
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
              تسليم سريع خلال 24-48 ساعة
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
