import React, { useState, useEffect } from "react";

import {
  getBooks,
  getRequests,
  saveRequests,
  getFeedbacks,
  saveFeedbacks,
  logoutUser
} from "../utils/storage";

import DarkMode from "./DarkMode";

function StudentDashboard({ user, setUser, dark, setDark }) {

  const [books, setBooks] = useState([]);
  const [requests, setRequests] = useState([]);

  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setBooks(getBooks());
    setRequests(getRequests());
  }, []);


  /* Request Book */
  const requestBook = (book) => {

    if (requests.find(r =>
      r.user === user.email &&
      r.book === book.title
    )) {
      return alert("Already Requested");
    }

    const req = {
      id: Date.now(),
      user: user.email,
      book: book.title,
      pdf: book.pdf,
      status: "pending"
    };

    const data = [req, ...requests];

    saveRequests(data);
    setRequests(data);
  };


  /* Approved Check */
  const approved = (book) =>
    requests.find(r =>
      r.book === book.title &&
      r.user === user.email &&
      r.status === "approved"
    );


  /* Open PDF */
  const openPDF = (pdf) => {

    const win = window.open();

    win.document.write(`
      <iframe 
        src="${pdf}" 
        width="100%" 
        height="100%" 
        style="border:none;"
      ></iframe>
    `);
  };


  /* Send Feedback */
  const sendFeedback = () => {

    if (!feedback) return alert("Write feedback");

    const data = getFeedbacks();

    data.push({
      id: Date.now(),
      user: user.email,
      msg: feedback
    });

    saveFeedbacks(data);

    setFeedback("");
    alert("Feedback Sent");
  };


  return (
    <div className="dash">

      <header>

        <h2>Student Panel</h2>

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


      {/* Profile */}
      <div className="card">

        <h3>My Profile</h3>

        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Role:</b> Student</p>

      </div>


      {/* Books */}
      <div className="card">

        <h3>Books</h3>

        {books.map(b => {

          const ok = approved(b);

          return (

            <div key={b.id} className="row">

              <span>{b.title}</span>

              {ok ? (

                <button onClick={() => openPDF(ok.pdf)}>
                  Open PDF
                </button>

              ) : (

                <button onClick={() => requestBook(b)}>
                  Request
                </button>

              )}

            </div>
          );
        })}

      </div>


      {/* Feedback */}
      <div className="card">

        <h3>Send Feedback</h3>

        <textarea
          placeholder="Write your feedback..."
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
        />

        <button onClick={sendFeedback}>
          Send
        </button>

      </div>

    </div>
  );
}

export default StudentDashboard;