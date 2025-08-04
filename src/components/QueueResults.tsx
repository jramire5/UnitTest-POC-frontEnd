"use client";

import { QueueEntry } from "@/types/queue";

interface QueueResultsProps {
  results: QueueEntry[] | null;
  loading: boolean;
}

export default function QueueResults({ results, loading }: QueueResultsProps) {
  const getTypeLabel = (type: number) => {
    switch (type) {
      case 1:
        return "Regular";
      case 2:
        return "Prioridad";
      case 3:
        return "VIP";
      default:
        return "Desconocido";
    }
  };

  const getTypeColor = (type: number) => {
    switch (type) {
      case 1:
        return "bg-gray-100 text-gray-800";
      case 2:
        return "bg-yellow-100 text-yellow-800";
      case 3:
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="text-blue-600 mr-2">📊</span>
          Resultados
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Cargando...</span>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="text-blue-600 mr-2">📊</span>
          Resultados
        </h2>
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">📋</div>
          <p className="text-gray-600">
            No hay datos para mostrar. Usa las acciones de arriba para
            interactuar con la cola.
          </p>
        </div>
      </div>
    );
  }

  const entries = Array.isArray(results) ? results : [results];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="text-blue-600 mr-2">📊</span>
        Resultados ({entries.length} entradas)
      </h2>

      {entries.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">📭</div>
          <p className="text-gray-600">No se encontraron entradas de cola.</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {entries.map((entry, index) => (
            <div
              key={`${entry.queueEntryDni}-${entry.queueEntryDate}`}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-500">
                    #{index + 1}
                  </span>
                  <span className="text-lg font-semibold text-gray-800">
                    DNI: {entry.queueEntryDni}
                  </span>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                    entry.queueEntryType
                  )}`}
                >
                  {getTypeLabel(entry.queueEntryType)}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Fecha:</span>{" "}
                {formatDate(entry.queueEntryDate)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
