# EBD Digital

Sistema white-label para gestão de Escola Bíblica Dominical de igrejas evangélicas.

O EBD Digital organiza salas, professores, alunos, chamadas semanais, visitantes, finanças, relatórios e semestres em uma experiência responsiva para desktop e mobile.

## Estado Atual

Base funcional em modo demonstração.

Já existe:

- Login com email ou usuário + senha.
- Opção de lembrar usuário no dispositivo.
- Usuário `T.I.` com liberdade total no sistema.
- Cadastro de professor sem escolha de sala.
- Liberação de primeiro acesso pelo diretor.
- Diretor define a sala do professor no momento da liberação.
- Perfil editável para diretor, professor e substituto.
- Perfil individual do aluno com histórico, indicadores e observações.
- Chamada por sala com regras de presença, falta e justificado.
- Chamada com ação de marcar todos como presentes e visitante virar aluno.
- Dashboards, relatórios, finanças e administração.
- Central de pendências para diretor e professor.
- Área administrativa com reuniões para diretor/T.I. e white-label/auditoria apenas para T.I.
- Layout responsivo com sidebar desktop e bottom navigation mobile.
- Modais internos para avisos, sem `alert()`, `prompt()` ou `confirm()` nativos.
- Schema Supabase inicial com RLS e trigger de regras automáticas.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Supabase Auth + Database + RLS
- React Router v6
- Recharts
- React Hook Form + Zod
- Zustand
- date-fns
- lucide-react
- Vercel

## Como Rodar

```bash
npm install
npm run dev
```

Acesse:

```text
http://127.0.0.1:5173
```

Scripts:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Ambiente

Copie `.env.example` para `.env`:

```env
VITE_CHURCH_NAME=Igreja Exemplo
VITE_PRIMARY_COLOR=#f59e0b
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Sem Supabase configurado, o app roda em modo demonstração com dados em memória.

## Credenciais Demo

```text
Diretor:
usuário: diretor
senha: 123456

T.I.:
usuário: ti
senha: 123456

Professor liberado:
usuário: ana
email: ana@ebd.local
senha: 123456

Professor pendente:
usuário: carlos
senha: 123456
```

O professor pendente só entra depois que o diretor define sua sala e libera o primeiro acesso em `Admin`.

## Perfis

### T.I.

- Acesso total e irrestrito ao sistema.
- Pode acessar rotas de diretor, professor, chamada, perfil e administração.
- Visualiza configurações white-label e auditoria recente.
- Perfil pensado para suporte técnico, implantação e manutenção do produto.
- No Supabase real, deve ser protegido por política própria e concedido apenas a usuários internos/autorizados.

### Diretor

- Acesso total ao sistema.
- Visualiza dashboard geral.
- Gerencia salas, professores, substitutos e semestres.
- Pode fazer chamada de qualquer sala.
- Pode liberar primeiro acesso de professores.
- Pode definir a sala de cada professor.
- Pode liberar acesso temporário para substitutos.
- Visualiza relatórios, rankings e finanças gerais.
- Não visualiza configurações white-label nem auditoria técnica.

### Professor

- Acesso restrito à própria sala.
- Faz chamada apenas da própria sala.
- Cadastra e consulta alunos.
- Vê dashboard simplificado da turma.
- Vê alunos em risco e rankings da sala.
- Pode editar o próprio perfil.

## Central De Pendências

Diretor e professor recebem uma área de rotina com ações importantes.

Diretor:

- Professores aguardando liberação.
- Alunos em risco.
- Conferência de chamadas da semana.

Professor:

- Próxima chamada.
- Alunos em risco da própria sala.
- Aniversariantes e acompanhamentos.

```mermaid
flowchart TD
  A[Usuário acessa dashboard] --> B{Perfil}
  B -->|Diretor ou T.I.| C[Mostra pendências gerais]
  B -->|Professor| D[Mostra pendências da própria sala]
  C --> E[Abrir admin, chamada ou WhatsApp]
  D --> F[Abrir chamada ou WhatsApp]
```

### Substituto

- Acesso temporário.
- Restrito a uma sala específica.
- Deve expirar automaticamente pela data definida.
- Pode editar o próprio perfil.
- Recebe email/usuário e senha temporária criados pelo diretor ou T.I.

## Fluxo De Login E Cadastro

O login é feito com email ou usuário + senha.

O professor se cadastra, mas não escolhe a sala. A sala é definida pelo diretor no momento da liberação do primeiro acesso.

No login público, o sistema não exibe dados internos da igreja, como quantidade de salas, presença média, agenda ou nomes de turmas.

```mermaid
flowchart TD
  A[Usuário abre /login] --> B{Já tem cadastro?}
  B -->|Sim| C[Informa email/usuário e senha]
  C --> D{Credenciais válidas?}
  D -->|Não| E[Mostra aviso visual]
  D -->|Sim| F{Perfil é professor?}
  F -->|Não| G[Entrar no painel do diretor]
  F -->|Sim| H{Acesso liberado?}
  H -->|Não| I[Mostra aviso de acesso pendente]
  H -->|Sim| J{Sala definida?}
  J -->|Não| K[Mostra aviso para aguardar diretor]
  J -->|Sim| L[Entrar no painel do professor]
  B -->|Não| M[Professor envia cadastro]
  M --> N{Email ou usuário já existe?}
  N -->|Sim| O[Mostra aviso de duplicidade]
  N -->|Não| P[Cria solicitação pendente]
  P --> Q[Diretor escolhe sala e libera]
  Q --> L
```

## Lembrar Usuário

Existe a opção **Lembrar usuário neste dispositivo**.

Por segurança:

- O app salva apenas o email/usuário.
- A senha não é salva em texto puro.
- O preenchimento de senha fica a cargo do navegador ou gerenciador de senhas via `autocomplete`.

## Acesso Temporário De Substituto

Diretor ou T.I. pode criar um acesso temporário para substituto.

Campos exigidos:

- Nome.
- Email único.
- Usuário único.
- WhatsApp.
- Senha temporária.
- Sala.
- Data/hora de expiração.

```mermaid
flowchart TD
  A[Diretor abre Admin] --> B[Preenche dados do substituto]
  B --> C[Define usuário e senha temporária]
  C --> D[Escolhe sala]
  D --> E[Define expiração]
  E --> F[Liberar acesso]
  F --> G[Substituto entra com usuário/senha]
  G --> H{Acesso expirou?}
  H -->|Sim| I[Redireciona para login]
  H -->|Não| J[Acessa apenas a sala liberada]
```

## Perfil Do Usuário

Diretor, professor e substituto podem editar o próprio perfil em `/profile`.

Campos:

- Nome
- Email
- Usuário
- WhatsApp
- Foto de perfil por URL
- Endereço
- Bio
- Dias e horários disponíveis para reunião

No modo demo, a foto é uma URL. Na integração real, isso deve virar upload no Supabase Storage.

## Perfil Individual Do Aluno

Cada aluno possui uma tela própria em `/students/:studentId`.

Ela mostra:

- Sala.
- Data de nascimento.
- Status.
- Presenças.
- Faltas.
- Bíblia.
- Revista.
- Histórico visual.
- Observações pastorais.
- Ação de WhatsApp.

Essa tela é a base para acompanhamento pastoral e pedagógico da EBD.

```mermaid
flowchart TD
  A[Usuário acessa Meu Perfil] --> B[Edita dados pessoais]
  B --> C[Define foto, endereço e bio]
  C --> D[Marca dias disponíveis]
  D --> E[Define horários]
  E --> F[Salva perfil]
  F --> G[Modal de sucesso]
```

## Fluxo De Chamada

Diretor pode escolher qualquer sala.

Professor não escolhe sala: o sistema abre somente a turma vinculada ao perfil. Se tentar acessar outra sala pela URL, é redirecionado para a própria sala.

```mermaid
flowchart TD
  A[Usuário acessa Chamada] --> B{Perfil}
  B -->|Diretor| C[Mostra seletor de salas]
  C --> D[Diretor escolhe sala]
  D --> E[Lista alunos da sala escolhida]
  B -->|Professor| F[Identifica sala vinculada]
  F --> G[Lista apenas alunos da própria sala]
  G --> H{Tentou outra sala pela URL?}
  H -->|Sim| I[Redireciona para a sala correta]
  H -->|Não| J[Segue chamada]
  E --> K[Marca P/F/J]
  J --> K
  K --> L{Status P?}
  L -->|Sim| M[Exibe bíblia e revista]
  L -->|F ou J| N[Oculta e limpa bíblia/revista]
  M --> O[Adiciona visitantes, oferta e dízimo]
  N --> O
  O --> R{Visitante deve virar aluno?}
  R -->|Sim| S[Envia para cadastro da sala]
  R -->|Não| P[Salvar chamada]
  S --> P
  P --> Q[Modal de sucesso]
```

## Regras De Negócio

- Aluno com 3 presenças no semestre vira matriculado automaticamente.
- Aluno matriculado com 4 faltas vira inativo automaticamente.
- Aluno não matriculado marcado em chamada é tratado como visitante recorrente.
- WhatsApp é obrigatório no cadastro de alunos.
- Bíblia e revista só podem ser marcadas quando o aluno está presente.
- Na chamada, é possível marcar todos como presentes e ajustar exceções.
- Visitante pode ser preparado para virar aluno.
- Diretor pode fazer chamada de qualquer sala.
- Professor só pode fazer chamada da própria sala.
- Cadastro de professor exige email único e usuário único.
- Professor cadastrado só consegue o primeiro login após o diretor definir a sala e liberar o acesso.
- Diretor, professor e substituto podem editar o próprio perfil.
- Dados históricos nunca devem ser apagados.
- Ao encerrar semestre, os dashboards ativos do professor devem zerar, preservando histórico.
- Todos os avisos devem aparecer como modal ou componente visual interno.

## Responsividade

O sistema foi ajustado para mobile e desktop.

### Desktop

- Sidebar colapsável.
- Tabelas visíveis quando há espaço.
- Layout em múltiplas colunas.
- Gráficos em cards amplos.

### Mobile

- Sidebar oculta.
- Bottom navigation visível.
- Topbar compacta.
- Cards reduzem padding e tipografia.
- Cards de estatística evitam overflow.
- Grids viram 1 coluna em telas muito estreitas.
- Botões `P/F/J` ocupam largura confortável na chamada.
- Botão de salvar chamada fica acessível no rodapé.
- O app bloqueia overflow horizontal.

## Fluxo De Semestre

```mermaid
flowchart LR
  A[Diretor inicia semestre] --> B[Chamadas semanais]
  B --> C[Dashboards e rankings ativos]
  C --> D[Diretor encerra semestre]
  D --> E[Salvar snapshot histórico]
  E --> F[Zerar indicadores ativos do professor]
  F --> G[Histórico permanece consultável]
```

## Arquitetura De Pastas

```text
src/
  components/
    ui/              Avatar, Badge, Button, StatCard, Tooltip, NoticeModal
    layout/          Sidebar, BottomNav, TopBar, AppLayout, RequireRole
    charts/          Wrappers Recharts
  pages/
    Login.tsx
    Profile.tsx
    director/
      Dashboard.tsx
      Rooms.tsx
      RoomDetail.tsx
      Reports.tsx
      Finance.tsx
      Admin.tsx
    teacher/
      Dashboard.tsx
      Students.tsx
    shared/
      Attendance.tsx
      StudentProfile.tsx
  hooks/
    useAuth.ts
    useIsMobile.ts
    useRoom.ts
    useSemester.ts
  stores/
    authStore.ts
    appStore.ts
  lib/
    config.ts
    demoData.ts
    format.ts
    supabase.ts
  router/
    index.tsx
  types/
    index.ts
supabase/
  schema.sql
```

## Rotas

```text
/login
/profile

/director/dashboard
/director/rooms
/director/rooms/:id
/director/reports
/director/finance
/director/admin

/teacher/dashboard
/teacher/students

/students/:studentId
/attendance
/attendance/:roomId
```

## Proteção Por Perfil

```mermaid
flowchart TD
  A[Rota protegida] --> B{Existe perfil logado?}
  B -->|Não| C[Redireciona para /login]
  B -->|Sim| D{Role permitido na rota?}
  D -->|Não| E[Redireciona para dashboard do próprio perfil]
  D -->|Sim| F{Substituto expirado?}
  F -->|Sim| G[Redireciona para login com aviso]
  F -->|Não| H[Renderiza página]
```

## Banco De Dados

Schema inicial:

```text
supabase/schema.sql
```

Tabelas:

- `semesters`
- `rooms`
- `profiles`
- `students`
- `attendance_sessions`
- `attendance_records`
- `visitors`

O schema foi mantido mínimo para reduzir duplicação e custo no Supabase.

Autenticação, senha, confirmação de email e recuperação de senha ficam no Supabase Auth (`auth.users`), não em tabelas públicas do app.

Campos em `profiles`:

- `id uuid primary key references auth.users(id)`
- `name text not null`
- `role text`
- `room_id uuid`
- `whatsapp text`
- `login_approved boolean default false`
- `temp_access_expires_at timestamptz`
- `created_at timestamptz`

Campos extras de perfil, como foto, endereço, bio e disponibilidade, estão no demo e podem ser adicionados depois se realmente forem necessários em produção.

## RLS

O schema contém políticas iniciais para:

- T.I. com acesso total planejado.
- Diretor visualizar e gerenciar tudo.
- Professor visualizar e gerenciar dados apenas da própria sala.
- Substituto ser restringido por sala.
- Registros de chamada e visitantes serem acessados via sala da sessão.

## Trigger De Regras Automáticas

Função:

```text
apply_attendance_business_rules()
```

Ela roda após insert/update em `attendance_records`.

```mermaid
flowchart TD
  A[Salvar registro de chamada] --> B[Trigger attendance_records]
  B --> C[Buscar semestre da sessão]
  C --> D[Contar presenças no semestre]
  D --> E{Presenças >= 3 e aluno visitor?}
  E -->|Sim| F[Atualiza para enrolled]
  E -->|Não| G[Segue]
  F --> G
  G --> H[Contar faltas no semestre]
  H --> I{Faltas >= 4 e aluno enrolled?}
  I -->|Sim| J[Atualiza para inactive]
  I -->|Não| K[Fim]
  J --> K
```

## Design System

Cores base:

```ts
const colors = {
  bg: "#07090f",
  card: "#0d1117",
  border: "#1c2333",
  amber: "#f59e0b",
  green: "#22c55e",
  red: "#ef4444",
  purple: "#a78bfa",
  blue: "#60a5fa",
  text: "#f1f5f9",
  muted: "#64748b",
}
```

Diretrizes:

- Fonte Plus Jakarta Sans.
- Cards escuros com borda e hover.
- Botões com ícones lucide.
- Feedback visual por modal interno.
- Login público sem dados internos da igreja.
- Layout responsivo para desktop e mobile.

## Modo Demonstração

O modo demo usa Zustand e dados locais em `src/lib/demoData.ts`.

Limitações:

- Dados somem ao recarregar a página.
- Senhas fake existem apenas para simular o fluxo.
- Salvar chamada mostra modal, mas ainda não persiste em banco.
- Aprovação de professor e definição de sala funcionam em memória.
- Acesso temporário de substituto funciona em memória.
- Foto de perfil usa URL, não upload.
- Configurações white-label, auditoria e reuniões são simulações em memória.

## Integração Supabase Planejada

1. Criar projeto Supabase.
2. Rodar `supabase/schema.sql`.
3. Configurar `.env`.
4. Trocar autenticação demo por Supabase Auth.
5. Criar cadastro via Auth + `profiles`.
6. Bloquear login de professor não aprovado.
7. Persistir perfis, disponibilidade e foto via Storage.
8. Persistir auditoria, reuniões e notificações.
9. Persistir chamadas em `attendance_sessions` e `attendance_records`.
10. Persistir visitantes em `visitors`.
11. Substituir dados demo por queries Supabase.
12. Criar snapshots ao encerrar semestre.

## Deploy

Preparado para Vercel.

Variáveis necessárias:

```text
VITE_CHURCH_NAME
VITE_PRIMARY_COLOR
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Como o sistema é white-label, cada igreja pode ter nome, cor primária e projeto Supabase próprios.

## Qualidade

Comandos de validação:

```bash
npm run build
npm run lint
```

Estado validado:

- Build passando.
- Lint passando.
- Sem `alert()`, `prompt()` ou `confirm()` nativos em `src`.
- Ajustes de responsividade aplicados em layout, topbar, cards e chamada.
- Role T.I. implementado no modo demo.
- Perfil individual de aluno implementado.
- Admin com white-label demo, reuniões e auditoria.

## Roadmap

- Persistência real com Supabase Auth.
- Upload de foto no Supabase Storage.
- Queries reais para salas, alunos, chamadas e relatórios.
- Modal real para trocar professor de sala.
- Gestão real de disponibilidade para reuniões.
- Acesso temporário de substituto com expiração.
- Encerramento de semestre com snapshot histórico.
- Relatórios anuais reais.
- Lazy loading por rota para reduzir bundle inicial.
- Testes automatizados para regras de chamada e autorização.
