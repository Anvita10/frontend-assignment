import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: false },
];

const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

describe("DataTable", () => {
  test("renders rows", () => {
    render(<DataTable<User> data={users} columns={columns} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  test("shows empty state", () => {
    render(<DataTable<User> data={[]} columns={columns} />);
    expect(screen.getByText(/No data available/i)).toBeInTheDocument();
  });

  test("calls onRowSelect when checkbox clicked", () => {
    const onRowSelect = jest.fn();
    render(<DataTable<User> data={users} columns={columns} selectable onRowSelect={onRowSelect} />);
    const checkbox = screen.getAllByRole("checkbox")[0];
    fireEvent.click(checkbox);
    expect(onRowSelect).toHaveBeenCalledWith([users[0]]);
  });

  test("sorts data when clicking header", () => {
  render(<DataTable<User> data={users} columns={columns} />);

  // More flexible matcher (ignores the "↕️")
  const header = screen.getByText(/Name/);

  fireEvent.click(header); // ascending
  expect(screen.getAllByRole("cell")[0]).toHaveTextContent("Alice");

  fireEvent.click(header); // descending
  expect(screen.getAllByRole("cell")[0]).toHaveTextContent("Bob");
});

});
