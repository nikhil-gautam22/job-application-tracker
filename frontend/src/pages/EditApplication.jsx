import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    location: "",
    jobType: "",
    appliedDate: "",
    salary: "",
    status: "Saved",
    jobUrl: "",
    notes: "",
  });

  useEffect(() => {
    const getApplication = async () => {
      try {
        const res = await API.get(`/${id}`);

        setForm({
          companyName: res.data.companyName || "",
          jobTitle: res.data.jobTitle || "",
          location: res.data.location || "",
          jobType: res.data.jobType || "",
          appliedDate: res.data.appliedDate
            ? res.data.appliedDate.slice(0, 10)
            : "",
          salary: res.data.salary || "",
          status: res.data.status || "Saved",
          jobUrl: res.data.jobUrl || "",
          notes: res.data.notes || "",
        });
      } catch (error) {
        console.error(
          "Failed to get application:",
          error.response?.data || error.message
        );
      }
    };

    getApplication();
  }, [id]);

  const change = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const update = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/${id}`, form);

      navigate(`/applications/${id}`);
    } catch (error) {
      console.error(
        "Failed to update application:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="form-page">

      <h2>Edit Application</h2>

      <form
        className="form"
        onSubmit={update}
      >

        <input
          name="companyName"
          placeholder="Company Name"
          value={form.companyName}
          onChange={change}
          required
        />

        <input
          name="jobTitle"
          placeholder="Job Title"
          value={form.jobTitle}
          onChange={change}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={change}
        />

        <select
          name="jobType"
          value={form.jobType}
          onChange={change}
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
          onChange={change}
          required
        />

        <input
          name="salary"
          placeholder="Salary"
          value={form.salary}
          onChange={change}
        />

        <select
          name="status"
          value={form.status}
          onChange={change}
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Screening">Screening</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>

        <input
          type="url"
          name="jobUrl"
          placeholder="Job URL"
          value={form.jobUrl}
          onChange={change}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={change}
        />

        <button
          className="btn"
          type="submit"
        >
          Update
        </button>

      </form>
    </div>
  );
}

export default EditApplication;

