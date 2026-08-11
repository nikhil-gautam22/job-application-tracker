import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Application() {
  const [app, setApp] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const getApplications = async () => {
      try {
        const res = await API.get("/");

        setApp(res.data);
      } catch (error) {
        console.error(
          "Failed to fetch applications:",
          error.response?.data || error.message
        );
      }
    };

    getApplications();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this application?")) {
      return;
    }

    try {
      await API.delete(`/${id}`);

      setApp((prevApp) =>
        prevApp.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error(
        "Failed to delete application:",
        error.response?.data || error.message
      );
    }
  };

  const filtered = app.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.companyName
        ?.toLowerCase()
        .includes(searchText) ||
      item.jobTitle
        ?.toLowerCase()
        .includes(searchText);

    const matchesStatus =
      !status || item.status === status;

    const matchesType =
      !type || item.jobType === type;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesType
    );
  });

  return (
    <div className="page-container">

      <div className="dashboard-header">
        <h1>Applications</h1>

        <Link to="/add" className="btn">
          + Add
        </Link>
      </div>

      <div className="filter-box">

        <input
          type="text"
          placeholder="Search Company or Job"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Screening">Screening</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Type</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
          <option value="Freelance">Freelance</option>
        </select>

      </div>

      {filtered.length === 0 ? (
        <p>No Applications Found.</p>
      ) : (
        <table className="applications-table">

          <thead>
            <tr>
              <th>Company</th>
              <th>Job</th>
              <th>Status</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr key={item._id}>

                <td>{item.companyName}</td>

                <td>{item.jobTitle}</td>

                <td>{item.status}</td>

                <td>{item.jobType || "-"}</td>

                <td>

                  <Link
                    to={`/applications/${item._id}`}
                  >
                    View
                  </Link>

                  {" | "}

                  <Link
                    to={`/applications/edit/${item._id}`}
                  >
                    Edit
                  </Link>

                  {" | "}

                  <button
                    onClick={() => remove(item._id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

export default Application;

