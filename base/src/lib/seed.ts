import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  writeBatch,
  doc,
  query,
  getDocs,
} from "firebase/firestore";

const coursesData = [
  {
    title: "Jornada da Curiosidade ao Conhecimento",
    description: "Curso principal sobre pesquisa acadêmica e desenvolvimento de projetos",
    featured: true,
    lessons: [
      {
        title: "INTRODUÇÃO",
        youtubeId: "MVlxQZn12vE",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 1,
      },
      {
        title: "Aula 01 - INICIAÇÃO",
        youtubeId: "znzcK0-PCrU",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 2,
      },
      {
        title: "Aula 02 - CURIOSIDADE",
        youtubeId: "eaWsU-hYBJU",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 3,
      },
      {
        title: "Aula 03 - CONHECIMENTO",
        youtubeId: "-n9frlakSKY",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 4,
      },
      {
        title: "Aula 04 - PESQUISA",
        youtubeId: "WvuL5OVhk0k",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 5,
      },
      {
        title: "Aula 05 - A ESCOLHA DO TEMA",
        youtubeId: "PoNbjScxVcw",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 6,
      },
      {
        title: "Aula 06 - GRUPO DE TRABALHO",
        youtubeId: "uYodwMHyZNY",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 7,
      },
      {
        title: "Aula 07 - O PROBLEMA DE PESQUISA",
        youtubeId: "gUitKSlUA1g",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 8,
      },
      {
        title: "Aula 08 - HIPÓTESE",
        youtubeId: "9LkNCnnRcRA",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 9,
      },
      {
        title: "Aula 09 - OBJETIVOS",
        youtubeId: "e2Dt4Ybj7lo",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 10,
      },
      {
        title: "Aula 10 - JUSTIFICATIVA",
        youtubeId: "ZGObu0GJwG0",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 11,
      },
      {
        title: "Aula 11 - MÉTODOS",
        youtubeId: "ji8sx0yNwFg",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 12,
      },
      {
        title: "Aula 12 - TIPOS DE PESQUISA",
        youtubeId: "5ar49OMjExc",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 13,
      },
      {
        title: "Aula 13 - FONTES DE PESQUISA",
        youtubeId: "UVKqXU3p1Bk",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 14,
      },
      {
        title: "Aula 14 - REFERENCIAL TEÓRICO",
        youtubeId: "yUKDf-G7si8",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 15,
      },
      {
        title: "Aula 15 - DESENVOLVIMENTO",
        youtubeId: "-bqWanur2Uo",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 16,
      },
      {
        title: "Aula 16 - CITAÇÕES",
        youtubeId: "hC8WzVfRHXg",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 17,
      },
      {
        title: "Aula 17 - CONCLUSÃO",
        youtubeId: "AnE77iejpjU",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 18,
      },
      {
        title: "Aula 18 - CRONOGRAMA",
        youtubeId: "nQ6T5RFkVH0",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 19,
      },
      {
        title: "Aula 19 - REFERÊNCIAS",
        youtubeId: "tF3sI8Q9uSY",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 20,
      },
      {
        title: "Aula 20 - INTRODUÇÃO",
        youtubeId: "A9fGz7iN24g",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 21,
      },
      {
        title: "Aula 21 - RESUMO",
        youtubeId: "ZlYenpMHKfQ",
        pdfUrl: "https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY",
        order: 22,
      },
    ],
  },
  {
    title: "Ledo Vaccaro - IMPA",
    description: "Curso de Matemática com tópicos fundamentais",
    featured: true,
    lessons: [
      {
        title: "Revisitando números e suas operações",
        youtubeId: "u5OUzYoGgBw",
        pdfUrl: "",
        order: 1,
      },
      {
        title: "Teorema de Pitágoras",
        youtubeId: "HQSO6dMrSmQ",
        pdfUrl: "",
        order: 2,
      },
      {
        title: "Números racionais, irracionais, reais",
        youtubeId: "BfXEAe3a5QU",
        pdfUrl: "",
        order: 3,
      },
      {
        title: "Proporcionalidade e Porcentagem",
        youtubeId: "GtsUa-DXlQY",
        pdfUrl: "",
        order: 4,
      },
      {
        title: "Medidas",
        youtubeId: "QpN5LCEk1HY",
        pdfUrl: "",
        order: 5,
      },
      {
        title: "Dimensões do Espaço",
        youtubeId: "ugvkUU_hyZM",
        pdfUrl: "",
        order: 6,
      },
      {
        title: "Progressões",
        youtubeId: "oG3K6wm4ZRk",
        pdfUrl: "",
        order: 7,
      },
    ],
  },
  {
    title: "Programa de Doutorado: Métodos de otimização unidimensional - IMPA",
    description: "Curso avançado sobre métodos computacionais de otimização",
    featured: false,
    lessons: [
      {
        title: "Aula 01 - Métodos Computacionais de Otimização",
        youtubeId: "h_-gT0vzYAM",
        pdfUrl: "",
        order: 1,
      },
      {
        title: "Aula 02 - Métodos Computacionais de Otimização",
        youtubeId: "LTEQGa2_D_4",
        pdfUrl: "",
        order: 2,
      },
      {
        title: "Aula 03 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "LNASRqd-_f8",
        pdfUrl: "",
        order: 3,
      },
      {
        title: "Aula 04 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "b1K_zYPvljM",
        pdfUrl: "",
        order: 4,
      },
      {
        title: "Aula 05 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "abt88TTzpz0",
        pdfUrl: "",
        order: 5,
      },
      {
        title: "Aula 06 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "j9rvAiqM0gg",
        pdfUrl: "",
        order: 6,
      },
      {
        title: "Aula 07 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "J2ramd-fzEc",
        pdfUrl: "",
        order: 7,
      },
      {
        title: "Aula 08 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "zUOkowOZsSs",
        pdfUrl: "",
        order: 8,
      },
      {
        title: "Aula 09 - Métodos Computacionais de Otimização - Di Liu",
        youtubeId: "etdiLL53GZg",
        pdfUrl: "",
        order: 9,
      },
    ],
  },
];

export async function seedDatabase() {
  try {
    console.log("Starting database seeding...");

    // Check if data already exists
    const coursesRef = collection(db, "courses");
    const existingCourses = await getDocs(coursesRef);

    if (existingCourses.size > 0) {
      console.log("Database already seeded. Skipping...");
      return { success: true, message: "Database already initialized" };
    }

    const batch = writeBatch(db);
    let lessonCount = 0;

    for (const courseData of coursesData) {
      const { lessons, ...courseDoc } = courseData;

      // Add course
      const courseRef = doc(collection(db, "courses"));
      batch.set(courseRef, {
        ...courseDoc,
        createdAt: new Date(),
      });

      // Add lessons
      lessons.forEach((lesson) => {
        const lessonRef = doc(collection(db, "lessons"));
        batch.set(lessonRef, {
          ...lesson,
          courseId: courseRef.id,
          description: lesson.title,
          createdAt: new Date(),
        });
        lessonCount++;
      });
    }

    await batch.commit();

    console.log(
      `Database seeded successfully! Added ${coursesData.length} courses and ${lessonCount} lessons.`
    );

    return {
      success: true,
      message: `Database seeded successfully! Added ${coursesData.length} courses and ${lessonCount} lessons.`,
    };
  } catch (error) {
    console.error("Error seeding database:", error);
    return { success: false, message: String(error) };
  }
}
