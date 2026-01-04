import { useEffect, useState } from "react";
import axios from "axios";
import EmployeeForm from "./EmployeeForm";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/employees")
      .then(res => setEmployees(res.data));
  }, []);

  const addEmployee = (emp) => {
    setEmployees([...employees, emp]);
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    setEmployees(employees.filter(emp => emp._id !== id));
  };

  return (
    <div>
      <EmployeeForm onAdd={addEmployee} />

      {employees.map(emp => (
        <div key={emp._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{emp.name}</h3>
          <p>Role: {emp.role}</p>
          <p>Salary: ₹{emp.salary}</p>
          <button onClick={() => deleteEmployee(emp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;

