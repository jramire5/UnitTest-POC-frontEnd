import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import QueueActions from "../QueueActions";

// Mock the onAction function
const mockOnAction = jest.fn();

describe("QueueActions", () => {
  beforeEach(() => {
    mockOnAction.mockClear();
  });

  it("renders all action buttons", () => {
    render(<QueueActions onAction={mockOnAction} />);

    expect(screen.getByText("Acciones de Cola")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Obtener Todas las Entradas/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Obtener Ranking/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Llamar Siguiente/ })
    ).toBeInTheDocument();
  });

  it("calls onAction with correct parameters for Get All Entries", () => {
    render(<QueueActions onAction={mockOnAction} />);

    const getAllButton = screen.getByRole("button", {
      name: /Obtener Todas las Entradas/,
    });
    fireEvent.click(getAllButton);

    expect(mockOnAction).toHaveBeenCalledWith("", "GET");
  });

  it("calls onAction with correct parameters for Get Ranking", () => {
    render(<QueueActions onAction={mockOnAction} />);

    const getRankingButton = screen.getByRole("button", {
      name: /Obtener Ranking/,
    });
    fireEvent.click(getRankingButton);

    expect(mockOnAction).toHaveBeenCalledWith("/ranking", "GET");
  });

  it("calls onAction with correct parameters for Call Next", () => {
    render(<QueueActions onAction={mockOnAction} />);

    const callNextButton = screen.getByRole("button", {
      name: /Llamar Siguiente/,
    });
    fireEvent.click(callNextButton);

    expect(mockOnAction).toHaveBeenCalledWith("/callNext", "POST");
  });

  it("has proper styling classes", () => {
    render(<QueueActions onAction={mockOnAction} />);

    const getAllButton = screen.getByRole("button", {
      name: /Obtener Todas las Entradas/,
    });
    const getRankingButton = screen.getByRole("button", {
      name: /Obtener Ranking/,
    });
    const callNextButton = screen.getByRole("button", {
      name: /Llamar Siguiente/,
    });

    expect(getAllButton).toHaveClass("bg-gray-600");
    expect(getRankingButton).toHaveClass("bg-purple-600");
    expect(callNextButton).toHaveClass("bg-green-600");
  });
});
