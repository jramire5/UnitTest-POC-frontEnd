"use client";

import { useState } from "react";
import { QueueFormData } from "@/types/queue";

interface QueueFormProps {
  onSubmit: (
    endpoint: string,
    method: "GET" | "POST",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: any
  ) => Promise<void>;
}

export default function QueueForm({ onSubmit }: QueueFormProps) {
  const [formData, setFormData] = useState<QueueFormData>({
    queueEntryDni: 0,
    queueEntryType: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.queueEntryDni > 0 && formData.queueEntryType > 0) {
      await onSubmit("", "POST", formData);
      setFormData({ queueEntryDni: 0, queueEntryType: 0 });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseInt(value) || 0,
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="text-blue-600 mr-2">➕</span>
        Agregar Nueva Entrada de Cola
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="queueEntryDni"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            DNI (Número de Documento)
          </label>
          <input
            type="number"
            id="queueEntryDni"
            name="queueEntryDni"
            value={formData.queueEntryDni || ""}
            onChange={handleInputChange}
            min="1"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ingresa el DNI"
          />
        </div>

        <div>
          <label
            htmlFor="queueEntryType"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Tipo de Cola
          </label>
          <select
            id="queueEntryType"
            name="queueEntryType"
            value={formData.queueEntryType || ""}
            onChange={handleInputChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Selecciona el tipo</option>
            <option value="1">Tipo 1 - Regular</option>
            <option value="2">Tipo 2 - Prioridad</option>
            <option value="3">Tipo 3 - VIP</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Agregar Entrada
        </button>
      </form>
    </div>
  );
}
