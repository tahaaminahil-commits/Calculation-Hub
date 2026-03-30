import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Plus, Trash2, RefreshCw } from 'lucide-react';

interface Course {
  id: string;
  grade: string;
  credits: string;
}

const GPACalculator: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', grade: 'A', credits: '3' },
  ]);
  const [gpa, setGpa] = useState<number | null>(null);
  const { addToHistory } = useAppContext();

  const reset = () => {
    setCourses([{ id: '1', grade: 'A', credits: '3' }]);
    setGpa(null);
  };

  const gradePoints: Record<string, number> = {
    'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
  };

  const addCourse = () => {
    setCourses([...courses, { id: Math.random().toString(36).substr(2, 9), grade: 'A', credits: '3' }]);
  };

  const removeCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, value: string) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const calculate = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(c => {
      const points = gradePoints[c.grade] || 0;
      const credits = parseFloat(c.credits) || 0;
      totalPoints += points * credits;
      totalCredits += credits;
    });

    if (totalCredits > 0) {
      const result = parseFloat((totalPoints / totalCredits).toFixed(2));
      setGpa(result);
      addToHistory({
        type: 'GPA',
        input: `${courses.length} courses`,
        result: result.toString(),
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-lg">
      <div className="space-y-4 mb-8">
        {courses.map((course) => (
          <div key={course.id} className="flex items-center gap-4 animate-in fade-in slide-in-from-left-4">
            <div className="flex-grow grid grid-cols-2 gap-4">
              <select
                value={course.grade}
                onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                className="p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {Object.keys(gradePoints).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <input
                type="number"
                value={course.credits}
                onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                className="p-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Credits"
              />
            </div>
            <button
              onClick={() => removeCourse(course.id)}
              className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={addCourse}
          className="flex-1 py-3 border-2 border-dashed border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 rounded-xl font-bold hover:border-emerald-500 hover:text-emerald-500 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Course
        </button>
        <button
          onClick={calculate}
          className="flex-1 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
        >
          Calculate GPA
        </button>
        <button
          onClick={reset}
          className="p-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
          title="Reset Values"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {gpa !== null && (
        <div className="mt-8 p-8 bg-emerald-50 dark:bg-emerald-500/10 rounded-[2rem] text-center border border-emerald-500/20">
          <div className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-2">Your GPA</div>
          <div className="text-6xl font-bold text-emerald-600 dark:text-emerald-400">{gpa}</div>
        </div>
      )}
    </div>
  );
};

export default GPACalculator;
