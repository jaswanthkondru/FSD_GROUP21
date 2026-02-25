import React, { useState, useEffect } from "react";

import {
  getBooks,
  saveBooks,
  getRequests,
  saveRequests,
  getFeedbacks,
  getUsers,
  logoutUser
} from "../utils/storage";

import DarkMode from "./DarkMode";

function AdminDashboard({ setUser, dark, setDark }) {

  const [books, setBooks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    setBooks(getBooks());
    setRequests(getRequests());
    setFeedbacks(getFeedbacks());
    setUsers(getUsers());
  }, []);


  /* Upload Book */
  const addBook = () => {

    if (!title || !file)
      return alert("Fill all fields");

    const reader = new FileReader();

    reader.onload = () => {

      const book = {
        id: Date.now(),
        title,
        pdf: reader.result   // Base64 PDF
      };

      const data = [book, ...books];

      saveBooks(data);
      setBooks(data);

      setTitle("");
      setFile(null);
    };

    reader.readAsDataURL(file);
  };


  /* Delete Book */
  const deleteBook = (id) => {

    const data = books.filter(b => b.id !== id);

    saveBooks(data);
    setBooks(data);
  };


  /* Approve */
  const approve = (id) => {

    const data = requests.map(r =>
      r.id === id ? { ...r, status: "approved" } : r
    );

    saveRequests(data);
    setRequests(data);
  };


  /* Cancel */
  const cancel = (id) => {

    const data = requests.map(r =>
      r.id === id ? { ...r, status: "cancelled" } : r
    );

    saveRequests(data);
    setRequests(data);
  };


  /* Reject */
  const reject = (id) => {

    const data = requests.filter(r => r.id !== id);

    saveRequests(data);
    setRequests(data);
  };


  return (
    <div className="dash">

      <header>

        <h2>Admin Panel</h2>

        <div>
          <DarkMode dark={dark} setDark={setDark} />

          <button onClick={() => {
            logoutUser();
            setUser(null);
          }}>
            Logout
          </button>
        </div>

      </header>


      {/* Statistics */}
      <div className="card stats">

        <h3>System Statistics</h3>

        <p>👥 Total Users: <b>{users.length}</b></p>

        <p>📚 Total Books: <b>{books.length}</b></p>

        <p>📩 Total Requests: <b>{requests.length}</b></p>

      </div>


      {/* Upload */}
      <div className="card">

        <h3>Upload Book</h3>

        <input
          placeholder="Book Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={e => setFile(e.target.files[0])}
        />

        <button onClick={addBook}>
          Upload
        </button>

      </div>


      {/* Books */}
      <div className="card">

        <h3>All Books</h3>

        {books.map(b => (

          <div key={b.id} className="row">

            <span>{b.title}</span>

            <button
              className="danger"
              onClick={() => deleteBook(b.id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>


      {/* Requests */}
      <div className="card">

        <h3>Book Requests</h3>

        {requests.map(r => (

          <div key={r.id} className="row">

            <span>
              {r.user} → {r.book}
              ({r.status})
            </span>

            {r.status !== "approved" && (
              <button onClick={() => approve(r.id)}>
                Approve
              </button>
            )}

            {r.status === "approved" && (
              <button
                className="danger"
                onClick={() => cancel(r.id)}
              >
                Cancel
              </button>
            )}

            <button
              className="danger"
              onClick={() => reject(r.id)}
            >
              Reject
            </button>

          </div>

        ))}

      </div>


      {/* Feedback */}
      <div className="card">

        <h3>User Feedback</h3>

        {feedbacks.map(f => (

          <div key={f.id} className="row">

            <span>
              <b>{f.user}</b> : {f.msg}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;