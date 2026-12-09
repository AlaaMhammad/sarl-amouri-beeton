import { ServiceType } from '../App';
import { Building, Home, Store, MapPin, Video } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'residential-apartments' as ServiceType,
      icon: Building,
      name: 'شقق سكنية',
      description: 'تصوير احترافي للشقق السكنية',
      details: 'تصوير داخلي وخارجي، إضاءة احترافية، معالجة الصور',
      price: 'من 800',
      color: 'from-[#d1eded] to-[#e0f5f5]'
    },
    {
      id: 'villas-palaces' as ServiceType,
      icon: Home,
      name: 'فلل وقصور',
      description: 'جولات افتراضية 360 للفلل والقصور',
      details: 'تصوير بانورامي، جولة افتراضية، تصوير الحديقة والمرافق',
      price: 'من 2500',
      color: 'from-[#e0f5f5] to-[#d1eded]'
    },
    {
      id: 'commercial-shops' as ServiceType,
      icon: Store,
      name: 'محلات تجارية',
      description: 'تصوير المحلات والمعارض التجارية',
      details: 'تصوير الواجهة، الديكور الداخلي، المنتجات',
      price: 'من 1200',
      color: 'from-[#d1eded] to-[#c5e8e8]'
    },
    {
      id: 'lands-projects' as ServiceType,
      icon: MapPin,
      name: 'أراضي ومشاريع',
      description: 'تصوير جوي بالدرون للأراضي',
      details: 'تصوير جوي، خرائط ثلاثية الأبعاد، فيديو بجودة 4K',
      price: 'من 1800',
      color: 'from-[#c5e8e8] to-[#d1eded]'
    },
    {
      id: 'virtual-tours' as ServiceType,
      icon: Video,
      name: 'جولات افتراضية 360°',
      description: 'جولة تفاعلية كاملة بتقنية 360 درجة',
      details: 'تقنية 360°، واقع افتراضي، جولة تفاعلية، موسيقى خلفية',
      price: 'من 3500',
      color: 'from-[#171710] to-[#0a0a08]',
      isSpecial: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center">
              <span className="text-2xl">🏰</span>
            </div>
            <div>
              <h1 className="text-xl">اختر نوع العقار</h1>
              <p className="text-sm text-[#d1eded]">خدمات تصوير عقاري متنوعة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`w-full bg-gradient-to-br ${service.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-2 ${
                  service.isSpecial ? 'border-[#d1eded]' : 'border-[#d1eded]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 ${
                    service.isSpecial ? 'bg-[#d1eded]' : 'bg-white'
                  } rounded-2xl flex items-center justify-center shadow-md flex-shrink-0`}>
                    <Icon className={`w-8 h-8 ${
                      service.isSpecial ? 'text-[#171710]' : 'text-[#171710]'
                    }`} />
                  </div>
                  
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-lg font-medium ${
                        service.isSpecial ? 'text-white' : 'text-[#171710]'
                      }`}>
                        {service.name}
                      </h3>
                      <span className={`text-sm font-medium ${
                        service.isSpecial ? 'text-[#d1eded]' : 'text-[#171710]'
                      }`}>
                        {service.price} ر.س
                      </span>
                    </div>
                    <p className={`text-sm mb-2 ${
                      service.isSpecial ? 'text-[#d1eded]' : 'text-gray-700'
                    }`}>
                      {service.description}
                    </p>
                    <p className={`text-xs ${
                      service.isSpecial ? 'text-white/70' : 'text-gray-600'
                    }`}>
                      {service.details}
                    </p>
                  </div>
                </div>

                {service.isSpecial && (
                  <div className="mt-4 pt-4 border-t border-[#d1eded]/30">
                    <div className="flex items-center justify-center gap-2 text-[#d1eded] text-sm">
                      <Video className="w-4 h-4" />
                      <span>الباقة الأكثر شمولاً</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-md border-2 border-[#d1eded]">
          <h3 className="text-[#171710] font-medium mb-3">📋 معلومات مهمة</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الأسعار شاملة ضريبة القيمة المضافة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>تسليم الصور المعالجة خلال 24-48 ساعة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الدفع نقداً عند الانتهاء من التصوير</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>إمكانية إلغاء الحجز قبل 24 ساعة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
