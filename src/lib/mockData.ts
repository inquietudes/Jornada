import { Course, Lesson, Question } from '../types/index'

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Jornada da Curiosidade ao Conhecimento',
    description: 'Um curso completo sobre metodologia de pesquisa e desenvolvimento de trabalhos acadêmicos.',
    featured: true,
    thumbnail: 'https://via.placeholder.com/300x200?text=Jornada'
  },
  {
    id: '2',
    title: 'Ledo Vaccaro - IMPA',
    description: 'Fundamentos de matemática com foco em tópicos essenciais.',
    featured: false,
    thumbnail: 'https://via.placeholder.com/300x200?text=IMPA'
  },
  {
    id: '3',
    title: 'Programa de Doutorado: Métodos de otimização unidimensional - IMPA',
    description: 'Métodos computacionais avançados de otimização.',
    featured: false,
    thumbnail: 'https://via.placeholder.com/300x200?text=Otimização'
  }
]

export const mockLessons: Lesson[] = [
  // Curso 1
  {
    id: 'lesson-1-intro',
    courseId: '1',
    title: 'INTRODUÇÃO',
    youtubeId: 'MVlxQZn12vE',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Introdução ao curso de pesquisa acadêmica.',
    order: 0
  },
  {
    id: 'lesson-1-01',
    courseId: '1',
    title: 'Aula 01 - INICIAÇÃO',
    youtubeId: 'znzcK0-PCrU',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Primeiros passos em pesquisa acadêmica.',
    order: 1
  },
  {
    id: 'lesson-1-02',
    courseId: '1',
    title: 'Aula 02 - CURIOSIDADE',
    youtubeId: 'eaWsU-hYBJU',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Desenvolvendo o pensamento curioso.',
    order: 2
  },
  {
    id: 'lesson-1-03',
    courseId: '1',
    title: 'Aula 03 - CONHECIMENTO',
    youtubeId: '-n9frlakSKY',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Construindo conhecimento sólido.',
    order: 3
  },
  {
    id: 'lesson-1-04',
    courseId: '1',
    title: 'Aula 04 - PESQUISA',
    youtubeId: 'WvuL5OVhk0k',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Técnicas de pesquisa eficazes.',
    order: 4
  },
  {
    id: 'lesson-1-05',
    courseId: '1',
    title: 'Aula 05 - A ESCOLHA DO TEMA',
    youtubeId: 'PoNbjScxVcw',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Como escolher um bom tema de pesquisa.',
    order: 5
  },
  {
    id: 'lesson-1-06',
    courseId: '1',
    title: 'Aula 06 - GRUPO DE TRABALHO',
    youtubeId: 'uYodwMHyZNY',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Formando e gerenciando grupos de trabalho.',
    order: 6
  },
  {
    id: 'lesson-1-07',
    courseId: '1',
    title: 'Aula 07 - O PROBLEMA DE PESQUISA',
    youtubeId: 'gUitKSlUA1g',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Definindo o problema de pesquisa.',
    order: 7
  },
  {
    id: 'lesson-1-08',
    courseId: '1',
    title: 'Aula 08 - HIPÓTESE',
    youtubeId: '9LkNCnnRcRA',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Formulando hipóteses de pesquisa.',
    order: 8
  },
  {
    id: 'lesson-1-09',
    courseId: '1',
    title: 'Aula 09 - OBJETIVOS',
    youtubeId: 'e2Dt4Ybj7lo',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Estabelecendo objetivos de pesquisa.',
    order: 9
  },
  {
    id: 'lesson-1-10',
    courseId: '1',
    title: 'Aula 10 - JUSTIFICATIVA',
    youtubeId: 'ZGObu0GJwG0',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Justificando a pesquisa.',
    order: 10
  },
  {
    id: 'lesson-1-11',
    courseId: '1',
    title: 'Aula 11 - MÉTODOS',
    youtubeId: 'ji8sx0yNwFg',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Escolhendo métodos de pesquisa.',
    order: 11
  },
  {
    id: 'lesson-1-12',
    courseId: '1',
    title: 'Aula 12 - TIPOS DE PESQUISA',
    youtubeId: '5ar49OMjExc',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Diferentes tipos de pesquisa.',
    order: 12
  },
  {
    id: 'lesson-1-13',
    courseId: '1',
    title: 'Aula 13 - FONTES DE PESQUISA',
    youtubeId: 'UVKqXU3p1Bk',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Identificando fontes confiáveis.',
    order: 13
  },
  {
    id: 'lesson-1-14',
    courseId: '1',
    title: 'Aula 14 - REFERENCIAL TEÓRICO',
    youtubeId: 'yUKDf-G7si8',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Construindo referencial teórico.',
    order: 14
  },
  {
    id: 'lesson-1-15',
    courseId: '1',
    title: 'Aula 15 - DESENVOLVIMENTO',
    youtubeId: '-bqWanur2Uo',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Desenvolvendo a pesquisa.',
    order: 15
  },
  {
    id: 'lesson-1-16',
    courseId: '1',
    title: 'Aula 16 - CITAÇÕES',
    youtubeId: 'hC8WzVfRHXg',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Técnicas de citação acadêmica.',
    order: 16
  },
  {
    id: 'lesson-1-17',
    courseId: '1',
    title: 'Aula 17 - CONCLUSÃO',
    youtubeId: 'AnE77iejpjU',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Finalizando a pesquisa.',
    order: 17
  },
  {
    id: 'lesson-1-18',
    courseId: '1',
    title: 'Aula 18 - CRONOGRAMA',
    youtubeId: 'nQ6T5RFkVH0',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Planejando cronograma de pesquisa.',
    order: 18
  },
  {
    id: 'lesson-1-19',
    courseId: '1',
    title: 'Aula 19 - REFERÊNCIAS',
    youtubeId: 'tF3sI8Q9uSY',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Organizando referências bibliográficas.',
    order: 19
  },
  {
    id: 'lesson-1-20',
    courseId: '1',
    title: 'Aula 20 - INTRODUÇÃO',
    youtubeId: 'A9fGz7iN24g',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Escrevendo a introdução.',
    order: 20
  },
  {
    id: 'lesson-1-21',
    courseId: '1',
    title: 'Aula 21 - RESUMO',
    youtubeId: 'ZlYenpMHKfQ',
    pdfUrl: 'https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY',
    description: 'Resumindo a pesquisa.',
    order: 21
  },
  // Curso 2
  {
    id: 'lesson-2-01',
    courseId: '2',
    title: 'Revisitando números e suas operações',
    youtubeId: 'u5OUzYoGgBw',
    description: 'Fundamentos de matemática e operações numéricas.',
    order: 0
  },
  {
    id: 'lesson-2-02',
    courseId: '2',
    title: 'Teorema de Pitágoras',
    youtubeId: 'HQSO6dMrSmQ',
    description: 'Compreendendo o teorema de Pitágoras.',
    order: 1
  },
  {
    id: 'lesson-2-03',
    courseId: '2',
    title: 'Números racionais, irracionais, reais',
    youtubeId: 'BfXEAe3a5QU',
    description: 'Classificação dos números reais.',
    order: 2
  },
  {
    id: 'lesson-2-04',
    courseId: '2',
    title: 'Proporcionalidade e Porcentagem',
    youtubeId: 'GtsUa-DXlQY',
    description: 'Conceitos de proporção e percentual.',
    order: 3
  },
  {
    id: 'lesson-2-05',
    courseId: '2',
    title: 'Medidas',
    youtubeId: 'QpN5LCEk1HY',
    description: 'Sistemas de medida.',
    order: 4
  },
  {
    id: 'lesson-2-06',
    courseId: '2',
    title: 'Dimensões do Espaço',
    youtubeId: 'ugvkUU_hyZM',
    description: 'Geometria espacial e dimensões.',
    order: 5
  },
  {
    id: 'lesson-2-07',
    courseId: '2',
    title: 'Progressões',
    youtubeId: 'oG3K6wm4ZRk',
    description: 'Progressões aritméticas e geométricas.',
    order: 6
  },
  // Curso 3
  {
    id: 'lesson-3-01',
    courseId: '3',
    title: 'Aula 01 - Métodos Computacionais de Otimização',
    youtubeId: 'h_-gT0vzYAM',
    description: 'Introdução a métodos computacionais de otimização.',
    order: 0
  },
  {
    id: 'lesson-3-02',
    courseId: '3',
    title: 'Aula 02 - Métodos Computacionais de Otimização',
    youtubeId: 'LTEQGa2_D_4',
    description: 'Continuando métodos computacionais.',
    order: 1
  },
  {
    id: 'lesson-3-03',
    courseId: '3',
    title: 'Aula 03 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'LNASRqd-_f8',
    description: 'Métodos avançados com Di Liu.',
    order: 2
  },
  {
    id: 'lesson-3-04',
    courseId: '3',
    title: 'Aula 04 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'b1K_zYPvljM',
    description: 'Continuando com Di Liu.',
    order: 3
  },
  {
    id: 'lesson-3-05',
    courseId: '3',
    title: 'Aula 05 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'abt88TTzpz0',
    description: 'Parte 5 com Di Liu.',
    order: 4
  },
  {
    id: 'lesson-3-06',
    courseId: '3',
    title: 'Aula 06 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'j9rvAiqM0gg',
    description: 'Parte 6 com Di Liu.',
    order: 5
  },
  {
    id: 'lesson-3-07',
    courseId: '3',
    title: 'Aula 07 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'J2ramd-fzEc',
    description: 'Parte 7 com Di Liu.',
    order: 6
  },
  {
    id: 'lesson-3-08',
    courseId: '3',
    title: 'Aula 08 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'zUOkowOZsSs',
    description: 'Parte 8 com Di Liu.',
    order: 7
  },
  {
    id: 'lesson-3-09',
    courseId: '3',
    title: 'Aula 09 - Métodos Computacionais de Otimização - Di Liu',
    youtubeId: 'etdiLL53GZg',
    description: 'Parte 9 com Di Liu.',
    order: 8
  },
]

export const mockQuestions: Question[] = [
  {
    id: 'q-1-1',
    lessonId: 'lesson-1-intro',
    text: 'Qual é o primeiro passo em uma pesquisa acadêmica?',
    options: [
      'Escolher um tema interessante',
      'Começar a escrever imediatamente',
      'Publicar os resultados',
      'Fazer a conclusão'
    ],
    correctOption: 0
  },
  {
    id: 'q-1-2',
    lessonId: 'lesson-1-intro',
    text: 'Por que é importante ter uma hipótese na pesquisa?',
    options: [
      'Para complicar o trabalho',
      'Para guiar a pesquisa e ter direção clara',
      'Não tem importância',
      'Apenas para formalidade'
    ],
    correctOption: 1
  },
  {
    id: 'q-1-3',
    lessonId: 'lesson-1-01',
    text: 'O que caracteriza um bom tema de pesquisa?',
    options: [
      'Ser muito genérico',
      'Ser muito específico e tem potencial de pesquisa',
      'Ser muito fácil',
      'Ser mal definido'
    ],
    correctOption: 1
  },
  {
    id: 'q-1-4',
    lessonId: 'lesson-1-02',
    text: 'Qual é o papel da curiosidade na pesquisa?',
    options: [
      'Nenhum papel importante',
      'É fundamental para manter o interesse e explorar novos aspectos',
      'Apenas para iniciantes',
      'Complica a pesquisa'
    ],
    correctOption: 1
  },
  {
    id: 'q-2-1',
    lessonId: 'lesson-2-01',
    text: 'Qual é a propriedade comutativa da adição?',
    options: [
      'a + b = a - b',
      'a + b = b + a',
      'a + b = a × b',
      'a + b = b - a'
    ],
    correctOption: 1
  },
  {
    id: 'q-2-2',
    lessonId: 'lesson-2-02',
    text: 'O Teorema de Pitágoras se aplica a qual tipo de triângulo?',
    options: [
      'Triângulo equilátero',
      'Triângulo isósceles',
      'Triângulo retângulo',
      'Triângulo obtusângulo'
    ],
    correctOption: 2
  }
]
