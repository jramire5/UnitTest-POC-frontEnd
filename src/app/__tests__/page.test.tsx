import { render } from "@testing-library/react";
import Home from "../page";

// Mock the child components to simplify the snapshot
jest.mock("@/components/QueueForm", () => {
  return function MockQueueForm() {
    return <div data-testid="queue-form">Queue Form Component</div>;
  };
});

jest.mock("@/components/QueueActions", () => {
  return function MockQueueActions() {
    return <div data-testid="queue-actions">Queue Actions Component</div>;
  };
});

jest.mock("@/components/QueueResults", () => {
  return function MockQueueResults() {
    return <div data-testid="queue-results">Queue Results Component</div>;
  };
});

describe("Home Page", () => {
  it("should match snapshot", () => {
    // Render the component
    const { container } = render(<Home />);

    // Create a snapshot - this will be saved on first run
    // On subsequent runs, Jest will compare against this snapshot
    expect(container).toMatchSnapshot();
  });
});
