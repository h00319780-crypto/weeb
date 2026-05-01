import Link from 'next/link';

export default function Page() {
  return (
    <main className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-slate-50">
      
      {/* الدوائر المتحركة في الخلفية */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 text-center space-y-6 px-4 w-full max-w-6xl">
        
        {/* الترحيب العلوي بحجم أنيق */}
        <div className="animate-fade-in-down">
          <span className="inline-block bg-blue-50 text-blue-600 px-6 py-2 rounded-full text-base font-bold mb-4 border border-blue-100 shadow-sm">
             أهلاً بكِ في عالم النظم المائية 🌊
          </span>
          
          {/* العنوان على سطر واحد وبلون واحد متناسق */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-blue-900 leading-tight tracking-tight">
            النظم البيئية المائية في أفريقيا
          </h1>
        </div>

        {/* وصف المنصة بحجم خط متوسط ومريح */}
        <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed animate-fade-in px-4">
          اكتشفي الأنهار والبحيرات والشعاب المرجانية وأهميتها في حياة الإنسان والبيئة الأفريقية.
        </p>

        {/* الأزرار التفاعلية بحجم خط متناسب */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-bounce-slow">
          <Link href="/lesson1" className="group relative px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1">
            ابدأ الرحلة الآن 🚀
          </Link>
          
          <Link href="/about" className="px-8 py-4 bg-white text-blue-800 rounded-2xl font-bold text-base border border-blue-100 hover:bg-blue-50 transition-all shadow-sm">
            تعرفي على المصمم
          </Link>
        </div>

        {/* أيقونات توضيحية بسيطة في الأسفل */}
        <div className="pt-12 flex justify-center gap-12 opacity-40 animate-fade-in">
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-1">🛶</span>
            <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest">أنهار</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-1">🐠</span>
            <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest">شعاب</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-1">💧</span>
            <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest">حياة</span>
          </div>
        </div>
      </div>
    </main>
  );
}