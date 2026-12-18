export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden animate-pulse" aria-hidden="true">
      {/* Image placeholder */}
      <div className="bg-[#E5E4DC] aspect-square w-full" />

      <div className="p-4 space-y-3">
        {/* Brand */}
        <div className="h-3 bg-[#E5E4DC] rounded-full w-1/3" />
        {/* Name */}
        <div className="h-4 bg-[#E5E4DC] rounded-full w-3/4" />
        {/* Price row */}
        <div className="flex gap-2">
          <div className="h-5 bg-[#E5E4DC] rounded-full w-1/4" />
          <div className="h-4 bg-[#E5E4DC] rounded-full w-1/5" />
        </div>
        {/* Variant chips */}
        <div className="flex gap-1.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-7 w-10 bg-[#E5E4DC] rounded-lg" />
          ))}
        </div>
        {/* Button */}
        <div className="h-10 bg-[#E5E4DC] rounded-xl w-full" />
      </div>
    </div>
  )
}
