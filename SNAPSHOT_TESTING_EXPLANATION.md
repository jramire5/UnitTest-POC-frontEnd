# Jest Snapshot Testing Explained

## What is Snapshot Testing?

Snapshot testing is a Jest feature that automatically captures the rendered output of your components and saves it as a reference file. On subsequent test runs, Jest compares the current output against the saved snapshot to detect unexpected changes.

## How It Works

1. **First Run**: Jest renders your component and saves the output as a snapshot file (`.snap`)
2. **Subsequent Runs**: Jest renders the component again and compares it to the saved snapshot
3. **Changes Detected**: If the output differs, the test fails and shows you exactly what changed

## Example: Our Page Component Test

```typescript
it("should match snapshot", () => {
  const { container } = render(<Home />);
  expect(container).toMatchSnapshot();
});
```

## What Gets Snapshot

The snapshot captures the entire DOM structure of your component, including:

- HTML elements and their attributes
- CSS classes
- Text content
- Component hierarchy

## Running the Test

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Snapshot File Location

After running the test, Jest creates a `__snapshots__` folder:

```
src/app/__tests__/__snapshots__/page.test.tsx.snap
```

## What Happens When You Change the Component?

1. **Run the test**: `npm test`
2. **Test fails**: Jest shows you the differences
3. **Review changes**: Decide if they're intentional
4. **Update snapshot**: Press `u` in watch mode or run with `--updateSnapshot` flag

## Updating Snapshots

```bash
# Update all snapshots
npm test -- --updateSnapshot

# Update specific test snapshots
npm test -- --updateSnapshot --testNamePattern="should match snapshot"
```

## Best Practices

1. **Mock Child Components**: Keep snapshots focused on the component under test
2. **Review Snapshot Changes**: Always review what changed before updating
3. **Keep Snapshots Small**: Avoid testing entire pages with complex state
4. **Use Descriptive Test Names**: Make it clear what the snapshot represents

## Why Use Snapshots?

✅ **Pros:**

- Catches unexpected UI changes
- Easy to implement
- Great for regression testing
- Documents component output

❌ **Cons:**

- Can be fragile to intentional changes
- May not catch logical bugs
- Snapshots can become large and hard to review

## Alternative Testing Approaches

- **Unit Tests**: Test individual functions and logic
- **Integration Tests**: Test component interactions
- **Visual Regression Tests**: Compare actual rendered images

## Example Snapshot Output

When you run the test, Jest creates a snapshot file that looks like:

```html
// Jest Snapshot v1, https://goo.gl/fbAQLP exports[`Home Page should match
snapshot 1`] = `
<div>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-8">
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          <span class="text-blue-600">📋</span> Sistema de Gestión de Colas
        </h1>
        <p class="text-gray-600">
          Gestiona tus entradas de cola de manera eficiente
        </p>
      </header>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="space-y-6">
          <div data-testid="queue-form">Queue Form Component</div>
          <div data-testid="queue-actions">Queue Actions Component</div>
        </div>
        <div>
          <div data-testid="queue-results">Queue Results Component</div>
        </div>
      </div>
    </div>
  </div>
</div>
`;
```

## When to Use Snapshots

- **Component Structure**: Testing that components render the expected HTML structure
- **Regression Testing**: Ensuring UI doesn't change unexpectedly
- **Documentation**: Snapshots serve as living documentation of component output
- **Refactoring**: When refactoring components, snapshots help ensure behavior remains the same

## When NOT to Use Snapshots

- **Frequently Changing UI**: Components that change often will require constant snapshot updates
- **Complex State Logic**: Better to test with specific assertions
- **External Dependencies**: Components that depend on external APIs or data
- **Large Components**: Very large components create unwieldy snapshots
