import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/af224a4c3f6de3b52cbf84500326e21b1e33c74b.png";
import step2Image from "figma:asset/061c32d66704290e8fa00898fa6dec5064ce51ff.png";
import step3Image from "figma:asset/78e5ee75078eced7b9e8ea3fb355b62a60ea12e4.png";
import logoImage from "figma:asset/8645843724e9d1cfb7c97ed1eaed530bdae2ca7a.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"الحساب\" (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي ذو الخلفية السوداء).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الحساب التي تحتوي على خلفية سوداء في الأعلى، قم بالتمرير للأسفل بعد الأقسام السماوية: "معلومات الحساب" و"المساعدة والدعم" و"سياسة الخصوصية" و"الشروط والأحكام" و"تسجيل الخروج"، ستجد في الأسفل زر "حذف الحساب" بنص أحمر مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'بعد الضغط على زر "حذف الحساب"، ستظهر نافذة منبثقة بعنوان "تحذير: حذف الحساب" مع أيقونة تحذير ورسالة "هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء." مع ملاحظة "⚠️ هذا الإجراء لا يمكن التراجع عنه". اضغط على زر "حذف الحساب" الأسود لتأكيد العملية.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(to bottom, #e8f4f5, #f0f9fa)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d, #1a1a1a)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="SARL AMOURI BEETON Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">SARL AMOURI BEETON 🏰</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-2xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #fff5f5, #fef2f2)', borderRight: '4px solid #ef4444' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#dc2626' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#991b1b' }}>تحذير هام</h3>
            <p style={{ color: '#991b1b' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء من SARL AMOURI BEETON.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid #a5f3fc' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#0e7490' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(to bottom right, #e0f2fe, #cffafe)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#0e7490' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}