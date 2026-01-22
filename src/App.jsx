import { UserProvider } from './context/UserContext';
import Profile from './components/Profile';

function App() {
  return (
    <UserProvider>
      <div className="App">
        <h1>Context Tutorial</h1>
        <Profile />
      </div>
    </UserProvider>
  );
}
export default App;
