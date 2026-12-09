import { Order } from '../App';
import { MapPin, Calendar, Clock, DollarSign, Building, Home, Store, Video, RotateCcw } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'residential-apartments':
        return <Building className="w-5 h-5" />;
      case 'villas-palaces':
        return <Home className="w-5 h-5" />;
      case 'commercial-shops':
        return <Store className="w-5 h-5" />;
      case 'lands-projects':
        return <MapPin className="w-5 h-5" />;
      case 'virtual-tours':
        return <Video className="w-5 h-5" />;
      default:
        return <Building className="w-5 h-5" />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'residential-apartments':
        return 'شقق سكنية';
      case 'villas-palaces':
        return 'فلل وقصور';
      case 'commercial-shops':
        return 'محلات تجارية';
      case 'lands-projects':
        return 'أراضي ومشاريع';
      case 'virtual-tours':
        return 'جولات افتراضية 360°';
      default:
        return 'خدمة غير معروفة';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'قيد الانتظار', color: 'bg-[#d1eded] text-[#171710]' };
      case 'in-progress':
        return { label: 'جاري التنفيذ', color: 'bg-yellow-100 text-yellow-800' };
      case 'completed':
        return { label: 'مكتمل', color: 'bg-green-100 text-green-800' };
      case 'cancelled':
        return { label: 'ملغي', color: 'bg-red-100 text-red-800' };
      default:
        return { label: 'غير معروف', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#d1eded] rounded-xl flex items-center justify-center">
              <span className="text-2xl">📋</span>
            </div>
            <div>
              <h1 className="text-2xl">سجل الحجوزات</h1>
              <p className="text-[#d1eded] text-sm">جميع حجوزات التصوير</p>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
            <div className="w-20 h-20 bg-[#d1eded] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📸</span>
            </div>
            <h3 className="text-xl text-[#171710] mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">ابدأ بحجز أول خدمة تصوير الآن</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl p-5 shadow-lg border-2 border-[#d1eded] hover:shadow-xl transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-xl flex items-center justify-center">
                        {getServiceIcon(order.serviceType)}
                      </div>
                      <div>
                        <h3 className="text-[#171710] font-medium">{getServiceName(order.serviceType)}</h3>
                        <p className="text-sm text-gray-600">{order.details}</p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                      {statusInfo.label}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-[#171710]" />
                      <span>{order.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-[#171710]" />
                      <span>{order.time} - المدة: {order.tourDuration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-[#171710]" />
                      <span>{order.address}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t-2 border-[#d1eded]">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-[#171710]" />
                      <span className="text-xl text-[#171710] font-medium">{order.price} ر.س</span>
                    </div>
                    
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="flex items-center gap-2 bg-gradient-to-r from-[#171710] to-[#0a0a08] text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all text-sm"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>إعادة الحجز</span>
                      </button>
                    )}
                  </div>

                  {/* Special Requests */}
                  {order.specialRequests && (
                    <div className="mt-4 p-3 bg-[#d1eded] bg-opacity-30 rounded-xl">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">ملاحظات: </span>
                        {order.specialRequests}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Summary */}
        {orders.length > 0 && (
          <div className="mt-6 bg-gradient-to-br from-[#d1eded] to-[#e0f5f5] rounded-2xl p-6 border-2 border-[#d1eded]">
            <h3 className="text-[#171710] font-medium mb-4">ملخص الحجوزات</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#171710] font-medium mb-1">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
                <p className="text-sm text-gray-600">مكتملة</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#171710] font-medium mb-1">
                  {orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length}
                </p>
                <p className="text-sm text-gray-600">نشطة</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
