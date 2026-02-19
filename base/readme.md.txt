# Plataforma E-learning Minimalista (Firebase + React)

## 🎯 Objetivo
Um sistema de gestão de aprendizagem (LMS) simplificado para 3 turmas de 30 alunos (90 total). O foco é custo zero, alta performance e design moderno.

## 🛠 Stack Técnica
- **Frontend:** React.js ou Next.js (App Router)
- **Estilização:** Tailwind CSS (obrigatório)
- **Componentes:** shadcn/ui (para cards, accordions e inputs)
- **Ícones:** Lucide React (minimalistas)
- **Backend/Auth:** Firebase (Firestore + Authentication)
- **Temas:** Dark mode padrão com alternância para Light mode.

## 🗄️ Estrutura do Banco de Dados (Firestore)
- `/users/{userId}`: { name, email, role: 'admin' | 'student', turma: 'A'|'B'|'C' }
- `/courses/{courseId}`: { title, description, thumbnail, featured: boolean }
- `/lessons/{lessonId}`: { courseId, title, youtubeId, pdfUrl, description, order }
- `/questions/{questionId}`: { lessonId, text, options: [], correctOption: number }
- `/progress/{userId_lessonId}`: { userId, lessonId, completed: boolean, score: number }

## 🎨 Especificações de Design
1. **Estética:** Minimalista, bordas arredondadas (rounded-xl), sombras suaves.
2. **Navegação:** Sidebar sanfona (accordion) na esquerda na visualização de aula.
3. **Player:** Vídeo centralizado (embed YouTube) com lista de "Próximas Aulas" à direita.
4. **Interatividade:** O quiz deve mostrar uma questão por vez com botões de "Pular" e "Responder".

## 🔐 Regras de Acesso
- **Professor (Admin):** Pode Criar/Editar/Deletar cursos e aulas, ver ranking e estatísticas de todos.
- **Aluno:** Pode ver cursos, assistir aulas, responder questões e ver seu próprio progresso e o ranking da turma.

abaixo link do yotube para minhas aulas gravadas são três cursos diferentes
email do professor para fazer alterações:dilenegomesdemiranda@gmail.com
senha:123456
caso não de pra colocar esta senha coloque outra e me informe

💡 Dica para as suas aulas (O pulo do gato)
Como você quer adicionar 3 aulas por semana, você tem duas opções:

Pelo Código: Você adiciona os dados no código, dá um git push e o Firebase atualiza o site.

Pelo Painel (O que eu recomendo): Como configuramos o Firestore (banco de dados), você pode criar uma página de "Admin" no seu próprio site. Assim, você preenche um formulário com o link do YouTube e o PDF, clica em "Salvar" e a aula aparece para os 90 alunos na hora, sem você precisar mexer em código toda semana.


neste primeiro curso, primeira linha titulo da aula, segunda linha link da aula no youtube terceira linha, link pdf material.

Nome do curso1, o curso principal: Jornada da Curiosidade ao Conhecimento

inicio das aulas curso 1:

INTRODUÇÃO
https://youtu.be/MVlxQZn12vE
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 01 - INICIAÇÃO 
https://youtu.be/znzcK0-PCrU
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 02 - CURIOSIDADE
https://youtu.be/eaWsU-hYBJU
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 03 - CONHECIMENTO
https://youtu.be/-n9frlakSKY
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 04 - PESQUISA
https://youtu.be/WvuL5OVhk0k
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 05 - A ESCOLHA DO TEMA
https://youtu.be/PoNbjScxVcw
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 06 - GRUPO DE TRABALHO
https://youtu.be/uYodwMHyZNY
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 07 - O PROBLEMA DE PESQUISA
https://youtu.be/gUitKSlUA1g
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 08 - HIPÓTESE
https://youtu.be/9LkNCnnRcRA
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 09 - OBJETIVOS
https://youtu.be/e2Dt4Ybj7lo
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 10 - JUSTIFICATIVA
https://youtu.be/ZGObu0GJwG0
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 11 - MÉTODOS
https://youtu.be/ji8sx0yNwFg
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 12 - TIPOS DE PESQUISA
https://youtu.be/5ar49OMjExc
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 13 - FONTES DE PESQUISA
https://youtu.be/UVKqXU3p1Bk
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 14 - REFERENCIAL TEÓRICO
https://youtu.be/yUKDf-G7si8
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 15 - DESENVOLVIMENTO
https://youtu.be/-bqWanur2Uo
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 16 - CITAÇÕES
https://youtu.be/hC8WzVfRHXg
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 17 - CONCLUSÃO
https://youtu.be/AnE77iejpjU
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 18 - CRONOGRAMA
https://youtu.be/nQ6T5RFkVH0
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 19 - REFERÊNCIAS
https://youtu.be/tF3sI8Q9uSY
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 20 - INTRODUÇÃO
https://youtu.be/A9fGz7iN24g
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

Aula 21 - RESUMO
https://youtu.be/ZlYenpMHKfQ
https://drive.google.com/drive/u/2/folders/1V9Dx-rfgyGRae2FRUbrRukXLqkPBcUiY

fim das aulas curso 1.

nome do curso 2 : Ledo Vaccaro - IMPA
aulas curso 2:
Revisitando números e suas operações
https://www.youtube.com/watch?v=u5OUzYoGgBw
Teorema de Pitágoras
https://www.youtube.com/watch?v=HQSO6dMrSmQ
Números racionais, irracionais, reais
https://www.youtube.com/watch?v=BfXEAe3a5QU
Proporcionalidade e Porcentagem
https://www.youtube.com/watch?v=GtsUa-DXlQY
Medidas
https://www.youtube.com/watch?v=QpN5LCEk1HY
Dimensões do Espaço
https://www.youtube.com/watch?v=ugvkUU_hyZM
Progressões
https://www.youtube.com/watch?v=oG3K6wm4ZRk
fim das aulas curso 2:



nome do curso 3: Programa de Doutorado: Métodos de otimização unidimensional - IMPA
inicio das aulas curso 3:
Aula 01 - Métodos Computacionais de Otimização
https://www.youtube.com/watch?v=h_-gT0vzYAM

Aula 02 - Métodos Computacionais de Otimização
https://www.youtube.com/watch?v=LTEQGa2_D_4

Aula 03 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=LNASRqd-_f8

Aula 04 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=b1K_zYPvljM

Aula 05 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=abt88TTzpz0

Aula 06 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=j9rvAiqM0gg

Aula 07 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=J2ramd-fzEc

Aula 08 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=zUOkowOZsSs

Aula 09 - Métodos Computacionais de Otimização - Di Liu
https://www.youtube.com/watch?v=etdiLL53GZg
fim das aulas curso 3:

