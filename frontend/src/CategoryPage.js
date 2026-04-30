import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function CategoryPage() {
  const { name } = useParams();
  const [expenses, setExpenses] = useState([]);

  const fetchData = () => {
    fetch("http://localhost:8080/api/expenses")
        .then(res => res.json())
        .then(data =>
            setExpenses(
                data.filter(
                    e => (e.category || "Other") === name
                )
            )
        );
  };

  useEffect(fetchData, [name]);

  const deleteItem = (id) => {
    fetch(`http://localhost:8080/api/expenses/${id}`, {
      method: "DELETE"
    }).then(fetchData);
  };

  return (
      <div>
        <h1>📂 {name}</h1>

        {expenses.map(e => (
            <div key={e.id} className="card">
              <p>₹{e.amount}</p>
              <p>{e.description}</p>

              <button onClick={() => deleteItem(e.id)}>
                Delete
              </button>
            </div>
        ))}
      </div>
  );
}

export default CategoryPage;