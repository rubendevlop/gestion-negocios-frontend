export default function DataTable({ columns = [], rows = [] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-app-line">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-app-line bg-white text-sm">
          <thead className="bg-app-bg/70">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 text-left font-semibold text-app-muted">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-app-line/80">
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-app-muted" colSpan={columns.length}>
                  Sin registros para mostrar.
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => (
                <tr key={row.id || row._id || rowIndex}>
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 align-top text-app-text">
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
