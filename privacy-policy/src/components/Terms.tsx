import { ChevronRight, FileText, CheckCircle, XCircle, AlertCircle, Scale, Clock } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
              <FileText className="w-6 h-6 text-[#171710]" />
            </div>
            <div>
              <h1 className="text-2xl">الشروط والأحكام</h1>
              <p className="text-[#d1eded] text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#d1eded] mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#171710]" />
              </div>
              <h2 className="text-lg text-[#171710]">مرحباً بك في SARL AMOURI BEETON</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              باستخدامك لخدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">الخدمات المقدمة</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نقدم خدمات تصوير عقاري احترافية تشمل:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصوير الشقق السكنية والفلل والقصور</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصوير المحلات والمعارض التجارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصوير الأراضي والمشاريع جواً بالدرون</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إنشاء جولات افتراضية بتقنية 360 درجة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">الحجز والإلغاء</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يجب الحجز قبل 48 ساعة على الأقل من موعد التصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكن إلغاء أو تعديل الحجز قبل 24 ساعة دون رسوم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الإلغاء المتأخر (أقل من 24 ساعة) قد يخضع لرسوم إلغاء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم الحضور في الموعد المحدد دون إشعار يُعتبر إلغاءً</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <Scale className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">الأسعار والدفع</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الأسعار شاملة ضريبة القيمة المضافة (15%)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الدفع نقداً فقط بعد الانتهاء من جلسة التصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد تختلف الأسعار بناءً على حجم العقار ومتطلبات التصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم إبلاغك بالسعر النهائي قبل تأكيد الحجز</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">التسليم وحقوق الملكية</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تسليم الصور المعالجة خلال 24-48 ساعة عمل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الصور ستُسلم بصيغة رقمية عالية الجودة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حقوق الاستخدام الكاملة للصور تنتقل إليك بعد الدفع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نحتفظ بحق استخدام الصور لأغراض الدعاية والتسويق</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">مسؤوليات العميل</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>ضمان نظافة وترتيب العقار قبل جلسة التصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير الوصول الآمن لجميع مناطق التصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الحصول على جميع التصاريح اللازمة للتصوير</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير معلومات دقيقة عن العقار والموقع</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <XCircle className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">إخلاء المسؤولية</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن الأضرار الناتجة عن ظروف خارجة عن إرادتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد نؤجل أو نلغي الجلسة في حالة الطقس السيء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#171710] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن محتوى أو حالة العقار المصور</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#d1eded] rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#171710]" />
                </div>
                <h3 className="text-[#171710] font-medium">تعديل الشروط</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-6 border-2 border-[#d1eded]">
          <h3 className="text-[#171710] font-medium mb-3">أسئلة حول الشروط؟</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            إذا كان لديك أي استفسارات حول شروط الاستخدام، لا تتردد في التواصل معنا:
          </p>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <span className="text-[#171710]">📧</span>
              info@sarlamouribeeton.shop
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#171710]">📱</span>
              +966 50 000 0000
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">آخر تحديث: 5 فبراير 2026</p>
          <p className="text-xs text-gray-500 mt-1">بقبولك لهذه الشروط، فإنك توافق على الالتزام بها</p>
        </div>
      </div>
    </div>
  );
}