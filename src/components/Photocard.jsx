export default function PhotoCard({ photo, isFavourite, toggleFavourite }) {
  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-60 object-cover"
      />

      <div className="flex justify-between items-center p-3">
        <p className="text-sm font-medium">{photo.author}</p>

        <button onClick={() => toggleFavourite(photo.id)}>
          {isFavourite ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}