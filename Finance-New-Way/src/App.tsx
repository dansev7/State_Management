import Layout from './components/Layout';

// So clean! No state, no props, no prop drilling!
// All components access the store directly using useStore hook
function App() {
  return <Layout />;
}

export default App;
