"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { db } from "@/lib/firebase";
import { Course } from "@/lib/types";
import { collection, addDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { ChevronLeft } from "lucide-react";

export default function CourseFormPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;
  const isEdit = courseId !== "new";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [featured, setFeatured] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (isEdit && courseId) {
      const fetchCourse = async () => {
        try {
          const courseRef = doc(db, "courses", courseId);
          const courseSnap = await getDoc(courseRef);
          if (courseSnap.exists()) {
            const data = courseSnap.data() as Course;
            setTitle(data.title);
            setDescription(data.description);
            setThumbnail(data.thumbnail || "");
            setFeatured(data.featured);
          }
        } catch (error) {
          console.error("Error fetching course:", error);
          setError("Erro ao carregar curso");
        } finally {
          setLoading(false);
        }
      };

      fetchCourse();
    }
  }, [isEdit, courseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const courseData = {
        title,
        description,
        thumbnail,
        featured,
        updatedAt: new Date(),
      };

      if (isEdit) {
        await updateDoc(doc(db, "courses", courseId), courseData);
      } else {
        await addDoc(collection(db, "courses"), {
          ...courseData,
          createdAt: new Date(),
        });
      }

      router.push("/admin/courses");
    } catch (err: any) {
      setError(err.message || "Erro ao salvar curso");
    } finally {
      setSubmitting(false);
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
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/admin/courses"
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-8 font-medium"
          >
            <ChevronLeft size={18} />
            Voltar
          </Link>

          <div className="card">
            <h1 className="text-3xl font-bold mb-8">
              {isEdit ? "Editar Curso" : "Criar Novo Curso"}
            </h1>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Título do Curso *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Ex: Jornada da Curiosidade ao Conhecimento"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Descrição *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Descreva o curso..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  URL da Thumbnail
                </label>
                <input
                  type="url"
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <span className="text-sm font-medium">
                    Destacar este curso
                  </span>
                </label>
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting
                    ? "Salvando..."
                    : isEdit
                      ? "Atualizar Curso"
                      : "Criar Curso"}
                </button>
                <Link href="/admin/courses" className="btn-secondary">
                  Cancelar
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
