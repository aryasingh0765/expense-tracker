import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddExpense() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        amount: "",
        category: "",
        description: "",
        date: ""
    });

    const submit = () => {
        fetch("http://localhost:8080/api/expenses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        }).then(() => navigate("/dashboard"));
    };

    return (
        <div className="card">
            <h2>Add Expense</h2>

            <input placeholder="Amount"
                   onChange={e => setForm({...form, amount: e.target.value})}
            />

            <input placeholder="Category"
                   onChange={e => setForm({...form, category: e.target.value})}
            />

            <input placeholder="Description"
                   onChange={e => setForm({...form, description: e.target.value})}
            />

            <input type="date"
                   onChange={e => setForm({...form, date: e.target.value})}
            />

            <button onClick={submit}>Save</button>
        </div>
    );
}

export default AddExpense;