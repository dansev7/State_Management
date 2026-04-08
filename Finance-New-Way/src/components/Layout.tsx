import Header from './Header';
import MainContent from './MainContent';

// NO props needed! Layout just composes components
const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      <MainContent />
    </div>
  );
};

export default Layout;
