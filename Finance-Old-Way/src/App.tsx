import { useState } from 'react';
import { initialData, Transaction } from './data/financeData';
import Layout from './components/Layout';

function App() {
  const [balance, setBalance] = useState<number>(initialData.totalBalance);
  const [transactions, setTransactions] = useState<Transaction[]>(initialData.recentTransactions);

  const handleAddIncome = (amount: number) => {
    setBalance((prev) => prev + amount);
    
    const newTransaction: Transaction = {
      id: Date.now(),
      description: 'Income Added',
      amount: amount,
      date: new Date().toISOString().split('T')[0],
    };
    
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Notice how we have to pass props through every layer:
  // App -> Layout -> MainContent -> TransactionList
  // This is "Prop Drilling"
  return (
    <Layout 
      balance={balance} 
      transactions={transactions} 
      onAddIncome={handleAddIncome} 
    />
  );
}

export default App;
