// src/pages/Home.jsx
import { useEffect, useState } from "react";
import API from "../api";
import IssueCard from "../components/IssueCard";

const Home = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const res = await API.get("/issues");
        setIssues(res.data);
      } catch (err) {
        console.error("Error fetching issues:", err);
      }
    };
    fetchIssues();
  }, []);

  return (
    <div className="home">
      <h1>Nakuru East Constituency Community Issues</h1>
      <p>This Site is dedicated to bring to light matters affecting Nakuru East</p>
      <div className="issues-container">
        {issues.length > 0 ? (
          issues.map((issue) => <IssueCard key={issue._id} issue={issue} />)
        ) : (
          <p>No issues yet — be the first to report one!</p>
        )}
      </div>
    </div>
  );
};

export default Home;