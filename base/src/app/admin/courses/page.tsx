"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { db } from "@/lib/firebase";
import { Course } from "@/lib/types";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Trash2, Edit, Plus } from "lucide-react";

export default function AdminCoursesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.role === "admin") {
      const fetchCourses = async () => {
        try {
          const coursesRef = collection(db, "courses");
          const snapshot = await getDocs(coursesRef);
          const coursesData = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as Course[];
          setCourses(coursesData);
        } catch (error) {
          console.error("Error fetching courses:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchCourses();
    }
  }, [user]);

  const handleDelete = async (courseId: string) => {
    if (window.confirm("Tem certeza que deseja deletar este curso?")) {
      try {
        await deleteDoc(doc(db, "courses", courseId));
        setCourses(courses.filter((c) => c.id !== courseId));
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Erro ao deletar curso");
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

  if (!user || user.role !== "admin") {
    return null;
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-12">
            <h1 className="text-4xl font-bold">Gerenciar Cursos</h1>
            <Link href="/admin/courses/new" className="btn-primary flex items-center gap-2">
              <Plus size={20} />
              Novo Curso
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Nenhum curso criado ainda
              </p>
              <Link href="/admin/courses/new" className="btn-primary">
                Criar Primeiro Curso
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="card flex items-center justify-between p-6"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{course.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {course.description}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Link
                      href={`/admin/courses/${course.id}/edit`}
                      className="btn-secondary px-4 py-2 flex items-center gap-2"
                    >
                      <Edit size={18} />
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(course.id)}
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
