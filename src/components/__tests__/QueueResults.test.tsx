import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import QueueResults from "../QueueResults";
import { QueueEntry } from "@/types/queue";

describe("QueueResults", () => {
  const mockEntries: QueueEntry[] = [
    {
      queueEntryDate: "2024-01-15T10:30:00.000Z",
      queueEntryDni: 12345,
      queueEntryType: 1,
    },
    {
      queueEntryDate: "2024-01-15T11:00:00.000Z",
      queueEntryDni: 67890,
      queueEntryType: 2,
    },
    {
      queueEntryDate: "2024-01-15T11:30:00.000Z",
      queueEntryDni: 11111,
      queueEntryType: 3,
    },
  ];

  it("renders loading state correctly", () => {
    render(<QueueResults results={null} loading={true} />);

    expect(screen.getByText("Resultados")).toBeInTheDocument();
    expect(screen.getByText("Cargando...")).toBeInTheDocument();
  });

  it("renders empty state when no results", () => {
    render(<QueueResults results={null} loading={false} />);

    expect(screen.getByText("Resultados")).toBeInTheDocument();
    expect(
      screen.getByText(
        "No hay datos para mostrar. Usa las acciones de arriba para interactuar con la cola."
      )
    ).toBeInTheDocument();
  });

  it("renders results correctly", () => {
    render(<QueueResults results={mockEntries} loading={false} />);

    expect(screen.getByText("Resultados (3 entradas)")).toBeInTheDocument();
    expect(screen.getByText("DNI: 12345")).toBeInTheDocument();
    expect(screen.getByText("DNI: 67890")).toBeInTheDocument();
    expect(screen.getByText("DNI: 11111")).toBeInTheDocument();
  });

  it("displays correct type labels", () => {
    render(<QueueResults results={mockEntries} loading={false} />);

    expect(screen.getByText("Regular")).toBeInTheDocument();
    expect(screen.getByText("Prioridad")).toBeInTheDocument();
    expect(screen.getByText("VIP")).toBeInTheDocument();
  });

  it("handles single result correctly", () => {
    const singleEntry = mockEntries[0];
    render(<QueueResults results={singleEntry} loading={false} />);

    expect(screen.getByText("Resultados (1 entradas)")).toBeInTheDocument();
    expect(screen.getByText("DNI: 12345")).toBeInTheDocument();
  });

  it("handles empty array correctly", () => {
    render(<QueueResults results={[]} loading={false} />);

    expect(screen.getByText("Resultados (0 entradas)")).toBeInTheDocument();
    expect(
      screen.getByText("No se encontraron entradas de cola.")
    ).toBeInTheDocument();
  });

  it("displays formatted dates", () => {
    render(<QueueResults results={mockEntries} loading={false} />);

    // Check that dates are displayed (they will be formatted by toLocaleString)
    expect(screen.getAllByText(/Fecha:/)).toHaveLength(3);
  });
});
