'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { BookOpen, Users, BarChart } from 'lucide-react';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'admin') return null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Painel do Professor</h1>
            <p className="text-slate-600 dark:text-slate-400">Gerencie seus cursos e acompanhe o progresso dos alunos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Manage Courses Card */}
            <Link href="/admin/courses" className="card p-6 hover:shadow-lg transition-all cursor-pointer group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-sky-100 dark:bg-sky-900/30 text-sky-600">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-xl font-bold group-hover:text-sky-600 transition-colors">Gerenciar Cursos</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400">Crie, edite e organize seus cursos e aulas.</p>
            </Link>

            {/* Students Stats (Placeholder) */}
            <div className="card p-6 opacity-75 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold">Alunos</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400">90 alunos matriculados (Turmas A, B, C).</p>
            </div>

            {/* Analytics (Placeholder) */}
            <div className="card p-6 opacity-75 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-violet-100 dark:bg-violet-900/30 text-violet-600">
                  <BarChart size={24} />
                </div>
                <h3 className="text-xl font-bold">Estatísticas</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400">Visualize o engajamento e desempenho.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}