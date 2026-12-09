export interface BlogPostData {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPostData[] = [
  {
    slug: 'react-typescript-best-practices-real-estate',
    title: 'أفضل ممارسات React و TypeScript في بناء تطبيقات العقارات',
    excerpt: 'دليل شامل لبناء تطبيقات عقارية حديثة باستخدام React و TypeScript مع أمثلة عملية من تطوير Hoska Dev',
    date: '2026-02-05',
    author: 'فريق Hoska Dev',
    category: 'تطوير الويب',
    readTime: '12 دقيقة',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    content: `
# أفضل ممارسات React و TypeScript في بناء تطبيقات العقارات

بناء تطبيق عقاري احترافي يتطلب اختيار التقنيات المناسبة والالتزام بأفضل الممارسات البرمجية. في هذا المقال، سنستعرض تجربتنا في **[Hoska Dev](https://hoskadev.com)** في تطوير تطبيق SARL AMOURI BEETON للتصوير العقاري، وكيف استخدمنا React و TypeScript لبناء تطبيق قوي وقابل للتطوير.

## لماذا React و TypeScript؟

عندما بدأنا في **Hoska Dev** تطوير تطبيقات عقارية، كان اختيارنا لـ React و TypeScript قراراً استراتيجياً مبنياً على عدة عوامل:

### 1. السلامة النوعية (Type Safety)

TypeScript يوفر سلامة نوعية قوية تساعد في اكتشاف الأخطاء في وقت الكتابة بدلاً من وقت التشغيل. في تطبيق عقاري، حيث نتعامل مع بيانات حساسة مثل أسعار العقارات، مواعيد الحجوزات، ومعلومات العملاء، هذا الأمر بالغ الأهمية.

\`\`\`typescript
// مثال من تطبيق SARL AMOURI BEETON
export interface Property {
  id: string;
  type: 'residential-apartments' | 'villas-palaces' | 'commercial-shops' | 'lands-projects';
  price: number;
  address: string;
  status: 'available' | 'pending' | 'sold';
  photos: string[];
  virtualTour?: string;
}
\`\`\`

هذا التعريف يضمن أن جميع البيانات المتعلقة بالعقار تتبع نفس البنية، مما يقلل من الأخطاء ويسهل الصيانة.

### 2. إعادة استخدام المكونات (Component Reusability)

في **Hoska Dev**، نؤمن بمبدأ DRY (Don't Repeat Yourself). React يسمح لنا ببناء مكونات قابلة لإعادة الاستخدام:

\`\`\`typescript
interface ServiceCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  price: string;
  onBook: () => void;
}

function ServiceCard({ icon: Icon, title, description, price, onBook }: ServiceCardProps) {
  return (
    <div className="service-card">
      <Icon className="service-icon" />
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="price">{price}</span>
      <button onClick={onBook}>احجز الآن</button>
    </div>
  );
}
\`\`\`

هذا المكون يمكن استخدامه لعرض جميع الخدمات (شقق، فلل، محلات، أراضي، جولات افتراضية) دون تكرار الكود.

## إدارة الحالة (State Management)

### استخدام useState و useEffect بذكاء

في تطبيق SARL AMOURI BEETON، استخدمنا React Hooks بشكل فعال لإدارة الحالة المحلية:

\`\`\`typescript
function BookingForm() {
  const [formData, setFormData] = useState({
    propertyType: '',
    date: '',
    time: '',
    address: '',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // تحميل البيانات المحفوظة من localStorage
    const savedData = localStorage.getItem('bookingDraft');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    // حفظ تلقائي للمسودة
    const timer = setTimeout(() => {
      localStorage.setItem('bookingDraft', JSON.stringify(formData));
    }, 1000);

    return () => clearTimeout(timer);
  }, [formData]);

  // المزيد من المنطق...
}
\`\`\`

هذا النهج الذي نتبعه في **[Hoska Dev](https://hoskadev.com)** يضمن تجربة مستخدم سلسة مع الحفاظ على البيانات حتى في حالة إغلاق المتصفح عن طريق الخطأ.

## التحقق من صحة البيانات (Validation)

### استخدام TypeScript للتحقق من النوع

نستخدم في **Hoska Dev** TypeScript للتحقق من صحة البيانات على مستوى النوع:

\`\`\`typescript
type PropertyType = 'residential-apartments' | 'villas-palaces' | 'commercial-shops' | 'lands-projects' | 'virtual-tours';

interface BookingData {
  propertyType: PropertyType;
  date: string; // format: YYYY-MM-DD
  time: string; // format: HH:MM
  address: string;
  price: number;
  numberOfPhotographers: number;
}

function validateBooking(data: BookingData): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // التحقق من التاريخ
  const bookingDate = new Date(data.date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (bookingDate < today) {
    errors.push('لا يمكن الحجز في تاريخ ماضي');
  }

  // التحقق من السعر
  const minPrices: Record<PropertyType, number> = {
    'residential-apartments': 800,
    'villas-palaces': 2500,
    'commercial-shops': 1200,
    'lands-projects': 1800,
    'virtual-tours': 3500
  };

  if (data.price < minPrices[data.propertyType]) {
    errors.push(\`السعر الأدنى لهذه الخدمة هو \${minPrices[data.propertyType]} ريال\`);
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
\`\`\`

## الأداء والتحسين (Performance Optimization)

### 1. تقسيم الكود (Code Splitting)

في **Hoska Dev**، نستخدم React.lazy و Suspense لتقسيم الكود وتحميل المكونات عند الحاجة:

\`\`\`typescript
import { lazy, Suspense } from 'react';

const ServiceSelection = lazy(() => import('./components/ServiceSelection'));
const BookingHistory = lazy(() => import('./components/BookingHistory'));
const UserProfile = lazy(() => import('./components/UserProfile'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Router>
        <Route path="/services" component={ServiceSelection} />
        <Route path="/history" component={BookingHistory} />
        <Route path="/profile" component={UserProfile} />
      </Router>
    </Suspense>
  );
}
\`\`\`

### 2. استخدام useMemo و useCallback

لتحسين الأداء، نستخدم هذه الـ Hooks لتجنب إعادة الحسابات والعمليات غير الضرورية:

\`\`\`typescript
function PropertyList({ properties, filters }) {
  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      if (filters.type && property.type !== filters.type) return false;
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      return true;
    });
  }, [properties, filters]);

  const handlePropertyClick = useCallback((propertyId: string) => {
    // معالجة النقر على العقار
    console.log('Property clicked:', propertyId);
  }, []);

  return (
    <div className="property-list">
      {filteredProperties.map(property => (
        <PropertyCard 
          key={property.id} 
          property={property}
          onClick={handlePropertyClick}
        />
      ))}
    </div>
  );
}
\`\`\`

## التعامل مع الصور والوسائط

في ��طبيق تصوير عقاري، الصور هي العنصر الأساسي. في **Hoska Dev**، نتبع أفضل الممارسات:

### 1. تحميل الصور الكسول (Lazy Loading)

\`\`\`typescript
import { useState, useEffect, useRef } from 'react';

function LazyImage({ src, alt, placeholder }: { src: string; alt: string; placeholder: string }) {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setImageSrc(src);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      onLoad={() => setIsLoading(false)}
      className={\`property-image \${isLoading ? 'loading' : 'loaded'}\`}
    />
  );
}
\`\`\`

### 2. معالجة الأخطاء في تحميل الصور

\`\`\`typescript
function ImageWithFallback({ src, fallback, alt }: { src: string; fallback: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [error, setError] = useState(false);

  const handleError = () => {
    if (!error) {
      setImgSrc(fallback);
      setError(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      className="property-image"
    />
  );
}
\`\`\`

## التوجيه والملاحة (Routing & Navigation)

### استخدام React Router

في **[Hoska Dev](https://hoskadev.com)**, نستخدم React Router لإدارة التنقل في التطبيق:

\`\`\`typescript
import { createBrowserRouter, RouterProvider } from 'react-router';

const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/app',
    element: <AppMain />,
    children: [
      { path: 'services', element: <ServiceSelection /> },
      { path: 'booking', element: <BookingForm /> },
      { path: 'history', element: <BookingHistory /> },
      { path: 'profile', element: <UserProfile /> },
    ],
  },
  {
    path: '/blog',
    element: <BlogPage />,
  },
  {
    path: '/blog/:slug',
    element: <BlogPost />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
\`\`\`

## أمان البيانات

### حماية المعلومات الحساسة

في **Hoska Dev**، نهتم بأمان بيانات المستخدمين:

\`\`\`typescript
// تشفير البيانات قبل ��لحفظ في localStorage
function encryptData(data: any): string {
  // في الإنتاج، استخدم مكتبة تشفير حقيقية
  return btoa(JSON.stringify(data));
}

function decryptData(encryptedData: string): any {
  try {
    return JSON.parse(atob(encryptedData));
  } catch {
    return null;
  }
}

// حفظ بيانات المستخدم بشكل آمن
function saveUserData(userData: User) {
  const encrypted = encryptData(userData);
  localStorage.setItem('user', encrypted);
}

function getUserData(): User | null {
  const encrypted = localStorage.getItem('user');
  if (!encrypted) return null;
  return decryptData(encrypted);
}
\`\`\`

## الاختبار (Testing)

### اختبار المكونات

في **Hoska Dev**، نكتب اختبارات شاملة لضمان جودة الكود:

\`\`\`typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { ServiceCard } from './ServiceCard';

describe('ServiceCard', () => {
  const mockService = {
    icon: HomeIcon,
    title: 'شقق سكنية',
    description: 'تصوير احترافي للشقق',
    price: 'من 800 ريال',
  };

  it('should render service information correctly', () => {
    const onBook = jest.fn();
    render(<ServiceCard {...mockService} onBook={onBook} />);
    
    expect(screen.getByText('شقق سكنية')).toBeInTheDocument();
    expect(screen.getByText('تصوير احترافي للشقق')).toBeInTheDocument();
    expect(screen.getByText('من 800 ريال')).toBeInTheDocument();
  });

  it('should call onBook when button is clicked', () => {
    const onBook = jest.fn();
    render(<ServiceCard {...mockService} onBook={onBook} />);
    
    const button = screen.getByText('احجز الآن');
    fireEvent.click(button);
    
    expect(onBook).toHaveBeenCalledTimes(1);
  });
});
\`\`\`

## الخلاصة

بناء تطبيق عقاري احترافي باستخدام React و TypeScript يتطلب:

1. **التخطيط الجيد**: تحديد البنية والأنواع منذ البداية
2. **الالتزام بأفضل الممارسات**: استخدام TypeScript بشكل صحيح
3. **التحسين المستمر**: تحسين الأداء والأمان
4. **الاختبار الشامل**: كتابة اختبارات لجميع المكونات الحساسة

في **[Hoska Dev](https://hoskadev.com)**, نطبق هذه المبادئ في جميع مشاريعنا. يمكنك متابعتنا على وسائل التواصل الاجتماعي للمزيد من النصائح والدروس:

- موقعنا الإلكتروني: [hoskadev.com](https://hoskadev.com)
- تواصل معنا للاستشارات التقنية وتطوير التطبيقات

هل تحتاج مساعدة في بناء تطبيقك العقاري؟ **[Hoska Dev](https://hoskadev.com)** هنا لمساعدتك في تحويل فكرتك إلى واقع!
    `
  },
  {
    slug: 'progressive-web-apps-real-estate',
    title: 'تطبيقات الويب التقدمية (PWA) وأهميتها في قطاع العقارات',
    excerpt: 'كيف يمكن لتطبيقات الويب التقدمية أن تُحدث ثورة في قطاع العقارات - تجربة Hoska Dev في التطوير',
    date: '2026-02-03',
    author: 'فريق Hoska Dev',
    category: 'تقنيات حديثة',
    readTime: '15 دقيقة',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    content: `
# تطبيقات الويب التقدمية (PWA) وأهميتها في قطاع العقارات

في **[Hoska Dev](https://hoskadev.com)**، نؤمن بأن المستقبل هو لتطبيقات الويب التقدمية (Progressive Web Apps - PWA). في هذا المقال، سنشرح لماذا اخترنا تطوير SARL AMOURI BEETON كتطبيق PWA، وكيف يمكن لهذه التقنية أن تُحدث ثورة في قطاع العقارات.

## ما هي تطبيقات الويب التقدمية؟

تطبيقات الويب التقدمية هي تطبيقات ويب تستخدم إمكانيات المتصفح الحديثة لتقديم تجربة شبيهة بالتطبيقات الأصلية (Native Apps). في **Hoska Dev**، نستخدم PWA لأنها تجمع بين أفضل ما في عالم الويب والتطبيقات الأصلية.

### المزايا الأساسية لـ PWA

1. **تعمل بدون اتصال بالإنترنت**: يمكن للمستخدمين تصفح العقارات المحفوظة حتى بدون إنترنت
2. **قابلة للتثبيت**: يمكن إضافة التطبيق إلى الشاشة الرئيسية للهاتف
3. **سريعة وموثوقة**: تحميل فوري وأداء عالي
4. **آمنة**: تعمل عبر HTTPS فقط
5. **استجابة كاملة**: تعمل على جميع الأجهزة والشاشات

## لماذا اخترنا PWA لتطبيق SARL AMOURI BEETON؟

عندما بدأنا في **[Hoska Dev](https://hoskadev.com)** تطوير تطبيق التصوير العقاري، كان أمامنا خياران:

1. تطبيق أصلي (Native App) لكل منصة (iOS, Android)
2. تطبيق ويب تقدمي (PWA) واحد يعمل على جميع المنصات

اخترنا PWA للأسباب التالية:

### 1. توفير التكلفة والوقت

بدلاً من تطوير تطبيقين منفصلين (iOS و Android)، طورنا تطبيق PWA واحد:

\`\`\`javascript
// manifest.json - ملف واحد لجميع المنصات
{
  "name": "SARL AMOURI BEETON - تصوير عقارات",
  "short_name": "SARL AMOURI",
  "description": "تطبيق تصوير عقاري احترافي",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#171710",
  "theme_color": "#d1eded",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
\`\`\`

هذا وفر على العميل أكثر من 60% من تكلفة التطوير مقارنة بالتطبيقات الأصلية.

### 2. سهولة التحديث

مع التطبيقات الأصلية، كل تحديث يتطلب:
- إرسال التطبيق للمراجعة في App Store/Play Store
- انتظار الموافقة (قد يستغرق أياماً)
- دفع المستخدمين لتحديث التطبيق

مع PWA في **Hoska Dev**:
\`\`\`javascript
// service-worker.js - تحديث تلقائي
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      );
    })
  );
});

// إشعار المستخدم بتوفر تحديث جديد
self.addEventListener('controllerchange', () => {
  if (refreshing) return;
  refreshing = true;
  window.location.reload();
});
\`\`\`

التحديثات تصل للمستخدمين فوراً بدون أي تدخل منهم!

### 3. الوصول للكاميرا والموقع

PWA حديثة تدعم الوصول إلى:

\`\`\`javascript
// الوصول للكاميرا لالتقاط صور العقار
async function capturePropertyPhoto() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });
    
    const video = document.querySelector('video');
    video.srcObject = stream;
    
    // التقاط الصورة
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    return canvas.toDataURL('image/jpeg');
  } catch (error) {
    console.error('خطأ في الوصول للكاميرا:', error);
  }
}

// الوصول للموقع الجغرافي
async function getPropertyLocation() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      position => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      error => reject(error),
      { enableHighAccuracy: true }
    );
  });
}
\`\`\`

## تطبيق Service Workers

Service Workers هي القلب النابض لأي PWA. في **[Hoska Dev](https://hoskadev.com)**، نستخدمها لـ:

### 1. التخزين المؤقت الذكي (Smart Caching)

\`\`\`javascript
// استراتيجية Cache First للأصول الثابتة
const CACHE_NAME = 'sarl-amouri-v1';
const STATIC_ASSETS = [
  '/',
  '/styles/globals.css',
  '/logo.png',
  '/icon-192x192.png',
  '/icon-512x512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

self.addEventListener('fetch', event => {
  // استراتيجية Cache First
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request).then(fetchResponse => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, fetchResponse.clone());
            return fetchResponse;
          });
        });
      })
    );
  }
  
  // استراتيجية Network First للبيانات الديناميكية
  else if (event.request.url.includes('/api/')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
\`\`\`

### 2. العمل بدون اتصال

أحد أهم ميزات PWA هي القدرة على العمل بدون إنترنت:

\`\`\`javascript
// عرض صفحة Offline مخصصة
const OFFLINE_PAGE = '/offline.html';

self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match(OFFLINE_PAGE);
        })
    );
  }
});
\`\`\`

في تطبيق SARL AMOURI BEETON، المستخدمون يمكنهم:
- تصفح العقارات المحفوظة مسبقاً
- عرض الحجوزات السابقة
- ملء نماذج الحجز (تُرسل عند توفر الإنترنت)

### 3. المزامنة في الخلفية (Background Sync)

\`\`\`javascript
// في تطبيق العميل
async function submitBooking(bookingData) {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
      headers: { 'Content-Type': 'application/json' }
    });
    return response;
  } catch (error) {
    // حفظ الطلب للإرسال لاحقاً
    await saveForLater(bookingData);
    
    if ('serviceWorker' in navigator && 'sync' in registration) {
      const registration = await navigator.serviceWorker.ready;
      await registration.sync.register('sync-bookings');
    }
  }
}

// في Service Worker
self.addEventListener('sync', event => {
  if (event.tag === 'sync-bookings') {
    event.waitUntil(syncPendingBookings());
  }
});

async function syncPendingBookings() {
  const pendingBookings = await getPendingBookings();
  
  for (const booking of pendingBookings) {
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(booking),
        headers: { 'Content-Type': 'application/json' }
      });
      await removePendingBooking(booking.id);
    } catch (error) {
      console.error('فشل إرسال الحجز:', error);
    }
  }
}
\`\`\`

## الإشعارات الفورية (Push Notifications)

في **Hoska Dev**، نستخدم Push Notifications لإبقاء المستخدمين على اطلاع:

\`\`\`javascript
// طلب إذن الإشعارات
async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    console.log('هذا المتصفح لا يدعم الإشعارات');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

// الاشتراك في الإشعارات
async function subscribeUserToPush() {
  const registration = await navigator.serviceWorker.ready;
  
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY)
  });

  // إرسال الاشتراك للخادم
  await fetch('/api/push-subscription', {
    method: 'POST',
    body: JSON.stringify(subscription),
    headers: { 'Content-Type': 'application/json' }
  });
}

// استقبال الإشعارات في Service Worker
self.addEventListener('push', event => {
  const data = event.data.json();
  
  const options = {
    body: data.body,
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    data: {
      url: data.url
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// التعامل مع النقر على الإشعار
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
\`\`\`

## تحسين الأداء

في **[Hoska Dev](https://hoskadev.com)**، نهتم بالأداء كثيراً:

### 1. تحميل كسول للصور (Lazy Loading)

\`\`\`javascript
function LazyImage({ src, alt, placeholder }) {
  const [imageSrc, setImageSrc] = useState(placeholder);
  const imgRef = useRef();

  useEffect(() => {
    let observer;
    
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting) {
            setImageSrc(src);
            observer.disconnect();
          }
        },
        { rootMargin: '50px' }
      );

      if (imgRef.current) {
        observer.observe(imgRef.current);
      }
    } else {
      // Fallback للمتصفحات القديمة
      setImageSrc(src);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [src]);

  return <img ref={imgRef} src={imageSrc} alt={alt} />;
}
\`\`\`

### 2. ضغط الصور قبل الرفع

\`\`\`javascript
async function compressImage(file, maxWidth = 1920, quality = 0.8) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            resolve(new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now()
            }));
          },
          'image/jpeg',
          quality
        );
      };
    };
  });
}
\`\`\`

### 3. تحميل مسبق للصفحات المهمة (Prefetching)

\`\`\`javascript
// تحميل مسبق للصفحات التي قد يزورها المستخدم
function prefetchPage(url) {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = url;
  document.head.appendChild(link);
}

// في Service Worker
self.addEventListener('message', event => {
  if (event.data.action === 'prefetch') {
    event.waitUntil(
      caches.open(CACHE_NAME).then(cache => {
        return cache.addAll(event.data.urls);
      })
    );
  }
});
\`\`\`

## قياس الأداء

في **Hoska Dev**، نستخدم Web Vitals لقياس أداء التطبيق:

\`\`\`javascript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics({ name, delta, value, id }) {
  // إرسال النتائج إلى خدمة التحليل
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({ name, delta, value, id }),
    headers: { 'Content-Type': 'application/json' }
  });
}

// قياس جميع المؤشرات
getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
\`\`\`

## الأمان في PWA

الأمان أولوية قصوى في **[Hoska Dev](https://hoskadev.com)**:

### 1. استخدام HTTPS

\`\`\`javascript
// التحقق من استخدام HTTPS
if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
  location.replace(\`https:\${location.href.substring(location.protocol.length)}\`);
}
\`\`\`

### 2. Content Security Policy

\`\`\`html
<!-- في index.html -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data: https:; 
               font-src 'self' data:;">
\`\`\`

### 3. حماية من XSS

\`\`\`javascript
function sanitizeInput(input) {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

function displayUserInput(userInput) {
  const sanitized = sanitizeInput(userInput);
  document.getElementById('output').innerHTML = sanitized;
}
\`\`\`

## الخلاصة

تطبيقات الويب التقدمية (PWA) هي المستقبل، خاصة في قطاع العقارات حيث:

1. **السرعة مهمة**: العملاء يريدون تصفح العقارات بسرعة
2. **العمل بدون إنترنت**: في المواقع البعيدة أو المشاريع الجديدة
3. **التكلفة المنخفضة**: تطبيق واحد بدلاً من اثنين
4. **سهولة التحديث**: تحديثات فورية بدون متاجر التطبيقات

في **[Hoska Dev](https://hoskadev.com)**، نطور تطبيقات PWA احترافية. تواصل معنا:

- الموقع: [hoskadev.com](https://hoskadev.com)
- للاستشارات التقنية وتطوير التطبيقات
- متخصصون في React, TypeScript, PWA

هل تريد تحويل موقعك إلى PWA؟ **Hoska Dev** مستعدة لمساعدتك!
    `
  },
  {
    slug: 'ui-ux-design-principles-real-estate-apps',
    title: 'مبادئ تصميم واجهات المستخدم (UI/UX) في تطبيقات العقارات',
    excerpt: 'كيف صممنا في Hoska Dev واجهة مستخدم سلسة وجذابة لتطبيق SARL AMOURI BEETON - دليل شامل للتصميم الاحترافي',
    date: '2026-02-01',
    author: 'فريق Hoska Dev',
    category: 'تصميم الواجهات',
    readTime: '14 دقيقة',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
    content: `
# مبادئ تصميم واجهات المستخدم (UI/UX) في تطبيقات العقارات

التصميم الجيد ليس مجرد شكل جميل، بل هو تجربة مستخدم سلسة وفعالة. في **[Hoska Dev](https://hoskadev.com)**، نؤمن بأن التصميم هو أحد أهم عوامل نجاح أي تطبيق. في هذا المقال، سنشارك منهجيتنا في تصميم تطبيق SARL AMOURI BEETON للتصوير العقاري.

## فلسفة التصميم في Hoska Dev

عندما بدأنا في **Hoska Dev** تصميم تطبيق SARL AMOURI BEETON، وضعنا ثلاث ركائز أساسية:

### 1. البساطة أولاً (Simplicity First)

المستخدمون لا يريدون واجهات معقدة. في قطاع العقارات، السرعة والوضوح أساسيان:

\`\`\`typescript
// مثال على مكون بسيط وواضح
interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
  onBook: () => void;
}

function ServiceCard({ icon, title, description, price, onBook }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-[#d1eded] hover:border-[#171710]">
      <div className="w-16 h-16 bg-[#d1eded] rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-[#171710] mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <p className="text-xl font-bold text-[#171710] mb-4">{price}</p>
      <button 
        onClick={onBook}
        className="w-full bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all"
      >
        احجز الآن
      </button>
    </div>
  );
}
\`\`\`

كل عنصر له هدف واضح، ولا توجد عناصر زائدة تشتت المستخدم.

### 2. الاتساق (Consistency)

في **Hoska Dev**، نؤمن بأهمية الاتساق في التصميم. استخدمنا نظام ألوان موحد:

\`\`\`css
/* styles/globals.css */
:root {
  --color-primary: #171710;
  --color-primary-dark: #0a0a08;
  --color-secondary: #d1eded;
  --color-secondary-light: #e0f5f5;
  --color-secondary-lighter: #f0fafa;
}

/* استخدام الألوان بشكل متسق */
.btn-primary {
  background: linear-gradient(to right, var(--color-primary), var(--color-primary-dark));
  color: white;
}

.card-hover {
  border: 2px solid var(--color-secondary);
}

.card-hover:hover {
  border-color: var(--color-primary);
}
\`\`\`

### 3. إمكانية الوصول (Accessibility)

في **[Hoska Dev](https://hoskadev.com)**، نضمن أن التطبيق قابل للاستخدام من قبل الجميع:

\`\`\`typescript
// مكون Button مع دعم كامل لإمكانية الوصول
interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false,
  ariaLabel,
  ariaDescribedBy 
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      className={\`btn btn-\${variant} \${disabled ? 'btn-disabled' : ''}\`}
      role="button"
      tabIndex={disabled ? -1 : 0}
    >
      {children}
    </button>
  );
}
\`\`\`

## نظام الألوان والهوية البصرية

اختيار الألوان في **Hoska Dev** لم يكن عشوائياً. اخترنا:

### اللون الأساسي: #171710 (رمادي غامق)
- يعطي إحساساً بالاحترافية والفخامة
- يناسب قطاع العقارات الراقية
- سهل القراءة ولا يُجهد العين

### اللون الثانوي: #d1eded (أزرق فاتح)
- يعطي شعوراً بالهدوء والثقة
- يبرز العناصر المهمة دون إزعاج
- يتناسب مع اللون الأساسي بشكل مثالي

\`\`\`typescript
// مثال على استخدام الألوان في المكونات
const theme = {
  colors: {
    primary: '#171710',
    primaryDark: '#0a0a08',
    secondary: '#d1eded',
    secondaryLight: '#e0f5f5',
    secondaryLighter: '#f0fafa',
    white: '#ffffff',
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827'
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px'
  },
  borderRadius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px'
  }
};
\`\`\`

## التخطيط والبنية (Layout & Structure)

### 1. نظام الشبكة (Grid System)

في **Hoska Dev**، نستخدم نظام شبكة مرن:

\`\`\`css
/* نظام الشبكة الأساسي */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;
}

.grid {
  display: grid;
  gap: 24px;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, 1fr);
}

.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-cols-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-cols-4 {
  grid-template-columns: repeat(4, 1fr);
}

/* استجابة كاملة */
@media (max-width: 768px) {
  .grid-cols-2,
  .grid-cols-3,
  .grid-cols-4 {
    grid-template-columns: repeat(1, 1fr);
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .grid-cols-3,
  .grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
\`\`\`

### 2. التنقل السفلي (Bottom Navigation)

للأجهزة المحمولة، صممنا شريط تنقل سفلي بتأثيرات تفاعلية:

\`\`\`typescript
function BottomNavigation({ currentScreen, onNavigate }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'الرئيسية' },
    { id: 'services', icon: ClipboardList, label: 'حجز خدمة' },
    { id: 'history', icon: Calendar, label: 'حجوزاتي' },
    { id: 'profile', icon: User, label: 'حسابي' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-[#d1eded]">
      <div className="flex justify-around py-3">
        {navItems.map(item => {
          const isActive = currentScreen === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="relative group"
            >
              <div className={\`flex flex-col items-center gap-1 transition-all duration-300 \${
                isActive ? 'transform -translate-y-2' : ''
              }\`}>
                <div className={\`rounded-2xl p-3 transition-all duration-300 \${
                  isActive
                    ? 'bg-gradient-to-br from-[#171710] to-[#0a0a08] shadow-lg scale-110'
                    : 'bg-[#d1eded] group-hover:bg-[#b8d9d9]'
                }\`}>
                  <Icon className={\`w-5 h-5 transition-all \${
                    isActive ? 'text-white' : 'text-[#171710]'
                  }\`} />
                </div>
                <span className={\`text-xs transition-all duration-300 \${
                  isActive ? 'text-[#171710] font-medium' : 'text-gray-600'
                }\`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#171710] rounded-full"></div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
\`\`\`

## الرسوم المتحركة (Animations)

الحركة تضيف حياة للتطبيق. في **[Hoska Dev](https://hoskadev.com)**، نستخدم Motion (Framer Motion):

### 1. تأثيرات الظهور (Entrance Animations)

\`\`\`typescript
import { motion } from 'motion/react';

function ServiceList({ services }) {
  return (
    <div className="grid grid-cols-3 gap-8">
      {services.map((service, index) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <ServiceCard {...service} />
        </motion.div>
      ))}
    </div>
  );
}
\`\`\`

### 2. تأثيرات التفاعل (Interactive Animations)

\`\`\`typescript
function InteractiveButton({ children, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-8 py-4 rounded-xl"
    >
      {children}
    </motion.button>
  );
}
\`\`\`

### 3. تأثيرات التمرير (Scroll Animations)

\`\`\`typescript
function AnimatedSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
\`\`\`

## النماذج والمدخلات (Forms & Inputs)

تصميم النماذج في **Hoska Dev** يركز على السهولة والوضوح:

### 1. مكون Input قابل لإعادة الاستخدام

\`\`\`typescript
interface InputProps {
  label: string;
  type?: 'text' | 'email' | 'tel' | 'password' | 'date' | 'time';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  icon?: ReactNode;
}

function Input({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  required = false,
  error,
  icon 
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          required={required}
          className={\`
            w-full px-4 py-3 
            \${icon ? 'pr-11' : ''}
            border-2 rounded-xl
            transition-all duration-300
            \${error 
              ? 'border-red-500 focus:border-red-600' 
              : isFocused 
                ? 'border-[#171710] shadow-md' 
                : 'border-[#d1eded] hover:border-[#b8d9d9]'
            }
            focus:outline-none
          \`}
        />
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-sm mt-2"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
\`\`\`

### 2. التحقق من الصحة المباشر (Real-time Validation)

\`\`\`typescript
function useFormValidation(initialState, validationRules) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (fieldName, value) => {
    const rules = validationRules[fieldName];
    if (!rules) return '';

    for (const rule of rules) {
      const error = rule(value);
      if (error) return error;
    }

    return '';
  };

  const handleChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    
    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleBlur = (fieldName) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    const error = validateField(fieldName, formData[fieldName]);
    setErrors(prev => ({ ...prev, [fieldName]: error }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(validationRules).forEach(fieldName => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) newErrors[fieldName] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    formData,
    errors,
    handleChange,
    handleBlur,
    validateAll
  };
}

// مثال على الاستخدام
const validationRules = {
  email: [
    (value) => !value ? 'البريد الإلكتروني مطلوب' : '',
    (value) => !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) ? 'البريد الإلكتروني غير صحيح' : ''
  ],
  phone: [
    (value) => !value ? 'رقم الهاتف مطلوب' : '',
    (value) => !/^\\+?[0-9]{10,14}$/.test(value) ? 'رقم الهاتف غير صحيح' : ''
  ]
};
\`\`\`

## الإشعارات والتنبيهات (Notifications & Alerts)

في **[Hoska Dev](https://hoskadev.com)**، نستخدم مكتبة Sonner للإشعارات الأنيقة:

\`\`\`typescript
import { toast } from 'sonner@2.0.3';

// إشعار نجاح
function showSuccessNotification(message: string) {
  toast.success(message, {
    duration: 3000,
    style: {
      background: '#10b981',
      color: 'white',
      border: 'none'
    }
  });
}

// إشعار خطأ
function showErrorNotification(message: string) {
  toast.error(message, {
    duration: 4000,
    style: {
      background: '#ef4444',
      color: 'white',
      border: 'none'
    }
  });
}

// إشعار تحميل
function showLoadingNotification(message: string) {
  return toast.loading(message, {
    duration: Infinity
  });
}

// مثال على الاستخدام
async function submitBooking(data) {
  const loadingToast = showLoadingNotification('جاري إرسال الحجز...');
  
  try {
    await api.submitBooking(data);
    toast.dismiss(loadingToast);
    showSuccessNotification('تم إرسال حجزك بنجاح!');
  } catch (error) {
    toast.dismiss(loadingToast);
    showErrorNotification('فشل إرسال الحجز. حاول مرة أخرى.');
  }
}
\`\`\`

## الاستجابة الكاملة (Responsive Design)

في **Hoska Dev**، نصمم للجميع - الهواتف، الأجهزة اللوحية، وأجهزة الكمبيوتر:

\`\`\`css
/* Mobile First Approach */
.hero {
  padding: 2rem 1rem;
  text-align: center;
}

.hero-title {
  font-size: 2rem;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.hero-description {
  font-size: 1rem;
  margin-bottom: 2rem;
}

/* Tablets */
@media (min-width: 768px) {
  .hero {
    padding: 4rem 2rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .hero-description {
    font-size: 1.25rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .hero {
    padding: 6rem 3rem;
    text-align: right;
  }
  
  .hero-title {
    font-size: 4rem;
  }
  
  .hero-description {
    font-size: 1.5rem;
  }
}
\`\`\`

## الخلاصة

تصميم UI/UX الناجح في تطبيقات العقارات يتطلب:

1. **فهم المستخدم**: من هو؟ ماذا يريد؟ كيف يستخدم التطبيق؟
2. **البساطة والوضوح**: لا تشتت المستخدم بعناصر غير ضرورية
3. **الاتساق**: استخدم نفس الألوان والأنماط في كل مكان
4. **الاستجابة**: التطبيق يجب أن يعمل بشكل مثالي على جميع الأجهزة
5. **الأداء**: التصميم الجميل لا يعني شيئاً إذا كان بطيئاً

في **[Hoska Dev](https://hoskadev.com)**، نطبق هذه المبادئ في جميع مشاريعنا. نحن متخصصون في:

- تصميم واجهات المستخدم (UI Design)
- تجربة المستخدم (UX Design)
- تطوير تطبيقات React/TypeScript
- تطبيقات الويب التقدمية (PWA)

تواصل معنا:
- الموقع: [hoskadev.com](https://hoskadev.com)
- للاستشارات والمشاريع
- فريق محترف وخبرة واسعة

هل تحتاج تطبيقاً بتصميم احترافي؟ **[Hoska Dev](https://hoskadev.com)** معك من الفكرة إلى التنفيذ!
    `
  }
];
