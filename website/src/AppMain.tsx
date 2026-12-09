import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'residential-apartments' | 'villas-palaces' | 'commercial-shops' | 'lands-projects' | 'virtual-tours';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'residential-apartments',
    date: '2026-02-15',
    time: '10:00',
    address: 'شقة 304، حي الملقا، الرياض',
    status: 'pending',
    price: 800,
    details: 'شقة 3 غرف للإيجار - تصوير احترافي',
    numberOfPeople: 1,
    tourDuration: '2 ساعة',
    pickupLocation: 'حي الملقا',
    specialRequests: 'تصوير داخلي وخارجي'
  },
  {
    id: '2',
    serviceType: 'villas-palaces',
    date: '2026-02-10',
    time: '09:00',
    address: 'فيلا 25، حي النرجس، الرياض',
    status: 'completed',
    price: 2500,
    details: 'فيلا 5 غرف للبيع - جولة افتراضية 360',
    numberOfPeople: 2,
    tourDuration: '4 ساعات',
    pickupLocation: 'حي النرجس'
  },
  {
    id: '3',
    serviceType: 'commercial-shops',
    date: '2026-02-18',
    time: '11:00',
    address: 'محل رقم 12، طريق الملك فهد، جدة',
    status: 'pending',
    price: 1200,
    details: 'محل تجاري 120 متر للإيجار',
    numberOfPeople: 1,
    tourDuration: '1.5 ساعة',
    pickupLocation: 'طريق الملك فهد',
    specialRequests: 'تصوير الواجهة والديكور الداخلي'
  },
  {
    id: '4',
    serviceType: 'lands-projects',
    date: '2026-02-08',
    time: '08:00',
    address: 'أرض 5000 متر، شمال الرياض',
    status: 'completed',
    price: 1800,
    details: 'أرض سكنية للبيع - تصوير جوي بالدرون',
    numberOfPeople: 2,
    tourDuration: '3 ساعات',
    pickupLocation: 'شمال الرياض'
  },
  {
    id: '5',
    serviceType: 'virtual-tours',
    date: '2026-02-20',
    time: '10:30',
    address: 'مشروع النخيل السكني، الخبر',
    status: 'in-progress',
    price: 3500,
    details: 'جولة افتراضية 360 لمشروع سكني متكامل',
    numberOfPeople: 3,
    tourDuration: '6 ساعات',
    pickupLocation: 'مشروع النخيل',
    specialRequests: 'تصوير جميع الوحدات النموذجية'
  },
  {
    id: '6',
    serviceType: 'residential-apartments',
    date: '2026-01-28',
    time: '15:00',
    address: 'شقة 102، الواحة مول، الدمام',
    status: 'completed',
    price: 950,
    details: 'شقة مفروشة 2 غرف للكراء - تصوير احترافي',
    numberOfPeople: 1,
    tourDuration: '2 ساعة',
    pickupLocation: 'الواحة مول'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@sarlamouribeeton.shop';

export function AppMain() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذ�� كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-[#171710]"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-[#d1eded] max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-[#171710] to-[#0a0a08] shadow-lg scale-110'
                  : 'bg-[#d1eded] group-hover:bg-[#b8d9d9]'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-[#171710]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-[#171710] font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#171710] rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-[#171710] to-[#0a0a08] shadow-lg scale-110'
                  : 'bg-[#d1eded] group-hover:bg-[#b8d9d9]'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-[#171710]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-[#171710] font-medium'
                  : 'text-gray-600'
              }`}>
                حجز خدمة
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#171710] rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-[#171710] to-[#0a0a08] shadow-lg scale-110'
                  : 'bg-[#d1eded] group-hover:bg-[#b8d9d9]'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-[#171710]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-[#171710] font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#171710] rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'accountInfo' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'accountInfo' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-br from-[#171710] to-[#0a0a08] shadow-lg scale-110'
                  : 'bg-[#d1eded] group-hover:bg-[#b8d9d9]'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'accountInfo' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-[#171710]'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'accountInfo' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-[#171710] font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {(currentScreen === 'profile' || currentScreen === 'accountInfo' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#171710] rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
