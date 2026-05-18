export default function InterviewCard({ question, status }) {
  return (
    <div className="card">
      <h4>AI Interviewer</h4>
      <p>{question}</p>
      <span className="status">{status}</span>
    </div>
  );
}
