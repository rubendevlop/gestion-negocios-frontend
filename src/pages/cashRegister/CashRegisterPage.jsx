import { useEffect, useState } from "react";
import Button from "../../components/common/Button.jsx";
import Input from "../../components/common/Input.jsx";
import DataTable from "../../components/common/DataTable.jsx";
import { cashRegisterApi } from "../../api/cashRegisterApi.js";
import { formatCurrency } from "../../utils/formatCurrency.js";

export default function CashRegisterPage() {
  const [cashRegisters, setCashRegisters] = useState([]);
  const [terminalCode, setTerminalCode] = useState("POS-01");
  const [openingAmount, setOpeningAmount] = useState(0);

  const loadCashRegisters = async () => {
    const response = await cashRegisterApi.list();
    setCashRegisters(response);
  };

  useEffect(() => {
    loadCashRegisters();
  }, []);

  const handleOpenCashRegister = async (event) => {
    event.preventDefault();
    await cashRegisterApi.open({
      terminalCode,
      openingAmount: Number(openingAmount)
    });
    await loadCashRegisters();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <section className="panel p-6">
        <h1 className="section-title">Caja diaria</h1>
        <p className="mt-1 text-sm text-app-muted">Apertura de caja para terminal y control de cierres.</p>
        <form className="mt-6 space-y-4" onSubmit={handleOpenCashRegister}>
          <Input label="Terminal" onChange={(event) => setTerminalCode(event.target.value)} value={terminalCode} />
          <Input
            label="Monto inicial"
            onChange={(event) => setOpeningAmount(event.target.value)}
            step="0.01"
            type="number"
            value={openingAmount}
          />
          <Button type="submit">Abrir caja</Button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="section-title">Historial de cajas</h2>
        </div>
        <DataTable
          columns={[
            { key: "sequence", label: "Secuencia" },
            { key: "terminalCode", label: "Terminal" },
            {
              key: "openingAmount",
              label: "Apertura",
              render: (row) => formatCurrency(row.openingAmount)
            },
            { key: "status", label: "Estado" }
          ]}
          rows={cashRegisters}
        />
      </section>
    </div>
  );
}
