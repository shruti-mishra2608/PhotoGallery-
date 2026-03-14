import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">

      <h1 className="text-4xl font-bold text-center py-8 text-gray-800">
        Photo Gallery
      </h1>

      <Gallery />

    </div>
  );
}

export default App;