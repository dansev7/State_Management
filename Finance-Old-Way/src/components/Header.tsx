import { Transaction } from '../data/financeData';

interface HeaderProps {
  balance: number;
}

const Header: React.FC<HeaderProps> = ({ balance }) => {
  return (
    <header className="bg-dark-card border-b border-dark-border p-6 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Finance Manager</h1>
        <p className="text-gray-400 text-sm">Old Way - Prop Drilling Demo</p>
        <div className="mt-4 p-4 bg-dark-bg rounded-lg border border-dark-border">
          <p className="text-gray-400 text-sm">Current Balance</p>
          <p className="text-3xl font-bold text-green-400">{balance.toLocaleString()} ETB</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
