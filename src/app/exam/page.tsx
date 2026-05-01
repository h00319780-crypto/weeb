'use client';
import { useState } from 'react';

export default function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: "1. ما هو أطول نهر في أفريقيا والعالم؟",
      options: ["نهر الكونغو", "نهر النيل", "نهر الزمبيزي", "نهر النيجر"],
      correct: 1 // نهر النيل
    },
    {
      question: "2. ما هي أهمية الشعاب المرجانية؟",
      options: ["حماية السواحل", "مأوى للكائنات", "جذب السياحة", "كل ما سبق"],
      correct: 3 // كل ما سبق
    },
    {
      question: "3. بحيرة تعد أكبر خزان مياه عذبة في أفريقيا هي:",
      options: ["بحيرة ناصر", "بحيرة عسل", "بحيرة فيكتوريا", "بحيرة تانا"],
      correct: 2 // بحيرة فيكتوريا
    },
    {
      question: "4. يتميز نهر الكونغو بأنه:",
      options: ["أطول نهر", "أعمق نهر في العالم", "نهر مالح", "لا يوجد به أسماك"],
      correct: 1 // أعمق نهر
    },
    {
      question: "5. من أمثلة التكيف في فرس النهر أن عيناه تقعان:",
      options: ["في جانب رأسه", "أسفل رأسه", "أعلى رأسه", "خلف رأسه"],
      correct: 2 // أعلى رأسه
    }
  ];

  const handleAnswerSelect = (index) => {
    if (!isSubmitted) setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return alert("من فضلك اختر إجابة!");
    setIsSubmitted(true);
    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer(null);
    setIsSubmitted(false);
  };

  if (currentQuestion >= questions.length) {
    return (
      <div className="p-12 text-center max-w-2xl mx-auto bg-white rounded-[3rem] shadow-2xl mt-10 border border-blue-50">
        <h2 className="text-4xl font-black text-blue-900 mb-6">انتهى الاختبار! 🎉</h2>
        <div className="text-6xl mb-6">🏆</div>
        <p className="text-2xl font-bold text-gray-700 mb-8">درجتك النهائية: {score} من {questions.length}</p>
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all">إعادة الاختبار</button>
      </div>
    );
  }

  return (
    <main className="p-8 max-w-4xl mx-auto text-right" dir="rtl">
      <div className="mb-10 flex justify-between items-center bg-blue-900 text-white p-6 rounded-3xl shadow-lg">
        <span className="text-lg font-bold">السؤال {currentQuestion + 1} من {questions.length}</span>
        <span className="bg-blue-700 px-4 py-1 rounded-full text-sm">النتيجة الحالية: {score}</span>
      </div>

      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-50 space-y-8">
        <p className="text-2xl font-black text-gray-800 leading-relaxed">{questions[currentQuestion].question}</p>
        
        <div className="grid gap-4">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              disabled={isSubmitted}
              onClick={() => handleAnswerSelect(index)}
              className={`p-5 rounded-2xl border-2 text-right font-bold text-lg transition-all ${
                selectedAnswer === index ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'
              } ${isSubmitted && index === questions[currentQuestion].correct ? 'bg-green-100 border-green-500 text-green-800' : ''} 
                ${isSubmitted && selectedAnswer === index && index !== questions[currentQuestion].correct ? 'bg-red-100 border-red-500 text-red-800' : ''}`}
            >
              {option}
            </button>
          ))}
        </div>

        {!isSubmitted ? (
          <button onClick={handleSubmit} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-700 shadow-xl transition-all active:scale-95">
            تأكيد الإجابة
          </button>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className={`p-6 rounded-2xl font-bold text-center text-lg ${selectedAnswer === questions[currentQuestion].correct ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {selectedAnswer === questions[currentQuestion].correct 
                ? "✅ أحسنت! إجابة صحيحة." 
                : `❌ إجابة خاطئة. الإجابة الصحيحة هي: ${questions[currentQuestion].options[questions[currentQuestion].correct]}`}
            </div>
            <button onClick={nextQuestion} className="w-full py-5 bg-gray-800 text-white rounded-2xl font-bold text-xl hover:bg-black transition-all">
              السؤال التالي ⬅
            </button>
          </div>
        )}
      </div>
    </main>
  );
}