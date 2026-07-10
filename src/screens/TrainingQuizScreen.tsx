import { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';
import { Quiz } from '../types';
import { mockCourses } from '../data/mockData';

interface Props {
  onBack: () => void;
}

export default function TrainingQuizScreen({ onBack }: Props) {
  const quiz: Quiz = mockCourses[0].quiz!;
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = quiz.questions[currentQ];
  const isLast = currentQ === quiz.questions.length - 1;

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => {
      setShowResult(true);
    }, 300);
  };

  const handleNext = () => {
    const newAnswers = [...answers, selected!];
    setAnswers(newAnswers);
    setSelected(null);
    setShowResult(false);
    if (isLast) {
      setFinished(true);
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  if (finished) {
    const correct = answers.filter((a, i) => a === quiz.questions[i].correctIndex).length;
    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= 60;

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 pb-24">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-5 ${passed ? 'bg-emerald-50' : 'bg-red-50'}`}>
          <Award size={48} className={passed ? 'text-emerald-600' : 'text-red-600'} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">{passed ? 'Chúc mừng!' : 'Chưa đạt'}</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          {passed ? 'Bạn đã hoàn thành bài test' : 'Bạn cần đạt tối thiểu 60% để vượt qua'}
        </p>

        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-5 w-full max-w-xs">
          <div className="text-center mb-4">
            <p className="text-4xl font-bold text-gray-900">{score}%</p>
            <p className="text-xs text-gray-500 mt-1">Điểm số</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-emerald-600">{correct}</p>
              <p className="text-[10px] text-gray-500">Đúng</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-red-600">{quiz.questions.length - correct}</p>
              <p className="text-[10px] text-gray-500">Sai</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6 w-full max-w-xs">
          <button
            onClick={() => {
              setCurrentQ(0);
              setAnswers([]);
              setSelected(null);
              setShowResult(false);
              setFinished(false);
            }}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <RotateCcw size={16} />
            Làm lại
          </button>
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-xl bg-red-600 text-white text-sm font-medium active:scale-95 transition-transform"
          >
            Hoàn thành
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 ml-2">{quiz.title}</h1>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-red-600 transition-all duration-300"
            style={{ width: `${((currentQ + (showResult ? 1 : 0)) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </header>

      <div className="px-4 pt-6">
        <p className="text-xs text-gray-400 mb-2">
          Câu {currentQ + 1}/{quiz.questions.length}
        </p>
        <h2 className="text-base font-semibold text-gray-900 leading-snug mb-5">{question.text}</h2>

        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === question.correctIndex;
            let style = 'bg-white border-gray-200';

            if (showResult) {
              if (isCorrect) {
                style = 'bg-emerald-50 border-emerald-300';
              } else if (isSelected && !isCorrect) {
                style = 'bg-red-50 border-red-300';
              } else {
                style = 'bg-white border-gray-200 opacity-60';
              }
            } else if (isSelected) {
              style = 'bg-red-50 border-red-300';
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={selected !== null}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all active:scale-[0.98] ${style} ${
                  selected === null ? 'active:scale-[0.98]' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-900 font-medium">{opt}</span>
                  {showResult && isCorrect && <CheckCircle2 size={18} className="text-emerald-600" />}
                  {showResult && isSelected && !isCorrect && <XCircle size={18} className="text-red-600" />}
                </div>
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-6">
            <button
              onClick={handleNext}
              className="w-full py-3.5 rounded-xl bg-red-600 text-white text-sm font-semibold active:scale-95 transition-transform"
            >
              {isLast ? 'Xem kết quả' : 'Câu tiếp theo'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
