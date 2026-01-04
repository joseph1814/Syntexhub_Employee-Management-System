import { useState } from "react";
import axios from "axios";

function EmployeeForm({ onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !role || !salary) {
      alert("All fields are required");
      return;
    }

    const res = await axios.post("http://localhost:5000/api/employees", {
      name,
      role,
      salary
    });

    onAdd(res.data);
    setName("");
    setRole("");
    setSalary("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={e => setRole(e.target.value)}
      />
      <input
        type="number"
        placeholder="Salary"
        value={salary}
        onChange={e => setSalary(e.target.value)}
      />
      <button>Add Employee</button>
    </form>
  );
}

export default EmployeeForm;
