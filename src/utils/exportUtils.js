export const exportToCSV = (transactions) => {
  if (!transactions || !transactions.length) return;

  const headers = ['Date', 'Amount', 'Category', 'Type', 'Description'];
  const csvContent = [
    headers.join(','),
    ...transactions.map(t => 
      [
        new Date(t.date).toLocaleDateString(),
        t.amount,
        t.category,
        t.type,
        `"${t.description.replace(/"/g, '""')}"`
      ].join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'fintrack_transactions.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
