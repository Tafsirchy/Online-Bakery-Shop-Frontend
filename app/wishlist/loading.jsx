export default function WishlistLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 space-y-8">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-14 h-14 rounded-full shimmer" />
        <div className="h-10 w-56 rounded-xl shimmer" />
        <div className="h-5 w-80 rounded-lg shimmer" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-72 rounded-2xl shimmer border border-border" />
        ))}
      </div>
    </div>
  );
}
