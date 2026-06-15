interface EmptyStateProps {
  message: string
}

function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="rounded-lg bg-white p-6 text-center text-gray-500 shadow">
      {message}
    </div>
  )
}

export default EmptyState