import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Transhistory() {

  const navigate = useNavigate();
  const [trans, setTrans] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const userId = localStorage.getItem("userId");

  const handleDelete = async (id) => {
    axios.delete(`http://localhost:8080/fin/del/${id}?userid=${userId}`)
      .then(() => {
        setTrans(prev => prev.filter(t => t.id !== id));
        setFiltered(prev => prev.filter(t => t.id !== id));
        alert("Deleted!");
      })
      .catch(err => console.log(err))
  }

  const handleEdit = (id) => {
    navigate(`/layout/edit/${id}?userid=${userId}`)
  }

  useEffect(() => {
    fetch(`http://localhost:8080/fin/getall?userid=${userId}`)
      .then(data => data.json())
      .then(data => {
        setTrans(data);
        setFiltered(data);
      })
      .catch(err => console.log(err))
  }, []);

  // Apply Filters
  useEffect(() => {

  let data = [...trans];

  if (typeFilter !== "") {
    data = data.filter(t => t.type === typeFilter);
  }

  if (categoryFilter !== "") {
    data = data.filter(t => t.category === categoryFilter);
  }

  if (startDate !== "") {
    data = data.filter(t => new Date(t.date) >= new Date(startDate));
  }

  if (endDate !== "") {
    data = data.filter(t => new Date(t.date) <= new Date(endDate));
  }

  setFiltered(data);

}, [typeFilter, categoryFilter, startDate, endDate, trans]);

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">

  <NavLink to="/layout/add" className="addbtn">
    <i className="bi bi-plus-square-fill"></i>
  </NavLink>

  <select
    className="form-select filter-select"
    onChange={(e) => setTypeFilter(e.target.value)}
  >
    <option value="">All Types</option>
    <option value="INCOME">Income</option>
    <option value="EXPENSE">Expense</option>
  </select>

  <select
    className="form-select filter-select"
    onChange={(e) => setCategoryFilter(e.target.value)}
  >
    <option value="">All Categories</option>
    <option value="Salary">Salary</option>
    <option value="Shopping">Shopping</option>
    <option value="Food">Food</option>
    <option value="Transport">Transport</option>
    <option value="Others">Others</option>
  </select>

  <input
    type="date"
    className="form-control filter-select"
    onChange={(e) => setStartDate(e.target.value)}
  />

  <input
    type="date"
    className="form-control filter-select"
    onChange={(e) => setEndDate(e.target.value)}
  />

</div>

      {filtered.length === 0 ? (
        <h3 className="text-center my-5">No Transactions Found!</h3>
      ) : (
        <div className="d-flex justify-content-center">
        <table className="table mt-3">
          <tbody>
            {filtered.map((t) => (    
              <tr key={t.id}>
                <td>{t.amount}</td>
                <td>{t.type}</td>
                <td>{t.category}</td>
                <td className="date-cell">{t.date}</td>
                <td>{t.note}</td>

                <td>
                  <button
                    className="btn btn-outline-info"
                    onClick={() => handleEdit(t.id)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    className="btn btn-outline-danger"
                    onClick={() => handleDelete(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
      )}

    </div>
  )
}

export default Transhistory