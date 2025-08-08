import type { Transaction } from "../types/transaction";
import { FaChevronDown } from "react-icons/fa";

interface Props {
  transactions: Transaction[];
  sortAsc: boolean;
  toggleSort: () => void;
}

export default function TransactionTable({
  transactions,
  sortAsc,
  toggleSort,
}: Props) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="cursor-pointer px-4 py-2" onClick={toggleSort}>
              Date{" "}
              <FaChevronDown
                className={`inline ml-1 transition-transform duration-200 ${
                  sortAsc ? "rotate-180" : ""
                }`}
              />
            </th>
            <th className="px-4 py-2">Remark</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Currency</th>
            <th className="px-4 py-2">Type</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{tx.date}</td>
              <td className="px-4 py-2">{tx.remark}</td>
              <td
                className={`px-4 py-2 font-medium ${
                  tx.amount > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {tx.amount.toLocaleString()}
              </td>
              <td className="px-4 py-2">{tx.currency}</td>
              <td className="px-4 py-2">
                <span
                  className={`inline-flex items-center space-x-1 ${
                    tx.type === "Credit" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <span className="text-xl">●</span>
                  <span>{tx.type}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
