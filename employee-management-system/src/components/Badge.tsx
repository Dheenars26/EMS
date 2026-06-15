interface BadgeProps {
  text: string
  type?: "success" | "danger" | "normal"
}

function Badge({ text, type = "normal" }: BadgeProps) {
  let badgeStyle = "bg-gray-100 text-gray-700"

  if (type === "success") {
    badgeStyle = "bg-green-100 text-green-700"
  }

  if (type === "danger") {
    badgeStyle = "bg-red-100 text-red-700"
  }

  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${badgeStyle}`}>
      {text}
    </span>
  )
}

export default Badge