"use client";

interface QueueActionsProps {
  onAction: (endpoint: string, method: "GET" | "POST") => Promise<void>;
}

export default function QueueActions({ onAction }: QueueActionsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="text-green-600 mr-2">⚙️</span>
        Acciones de Cola
      </h2>

      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={() => onAction("", "GET")}
          className="flex items-center justify-center px-4 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          <span className="mr-2">📋</span>
          Obtener Todas las Entradas
        </button>

        <button
          onClick={() => onAction("/ranking", "GET")}
          className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
        >
          <span className="mr-2">📊</span>
          Obtener Ranking
        </button>

        <button
          onClick={() => onAction("/callNext", "POST")}
          className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          <span className="mr-2">⏭️</span>
          Llamar Siguiente
        </button>
      </div>
    </div>
  );
}
