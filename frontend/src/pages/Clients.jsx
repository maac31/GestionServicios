import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/layout.css";
import "../styles/table.css";
import "../styles/form.css";
import "../styles/buttons.css";
import "../styles/modal.css";

function Clients() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const loadClients = async () => {
    const res = await api.get("/clients");
    setClients(res.data);
  };

  useEffect(() => {
    loadClients();
  }, []);

  // ABRIR MODAL PARA EDITAR
  const openEditModal = (client) => {
    setSelectedClient(client);
    setName(client.name);
    setPhone(client.phone);
    setEmail(client.email);
  };

  // ABRIR MODAL PARA CREAR
  const openCreateModal = () => {
    setSelectedClient({});
    setName("");
    setPhone("");
    setEmail("");
  };

  const closeModal = () => {
    setSelectedClient(null);
    setName("");
    setPhone("");
    setEmail("");
  };

  const createClient = async (e) => {
    e.preventDefault();
    await api.post("/clients", { name, phone, email });
    closeModal();
    loadClients();
  };

  const updateClient = async (e) => {
    e.preventDefault();
    await api.put(`/clients/${selectedClient.id}`, {
      name,
      phone,
      email
    });
    closeModal();
    loadClients();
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
        <div className="page-header">
          <h1>Clientes</h1>
          <button className="btn btn-primary" onClick={openCreateModal}>
            + Crear cliente
          </button>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.id}>
                  <td>
                    <span
                      className="link"
                      onClick={() => openEditModal(c)}
                    >
                      {c.name}
                    </span>
                  </td>
                  <td>{c.phone}</td>
                  <td>{c.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* MODAL */}
      {selectedClient !== null && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>
              {selectedClient.id ? "Editar Cliente" : "Crear Cliente"}
            </h3>

            <form
              onSubmit={
                selectedClient.id ? updateClient : createClient
              }
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre"
                required
              />

              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Teléfono"
                required
              />

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={closeModal}
                >
                  Cancelar
                </button>

                <button className="btn btn-primary">
                  {selectedClient.id ? "Guardar cambios" : "Crear cliente"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Clients;
