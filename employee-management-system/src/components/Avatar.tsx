interface AvatarProps {
  name: string
}

function Avatar({ name }: AvatarProps) {
  const firstLetter = name.charAt(0).toUpperCase()

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
      {firstLetter}
    </div>
  )
}

export default Avatar