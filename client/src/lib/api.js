const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export const fetchTrafficDashboard = async () => {
  const response = await fetch(`${API_BASE_URL}/api/traffic/live`);

  if (!response.ok) {
    throw new Error("Unable to fetch traffic dashboard data.");
  }

  return response.json();
};
