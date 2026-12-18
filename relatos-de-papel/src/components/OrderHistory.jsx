
function OrderHistory({ orders }) {

  // Ordenar por fecha y obtener los últimos 5
  const lastOrders = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR"
    }).format(value);
  };

  const formatDate = (date) => {
    return date.split("-").reverse().join("/");
  };

  return (
    <section className="orders-card">

      <h2>Mis últimos pedidos</h2>

      <p className="orders-description">
        Historial de los últimos cinco pedidos realizados.
      </p>

      {lastOrders.length === 0 ? (

        <p className="orders-empty">
          Todavía no tienes pedidos realizados.
        </p>

      ) : (

        <div className="orders-table-container">

          <table className="orders-table">

            <thead>
              <tr>
                <th>Pedido</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>

              {lastOrders.map((order) => (

                <tr key={order.id}>

                  <td>{order.id}</td>

                  <td>
                    {formatDate(order.date)}
                  </td>

                  <td>
                    {formatCurrency(order.total)}
                  </td>

                  <td>
                    <span className="order-status">
                      {order.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
}

export default OrderHistory;
