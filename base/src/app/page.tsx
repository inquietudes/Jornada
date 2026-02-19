'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, getDocs, query } from 'firebase/firestore';
import Header from '@/components/Header';
import { BookOpen, PlayCircle } from 'lucide-react';

export default function HomePage() {
  const { user, loading } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      try {
        const q = query(collection(db, 'courses'));
        const querySnapshot = await getDocs(q);
        const coursesData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCourses(coursesData);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoadingCourses(false);
      }
    }

    fetchCourses();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin text-4xl">🎓</div></div>;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-blue-600">
              Jornada do Conhecimento
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Plataforma de ensino simplificada para alunos e professores.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <BookOpen className="text-sky-600" />
                Cursos Disponíveis
              </h2>
            </div>

            {loadingCourses ? (
              <div className="text-center py-12">Carregando cursos...</div>
            ) : courses.length === 0 ? (
              <div className="text-center py-12 text-slate-500">Nenhum curso encontrado.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => (
                  <Link key={course.id} href={`/courses/${course.id}`} className="group card hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl overflow-hidden">
                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                      {course.thumbnail ? (
                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                          <BookOpen size={48} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-sky-600 transition-colors">{course.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4">{course.description}</p>
                      <div className="flex items-center text-sky-600 font-medium text-sm">
                        <PlayCircle size={16} className="mr-2" />
                        Acessar Curso
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}