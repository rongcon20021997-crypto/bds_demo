import { useState } from 'react';
import { ArrowLeft, PlayCircle, CheckCircle2, Lock, Clock, FileText, Award, ChevronRight } from 'lucide-react';
import { TrainingCourse } from '../types';
import { mockCourses } from '../data/mockData';

interface Props {
  onBack: () => void;
  onNavigate: (screen: 'training-quiz') => void;
}

export default function TrainingCourseScreen({ onBack, onNavigate }: Props) {
  const course: TrainingCourse = mockCourses[0];
  const [activeLesson, setActiveLesson] = useState(course.lessons[3].id);

  const progress = Math.round((course.completedVideos / course.totalVideos) * 100);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 ml-2 truncate">Chi tiết khóa học</h1>
        </div>
      </header>

      {/* Video player area */}
      <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform border border-white/20">
          <PlayCircle size={36} className="text-white" />
        </button>
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white text-sm font-medium mb-1">{course.lessons[3].title}</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: '40%' }} />
            </div>
            <span className="text-white/80 text-[10px]">6:00 / {course.lessons[3].duration}</span>
          </div>
        </div>
      </div>

      {/* Course info */}
      <div className="px-4 pt-4">
        <h2 className="text-base font-bold text-gray-900 leading-snug">{course.title}</h2>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs text-gray-500">{course.category}</span>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-500">{course.totalVideos} bài học</span>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-500">{course.totalDuration}</span>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-semibold text-gray-700">{progress}%</span>
        </div>
      </div>

      {/* Quiz CTA */}
      {course.quiz && (
        <div className="px-4 pt-4">
          <button
            onClick={() => onNavigate('training-quiz')}
            className="w-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center">
              <Award size={22} className="text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{course.quiz.title}</p>
              <p className="text-xs text-gray-500">{course.quiz.questions.length} câu hỏi · 15 phút</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>
      )}

      {/* Lessons */}
      <div className="px-4 pt-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Nội dung khóa học</h3>
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 overflow-hidden">
          {course.lessons.map((lesson, idx) => {
            const isActive = activeLesson === lesson.id;
            const isLocked = idx > course.completedVideos && !lesson.completed;
            return (
              <button
                key={lesson.id}
                onClick={() => !isLocked && setActiveLesson(lesson.id)}
                className={`w-full flex items-center gap-3 p-3.5 border-b border-gray-50 last:border-0 text-left ${
                  isActive ? 'bg-red-50/50' : ''
                } ${isLocked ? 'opacity-50' : 'active:bg-gray-50'}`}
              >
                <div className="flex-shrink-0">
                  {lesson.completed ? (
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                      <CheckCircle2 size={18} className="text-emerald-600" />
                    </div>
                  ) : isLocked ? (
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <Lock size={14} className="text-gray-400" />
                    </div>
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isActive ? 'bg-red-600' : 'bg-gray-100'}`}>
                      <PlayCircle size={16} className={isActive ? 'text-white' : 'text-gray-400'} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${isActive ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                    {lesson.title}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={11} className="text-gray-400" />
                    <span className="text-[10px] text-gray-400">{lesson.duration}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Materials */}
      <div className="px-4 pt-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Tài liệu tham khảo</h3>
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-4 space-y-3">
          {['Tài liệu bài giảng.pdf', 'Bài tập thực hành.docx'].map((file, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                <FileText size={16} className="text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-700">{file}</p>
                <p className="text-[10px] text-gray-400">2.4 MB</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
