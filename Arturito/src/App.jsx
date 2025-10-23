import CatCarr from "./components/CatCarr";

function App() {
  return (
    <div className="bg-[#72102C] min-h-screen">
      <header className="text-white p-4 text-center text-2xl font-bold">
        Carrito de Compras
      </header>

      <main className="p-6">
        <CatCarr />
      </main>
    </div>
  );
}


export default App;
