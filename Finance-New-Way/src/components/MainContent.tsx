import TransactionList from './TransactionList';

// NO props needed! This component is just a wrapper
const MainContent: React.FC = () => {
  return (
    <main className="max-w-6xl mx-auto p-6">
      <TransactionList />
    </main>
  );
};

export default MainContent;
