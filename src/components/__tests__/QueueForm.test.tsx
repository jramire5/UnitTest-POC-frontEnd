import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import QueueForm from "../QueueForm";

// Mock the onSubmit function
const mockOnSubmit = jest.fn();

describe("QueueForm", () => {
  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it("renders form elements correctly", () => {
    render(<QueueForm onSubmit={mockOnSubmit} />);

    expect(
      screen.getByText("Agregar Nueva Entrada de Cola")
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("DNI (Número de Documento)")
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Tipo de Cola")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Agregar Entrada" })
    ).toBeInTheDocument();
  });

  it("submits form with correct data", async () => {
    render(<QueueForm onSubmit={mockOnSubmit} />);

    const dniInput = screen.getByLabelText("DNI (Número de Documento)");
    const typeSelect = screen.getByLabelText("Tipo de Cola");
    const submitButton = screen.getByRole("button", {
      name: "Agregar Entrada",
    });

    fireEvent.change(dniInput, { target: { value: "12345" } });
    fireEvent.change(typeSelect, { target: { value: "2" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith("", "POST", {
        queueEntryDni: 12345,
        queueEntryType: 2,
      });
    });
  });

  it("does not submit with invalid data", async () => {
    render(<QueueForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole("button", {
      name: "Agregar Entrada",
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  it("resets form after successful submission", async () => {
    render(<QueueForm onSubmit={mockOnSubmit} />);

    const dniInput = screen.getByLabelText("DNI (Número de Documento)");
    const typeSelect = screen.getByLabelText("Tipo de Cola");
    const submitButton = screen.getByRole("button", {
      name: "Agregar Entrada",
    });

    fireEvent.change(dniInput, { target: { value: "12345" } });
    fireEvent.change(typeSelect, { target: { value: "1" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    // Check that form is reset after submission
    await waitFor(() => {
      expect(dniInput).toHaveValue(null);
      expect(typeSelect).toHaveValue("");
    });
  });
});
