"use client"; // Esto es necesario porque usaremos hooks

import { useState, useEffect } from 'react';

// Definimos el tipo de dato que esperamos de la API
interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default function Home() {
  // Estados con tipos definidos
  const [data, setData] = useState<Post[]>([]); // Datos de la API
  const [loading, setLoading] = useState<boolean>(true); // Estado de carga
  const [error, setError] = useState<string | null>(null); // Estado de error
  const [page, setPage] = useState<number>(1); // Página actual
  const [totalPages, setTotalPages] = useState<number>(0); // Total de páginas

  // Función para obtener datos de la API
  const fetchData = async (pageNumber: number) => {
    setLoading(true);
    setError(null);
    try {
      // API pública paginada (10 items por página)
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=10`
      );
      if (!response.ok) throw new Error('Error al cargar datos');
      const json: Post[] = await response.json();
      
      // Obtener total de páginas desde headers (simulación)
      const totalCount = response.headers.get('x-total-count') || '100';
      setTotalPages(Math.ceil(parseInt(totalCount) / 10));

      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  // Cargar datos al cambiar la página
  useEffect(() => {
    fetchData(page);
  }, [page]);

  // Función para cambiar de página
  const goToPage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  // Renderizado condicional
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold">Cargando datos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold text-red-600">Error: {error}</div>
        <button
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => fetchData(page)}
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Consumo de API Paginada (TypeScript)
        </h1>
        <p className="text-gray-600 mt-2">
          Este componente consume una API REST paginada y maneja estados de carga, error y éxito.
        </p>
        <p className="text-sm text-blue-600 mt-1">
          Implementado en TypeScript con Next.js 14
        </p>
      </header>

      {/* Contenido principal */}
      <main className="max-w-6xl mx-auto">
        {/* Cards de datos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {item.title}
              </h2>
              <p className="text-gray-600">{item.body.substring(0, 100)}...</p>
              <div className="mt-4 text-sm text-gray-400">
                ID: {item.id} | User: {item.userId}
              </div>
            </div>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex justify-center items-center mt-12 space-x-4">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className={`px-4 py-2 rounded ${
              page === 1
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            ← Anterior
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-gray-700">Página</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded font-semibold">
              {page} de {totalPages}
            </span>
          </div>

          <button
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className={`px-4 py-2 rounded ${
              page === totalPages
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            Siguiente →
          </button>
        </div>

        {/* Información del estado */}
        <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded">
          <h3 className="font-bold text-green-800">✅ Estado: Success</h3>
          <p className="text-green-600">
            Se cargaron {data.length} items correctamente. Página actual: {page}
          </p>
        </div>
      </main>

      {/* Explicación en el pie */}
      <footer className="mt-12 p-6 bg-gray-800 text-white rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Explicación del código (TypeScript)</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Interfaz Post:</strong> Define el tipo de datos que esperamos de la API.
          </li>
          <li>
            <strong>useState con tipos:</strong> Cada estado tiene su tipo definido (Post[], boolean, etc.).
          </li>
          <li>
            <strong>Type Safety:</strong> TypeScript previene errores comunes con tipos de datos.
          </li>
          <li>
            <strong>Manejo de errores tipado:</strong> Verificamos si el error es instancia de Error.
          </li>
          <li>
            <strong>API:</strong> JSONPlaceholder (API pública de prueba).
          </li>
          <li>
            <strong>Paginación:</strong> Botones para navegar entre páginas con validación.
          </li>
          <li>
            <strong>Responsive:</strong> Tailwind CSS para diseño adaptativo.
          </li>
        </ul>
        
        <div className="mt-6 p-4 bg-gray-700 rounded">
          <h3 className="font-bold">Decisiones técnicas:</h3>
          <p className="mt-2">
            1. Usé <code>"use client"</code> porque el componente necesita hooks y estado.<br/>
            2. Separé la lógica de fetch en una función reusable.<br/>
            3. Estados loading, error y data para manejo completo del ciclo de vida.<br/>
            4. useEffect para cargar datos cuando cambia la página.<br/>
            5. TypeScript para mayor robustez y autocompletado.
          </p>
        </div>
      </footer>
    </div>
  );
}