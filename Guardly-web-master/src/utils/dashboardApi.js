import axios from "axios";

export const getOverview = (userId) =>
  axios.get(`/api/dashboard/${userId}`);

export const getCategory = (userId) =>
  axios.get(`/api/dashboard/category/${userId}`);

export const getTrend = (userId) =>
  axios.get(`/api/dashboard/trend/${userId}`);

export const getAlerts = (userId) =>
  axios.get(`/api/dashboard/alerts/${userId}`);

export const getExplanation = (userId) =>
  axios.get(`/api/dashboard/explanation/${userId}`);
