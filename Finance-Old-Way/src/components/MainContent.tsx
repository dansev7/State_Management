import { Transaction } from '../data/financeData';
import TransactionList from './TransactionList';

interface MainContentProps {
  balance: number;
  transactions: Transaction[];
  onAddIncome: (amount: number) => void;
}

const MainContent: React.FC<MainContentProps> = ({ balance, transactions, onAddIncome }) => {
  return (
    <main className="max-w-6xl mx-auto p-6">
      <TransactionList transactions={transactions} onAddIncome={onAddIncome} />
    </main>
  );
};

export default MainContent;
