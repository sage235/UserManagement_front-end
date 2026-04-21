import axios from "axios";

const BASE_URL = "http://localhost:8080/users";

export function register(data) {
  return axios.post(`${BASE_URL}/register`, data, {
    headers: { "Content-Type": "application/json" },
  });
}

export function login(email, password) {
  return axios.post(`${BASE_URL}/login?email=${email}&password=${password}`);
}

export function getAll() {
  return axios.get(`${BASE_URL}/all`);
}

export function getUserById(id) {
  return axios.get(`${BASE_URL}/${id}`);
}

export function updateUser(id, data) {
  return axios.put(`${BASE_URL}/${id}`, data, {
    headers: { "Content-Type": "application/json" },
  });
}

export function deleteUser(id) {
  return axios.delete(`${BASE_URL}/${id}`);
}