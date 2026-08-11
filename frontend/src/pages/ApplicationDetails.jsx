import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function ApplicationDetails() {
  const { id } = useParams();

  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getApplication = async () => {
      try {
        const res = await API.get(`/${id}`);

        setApp(res.data);
      } catch (error) {
        console.error(
          "Failed to get application:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    getApplication();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!app) {
    return <p>Application not found.</p>;
  }

  return (
    <div className="details">

      <h2>{app.jobTitle}</h2>

      <h3>{app.companyName}</h3>

      <div className="details-card">

        <p>
          <b>Location:</b> {app.location || "-"}
        </p>

        <p>
          <b>Type:</b> {app.jobType || "-"}
        </p>

        <p>
          <b>Date:</b>{" "}
          {app.appliedDate
            ? new Date(app.appliedDate).toLocaleDateString()
            : "-"}
        </p>

        <p>
          <b>Salary:</b> {app.salary || "-"}
        </p>

        <p>
          <b>Status:</b> {app.status || "-"}
        </p>

        <p>
          <b>Notes:</b> {app.notes || "-"}
        </p>

        {app.jobUrl && (
          <p>
            <b>Job URL:</b>{" "}

            <a
              href={app.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Job
            </a>
          </p>
        )}

        <Link
          to={`/applications/edit/${id}`}
          className="btn"
        >
          Edit
        </Link>

        {" "}

        <Link
          to="/applications"
          className="back"
        >
          Back
        </Link>

      </div>
    </div>
  );
}

export default ApplicationDetails;

