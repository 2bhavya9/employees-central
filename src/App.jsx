import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EmployeeProvider } from './context/EmployeeContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import ViewEmployee from './pages/ViewEmployee';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <EmployeeProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/employees/:id" element={<ViewEmployee />} />
            <Route path="/employees/:id/edit" element={<EditEmployee />} />
            <Route path="/add" element={<AddEmployee />} />
          </Routes>
        </Layout>
      </EmployeeProvider>
    </BrowserRouter>
  );
}

export default App;
