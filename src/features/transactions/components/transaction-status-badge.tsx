type Props = {
    status: string;
  };
  
  export default function TransactionStatusBadge({ status }: Props) {
    const styles: Record<string, string> = {
      Pago: "bg-emerald-100 text-emerald-700",
      Recebido: "bg-blue-100 text-blue-700",
      "A pagar": "bg-amber-100 text-amber-700",
      "A receber": "bg-purple-100 text-purple-700",
    };
  
    return (
      <span
        className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
          styles[status] ?? "bg-slate-100 text-slate-700"
        }`}
      >
        {status}
      </span>
    );
  }