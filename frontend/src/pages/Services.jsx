import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/layout.css";
import "../styles/table.css";
import "../styles/form.css";
import "../styles/buttons.css";

function Services() {
  const [services, setServices] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const loadServices = async () => {
    const res = await api.get("/services");
    setServices(res.data);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const createService = async (e) => {
    e.preventDefault();
    await api.post("/services", { name, price });
    setName("");
    setPrice("");
    setShowForm(false);
    loadServices();
  };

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
        {/* HEADER */}
        <div className="page-header">
          <h1>Servicios</h1>

          <button
            className="btn btn-primary btn-icon"
            onClick={() => setShowForm(!showForm)}
          >
            <span className="icon">＋</span>
            Crear servicio
          </button>
        </div>

        {/* FORMULARIO */}
        {showForm && (
          <div className="form-card">
            <h3>Nuevo Servicio</h3>

            <form onSubmit={createService}>
              <input
                type="text"
                placeholder="Nombre del servicio"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Precio"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />

              <button className="btn btn-primary">
                Guardar servicio
              </button>
            </form>
          </div>
        )}

        {/* TABLA */}
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Precio</th>
              </tr>
            </thead>

            <tbody>
              {services.length === 0 ? (
                <tr>
                  <td colSpan="2" style={{ textAlign: "center" }}>
                    No hay servicios registrados
                  </td>
                </tr>
              ) : (
                services.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>${Number(s.price).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default Services;
