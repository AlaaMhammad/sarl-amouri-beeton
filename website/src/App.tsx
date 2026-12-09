import { RouterProvider } from 'react-router';
import { router } from './routes';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = '🏰 SARL AMOURI BEETON - تصوير عقارات';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🏰</text></svg>";
  document.head.appendChild(link);
}

export default function App() {
  return <RouterProvider router={router} />;
}
