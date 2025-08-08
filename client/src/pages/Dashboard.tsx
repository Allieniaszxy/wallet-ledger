import { useEffect, useState } from "react";
import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import { fetchTransactions } from "../services/api";
import type { Transaction } from "../types/transaction";

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    fetchTransactions().then(setTransactions).catch(console.error);
  }, []);

  const summary = {
    totalBalance: 12345,
    totalCredits: 7890,
    totalDebits: 4455,
    transactionCount: 150,
    balanceChange: 5,
    creditsChange: 3,
    debitsChange: -2,
    transactionChange: 10,
  };

  const toggleSort = () => setSortAsc(!sortAsc);
  const sorted = [...transactions].sort((a, b) =>
    sortAsc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)
  );

  //   const sortedTransactions = [...transactions].sort((a, b) => {
  //     return sortAsc
  //       ? new Date(a.date).getTime() - new Date(b.date).getTime()
  //       : new Date(b.date).getTime() - new Date(a.date).getTime();
  //   });

  <TransactionTable
    transactions={sorted}
    sortAsc={sortAsc}
    toggleSort={() => setSortAsc(!sortAsc)}
  />;
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Header />
      <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          label="Total Balance"
          value={`$${summary.totalBalance.toLocaleString()}`}
          change={summary.balanceChange}
          type="positive"
        />
        <SummaryCard
          label="Total Credits"
          value={`$${summary.totalCredits.toLocaleString()}`}
          change={summary.creditsChange}
          type="positive"
        />
        <SummaryCard
          label="Total Debits"
          value={`$${summary.totalDebits.toLocaleString()}`}
          change={summary.debitsChange}
          type="negative"
        />
        <SummaryCard
          label="Transactions"
          value={summary.transactionCount}
          change={summary.transactionChange}
          type="positive"
        />
      </div>
      <TransactionTable
        transactions={sorted}
        sortAsc={sortAsc}
        toggleSort={toggleSort}
      />
    </div>
  );
}
