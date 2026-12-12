// Today as YYYY-MM-DD in the user's own timezone. toISOString() would give the
// UTC date, which is still yesterday in Vietnam before 7 a.m.
export function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}
