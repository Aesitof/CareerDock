const dateOptions = { day: '2-digit', month: 'short', year: 'numeric' };

// Turn 2026-12-10 into 10 Dec 2026.
export function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', dateOptions);
}

export function formatDateTime(timestamp) {
  return new Date(timestamp).toLocaleString('en-GB', {
    ...dateOptions,
    hour: '2-digit',
    minute: '2-digit',
  });
}
