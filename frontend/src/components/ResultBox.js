import "../index.css";

const ResultBox = ({ title, content }) => {
  return (
    <div className="result-box">
      <div className="result-title">{title}</div>
      <div>{content}</div>
    </div>
  );
};

export default ResultBox;
