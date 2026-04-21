// src/api/location.js
import axios from "axios";

const BASE_URL = "http://localhost:8080/locations";

export function getAllLocations() {
  return axios.get(BASE_URL);
}

export function getLocationById(id) {
  return axios.get(`${BASE_URL}/${id}`);
}

export function createLocation(data) {
  return axios.post(BASE_URL, data, {
    headers: { "Content-Type": "application/json" },
  });
}

export function updateLocation(id, data) {
  return axios.put(`${BASE_URL}/${id}`, data, {
    headers: { "Content-Type": "application/json" },
  });
}

export function deleteLocation(id) {
  return axios.delete(`${BASE_URL}/${id}`);
}

export function getParentOptions(type) {
  return axios.get(`${BASE_URL}/parent-options?type=${type}`);
}

export function getLocationTypes() {
  return axios.get(`${BASE_URL}/types`);
}