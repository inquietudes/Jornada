"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { db } from "@/lib/firebase";
import { Course, Lesson } from "@/lib/types";
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { ChevronRight, BookOpen } from "lucide-react";

export default function CoursePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && courseId) {
      const fetchCourseAndLessons = async () => {
        try {
          // Fetch course
          const courseRef = doc(db, "courses", courseId);
          const courseSnap = await getDoc(courseRef);

          if (courseSnap.exists()) {
            setCourse({ id: courseSnap.id, ...courseSnap.data() } as Course);
          }

          // Fetch lessons
          const lessonsRef = collection(db, "lessons");
          const q = query(lessonsRef, where("courseId", "==", courseId));
          const snapshot = await getDocs(q);
          const lessonsData = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() } as Lesson))
            .sort((a, b) => a.order - b.order);
          setLessons(lessonsData);
        } catch (error) {
          console.error("Error fetching course:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchCourseAndLessons();
    }
  }, [user, courseId]);

  if (authLoading || loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin text-4xl">🎓</div>
        </div>
      </>
    );
  }

  if (!course) {
    return (
      <>
        <Header />
        <main className="min-h-screen">
          <div className="max-w-7xl mx-auto px-4 py-12 text-center">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Curso não encontrado
            </p>
            <Link href="/" className="btn-primary">
              Voltar para Inicial
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-slate-600 dark:text-slate-400">
            <Link href="/" className="hover:text-sky-600">
              Início
            </Link>
            <ChevronRight size={18} />
            <span className="text-sky-600">{course.title}</span>
          </div>

          {/* Course Header */}
          <div className="mb-12">
            <div className="flex gap-6 mb-8">
              {course.thumbnail && (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-32 h-32 rounded-xl object-cover"
                />
              )}
              <div>
                <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                  {course.description}
                </p>
                <div className="flex gap-4">
                  <div className="card inline-block">
                    <p className="text-2xl font-bold text-sky-600">
                      {lessons.length}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Aulas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lessons List */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Aulas do Curso</h2>

            {lessons.length === 0 ? (
              <div className="card text-center py-12">
                <BookOpen className="mx-auto text-slate-400 mb-4" size={48} />
                <p className="text-slate-600 dark:text-slate-400">
                  Nenhuma aula disponível ainda
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {lessons.map((lesson, index) => (
                  <Link
                    key={lesson.id}
                    href={`/courses/${courseId}/lessons/${lesson.id}`}
                    className="card group hover:shadow-lg hover:border-sky-200 dark:hover:border-sky-800 flex items-center justify-between p-6 cursor-pointer"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900 flex items-center justify-center font-bold text-sky-600 mt-1">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold group-hover:text-sky-600 mb-1">
                          {lesson.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                          {lesson.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="flex-shrink-0 text-slate-400 group-hover:text-sky-600" />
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
