import React, { useCallback, useState } from "react";
import EmployeeCard from "./EmployeeCard";

const employeesData = [
  { id: 1, name: "Raj Patel", department: "IT", active: false },
  { id: 2, name: "Neha Shah", department: "HR", active: false },
  { id: 3, name: "Vikas Singh", department: "Sales", active: false },
  // imagine 1000+ more rows
];

export default function EmployeeList() {
  const [employees, setEmployees] = useState(employeesData);
  const [search, setSearch] = useState("");

  // 🧠 REAL WORLD REASON:
  // Without useCallback → handleStatusChange changes on every keystroke → 
  // → Every EmployeeCard re-renders → dashboard laggy.
  const handleStatusChange = useCallback((id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, active: !emp.active } : emp
      )
    );
  }, []);

  const filteredEmployees = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>HR Employee Dashboard</h1>

      <input
        type="text"
        placeholder="Search employee…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredEmployees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          employee={emp}
          onToggleStatus={handleStatusChange}
        />
      ))}
    </div>
  );
}
                                                                     