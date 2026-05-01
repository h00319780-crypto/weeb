import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50">
        <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
            
            {/* الشعار */}
            <div className="text-2xl font-black text-blue-800 flex items-center gap-2">
              <span className="bg-blue-100 p-2 rounded-xl shadow-inner">🌍</span>
              <span className="hidden sm:inline tracking-tight">النظم المائية</span>
            </div>

            {/* القوائم بالترتيب المطلوب */}
            <div className="flex items-center gap-4">
              {/* 1- الرئيسية */}
              <Link href="/" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold shadow-md shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200">
                الرئيسية
              </Link>
              
              {/* 2- حول المنصة (تم التعديل هنا) */}
              <Link href="/about" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold shadow-md shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200">
                حول المنصة
              </Link>

              {/* 3- الدرس */}
              <Link href="/lesson1" className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold shadow-md shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200">
                الدرس
              </Link>
              
              {/* 4- الاختبارات */}
              <Link href="/exam" className="px-6 py-2.5 rounded-xl bg-blue-700 text-white font-bold shadow-lg shadow-blue-300 ring-2 ring-blue-100 hover:bg-blue-800 hover:-translate-y-0.5 transition-all duration-200">
                الاختبارات
              </Link>
            </div>

            {/* مساحة فارغة لضبط التوازن */}
            <div className="w-32 hidden md:block"></div>
          </div>
        </nav>

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}