export default function AboutPage() {
  return (
    <main className="p-8 max-w-4xl mx-auto text-right" dir="rtl">
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-blue-50">
        
        {/* الجزء العلوي - تدرج أزرق سماوي هادئ جداً */}
        <div className="bg-gradient-to-b from-blue-50 to-white p-12 text-center border-b border-blue-100/50">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-sm border border-blue-100">
            👩‍💻
          </div>
          <h2 className="text-3xl font-black text-blue-900 mb-2">بطاقة تعريف المنصة</h2>
          <p className="text-blue-500/80 font-bold">مشروع تعليمي تفاعلي - جامعة عين شمس</p>
        </div>
        
        <div className="p-10 space-y-10">
          <div className="grid md:grid-cols-2 gap-8">
            {/* بيانات المصمم */}
            <div className="bg-gradient-to-br from-white to-blue-50/30 p-6 rounded-3xl border border-blue-100/50 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">👤</span>
                <h3 className="font-bold text-blue-900 text-lg">بيانات المصمم</h3>
              </div>
              <p className="text-gray-700 mb-2 leading-relaxed"><strong>الاسم:</strong> حميدة أحمد نجيب السيد</p>
              <p className="text-gray-700 font-medium"><strong>رقم الهاتف:</strong> 01033422787</p>
            </div>

            {/* الهدف من المنصة */}
            <div className="bg-gradient-to-br from-white to-blue-50/30 p-6 rounded-3xl border border-blue-100/50 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🎯</span>
                <h3 className="font-bold text-blue-900 text-lg">الهدف من المنصة</h3>
              </div>
              <p className="text-gray-600 text-sm leading-loose">
                تطوير محتوى تعليمي رقمي يواكب رؤية مصر 2030 في التحول الرقمي بقطاع التعليم، 
                من خلال تبسيط النظم البيئية المائية في أفريقيا.
              </p>
            </div>
          </div>

          {/* الإشراف بروح مائية هادئة */}
          <div className="text-center p-8 bg-blue-50/50 rounded-[2rem] border-2 border-white shadow-inner">
            <h4 className="font-bold text-blue-400 uppercase tracking-widest text-xs mb-3">تحت إشراف</h4>
            <p className="text-blue-900 font-black text-xl">
              د/أمل حسان & د/محمد عادل
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}