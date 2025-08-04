# Sistema de Gestión de Colas - Frontend

Un frontend moderno en React/Next.js para el Sistema de Gestión de Colas, diseñado para trabajar con la API del backend y demostrar prácticas de testing con Jest.

## Características

- **UI Moderna**: Construida con Next.js 15, TypeScript y Tailwind CSS
- **Gestión de Colas**: Agregar, ver y gestionar entradas de cola
- **Actualizaciones en Tiempo Real**: Interfaz interactiva con estados de carga y notificaciones
- **Testing Completo**: Suite completa de tests Jest con React Testing Library
- **Seguridad de Tipos**: Soporte completo de TypeScript con interfaces apropiadas

## Prerrequisitos

- Node.js 18+
- npm o yarn
- Servidor backend ejecutándose en `http://localhost:3000`

## Instalación

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

3. Abrir [http://localhost:3001](http://localhost:3001) en tu navegador

## Testing

Este proyecto incluye tests completos de Jest para todos los componentes y utilidades.

### Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con reporte de cobertura
npm run test:coverage
```

### Test Structure

- **Component Tests**: Located in `src/components/__tests__/`

  - `QueueForm.test.tsx` - Tests form validation and submission
  - `QueueActions.test.tsx` - Tests action button interactions
  - `QueueResults.test.tsx` - Tests data display and loading states

- **Utility Tests**: Located in `src/utils/__tests__/`
  - `queueUtils.test.ts` - Tests helper functions for data formatting

### Test Coverage

The project aims for 80% test coverage across:

- Branches
- Functions
- Lines
- Statements

## API Integration

The frontend connects to the backend API endpoints:

- `POST /queueEntry` - Add new queue entry
- `GET /queueEntry` - Get all queue entries
- `GET /queueEntry/ranking` - Get sorted queue ranking
- `POST /queueEntry/callNext` - Call next person in queue

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── QueueForm.tsx      # Add entry form
│   ├── QueueActions.tsx   # Action buttons
│   ├── QueueResults.tsx   # Results display
│   └── __tests__/         # Component tests
├── types/                 # TypeScript interfaces
│   └── queue.ts           # Queue-related types
└── utils/                 # Utility functions
    └── __tests__/         # Utility tests
```

## Development

### Adding New Tests

1. Create test files in the appropriate `__tests__` directory
2. Follow the existing naming convention: `ComponentName.test.tsx`
3. Use React Testing Library for component tests
4. Use Jest for utility function tests

### Example Test

```typescript
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MyComponent from "../MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });
});
```

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Jest** - Testing framework
- **React Testing Library** - Component testing
- **ESLint** - Code linting

## Contributing

1. Write tests for new features
2. Ensure all tests pass
3. Maintain 80% test coverage
4. Follow TypeScript best practices

## License

This project is part of a POC for demonstrating Jest testing practices.
