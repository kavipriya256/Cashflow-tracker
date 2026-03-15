import {useState, useEffect} from "react";
import {useParams, useNavigate} from "react-router-dom";
import axios from "axios";
import { NavLink } from "react-router-dom";


function EditTrans() {

    const {tid} = useParams();
    const navigate=useNavigate();
    const [form, setForm] = useState({
        id: tid,
        amount: "",
        type: "",
        category: "",
        date: "",
        note:""
    });

    const userId = localStorage.getItem("userId");
    useEffect( () => {
        axios.get(`http://localhost:8080/fin/get/${tid}?userid=${userId}`)
        .then(res=>setForm(res.data))
        .catch(err=>console.log(err))
    },[]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const handleExit = (e) => {
        e.preventDefault();
        navigate("/layout/history");
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8080/fin/update/${tid}?userid=${userId}`,form)
        .then(()=>{
            alert("Updated!")
            navigate("/layout/history")
        })
        .catch(err=>console.log(err))
    }

  return (
    <div>
        <form className="form mx-5 my-3">
            <label htmlFor="amt" className="mt-3">Amount:</label><br/>
            <input type="number" id="amt" name="amount" value={form.amount} onChange={handleChange}></input><br/>

            <label className="mt-3">Type:</label><br/>
            <input type="radio" name="type" value="INCOME" id="t1" checked={form.type==="INCOME"} onChange={handleChange}></input><label htmlFor="t1">Income</label><br/>
            <input type="radio" name="type" value="EXPENSE" id="t2" checked={form.type==="EXPENSE"} onChange={handleChange}></input><label htmlFor="t2">Expense</label><br/>
            
            <label className="mt-3">Category:</label><br/>
            <select name="category" value={form.category} onChange={handleChange}>
                <option value="" disabled>Select</option>
                <option value="Others">Others</option>
                <option value="Salary">Salary</option>
                <option value="Asset">Asset</option>
                <option value="Shopping">Shopping</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Education & Works">Education & Works</option>
            </select><br/>

            <label className="mt-3">Date:</label><br/>
            <input type="date" name="date" value={form.date} onChange={handleChange}></input><br/>

            <label className="mt-3">Note:</label><br/>
            <textarea id="note" name="note" value={form.note} onChange={handleChange}/><br/>

            <button type="submit" onClick={handleSubmit} className=" mt-3 btn btn-outline-success">
              Update
            </button>
            
            <button type="submit" onClick={handleExit} className="ms-3 mt-3 btn btn-outline-danger">
              Cancel
            </button><br/>
            
        </form>
    </div>
  )
}

export default EditTrans
