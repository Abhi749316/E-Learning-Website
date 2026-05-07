import { useNavigate } from "react-router-dom";

export default function MoocResult({ score, total, exam, timeSpent }) {

  const navigate = useNavigate();

  const percentage = Math.round((score / total) * 100);

  const minutes = Math.floor(timeSpent / 60);
  const seconds = timeSpent % 60;

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>{exam} Test Result</h1>

        <div style={styles.scoreBox}>
          <h2>Score: {score} / {total}</h2>
          <h3>Percentage: {percentage}%</h3>
        </div>

        <div style={styles.time}>
          ⏱ Time Spent: {minutes}:{seconds < 10 ? "0" + seconds : seconds}
        </div>

        <div style={{
          ...styles.status,
          color: percentage >= 60 ? "green" : "red"
        }}>
          {percentage >= 60 ? "PASS ✅" : "TRY AGAIN ❌"}
        </div>

        <div style={styles.buttons}>
          <button onClick={() => navigate("/mooc")} style={styles.btn}>
            🔄 Restart Test
          </button>

          <button onClick={() => navigate("/")} style={styles.btn2}>
            🏠 Go Home
          </button>
        </div>

      </div>

    </div>
  );
}

/* ================= CSS ================= */

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6fb"
  },

  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "350px"
  },

  title: {
    marginBottom: "20px",
    color: "#0d47a1"
  },

  scoreBox: {
    marginBottom: "15px"
  },

  time: {
    marginBottom: "15px",
    fontWeight: "bold"
  },

  status: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "20px"
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px"
  },

  btn: {
    padding: "10px",
    border: "none",
    background: "#0d47a1",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  },

  btn2: {
    padding: "10px",
    border: "none",
    background: "#4caf50",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  }
};