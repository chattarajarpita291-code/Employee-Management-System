import { useState } from "react";
import Layout from "../components/Layout";
import "./Employees.css";

function Employees() {
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Arpita",
      department: "HR",
      salary: 35000,
    },
    {
      id: 2,
      name: "Rahul",
      department: "IT",
      salary: 45000,
    },
    {
      id: 3,
      name: "Priya",
      department: "Sales",
      salary: 30000,
    },
  ]);

  // Save / Update Employee
  function handleSave() {
    if (name === "" || department === "" || salary === "") {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      const updatedEmployees = employees.map((employee) => {
        if (employee.id === editId) {
          return {
            ...employee,
            name,
            department,
            salary,
          };
        }
        return employee;
      });

      setEmployees(updatedEmployees);
      setEditId(null);
    } else {
      const newEmployee = {
        id: employees.length + 1,
        name,
        department,
        salary,
      };

      setEmployees([...employees, newEmployee]);
    }

    setName("");
    setDepartment("");
    setSalary("");

    setShowForm(false);
  }

  // Edit Employee
  function handleEdit(employee) {
    setName(employee.name);
    setDepartment(employee.department);
    setSalary(employee.salary);

    setEditId(employee.id);

    setShowForm(true);
  }

  // Delete Employee
  function handleDelete(id) {
    const updatedEmployees = employees.filter(
      (employee) => employee.id !== id
    );

    setEmployees(updatedEmployees);
  }

  return (
    <Layout>
      <div className="employee-header">
        <h1>Employees</h1>

        <input
          type="text"
          placeholder="🔍 Search Employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="add-btn"
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            setName("");
            setDepartment("");
            setSalary("");
          }}
        >
          ➕ Add Employee
        </button>
      </div>

      {showForm && (
        <div className="employee-form">
          <h2>
            {editId ? "Update Employee" : "Add Employee"}
          </h2>

          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <input
            type="number"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />

          <button onClick={handleSave}>
            {editId ? "Update Employee" : "Save Employee"}
          </button>
        </div>
      )}

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees
            .filter((employee) =>
              employee.name
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>₹{employee.salary}</td>

                <td>
                  <button
                    onClick={() => handleEdit(employee)}
                    style={{
                      background: "orange",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      marginRight: "10px",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(employee.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default Employees;