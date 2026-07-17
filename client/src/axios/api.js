

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getUsers = () => API.get("/getusers");

export const addUser = (user) => API.post("/insertusers", user);

export const deleteUser = (id) => API.delete(`/users/${id}`);