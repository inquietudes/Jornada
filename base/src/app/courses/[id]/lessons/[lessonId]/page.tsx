'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import Header from '@/components/Header';
import { ChevronLeft, ChevronRight, FileText, Menu } from 'lucide-react';

export default function LessonPage() {
  const { user, loading } = useAuth();
  const params = useParams();
  const courseId = params.id as string;
  const lessonId = params.lessonId as string;
  
  const [lesson, setLesson] = useState<any>(null);
  const [allLessons, setAllLessons] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch current lesson
        const lessonRef = doc(db, 'lessons', lessonId);
        const lessonSnap = await getDoc(lessonRef);
        
        if (lessonSnap.exists()) {
          setLesson({ id: lessonSnap.id, ...lessonSnap.data() });
        }

        // Fetch all lessons for navigation
        const q = query(
          collection(db, 'lessons'), 
          where('courseId', '==', courseId),
          orderBy('order', 'asc')
        );
        const querySnapshot = await getDocs(q);
        const lessonsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAllLessons(lessonsData);

      } catch (error) {
        console.error("Error fetching lesson data:", error);
      } finally {
        setLoadingData(false);
      }
    }

    if (courseId && lessonId) {
      fetchData();
    }
  }, [courseId, lessonId]);

  if (loading || loadingData) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin text-4xl">🎓</div></div>;
  if (!lesson) return <div className="min-h-screen flex items-center justify-center">Aula não encontrada</div>;

  // Navigation Logic
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Sidebar (Accordion style list) */}
        <aside className={`${sidebarOpen ? 'w-80' : 'w-0'} bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 overflow-hidden flex-shrink-0`}>
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-lg">Conteúdo do Curso</h3>
          </div>
          <div className="overflow-y-auto h-full pb-20">
            {allLessons.map((l, index) => (
              <Link 
                key={l.id} 
                href={`/courses/${courseId}/lessons/${l.id}`}
                className={`block p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${l.id === lessonId ? 'bg-sky-50 dark:bg-sky-900/20 border-l-4 border-l-sky-600' : ''}`}
              >
                <div className="text-xs text-slate-500 mb-1">Aula {index + 1}</div>
                <div className="font-medium text-sm">{l.title}</div>
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden">
          {/* Toggle Sidebar Button */}
          <div className="p-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800">
              <Menu size={20} />
            </button>
          </div>

          {/* Video Player */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-8 pb-12">
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg mb-8">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={`https://www.youtube.com/embed/${lesson.youtubeId}`} 
                  title={lesson.title}
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>

              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">{lesson.title}</h1>
                {lesson.pdfUrl && (
                  <a href={lesson.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
                    <FileText size={18} />
                    Material PDF
                  </a>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-400 mb-12 whitespace-pre-wrap">
                {lesson.description}
              </p>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-slate-200 dark:border-slate-800">
                {prevLesson ? (
                  <Link href={`/courses/${courseId}/lessons/${prevLesson.id}`} className="btn-secondary flex items-center gap-2">
                    <ChevronLeft size={20} />
                    <div>
                      <div className="text-xs text-slate-500 text-left">Aula Anterior</div>
                      <div className="font-medium">{prevLesson.title}</div>
                    </div>
                  </Link>
                ) : (
                  <div className="invisible">Placeholder</div>
                )}

                {nextLesson ? (
                  <Link href={`/courses/${courseId}/lessons/${nextLesson.id}`} className="btn-primary flex items-center gap-2">
                    <div>
                      <div className="text-xs text-sky-100 text-right">Próxima Aula</div>
                      <div className="font-medium">{nextLesson.title}</div>
                    </div>
                    <ChevronRight size={20} />
                  </Link>
                ) : (
                  <div className="text-slate-500 font-medium">Curso Concluído! 🎉</div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}