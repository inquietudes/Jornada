"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { db } from "@/lib/firebase";
import { Lesson } from "@/lib/types";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { ChevronLeft } from "lucide-react";

function extractYoutubeId(url: string): string {
  // Extract YouTube ID from various URL formats
  const youtubeIdRegex =
    /(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?([a-zA-Z0-9_-]+)/;
  const match = url.match(youtubeIdRegex);
  return match ? match[1] : "";
}

export default function LessonFormPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const courseId = params.courseId as string;
  const lessonId = params.lessonId as string;
  const isEdit = lessonId !== "new";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [order, setOrder] = useState(1);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (isEdit && lessonId) {
      const fetchLesson = async () => {
        try {
          const lessonRef = doc(db, "lessons", lessonId);
          const lessonSnap = await getDoc(lessonRef);
          if (lessonSnap.exists()) {
            const data = lessonSnap.data() as Lesson;
            setTitle(data.title);
            setDescription(data.description);
            setYoutubeUrl(
              `https://youtube.com/watch?v=${data.youtubeId}`
            );
            setPdfUrl(data.pdfUrl);
            setOrder(data.order);
          }
        } catch (error) {
          console.error("Error fetching lesson:", error);
          setError("Erro ao carregar aula");
        } finally {
          setLoading(false);
        }
      };

      fetchLesson();
    } else {
      // Calculate next order number
      const fetchLessonsCount = async () => {
        try {
          const lessonsRef = collection(db, "lessons");
          const q = query(lessonsRef, where("courseId", "==", courseId));
          const snapshot = await getDocs(q);
          setOrder(snapshot.size + 1);
        } catch (error) {
          console.error("Error fetching lessons count:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchLessonsCount();
    }
  }, [isEdit, lessonId, courseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const youtubeId = extractYoutubeId(youtubeUrl);
      if (!youtubeId) {
        setError("URL do YouTube inválida");
        setSubmitting(false);
        return;
      }

      const lessonData = {
        title,
        description,
        youtubeId,
        pdfUrl,
        order: parseInt(order.toString()),
        updatedAt: new Date(),
      };

      if (isEdit) {
        await updateDoc(doc(db, "lessons", lessonId), lessonData);
      } else {
        await addDoc(collection(db, "lessons"), {
          ...lessonData,
          courseId,
          createdAt: new Date(),
        });
      }

      router.push(`/admin/courses/${courseId}/lessons`);
    } catch (err: any) {
      setError(err.message || "Erro ao salvar aula");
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
            href={`/admin/courses/${courseId}/lessons`}
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-8 font-medium"
          >
            <ChevronLeft size={18} />
            Voltar
          </Link>

          <div className="card">
            <h1 className="text-3xl font-bold mb-8">
              {isEdit ? "Editar Aula" : "Criar Nova Aula"}
            </h1>

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Título da Aula *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Ex: INTRODUÇÃO"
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
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Descreva a aula..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  URL do YouTube *
                </label>
                <input
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="https://youtube.com/watch?v=..."
                />
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  Cole a URL completa do vídeo do YouTube
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  URL do Material (PDF)
                </label>
                <input
                  type="url"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="https://drive.google.com/..."
                />
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  Link do Google Drive ou outro serviço de armazenamento
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Ordem da Aula
                </label>
                <input
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(parseInt(e.target.value))}
                  min={1}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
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
                      ? "Atualizar Aula"
                      : "Criar Aula"}
                </button>
                <Link
                  href={`/admin/courses/${courseId}/lessons`}
                  className="btn-secondary"
                >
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
