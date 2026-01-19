import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/layout.css";
import "../styles/table.css";
import "../styles/form.css";
import "../styles/buttons.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);

  const [clientId, setClientId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [status, setStatus] = useState("pendiente");

  const [showForm, setShowForm] = useState(false);
  const [phoneFilter, setPhoneFilter] = useState("");

  const loadData = async () => {
    const [o, c, s] = await Promise.all([
      api.get("/orders"),
      api.get("/clients"),
      api.get("/services"),
    ]);

    setOrders(o.data);
    setFilteredOrders(o.data);
    setClients(c.data);
    setServices(s.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // FILTRO POR TELÉFONO
  useEffect(() => {
    if (!phoneFilter) {
      setFilteredOrders(orders);
    } else {
      const filtered = orders.filter((o) =>
        o.Client?.phone?.includes(phoneFilter)
      );
      setFilteredOrders(filtered);
    }
  }, [phoneFilter, orders]);

  const createOrder = async (e) => {
    e.preventDefault();
    await api.post("/orders", { clientId, serviceId, status });

    setClientId("");
    setServiceId("");
    setStatus("pendiente");
    setShowForm(false);
    loadData();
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
          <h1>Órdenes</h1>

          <button
            className="btn btn-primary btn-icon"
            onClick={() => setShowForm(!showForm)}
          >
            <span className="icon">＋</span>
            Crear orden
          </button>
        </div>

        {/* FILTRO */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Buscar por teléfono del cliente"
            value={phoneFilter}
            onChange={(e) => setPhoneFilter(e.target.value)}
          />
        </div>

        {/* FORMULARIO CREAR ORDEN */}
        {showForm && (
          <div className="form-card">
            <h3>Nueva Orden</h3>

            <form onSubmit={createOrder}>
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                required
              >
                <option value="">Seleccione Cliente</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} - {c.phone}
                  </option>
                ))}
              </select>

              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                required
              >
                <option value="">Seleccione Servicio</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_proceso">En proceso</option>
                <option value="finalizada">Finalizada</option>
              </select>

              <button className="btn btn-primary">
                Guardar orden
              </button>
            </form>
          </div>
        )}

        {/* TABLA */}
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th>Servicio</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((o) => (
                <tr key={o.id}>
                  <td>{o.Client?.name}</td>
                  <td>{o.Client?.phone}</td>
                  <td>{o.Service?.name}</td>

                  {/* ESTADO EDITABLE */}
                  <td>
                    <select
                      className={`status-select ${o.status}`}
                      value={o.status}
                      onChange={async (e) => {
                        const newStatus = e.target.value;

                        await api.put(`/orders/${o.id}/status`, {
                          status: newStatus,
                        });

                        loadData();
                      }}
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="proceso">En proceso</option>
                      <option value="finalizado">Finalizada</option>
                    </select>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No se encontraron órdenes
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </main>
    </div>
  );
}

export default Orders;
