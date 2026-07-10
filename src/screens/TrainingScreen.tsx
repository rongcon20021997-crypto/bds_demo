import { useState } from 'react';
import { PlayCircle, Clock, CheckCircle2, Lock, Award, TrendingUp } from 'lucide-react';
import { Screen, TrainingCourse } from '../types';
import { mockCourses } from '../data/mockData';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const categories = ['Tất cả', 'Nghiệp vụ Sale', 'Hội nhập', 'Kỹ năng mềm'];

export default function TrainingScreen({ onNavigate }: Props) {
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  const filtered =
    activeCategory === 'Tất cả'
      ? mockCourses
      : mockCourses.filter((c) => c.category === activeCategory);

  const totalCourses = mockCourses.length;
  const completedCourses = mockCourses.filter((c) => c.completedVideos === c.totalVideos).length;
  const totalLessons = mockCourses.reduce((acc, c) => acc + c.totalVideos, 0);
  const completedLessons = mockCourses.reduce((acc, c) => acc + c.completedVideos, 0);
  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <h1 className="text-lg font-semibold text-gray-900">Đào tạo</h1>
        </div>
      </header>

      {/* Progress hero */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-5 shadow-lg shadow-red-200/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-xs">Tiến độ học tập</p>
              <p className="text-white text-2xl font-bold mt-0.5">{progress}%</p>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Award size={28} className="text-white" />
            </div>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-3">
            <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-white" />
              <span className="text-white/90 text-xs">{completedCourses}/{totalCourses} khóa hoàn thành</span>
            </div>
            <div className="flex items-center gap-1.5">
              <TrendingUp size={14} className="text-white" />
              <span className="text-white/90 text-xs">{completedLessons}/{totalLessons} bài học</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pt-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === c ? 'bg-red-600 text-white' : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Course list */}
      <div className="px-4 pt-4 space-y-3">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} onClick={() => onNavigate('training-course')} />
        ))}
      </div>
    </div>
  );
}

function CourseCard({ course, onClick }: { course: TrainingCourse; onClick: () => void }) {
  const progress = Math.round((course.completedVideos / course.totalVideos) * 100);
  const isComplete = progress === 100;

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl overflow-hidden shadow-sm shadow-gray-200/50 active:scale-[0.98] transition-transform text-left"
    >
      {/* Thumbnail */}
      <div className="relative h-32 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
        <PlayCircle size={44} className="text-white/80" />
        <div className="absolute top-3 left-3">
          <span className="text-[10px] px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white font-medium border border-white/20">
            {course.category}
          </span>
        </div>
        {isComplete && (
          <div className="absolute top-3 right-3">
            <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500 text-white font-medium flex items-center gap-1">
              <CheckCircle2 size={12} /> Hoàn thành
            </span>
          </div>
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 text-white/80 text-[10px]">
          <Clock size={12} /> {course.totalDuration}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">{course.title}</h3>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs text-gray-500">{course.completedVideos}/{course.totalVideos} bài</span>
          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-red-500'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-medium text-gray-700">{progress}%</span>
        </div>
      </div>
    </button>
  );
}
