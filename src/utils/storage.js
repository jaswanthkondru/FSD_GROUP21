// USERS
export const getUsers = () =>
  JSON.parse(localStorage.getItem("users")) || [];

export const saveUsers = (data) =>
  localStorage.setItem("users", JSON.stringify(data));

export const saveUser = (user) =>
  localStorage.setItem("currentUser", JSON.stringify(user));

export const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser"));

export const logoutUser = () =>
  localStorage.removeItem("currentUser");


// BOOKS
export const getBooks = () =>
  JSON.parse(localStorage.getItem("books")) || [];

export const saveBooks = (data) =>
  localStorage.setItem("books", JSON.stringify(data));


// REQUESTS
export const getRequests = () =>
  JSON.parse(localStorage.getItem("requests")) || [];

export const saveRequests = (data) =>
  localStorage.setItem("requests", JSON.stringify(data));


// FEEDBACK
export const getFeedbacks = () =>
  JSON.parse(localStorage.getItem("feedbacks")) || [];

export const saveFeedbacks = (data) =>
  localStorage.setItem("feedbacks", JSON.stringify(data));