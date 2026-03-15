import { NavLink } from "react-router-dom";

function Dashboard() {
  return (
  <div className="p-3 bg-black">
    <ul className="nav nav-tabs ">
      <li className="nav-item">
        <NavLink className="nav-link ns" to="/layout" end>Profile</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link ns" to="/layout/history">Transaction History</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link ns" to="/layout/analysis">Analysis</NavLink>
      </li>
  </ul>
  </div>
  )
}

export default Dashboard
