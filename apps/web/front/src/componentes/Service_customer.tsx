import { useEffect, useState } from "react";
import "./Service_customer.css";
type Mesa = {
  table_id: number;
  available: boolean;
};

function ServiceCustomer() {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  useEffect(() => {
    fetch("/mesas")
      .then((res) => res.json())
      .then((dados) => setMesas(dados));
  }, []);

  return (
    <>
      <header className="text-white fw-bold p-4 fs-2">Mesas salão</header>
      <section className="salao">
        {mesas.map((mesa) => (
          <>
            {mesa.available ? (
              <div key={mesa.table_id} className="table bg-success border border-primary">
                <span className="text-white fw-italic fs-4">
                  Mesa - {mesa.table_id}
                </span>
                <span className="text-muted fw-italic fs-4">
                  Disponível
                </span>
                <button type="submit" className="btn btn-outline-light mt-4">Enviar Pedido</button>
                <button type="submit" className="btn btn-danger mt-2">Ocupada</button>
              </div>
            ) : (
              <div key={mesa.table_id} className="table bg-danger border border-dark">
                <span className="text-white fw-italic fs-4">
                  Mesa - {mesa.table_id}
                </span>
                <span className="text-muted fw-italic fs-4">
                  Ocupada
                </span>
                <button type="submit" className="btn btn-outline-light mt-4">Enviar Pedido</button>
                <button type="submit" className="btn btn-success mt-2">Disponível</button>
              </div>
            )}
          </>
        ))}
      </section>
    </>
  );
}

export default ServiceCustomer;
