import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddApplication() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    location: "",
    jobType: "",
    appliedDate: "",
    salary: "",
    status: "Saved",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/", form);

      navigate("/applications");
    } catch (error) {
      console.error(
        "Failed to add application:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="form-page">
      <h1>Add Application</h1>

      <form onSubmit={submit} className="form">

        <input
          name="companyName"
          placeholder="Company Name"
          value={form.companyName}
          onChange={handleChange}
          required
        />

        <input
          name="jobTitle"
          placeholder="Job Title"
          value={form.jobTitle}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />

        <select
          name="jobType"
          value={form.jobType}
          onChange={handleChange}
        >
          <option value="">Job Type</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
          <option value="Freelance">Freelance</option>
        </select>

        <input
          type="date"
          name="appliedDate"
          value={form.appliedDate}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Screening">Screening</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <button className="btn" type="submit">
          Add Application
        </button>

      </form>
    </div>
  );
}

export default AddApplication;

