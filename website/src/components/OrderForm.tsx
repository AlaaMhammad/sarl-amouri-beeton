import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Building, Home, Store, MapPin, Video, Minus, Plus, Calendar, Clock, FileText, Check, ChevronRight, Camera } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'residential-apartments' ? 'شقق سكنية' : 
    serviceType === 'villas-palaces' ? 'فلل وقصور' : 
    serviceType === 'commercial-shops' ? 'محلات تجارية' :
    serviceType === 'lands-projects' ? 'أراضي ومشاريع' :
    'جولات افتراضية 360°';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'residential-apartments':
        return <Building className="w-8 h-8 text-white" />;
      case 'villas-palaces':
        return <Home className="w-8 h-8 text-white" />;
      case 'commercial-shops':
        return <Store className="w-8 h-8 text-white" />;
      case 'lands-projects':
        return <MapPin className="w-8 h-8 text-white" />;
      case 'virtual-tours':
        return <Video className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'residential-apartments' ? ['ساعة واحدة', 'ساعتان', '3 ساعات'] :
    serviceType === 'villas-palaces' ? ['3 ساعات', '4 ساعات', '5 ساعات'] :
    serviceType === 'commercial-shops' ? ['ساعة واحدة', 'ساعتان', '3 ساعات'] :
    serviceType === 'lands-projects' ? ['ساعتان', '3 ساعات', '4 ساعات'] :
    ['4 ساعات', '6 ساعات', '8 ساعات'];

  const basePrice = 
    serviceType === 'residential-apartments' ? 800 :
    serviceType === 'villas-palaces' ? 2500 :
    serviceType === 'commercial-shops' ? 1200 :
    serviceType === 'lands-projects' ? 1800 :
    3500;

  useEffect(() => {
    let price = basePrice;
    
    if (formData.numberOfPeople > 1) {
      price += (formData.numberOfPeople - 1) * 300;
    }
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.3 : 
      formData.duration === durations[2] ? 1.6 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.numberOfPeople, formData.duration]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `تصوير ${serviceName}`,
        numberOfPeople: formData.numberOfPeople,
        tourDuration: formData.duration,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onCancel}
            className="mb-4 text-[#d1eded] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#d1eded] rounded-2xl flex items-center justify-center shadow-lg">
              {getServiceIcon() ? <span className="text-4xl">
                {serviceType === 'residential-apartments' ? '🏢' :
                 serviceType === 'villas-palaces' ? '🏡' :
                 serviceType === 'commercial-shops' ? '🏪' :
                 serviceType === 'lands-projects' ? '📍' : '🎥'}
              </span> : null}
            </div>
            <div>
              <h1 className="text-2xl mb-1">{serviceName}</h1>
              <p className="text-[#d1eded] text-sm">تصوير عقاري احترافي</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mt-6">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex-1">
                <div className={`h-2 rounded-full transition-all duration-300 ${
                  step <= currentStep ? 'bg-[#d1eded]' : 'bg-white/20'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-[#d1eded]">
            <span>التفاصيل</span>
            <span>الموعد</span>
            <span>الموقع</span>
            <span>تأكيد</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl text-[#171710] mb-4 flex items-center gap-2">
                  <Camera className="w-6 h-6 text-[#171710]" />
                  تفاصيل التصوير
                </h2>

                {/* Duration Selection */}
                <div className="mb-5">
                  <label className="block text-sm text-gray-700 mb-3">مدة التصوير المتوقعة</label>
                  <div className="grid grid-cols-3 gap-3">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`p-3 rounded-xl border-2 transition-all text-sm ${
                          formData.duration === duration
                            ? 'border-[#171710] bg-[#d1eded] text-[#171710]'
                            : 'border-[#d1eded] hover:border-[#171710]'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Number of Photographers */}
                <div className="mb-5">
                  <label className="block text-sm text-gray-700 mb-3">عدد المصورين</label>
                  <div className="flex items-center gap-4 justify-center">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                      className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center hover:bg-[#b8d9d9] transition-colors"
                    >
                      <Minus className="w-5 h-5 text-[#171710]" />
                    </button>
                    <div className="text-center">
                      <div className="text-3xl text-[#171710] font-medium">{formData.numberOfPeople}</div>
                      <div className="text-xs text-gray-600">مصور</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(5, formData.numberOfPeople + 1) })}
                      className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center hover:bg-[#b8d9d9] transition-colors"
                    >
                      <Plus className="w-5 h-5 text-[#171710]" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">وصف العقار (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors resize-none"
                    rows={3}
                    placeholder="مثال: شقة 3 غرف، الطابق الخامس، مساحة 150 متر"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl text-[#171710] mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#171710]" />
                اختيار الموعد
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                  />
                </div>
              </div>

              <div className="bg-[#d1eded] bg-opacity-30 rounded-xl p-4">
                <p className="text-sm text-gray-700 text-center">
                  💡 يُنصح بالحجز قبل 48 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl text-[#171710] mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-[#171710]" />
                معلومات الموقع
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors resize-none"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">اسم الموقع/المعلم</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors"
                  placeholder="مثال: برج الفيصلية، حي الملقا..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#d1eded] rounded-xl focus:outline-none focus:border-[#171710] transition-colors resize-none"
                  rows={3}
                  placeholder="أي معلومات إضافية..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-[#d1eded] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-[#171710]" />
                </div>
                <h2 className="text-2xl text-[#171710] mb-2">تأكيد الحجز</h2>
                <p className="text-gray-600 text-sm">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-3 bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الخدمة:</span>
                  <span className="text-[#171710] font-medium">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">التاريخ:</span>
                  <span className="text-[#171710]">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الوقت:</span>
                  <span className="text-[#171710]">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">المدة:</span>
                  <span className="text-[#171710]">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">عدد المصورين:</span>
                  <span className="text-[#171710]">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الموقع:</span>
                  <span className="text-[#171710] text-sm text-left">{formData.pickupLocation}</span>
                </div>
                <div className="flex items-center justify-between py-3 bg-[#d1eded] -mx-4 px-4 rounded-b-xl">
                  <span className="text-[#171710] font-medium">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-[#171710] font-medium">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-sm text-yellow-800 text-center">
                  💰 الدفع نقداً بعد الانتهاء من التصوير
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-xl transition-all ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white hover:shadow-lg'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white py-3 rounded-xl hover:shadow-lg transition-all"
              >
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] rounded-xl p-4 flex items-center justify-between border-2 border-[#d1eded]">
            <span className="text-[#171710]">التكلفة المتوقعة:</span>
            <span className="text-2xl text-[#171710] font-medium">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}
