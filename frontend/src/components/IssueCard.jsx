// src/components/IssueCard.jsx
const IssueCard = ({ issue }) => {
  return (
    <div className="issue-card">
      <h3>{issue.title}</h3>
      <p>{issue.description}</p>
      {issue.imageUrl && (
        <img src={issue.imageUrl} alt={issue.title} width="100%" />
      )}
      <p>Status: {issue.status}</p>
      <p>Votes: {issue.votes}</p>
      <small>By {issue.createdBy?.name || "Anonymous"}</small>
    </div>
  );
};

export default IssueCard;