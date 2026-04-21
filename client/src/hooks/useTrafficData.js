import { useEffect, useMemo, useState } from "react";
import { fetchTrafficDashboard } from "../lib/api";

export const useTrafficData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const nextData = await fetchTrafficDashboard();
      setData(nextData);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    const interval = setInterval(loadDashboard, 12000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    if (!data?.roads?.length) {
      return {
        averageSpeed: 0,
        activeAlerts: 0,
        totalVehicles: 0
      };
    }

    return {
      averageSpeed: Math.round(
        data.roads.reduce((sum, road) => sum + road.averageSpeed, 0) / data.roads.length
      ),
      activeAlerts: data.predictedHotspots.length,
      totalVehicles: data.roads.reduce((sum, road) => sum + road.vehicleCount, 0)
    };
  }, [data]);

  return {
    data,
    stats,
    loading,
    error,
    refresh: loadDashboard
  };
};
