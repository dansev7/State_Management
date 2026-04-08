import { useStore } from '../store';

// NO props needed! We get data directly from the store
const Header: React.FC = () => {
  // Access balance directly from the Zustand store
  const totalBalance = useStore((state) => state.totalBalance);

  return (
    <header className="bg-dark-card border-b border-dark-border p-6 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Finance Manager</h1>
        <p className="text-teal-400 text-sm">New Way - Zustand State Management</p>
        <div className="mt-4 p-4 bg-dark-bg rounded-lg border border-teal-600">
          <p className="text-gray-400 text-sm">Current Balance</p>
          <p className="text-3xl font-bold text-teal-400">{totalBalance.toLocaleString()} ETB</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
