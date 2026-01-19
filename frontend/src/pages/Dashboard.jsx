import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/layout.css";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({
    clients: 0,
    services: 0,
    orders: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [clientsRes, servicesRes, ordersRes] = await Promise.all([
          api.get("/clients"),
          api.get("/services"),
          api.get("/orders"),
        ]);

        setStats({
          clients: clientsRes.data.length,
          services: servicesRes.data.length,
          orders: ordersRes.data.length,
        });
      } catch (error) {
        console.error("Error cargando dashboard", error);
      }
    };

    loadStats();
  }, []);

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Gestión</h2>
        <a href="/dashboard">Dashboard</a>
        <a href="/clients">Clientes</a>
        <a href="/services">Servicios</a>
        <a href="/orders">Órdenes</a>
      </aside>

      {/* CONTENIDO */}
      <main className="content">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Clientes</h3>
            <p>{stats.clients}</p>
          </div>

          <div className="card">
            <h3>Servicios</h3>
            <p>{stats.services}</p>
          </div>

          <div className="card">
            <h3>Órdenes</h3>
            <p>{stats.orders}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
