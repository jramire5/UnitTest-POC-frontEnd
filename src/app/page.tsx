"use client";

import { useState } from "react";
import QueueForm from "@/components/QueueForm";
import QueueActions from "@/components/QueueActions";
import QueueResults from "@/components/QueueResults";
import { QueueEntry } from "@/types/queue";

export default function Home() {
  const [results, setResults] = useState<QueueEntry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const showMessage = (msg: string, type: "success" | "error" = "success") => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 3000);
  };

  const handleApiCall = async (
    endpoint: string,
    method: "GET" | "POST" = "GET",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: any
  ) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3000/queueEntry${endpoint}`,
        {
          method,
          headers: {
            "Content-Type": "application/json",
          },
          body: body ? JSON.stringify(body) : undefined,
        }
      );

      const data = await response.json();

      if (response.ok) {
        setResults(data.data);
        showMessage(data.message);
      } else {
        showMessage(data.message || "Ocurrió un error", "error");
      }
    } catch (error) {
      showMessage(
        "Error al conectar con el servidor. Asegúrate de que el backend esté ejecutándose en el puerto 3000.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            <span className="text-blue-600">📋</span> Sistema de Gestión de
            Colas
          </h1>
          <p className="text-gray-600">
            Gestiona tus entradas de cola de manera eficiente
          </p>
        </header>

        {/* Message Toast */}
        {message && (
          <div
            className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
              message.includes("error")
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Forms and Actions */}
          <div className="space-y-6">
            <QueueForm onSubmit={handleApiCall} />
            <QueueActions onAction={handleApiCall} />
          </div>

          {/* Right Column - Results */}
          <div>
            <QueueResults results={results} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
