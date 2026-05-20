import type { AppNotification, AuditLog, MeetingRequest, Profile, Room, Semester, Student, WeeklyMetric } from "../types";

export const activeSemester: Semester = {
  id: "sem-2026-1",
  name: "1° Semestre 2026",
  startDate: "2026-02-01",
  active: true,
};

export const rooms: Room[] = [
  { id: "jovens", name: "Jovens", category: "18+", color: "#f59e0b", active: true, teacherId: "prof-1" },
  { id: "adultos", name: "Adultos", category: "Casais e adultos", color: "#22c55e", active: true, teacherId: "prof-2" },
  { id: "adolescentes", name: "Adolescentes", category: "13-17", color: "#60a5fa", active: true, teacherId: "prof-3" },
  { id: "criancas", name: "Crianças", category: "7-12", color: "#a78bfa", active: true, teacherId: "prof-4" },
];

export const profiles: Profile[] = [
  { id: "ti-1", name: "Usuário T.I.", role: "ti", email: "ti@ebd.local", username: "ti", whatsapp: "11900000000", loginApproved: true, demoPassword: "123456", bio: "Acesso técnico com liberdade total no sistema." },
  { id: "dir-1", name: "Diretoria EBD", role: "diretor", email: "diretor@ebd.local", username: "diretor", whatsapp: "11999990000", loginApproved: true, demoPassword: "123456", bio: "Coordenação geral da Escola Bíblica Dominical." },
  { id: "prof-1", name: "Ana Ribeiro", role: "professor", email: "ana@ebd.local", username: "ana", roomId: "jovens", whatsapp: "11988881111", loginApproved: true, demoPassword: "123456", bio: "Professora da classe de jovens." },
  { id: "prof-2", name: "Carlos Lima", role: "professor", email: "carlos@ebd.local", username: "carlos", roomId: "adultos", whatsapp: "11977772222", loginApproved: false, requestedAt: "2026-05-05T09:00:00Z", demoPassword: "123456" },
  { id: "prof-3", name: "Marta Souza", role: "professor", email: "marta@ebd.local", username: "marta", roomId: "adolescentes", whatsapp: "11966663333", loginApproved: true, demoPassword: "123456" },
  { id: "prof-4", name: "João Pedro", role: "professor", email: "joao@ebd.local", username: "joao", roomId: "criancas", whatsapp: "11955554444", loginApproved: true, demoPassword: "123456" },
];

export const students: Student[] = [
  { id: "s1", roomId: "jovens", name: "Bruna Alves", birthDate: "2004-06-12", whatsapp: "11981234567", status: "enrolled", presences: 9, absences: 1, justified: 0, bible: 8, magazine: 7 },
  { id: "s2", roomId: "jovens", name: "Felipe Santos", birthDate: "2002-09-03", whatsapp: "11971234567", status: "enrolled", presences: 7, absences: 3, justified: 1, bible: 5, magazine: 6 },
  { id: "s3", roomId: "jovens", name: "Luiza Martins", birthDate: "2005-11-20", whatsapp: "11961234567", status: "visitor", presences: 2, absences: 0, justified: 0, bible: 1, magazine: 1 },
  { id: "s4", roomId: "adultos", name: "Marcos Oliveira", birthDate: "1988-01-18", whatsapp: "11951234567", status: "enrolled", presences: 10, absences: 0, justified: 0, bible: 9, magazine: 9 },
  { id: "s5", roomId: "adultos", name: "Patrícia Nunes", birthDate: "1991-04-05", whatsapp: "11941234567", status: "enrolled", presences: 6, absences: 4, justified: 0, bible: 4, magazine: 5 },
  { id: "s6", roomId: "adolescentes", name: "Rafael Costa", birthDate: "2011-07-29", whatsapp: "11931234567", status: "enrolled", presences: 8, absences: 2, justified: 1, bible: 8, magazine: 6 },
  { id: "s7", roomId: "adolescentes", name: "Sofia Rocha", birthDate: "2010-12-17", whatsapp: "11921234567", status: "enrolled", presences: 7, absences: 3, justified: 0, bible: 6, magazine: 7 },
  { id: "s8", roomId: "criancas", name: "Davi Ferreira", birthDate: "2016-03-10", whatsapp: "11911234567", status: "enrolled", presences: 9, absences: 1, justified: 0, bible: 7, magazine: 8 },
];

export const notifications: AppNotification[] = [
  { id: "n1", title: "Professor pendente", message: "Carlos Lima aguarda liberação de primeiro acesso.", tone: "warning", audience: "diretor" },
  { id: "n2", title: "Alunos em risco", message: "Há alunos com 3 ou mais faltas neste semestre.", tone: "danger", audience: "all" },
  { id: "n3", title: "Chamada do domingo", message: "Confira as salas sem chamada antes de encerrar a semana.", tone: "info", audience: "diretor" },
];

export const auditLogs: AuditLog[] = [
  { id: "a1", actor: "Diretoria EBD", action: "Liberou primeiro acesso", target: "Ana Ribeiro", createdAt: "2026-05-04T10:30:00Z" },
  { id: "a2", actor: "Ana Ribeiro", action: "Salvou chamada", target: "Sala Jovens", createdAt: "2026-05-05T09:10:00Z" },
  { id: "a3", actor: "Usuário T.I.", action: "Revisou configurações", target: "White-label", createdAt: "2026-05-06T08:15:00Z" },
];

export const meetingRequests: MeetingRequest[] = [
  { id: "m1", teacherId: "prof-1", requestedBy: "Diretoria EBD", date: "2026-05-12", time: "19:30", subject: "Acompanhamento da classe de jovens", status: "scheduled" },
  { id: "m2", teacherId: "prof-3", requestedBy: "Diretoria EBD", date: "2026-05-14", time: "20:00", subject: "Planejamento de visitantes", status: "pending" },
];

export const weeklyMetrics: WeeklyMetric[] = [
  { week: "01/03", presences: 42, absences: 7, visitors: 3, offering: 240, tithe: 480 },
  { week: "08/03", presences: 46, absences: 5, visitors: 5, offering: 310, tithe: 520 },
  { week: "15/03", presences: 39, absences: 10, visitors: 2, offering: 190, tithe: 430 },
  { week: "22/03", presences: 51, absences: 4, visitors: 7, offering: 365, tithe: 610 },
  { week: "29/03", presences: 48, absences: 6, visitors: 4, offering: 330, tithe: 590 },
  { week: "05/04", presences: 54, absences: 3, visitors: 8, offering: 410, tithe: 720 },
];

export function getRoomStudents(roomId: string) {
  return students.filter((student) => student.roomId === roomId);
}

export function attendanceRate(roomId?: string) {
  const scoped = roomId ? getRoomStudents(roomId) : students;
  const present = scoped.reduce((sum, student) => sum + student.presences, 0);
  const total = scoped.reduce((sum, student) => sum + student.presences + student.absences + student.justified, 0);
  return total ? (present / total) * 100 : 0;
}

export function roomFinance(roomId: string) {
  const factor = rooms.findIndex((room) => room.id === roomId) + 1;
  return weeklyMetrics.reduce(
    (acc, item) => ({
      offering: acc.offering + item.offering * (0.16 + factor * 0.03),
      tithe: acc.tithe + item.tithe * (0.15 + factor * 0.025),
    }),
    { offering: 0, tithe: 0 },
  );
}
