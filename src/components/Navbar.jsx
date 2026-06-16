export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6">
      <h1 className="text-2xl font-bold">PhotoAI</h1>

      <button className="bg-black text-white px-4 py-2 rounded-lg">
        Get Started
      </button>
    </nav>
  );
}