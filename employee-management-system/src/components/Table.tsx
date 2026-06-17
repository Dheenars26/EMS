import EmptyState from "./EmptyState"
import Spinner from "./Spinner"

export interface TableHeader {
  label: string
  isSortable?: boolean
  onClick?: () => void
  isSortActive?: boolean
  sortOrder?: "asc" | "desc"
}

interface TableProps {
  headers: (string | TableHeader)[]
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
            {headers.map((header, index) => {
              const isString = typeof header === "string"
              const label = isString ? header : header.label
              const isSortable = isString ? false : !!header.isSortable
              const isSortActive = isString ? false : !!header.isSortActive
              const sortOrder = isString ? undefined : header.sortOrder
              const onClick = isString ? undefined : header.onClick

              if (isSortable) {
                return (
                  <th
                    key={label || index}
                    className="p-4 text-gray-800 dark:text-white cursor-pointer select-none hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-150 group"
                    onClick={onClick}
                  >
                    <div className="flex items-center gap-1">
                      <span>{label}</span>
                      <span className="inline-flex items-center">
                        {isSortActive ? (
                          sortOrder === "asc" ? (
                            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          )
                        ) : (
                          <svg className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-150" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                          </svg>
                        )}
                      </span>
                    </div>
                  </th>
                )
              }

              return (
                <th
                  key={label || index}
                  className="p-4 text-gray-800 dark:text-white"
                >
                  {label}
                </th>
              )
            })}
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