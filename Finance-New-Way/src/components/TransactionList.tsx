import { useStore } from '../store';

// NO props needed! We get data and actions directly from the store
const TransactionList: React.FC = () => {
  // Access transactions and addIncome action directly from Zustand store
  const recentTransactions = useStore((state) => state.recentTransactions);
  const addIncome = useStore((state) => state.addIncome);

  return (
    <div className="bg-dark-card rounded-lg border border-dark-border p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Recent Transactions</h2>
        <button
          onClick={() => addIncome(100)}
          className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Add 100 ETB
        </button>
      </div>
      
      <div className="space-y-3">
        {recentTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex justify-between items-center p-4 bg-dark-bg rounded-lg border border-dark-border hover:border-teal-600 transition-colors"
          >
            <div>
              <p className="text-white font-medium">{transaction.description}</p>
              <p className="text-gray-400 text-sm">{transaction.date}</p>
            </div>
            <p className={`text-lg font-semibold ${transaction.amount >= 0 ? 'text-teal-400' : 'text-red-400'}`}>
              {transaction.amount >= 0 ? '+' : ''}{transaction.amount.toLocaleString()} ETB
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
