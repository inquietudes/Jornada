"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { db } from "@/lib/firebase";
import { Course, Lesson } from "@/lib/types";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { ChevronLeft, Plus, Trash2, Edit } from "lucide-react";

export default function AdminLessonsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === "admin" && courseId) {
      const fetchData = async () => {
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
          console.error("Error fetching data:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }
  }, [user, courseId]);

  const handleDelete = async (lessonId: string) => {
    if (window.confirm("Tem certeza que deseja deletar esta aula?")) {
      try {
        await deleteDoc(doc(db, "lessons", lessonId));
        setLessons(lessons.filter((l) => l.id !== lessonId));
      } catch (error) {
        console.error("Error deleting lesson:", error);
        alert("Erro ao deletar aula");
      }
    }
  };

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

  if (!user || user.role !== "admin" || !course) {
    return null;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/admin/courses"
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-8 font-medium"
          >
            <ChevronLeft size={18} />
            Voltar para Cursos
          </Link>

          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold">{course.title}</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Gerenciar Aulas
              </p>
            </div>
            <Link
              href={`/admin/courses/${courseId}/lessons/new`}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={20} />
              Nova Aula
            </Link>
          </div>

          {lessons.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Nenhuma aula criada neste curso ainda
              </p>
              <Link
                href={`/admin/courses/${courseId}/lessons/new`}
                className="btn-primary"
              >
                Criar Primeira Aula
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="card flex items-center justify-between p-6"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900 flex items-center justify-center font-bold text-sky-600">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">{lesson.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        {lesson.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Link
                      href={`/admin/courses/${courseId}/lessons/${lesson.id}/edit`}
                      className="btn-secondary px-4 py-2 flex items-center gap-2"
                    >
                      <Edit size={18} />
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(lesson.id)}
                      className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/40 flex items-center gap-2"
                    >
                      <Trash2 size={18} />
                      Deletar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
