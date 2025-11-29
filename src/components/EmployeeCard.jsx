import React from "react";

function EmployeeCard({ employee, onToggleStatus }) {
  console.log("Rendered:", employee.name); // to see performance benefit

  return (
    <div style={{ border: "1px solid #aaa", margin: 8, padding: 8 }}>
      <h3>{employee.name}</h3>
      <p>Department: {employee.department}</p>

      <button onClick={() => onToggleStatus(employee.id)}>
        {employee.active ? "Deactivate" : "Activate"}
      </button>
    </div>
  );
}

// 🧠 REAL REASON:
// EmployeeCard should ONLY re-render if its own data changes,
// not when user types in search box or filters change.
export default React.memo(EmployeeCard);
