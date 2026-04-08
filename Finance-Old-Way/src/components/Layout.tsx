import { Transaction } from '../data/financeData';
import Header from './Header';
import MainContent from './MainContent';

interface LayoutProps {
  balance: number;
  transactions: Transaction[];
  onAddIncome: (amount: number) => void;
}

const Layout: React.FC<LayoutProps> = ({ balance, transactions, onAddIncome }) => {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Header balance={balance} />
      <MainContent balance={balance} transactions={transactions} onAddIncome={onAddIncome} />
    </div>
  );
};

export default Layout;
