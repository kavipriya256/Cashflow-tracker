import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {useState} from "react";
import axios from "axios";

function AddTrans() {

    const navigate=useNavigate();
    const [form, setForm] = useState({
        amount: "",
        type: "",
        category: "Others",
        date: "",
        note:""
    });
    const userId = localStorage.getItem("userId");

    const handleSubmit = (e) => {
      e.preventDefault();
        axios.post(`http://localhost:8080/fin/add?userid=${userId}`,form)
        .then((data)=>{
          console.log(data);
          alert("Added!")
          navigate("/layout/history");
        })
        .catch(err=>{
          alert("Amount must be positive!")
          console.log(err);
        })
    }

    const handleExit = (e) =>{
      e.preventDefault();
      navigate("/layout/history");
    }

    const handleChange = (e) =>{
      setForm({...form, 
        [e.target.name]: e.target.value
      });
    }

  return (
    <div>
        <form className="form mx-5 my-3">
            <label htmlFor="amt" className="mt-3">Amount:</label><br/>
            <input className="dark-ip" id="amt" type="number" name="amount" placeholder='Enter amount' onChange={handleChange}/><br/>
            
            <label className="mt-3">Type:</label><br/>
            <input className="dark-ip" id="t1" type="radio" name="type" value="INCOME" onChange={handleChange}/><label htmlFor="t1">Income</label><br/>
            <input className="dark-ip" type="radio" id="t2" name="type" value="EXPENSE" onChange={handleChange}/><label htmlFor="t2">Expense</label><br/>

            <label className="mt-3">Category:</label><br/>
            <select className="dark-ip" name="category" value={form.category} onChange={handleChange}>
            <option value="Others">Others</option>
            <option value="Salary">Salary</option>
            <option value="Asset">Asset</option>
            <option value="Shopping">Shopping</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Education & Works">Education & Works</option>
        </select><br/>

            <label className="mt-3">Date:</label><br/>
            <input className="dark-ip" type="date" name="date" placeholder='Date' onChange={handleChange}/><br/>

            <label className="mt-3" htmlFor="note">Note:</label><br/>
            <textarea className="dark-ip" id="note" name="note" placeholder='Enter note' onChange={handleChange}></textarea><br/>

            <button type="submit" onClick={handleSubmit}className=" mt-3 btn btn-outline-success">
              Add
            </button>
            
            <button type="submit" onClick={handleExit} className="ms-3 mt-3 btn btn-outline-danger">
              Cancel
            </button><br/>
        </form>
    </div>
  )
}

export default AddTrans
