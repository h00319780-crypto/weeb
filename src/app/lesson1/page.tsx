import Link from 'next/link';

export default function LessonPage() {
  const sections = [
    {
      id: 1,
      tag: "مياه عذبة",
      tagColor: "bg-teal-100 text-teal-700",
      title: "الأنهار والبحيرات: شرايين الحياة",
      description: "تعتبر الأنهار والبحيرات في أفريقيا المصدر الرئيسي للحياة والتنمية. فنهر النيل ليس مجرد مجرى مائي، بل هو نظام بيئي متكامل يدعم آلاف الأنواع من الكائنات الحية والبشر منذ فجر التاريخ.",
      details: [
        { label: "نهر النيل", text: "أطول نهر في العالم، يمتد عبر 11 دولة ويغذي مساحات شاسعة من الأراضي الزراعية." },
        { label: "نهر الكونغو", text: "ثاني أكبر نهر في العالم من حيث حجم التدفق، ويصل عمقه لمستويات قياسية تدعم كائنات فريدة." },
        { label: "بحيرة فيكتوريا", text: "أكبر بحيرة استوائية عالمياً، وتعد المصدر الرئيسي لنهر النيل الأبيض." },
        { label: "بحيرة تشاد", text: "مثال حي على التغير المناخي، حيث تتقلص مساحتها مما يؤثر على التوازن البيئي المحيط." }
      ],
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      reverse: false
    },
    {
      id: 2,
      tag: "عالم البحار",
      tagColor: "bg-blue-100 text-blue-700",
      title: "الشعاب المرجانية والبحار المفتوحة",
      description: "البحر الأحمر والمحيط الهندي يضمان أنظمة مرجانية لا مثيل لها. هذه الشعاب ليست مجرد صخور ملونة، بل هي 'غابات البحار' التي تحمي السواحل وتوفر الغذاء والمأوى لربع الكائنات البحرية.",
      list: [
        "الشعاب المرجانية في البحر الأحمر تتميز بقدرة عالية على تحمل درجات الحرارة المرتفعة.",
        "تعمل التيارات البحرية في المحيط الأطلسي على نقل العناصر الغذائية للأعماق.",
        "غابات المانجروف الساحلية تعمل كمصدات طبيعية ضد التسونامي وتآكل الشواطئ.",
        "تعتبر البحار مخزناً هائلاً للثروات المعدنية والغاز الطبيعي."
      ],
      img: "https://images.unsplash.com/photo-1546026423-cc4642628d2b",
      reverse: true
    },
    {
      id: 3,
      tag: "كائنات فريدة",
      tagColor: "bg-orange-100 text-orange-700",
      title: "الحياة المائية المهددة بالانقراض",
      description: "تواجه العديد من الكائنات المائية في قارتنا خطر الاختفاء نتيجة الصيد الجائر وتدمير الموائل الطبيعية. حمايتها هي حماية للتوازن البيئي العام.",
      details: [
        { label: "خروف البحر الأفريقي", text: "كائن ثديي مائي مهدد بالانقراض يعيش في الأنهار والبحيرات الغربية." },
        { label: "السلاحف البحرية", text: "تهاجر آلاف الكيلومترات لتضع بيضها على الشواطئ الأفريقية وتواجه خطر التلوث البلاستيكي." },
        { label: "تمساح النيل", text: "واحد من أقدم الكائنات على الأرض، يلعب دوراً محورياً في تنظيف البيئة المائية." }
      ],
      img: "https://images.unsplash.com/photo-1518467166778-b88f373ffec7",
      reverse: false
    },
    {
      id: 4,
      tag: "توازن بيئي",
      tagColor: "bg-emerald-100 text-emerald-700",
      title: "الأراضي الرطبة والمستنقعات",
      description: "تعمل مناطق مثل 'السدود' في السودان و'دلتا أوكافانغو' في بوتسوانا كمرشحات طبيعية عملاقة. إنها الرئة التي تتنفس من خلالها القارة مائياً، حيث تخزن الكربون وتنقي المياه.",
      list: [
        "تخزين كميات هائلة من مياه الفيضانات ومنع الكوارث الطبيعية.",
        "تعد مأوىً لأكثر من 400 نوع من الطيور المهاجرة سنوياً.",
        "تحتوي على نباتات بردي وأعشاب مائية نادرة تُستخدم في الصناعات التقليدية.",
        "تساهم في ترطيب الجو وتقليل حدة الجفاف في المناطق المحيطة."
      ],
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      reverse: true
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12 text-right font-sans" dir="rtl">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto text-center mb-16 space-y-6">
        <h2 className="text-4xl md:text-7xl font-black text-blue-900 drop-shadow-sm leading-tight">
          موسوعة النظم المائية
        </h2>
        <p className="text-gray-500 text-xl md:text-2xl font-medium max-w-4xl mx-auto">
          رحلة علمية معمقة لاستكشاف أسرار المياه من الينابيع العذبة إلى أعماق المحيطات المظلمة.
        </p>
        <div className="w-32 h-2 bg-blue-600 mx-auto rounded-full"></div>
      </header>

      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* عرض الصور التوضيحية الإضافية */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-64 rounded-[2rem] overflow-hidden shadow-lg group">
                <img src="https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Sea Life" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white font-bold">التنوع البيولوجي في أعماق البحار</p>
                </div>
            </div>
            <div className="relative h-64 rounded-[2rem] overflow-hidden shadow-lg group">
                <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Nature" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white font-bold">تأثير المسطحات المائية على المناخ المحيط</p>
                </div>
            </div>
        </section>

        {sections.map((section) => (
          <section 
            key={section.id}
            className={`flex flex-col ${section.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center bg-white p-8 md:p-14 rounded-[3.5rem] shadow-xl shadow-blue-100/30 border border-blue-50 transition-all hover:shadow-2xl duration-500`}
          >
            <div className="flex-1 space-y-6">
              <div className={`inline-flex items-center gap-3 ${section.tagColor} px-5 py-2 rounded-full font-bold text-sm tracking-wide shadow-sm`}>
                <span className="animate-bounce">💧</span> {section.tag}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-800 leading-snug">{section.title}</h3>
              <p className="text-gray-700 leading-relaxed text-lg md:text-xl">{section.description}</p>
              
              {section.details && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                  {section.details.map((item, i) => (
                    <div key={i} className="bg-slate-50 p-5 rounded-2xl border-r-8 border-blue-500 shadow-sm">
                      <h4 className="font-bold text-blue-900 mb-1">{item.label}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {section.list && (
                <ul className="grid grid-cols-1 gap-4 pt-4">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 bg-blue-50/50 p-4 rounded-xl">
                      <span className="text-blue-600 font-bold">✦</span> {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex-1 relative group w-full">
              <div className="absolute -inset-4 bg-blue-100/40 rounded-[3rem] blur-2xl group-hover:bg-blue-200/50 transition duration-500"></div>
              <img 
                src={section.img} 
                alt={section.title} 
                className="relative w-full h-[450px] object-cover rounded-[3rem] shadow-2xl transform group-hover:rotate-1 transition duration-500"
              />
            </div>
          </section>
        ))}

        {/* قسم الأرقام المذهلة - مضاف حديثاً */}
        <section className="bg-white rounded-[3.5rem] p-12 shadow-inner border border-blue-100">
            <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">أرقام وحقائق مائية</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="space-y-2">
                    <div className="text-5xl font-black text-blue-600">71%</div>
                    <p className="text-gray-500 font-bold">من مساحة الأرض مغطاة بالمياه</p>
                </div>
                <div className="space-y-2">
                    <div className="text-5xl font-black text-teal-500">97%</div>
                    <p className="text-gray-500 font-bold">من مياه العالم هي مياه مالحة</p>
                </div>
                <div className="space-y-2">
                    <div className="text-5xl font-black text-indigo-500">2%</div>
                    <p className="text-gray-500 font-bold">فقط هي مياه عذبة صالحة للشرب</p>
                </div>
                <div className="space-y-2">
                    <div className="text-5xl font-black text-orange-500">50%</div>
                    <p className="text-gray-500 font-bold">من أكسجين العالم تنتجه البحار</p>
                </div>
            </div>
        </section>

        {/* التحديات البيئية */}
        <section className="bg-red-50 rounded-[3rem] p-10 md:p-16 border border-red-100 shadow-sm relative overflow-hidden">
          <div className="absolute -left-10 -top-10 text-red-100 text-9xl font-bold opacity-20 hover:opacity-30 transition-opacity select-none">⚠</div>
          <div className="text-center mb-10 relative z-10">
            <h3 className="text-3xl font-bold text-red-900">تحديات بيئية حرجة</h3>
            <p className="text-red-700 mt-2 font-medium">مخاطر تهدد استقرار الكوكب، فكيف نواجهها؟</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border-b-4 border-red-400">
              <span className="text-4xl mb-4 block">🌡️</span>
              <h4 className="font-bold text-slate-800 mb-2">الاحتباس الحراري</h4>
              <p className="text-sm text-gray-600 leading-relaxed">يؤدي لرفع حموضة المحيطات، مما يسبب ابيضاض الشعاب المرجانية وموت الكائنات الدقيقة.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border-b-4 border-red-400">
              <span className="text-4xl mb-4 block">🗑️</span>
              <h4 className="font-bold text-slate-800 mb-2">النفايات البلاستيكية</h4>
              <p className="text-sm text-gray-600 leading-relaxed">تتحول لجسيمات بلاستيكية دقيقة تبتلعها الأسماك وتنتقل للإنسان عبر السلسلة الغذائية.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border-b-4 border-red-400">
              <span className="text-4xl mb-4 block">💧</span>
              <h4 className="font-bold text-slate-800 mb-2">ندرة المياه العذبة</h4>
              <p className="text-sm text-gray-600 leading-relaxed">الاستنزاف الجائر للمياه الجوفية والتلوث الصناعي يهدد مصادر الشرب المستقبلية.</p>
            </div>
          </div>
        </section>

        {/* التوجيه للاختبار النهائي */}
        <section className="bg-gradient-to-br from-indigo-900 to-blue-900 rounded-[4rem] p-12 md:p-20 text-white shadow-2xl text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h3 className="text-4xl md:text-6xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-indigo-200">
                أكملت رحلتك المعرفية بنجاح!
              </h3>
              <p className="text-indigo-100 text-xl md:text-2xl leading-relaxed">
                الآن أنت تمتلك المعلومات الكافية لتكون حامياً للبيئة المائية. هل أنت مستعد لإثبات معرفتك في الاختبار؟
              </p>
              <div className="pt-6">
                <Link href="/exam" className="inline-block bg-white text-blue-900 px-14 py-6 rounded-[2rem] font-black text-2xl hover:bg-blue-50 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.2)] hover:-translate-y-2 active:scale-95">
                   بدأ الاختبار النهائي 🏁
                </Link>
              </div>
            </div>
        </section>
      </div>
      
      <footer className="max-w-6xl mx-auto text-center py-12 text-gray-400 border-t border-gray-100 mt-20">
        <p>© 2024 منصة النظم المائية التعليمية - محتوى علمي متطور</p>
      </footer>
    </main>
  );
}