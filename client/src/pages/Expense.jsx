import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";

function Expense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");

  const [expenses, setExpenses] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    getExpenses();
    getTotalExpense();
  }, []);

  const getExpenses = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/expenses");
      const data = await res.json();

      if (data.success) {
        setExpenses(data.data);
      }
    } catch (err) {
      toast.error("Failed to load expenses");
    }
  };

  const getTotalExpense = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/expenses/total"
      );

      const data = await res.json();

      if (data.success) {
        setTotalExpense(data.totalExpenses);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const addExpense = async (e) => {
    e.preventDefault();

    if (!title || !amount) {
      return toast.error("Fill all fields");
    }

    try {
      const res = await fetch(
        "http://localhost:5000/api/expenses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            amount: Number(amount),
            category,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("Expense Added");

        setTitle("");
        setAmount("");
        setCategory("General");

        getExpenses();
        getTotalExpense();
      }
    } catch (err) {
      toast.error("Failed to add expense");
    }
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/expenses/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("Expense Deleted");

        getExpenses();
        getTotalExpense();
      }
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      <Sidebar />

      <div style={styles.main}>
        <h1>💸 Expense Management</h1>

        <div style={styles.totalCard}>
          <h2>Total Expenses</h2>
          <h1>{totalExpense} ৳</h1>
        </div>

        <form onSubmit={addExpense} style={styles.form}>
          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={styles.input}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.input}
          >
            <option>General</option>
            <option>Electric Bill</option>
            <option>Water Bill</option>
            <option>Cleaning</option>
            <option>Maintenance</option>
            <option>Imam Salary</option>
          </select>

          <button style={styles.button}>
            Add Expense
          </button>
        </form>

        <div style={styles.table}>
          {expenses.length === 0 ? (
            <p>No expenses found</p>
          ) : (
            expenses.map((expense) => (
              <div
                key={expense._id}
                style={styles.row}
              >
                <div>
                  <h3>{expense.title}</h3>
                  <p>{expense.category}</p>
                </div>

                <div>
                  <h3>{expense.amount} ৳</h3>

                  <button
                    onClick={() =>
                      deleteExpense(expense._id)
                    }
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Expense;

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#020617,#0f172a,#111827)",
    color: "white",
  },

  main: {
    flex: 1,
    padding: "30px",
  },

  totalCard: {
    background:
      "linear-gradient(135deg,#ef4444,#dc2626)",
    padding: "25px",
    borderRadius: "18px",
    marginBottom: "20px",
  },

  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "15px",
    marginBottom: "25px",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
  },

  button: {
    border: "none",
    background: "#22c55e",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
  },

  table: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};