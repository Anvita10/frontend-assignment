import { useState } from "react";
import { DataTable } from "./components/DataTable/DataTable";
import type { Column } from "./components/DataTable/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", age: 25 },
  { id: 2, name: "Bob", email: "bob@example.com", age: 30 },
  { id: 3, name: "Charlie", email: "charlie@example.com", age: 22 },
];

function App() {
  const [selected, setSelected] = useState<User[]>([]);

  return (
    <div className="p-8 space-y-6 max-w-3xl mx-auto dark:bg-gray-900 min-h-screen">
      <DataTable<User>
        data={users}
        columns={columns}
        selectable
        onRowSelect={setSelected}
      />

      {selected.length > 0 && (
        <div className="mt-4 p-4 bg-blue-100 dark:bg-blue-800 rounded-lg">
          <p className="text-blue-700 dark:text-blue-200">
            Selected Rows: {selected.map((s) => s.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;


