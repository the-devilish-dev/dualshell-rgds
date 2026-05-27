import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API, timeout: 15000 });

export const fetchApps = async () => (await api.get("/apps")).data;
export const fetchGames = async () => (await api.get("/games")).data;
export const fetchPreferences = async () => (await api.get("/preferences")).data;
export const updatePreferences = async (payload) => (await api.post("/preferences", payload)).data;

export const listSessions = async () => (await api.get("/sessions")).data;
export const createSession = async (payload) => (await api.post("/sessions", payload)).data;
export const getSession = async (id) => (await api.get(`/sessions/${id}`)).data;
export const updateSession = async (id, payload) => (await api.put(`/sessions/${id}`, payload)).data;
export const deleteSession = async (id) => (await api.delete(`/sessions/${id}`)).data;
