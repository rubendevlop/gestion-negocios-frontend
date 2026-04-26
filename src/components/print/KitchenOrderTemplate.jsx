import PrintLayout from "../../layouts/PrintLayout.jsx";

export default function KitchenOrderTemplate({ payload }) {
  return (
    <PrintLayout title="Comanda">
      <p>Pedido: {payload?.document?.sequence}</p>
      <p>Canal: {payload?.meta?.sourceChannel}</p>
      <hr className="my-3" />
      {payload?.items?.map((item) => (
        <p key={item.name} className="mb-2 font-semibold">
          {item.quantity} x {item.name}
        </p>
      ))}
    </PrintLayout>
  );
}
