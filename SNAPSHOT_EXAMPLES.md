# Snapshot Testing Examples

## Example 1: Basic Snapshot Test

```typescript
it("should match snapshot", () => {
  const { container } = render(<Home />);
  expect(container).toMatchSnapshot();
});
```

## Example 2: Testing Specific Elements

```typescript
it("should render the main heading", () => {
  const { getByText } = render(<Home />);
  expect(getByText("Sistema de Gestión de Colas")).toBeInTheDocument();
});
```

## Example 3: Testing Component Structure

```typescript
it("should render all child components", () => {
  const { getByTestId } = render(<Home />);
  expect(getByTestId("queue-form")).toBeInTheDocument();
  expect(getByTestId("queue-actions")).toBeInTheDocument();
  expect(getByTestId("queue-results")).toBeInTheDocument();
});
```

## Example 4: Testing Different States

```typescript
it("should show loading state", () => {
  const { getByText } = render(<Home />);
  // Trigger loading state
  fireEvent.click(getByText("Load Data"));
  expect(getByText("Loading...")).toBeInTheDocument();
});
```

## Example 5: Testing Error States

```typescript
it("should show error message", () => {
  const { getByText } = render(<Home />);
  // Mock API error
  global.fetch.mockRejectedValueOnce(new Error("API Error"));
  fireEvent.click(getByText("Load Data"));
  expect(getByText("Error al conectar con el servidor")).toBeInTheDocument();
});
```

## Example 6: Testing with Props

```typescript
it("should render with different props", () => {
  const { rerender, getByText } = render(<Home />);

  // Test initial state
  expect(
    getByText("Gestiona tus entradas de cola de manera eficiente")
  ).toBeInTheDocument();

  // Test with different props (if component accepted props)
  // rerender(<Home customMessage="Custom message" />);
  // expect(getByText('Custom message')).toBeInTheDocument();
});
```

## Example 7: Testing CSS Classes

```typescript
it("should apply correct CSS classes", () => {
  const { container } = render(<Home />);
  const header = container.querySelector("header");

  expect(header).toHaveClass("text-center", "mb-8");
});
```

## Example 8: Testing Accessibility

```typescript
it("should have proper accessibility attributes", () => {
  const { getByRole } = render(<Home />);

  const heading = getByRole("heading", { level: 1 });
  expect(heading).toBeInTheDocument();
  expect(heading).toHaveTextContent("Sistema de Gestión de Colas");
});
```

## Example 9: Testing Event Handlers

```typescript
it("should call API when form is submitted", async () => {
  const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;
  mockFetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: [], message: "Success" }),
  } as Response);

  const { getByTestId } = render(<Home />);
  const form = getByTestId("queue-form");

  // Simulate form submission
  fireEvent.submit(form);

  expect(mockFetch).toHaveBeenCalledWith(
    "http://localhost:3000/queueEntry/some-endpoint",
    expect.any(Object)
  );
});
```

## Example 10: Testing Component Integration

```typescript
it("should integrate all components correctly", () => {
  const { container } = render(<Home />);

  // Check layout structure
  const grid = container.querySelector(".grid");
  expect(grid).toHaveClass("grid-cols-1", "lg:grid-cols-2", "gap-8");

  // Check left column
  const leftColumn = grid?.children[0];
  expect(leftColumn).toHaveClass("space-y-6");

  // Check right column
  const rightColumn = grid?.children[1];
  expect(rightColumn).toBeInTheDocument();
});
```

## Running Examples

```bash
# Run all tests
npm test

# Run specific test file
npm test -- --testPathPattern="page.test.tsx"

# Run tests in watch mode
npm run test:watch

# Update snapshots
npm test -- --updateSnapshot

# Run with coverage
npm run test:coverage
```

## Common Snapshot Testing Patterns

### 1. Mock External Dependencies

```typescript
jest.mock("@/components/QueueForm", () => {
  return function MockQueueForm() {
    return <div data-testid="queue-form">Queue Form Component</div>;
  };
});
```

### 2. Test Different Component States

```typescript
it("should render loading state", () => {
  const { getByText } = render(<Home />);
  // Set loading state
  // expect(getByText('Loading...')).toBeInTheDocument();
});
```

### 3. Test Component Props

```typescript
it("should render with different props", () => {
  const { rerender, getByText } = render(<Home />);
  // Test initial render

  // Test with different props
  // rerender(<Home customProp="value" />);
  // expect(getByText('value')).toBeInTheDocument();
});
```

### 4. Test User Interactions

```typescript
it("should handle user interactions", () => {
  const { getByText } = render(<Home />);

  // Simulate user action
  fireEvent.click(getByText("Some Button"));

  // Verify expected behavior
  expect(getByText("Expected Result")).toBeInTheDocument();
});
```

## Best Practices Summary

1. **Mock Child Components**: Keep snapshots focused
2. **Test Specific Behavior**: Use assertions for logic, snapshots for structure
3. **Review Changes**: Always review snapshot diffs
4. **Keep Snapshots Small**: Avoid testing entire pages
5. **Use Descriptive Names**: Make test intentions clear
6. **Test Different States**: Cover loading, error, and success states
7. **Mock External APIs**: Avoid testing external dependencies
8. **Test Accessibility**: Ensure components are accessible
9. **Test User Interactions**: Verify component behavior
10. **Maintain Snapshots**: Update when changes are intentional
