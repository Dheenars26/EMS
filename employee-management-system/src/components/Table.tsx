import EmptyState from "./EmptyState"
import Spinner from "./Spinner"

interface TableProps {
  headers: string[]
  loading?: boolean
  emptyMessage?: string
  children: React.ReactNode
}

function Table({
  headers,
  loading = false,
  emptyMessage = "No data found",
  children,
}: TableProps) {
  if (loading) {
    return (
      <div className="flex justify-center rounded-xl bg-white p-10 shadow dark:bg-slate-800">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow dark:bg-slate-800">
      <table className="w-full text-left">
        <thead className="bg-gray-100 dark:bg-slate-700">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="p-4 text-gray-800 dark:text-white"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-gray-700 dark:text-gray-200">
          {children || (
            <tr>
              <td colSpan={headers.length}>
                <EmptyState message={emptyMessage} />
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table