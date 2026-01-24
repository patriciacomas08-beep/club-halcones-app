export function toCsv(rows: Array<Record<string, string | number | null>>) {
  if (rows.length === 0) return "";

  const headers = Object.keys(rows[0]);
  const escape = (value: string | number | null) => {
    const stringValue = value === null ? "" : String(value);
    return `"${stringValue.replace(/"/g, '""')}"`;
  };

  const lines = [headers.map(escape).join(",")];

  for (const row of rows) {
    lines.push(headers.map((header) => escape(row[header] ?? "")).join(","));
  }

  return lines.join("\n");
}
