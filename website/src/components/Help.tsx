import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Camera } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة تصوير عقار؟',
      answer: 'يمكنك حجز خدمة التصوير بسهولة عن طريق اختيار نوع العقار من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الحجز فوراً.'
    },
    {
      question: 'ما هي مدة تسليم الصور بعد التصوير؟',
      answer: 'نقوم بتسليم جميع الصور المعالجة خلال 24-48 ساعة من انتهاء جلسة التصوير. للمشاريع الكبيرة قد تستغرق المدة حتى 72 ساعة.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط بعد الانتهاء من جلسة التصوير. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد الحجز؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'ما الذي يتضمنه تصوير الجولة الافتراضية 360°؟',
      answer: 'تشمل الجولة الافتراضية تصوير بانورامي بزاوية 360 درجة لجميع غرف ومرافق العقار، مع إمكانية إضافة موسيقى خلفية ونقاط معلومات تفاعلية.'
    },
    {
      question: 'هل تقدمون خدمة التصوير الجوي بالدرون؟',
      answer: 'نعم، نوفر خدمة التصوير الجوي بالدرون للأراضي والمشاريع الكبيرة والفلل. نستخدم أحدث معدات الدرون لتقديم لقطات جوية احترافية.'
    }
  ];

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
              <HelpCircle className="w-6 h-6 text-[#171710]" />
            </div>
            <div>
              <h1 className="text-2xl">المساعدة والدعم</h1>
              <p className="text-[#d1eded] text-sm">نحن هنا للمساعدة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#d1eded] mb-6">
          <h2 className="text-lg text-[#171710] mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#171710]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">اتصل بنا</p>
                <p className="text-[#171710] font-medium">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:info@sarlamouribeeton.site"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#171710]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                <p className="text-[#171710] font-medium">info@sarlamouribeeton.site</p>
              </div>
            </a>

            <a
              href="https://sarlamouribeeton.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-[#171710]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">الموقع الإلكتروني</p>
                <p className="text-[#171710] font-medium">sarlamouribeeton.shop</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#d1eded] to-[#e0f5f5] rounded-xl">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#171710]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">ساعات العمل</p>
                <p className="text-[#171710] font-medium">السبت - الخميس: 8 ص - 8 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#d1eded]">
          <h2 className="text-lg text-[#171710] mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-[#d1eded] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#d1eded] hover:bg-opacity-20 transition-colors"
                >
                  <span className="text-right text-[#171710] font-medium">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#171710] transform transition-transform ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-gray-700 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="mt-6 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-6 border-2 border-[#d1eded]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
              <Camera className="w-5 h-5 text-[#171710]" />
            </div>
            <div>
              <h3 className="text-[#171710] font-medium mb-2">SARL AMOURI BEETON</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                نحن متخصصون في تصوير العقارات بأحدث التقني��ت والمعدات الاحترافية. فريقنا من المصورين ذوي الخبرة جاهز لخدمتك.
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
                  تصوير احترافي عالي الجودة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
                  تسليم سريع خلال 24-48 ساعة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#171710] rounded-full"></span>
                  أسعار تنافسية ومناسبة
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}