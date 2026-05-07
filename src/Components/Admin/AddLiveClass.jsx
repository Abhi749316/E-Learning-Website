import { useEffect, useState } from "react";

export default function AddLiveClasses() {

  const [type,setType] = useState("live");
  const [live, setLive] = useState([]);
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [platform, setPlatform] = useState("youtube");
  const [editId, setEditId] = useState(null);

  const fetchData = () => {
    fetch("http://localhost:3000/api/live")
      .then(res => res.json())
      .then(data => setLive(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= ADD / UPDATE ================= */

  const handleSubmit = () => {

    const url = editId
      ? `http://localhost:3000/api/live/${editId}`
      : "http://localhost:3000/api/live/add";

    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, link, platform })
    })
      .then(() => {
        setTitle("");
        setLink("");
        setPlatform("youtube");
        setEditId(null);
        fetchData();
      });
  };

  /* ================= DELETE ================= */

  const deleteLive = (id) => {
    if (window.confirm("Delete this class?")) {
      fetch(`http://localhost:3000/api/live/${id}`, {
        method: "DELETE"
      }).then(() => fetchData());
    }
  };

  /* ================= EDIT ================= */

  const editLive = (item) => {
    setTitle(item.title);
    setLink(item.link);
    setPlatform(item.platform);
    setEditId(item._id);
  };

  return (
    <div className="container mt-5">

      {/* ===== TITLE ===== */}
      <h2 className="text-center mb-4 fw-bold">📺 Manage Live Classes</h2>

      {/* ===== FORM CARD ===== */}
      <div className="card shadow p-4 mb-5">
        <h5 className="mb-3">{editId ? "✏️ Edit Live Class" : "➕ Add Live Class"}</h5>

        <div className="row g-3">

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Class Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="YouTube / Meet / Zoom Link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <select
value={type}
onChange={(e)=>setType(e.target.value)}
>

<option value="live">Live Class</option>
<option value="recorded">Recorded Class</option>

</select>
          </div>

          <div className="col-md-2 d-grid">
            <button
              className={`btn ${editId ? "btn-warning" : "btn-primary"}`}
              onClick={handleSubmit}
            >
              {editId ? "Update" : "Add"}
            </button>
          </div>

        </div>
      </div>

      {/* ===== LIST ===== */}
      <div className="card shadow p-4">
        <h5 className="mb-3">📚 All Live Classes</h5>

        {live.length === 0 ? (
          <p>No live classes added yet</p>
        ) : (
          live.map(item => (
            <div
              key={item._id}
              className="d-flex justify-content-between align-items-center border p-3 mb-2 rounded"
            >

              <div>
                <b>{item.title}</b>
                <br />
                <small className="text-muted">{item.platform}</small>
              </div>

              <div className="d-flex gap-2">

                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => editLive(item)}
                >
                  ✏️ Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteLive(item._id)}
                >
                  ❌ Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}