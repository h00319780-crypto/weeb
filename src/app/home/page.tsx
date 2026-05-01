export default function HomePage() {
  return (
    <div className="p-8 max-w-5xl mx-auto" dir="rtl">
      <h2 className="text-4xl font-bold text-blue-900 mb-8 border-r-8 border-blue-600 pr-4">الجغرافيا المائية للقارة السمراء</h2>
      
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-blue-400">
            <h3 className="text-xl font-bold text-blue-700">البحر المتوسط (الشمال)</h3>
            <p className="text-gray-700">يعتبر حلقة الوصل مع أوروبا، ويتميز ببيئة معتدلة تدعم أنواعاً محددة من الكائنات البحرية.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-red-400">
            <h3 className="text-xl font-bold text-red-700">البحر الأحمر (الشرق)</h3>
            <p className="text-gray-700">بيئة استوائية مالحة جداً، تشتهر بكونها من أدفأ بحار العالم مما ساعد على نمو شعاب مرجانية فريدة[cite: 1].</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-indigo-400">
            <h3 className="text-xl font-bold text-indigo-700">المحيطات (الأطلسي والهندي)</h3>
            <p className="text-gray-700">المحيط الأطلسي غرباً والهندي شرقاً يمثلان مصادر هائلة للثروة السمكية ويؤثران بشكل مباشر في تيارات المناخ الأفريقي[cite: 1].</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <img src="/africa_map.jpg" alt="خريطة مياه أفريقيا" className="rounded-2xl shadow-xl border-4 border-white" />
          <p className="text-sm text-center text-gray-500 italic">خريطة توضح توزيع الأنهار والبحيرات والمحيطات حول القارة[cite: 1].</p>
        </div>
      </div>
    </div>
  );
}
