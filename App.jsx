import React, { useState } from "react";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [filterSubject, setFilterSubject] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    dueDate: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addAssignment = () => {
    if (
      !formData.title ||
      !formData.subject ||
      !formData.dueDate
    ) {
      alert("Please fill all fields");
      return;
    }

    let finalStatus = formData.status;

    const today = new Date().toISOString().split("T")[0];

    if (
      formData.status === "Pending" &&
      formData.dueDate < today
    ) {
      finalStatus = "Late";
    }

    const newAssignment = {
      id: Date.now(),
      ...formData,
      status: finalStatus,
    };

    setAssignments([...assignments, newAssignment]);

    setFormData({
      title: "",
      subject: "",
      dueDate: "",
      status: "Pending",
    });
  };

  const deleteAssignment = (id) => {
    setAssignments(
      assignments.filter((item) => item.id !== id)
    );
  };

  const filteredAssignments = assignments.filter((item) =>
    item.subject
      .toLowerCase()
      .includes(filterSubject.toLowerCase())
  );

  const total = assignments.length;
  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;
  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;
  const late = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        College Assignment Submission Tracker
      </h1>

      {/* Dashboard */}
      <div style={styles.dashboard}>
        <div style={styles.card}>
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div
          style={{
            ...styles.card,
            backgroundColor: "#d4edda",
          }}
        >
          <h3>Submitted</h3>
          <p>{submitted}</p>
        </div>

        <div
          style={{
            ...styles.card,
            backgroundColor: "#fff3cd",
          }}
        >
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>

        <div
          style={{
            ...styles.card,
            backgroundColor: "#f8d7da",
          }}
        >
          <h3>Late</h3>
          <p>{late}</p>
        </div>
      </div>

      {/* Form */}
      <div style={styles.form}>
        <h2>Add Assignment</h2>

        <input
          type="text"
          name="title"
          placeholder="Assignment Title"
          value={formData.title}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          style={styles.input}
        >
          <option>Pending</option>
          <option>Submitted</option>
          <option>Late</option>
        </select>

        <button
          onClick={addAssignment}
          style={styles.button}
        >
          Add Assignment
        </button>
      </div>

      {/* Filter */}
      <div style={styles.form}>
        <h2>Filter By Subject</h2>

        <input
          type="text"
          placeholder="Search Subject"
          value={filterSubject}
          onChange={(e) =>
            setFilterSubject(e.target.value)
          }
          style={styles.input}
        />
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.subject}</td>
                <td>{item.dueDate}</td>
                <td>{item.status}</td>
                <td>
                  <button
                    style={styles.deleteBtn}
                    onClick={() =>
                      deleteAssignment(item.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">
                No Assignments Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f4f6f9",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    color: "#333",
  },

  dashboard: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  card: {
    flex: "1",
    minWidth: "150px",
    background: "#ffffff",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
  },

  form: {
    background: "#fff",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },

  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },

  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse",
    background: "#fff",
  },
};

export default App;