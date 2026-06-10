import { createContext, useContext, useState } from 'react';

const initialEmployees = [
  {
    id: 1,
    name: 'Elena Rodriguez',
    email: 'elena.rodriguez@assettrack.pro',
    phone: '+1 (555) 234-5678',
    department: 'Operations',
    jobTitle: 'Senior Operations Manager',
    location: 'New York, NY — Floor 4',
    startDate: '2019-03-15',
    status: 'Active',
    compliance: 94.2,
    avatar: null,
    assets: [
      { id: 'A001', name: 'MacBook Pro 16"', type: 'Laptop', status: 'Assigned' },
      { id: 'A002', name: 'Dell UltraSharp 27"', type: 'Monitor', status: 'Assigned' },
      { id: 'A003', name: 'Magic Keyboard', type: 'Peripherals', status: 'Assigned' },
    ],
    recentActivity: [
      { type: 'asset', description: 'Asset Audit Completed', time: '2 hours ago' },
      { type: 'security', description: 'Security Profile Updated', time: '1 day ago' },
    ],
    notes: 'Elena is scheduled for a hardware refresh next quarter. Profile updated for the quarterly compliance audit.',
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'john.doe@assettrack.pro',
    phone: '+1 (555) 123-4567',
    department: 'Product Management',
    jobTitle: 'Senior Project Manager',
    location: 'San Francisco, CA — Floor 2',
    startDate: '2020-07-01',
    status: 'Active',
    compliance: 88.5,
    avatar: null,
    assets: [
      { id: 'A010', name: 'MacBook Air M2', type: 'Laptop', status: 'Assigned' },
      { id: 'A011', name: 'iPhone 15 Pro', type: 'Mobile', status: 'Assigned' },
    ],
    recentActivity: [
      { type: 'asset', description: 'New asset assigned', time: '3 days ago' },
    ],
    notes: '',
  },
  {
    id: 3,
    name: 'Alex Martinez',
    email: 'alex.martinez@assettrack.pro',
    phone: '+1 (555) 345-6789',
    department: 'Engineering',
    jobTitle: 'Lead Software Engineer',
    location: 'Austin, TX — Remote',
    startDate: '2018-11-20',
    status: 'Active',
    compliance: 99.1,
    avatar: null,
    assets: [
      { id: 'A020', name: 'MacBook Pro 14"', type: 'Laptop', status: 'Assigned' },
      { id: 'A021', name: 'LG UltraWide 34"', type: 'Monitor', status: 'Assigned' },
      { id: 'A022', name: 'YubiKey 5', type: 'Security Key', status: 'Assigned' },
    ],
    recentActivity: [
      { type: 'security', description: 'Security key registered', time: '5 days ago' },
    ],
    notes: 'Remote employee. Ships hardware to home office.',
  },
  {
    id: 4,
    name: 'Priya Sharma',
    email: 'priya.sharma@assettrack.pro',
    phone: '+1 (555) 456-7890',
    department: 'Human Resources',
    jobTitle: 'HR Business Partner',
    location: 'Chicago, IL — Floor 3',
    startDate: '2021-02-28',
    status: 'Active',
    compliance: 91.7,
    avatar: null,
    assets: [
      { id: 'A030', name: 'Dell Latitude 14"', type: 'Laptop', status: 'Assigned' },
    ],
    recentActivity: [
      { type: 'asset', description: 'Laptop replaced', time: '1 week ago' },
    ],
    notes: '',
  },
  {
    id: 5,
    name: 'Marcus Chen',
    email: 'marcus.chen@assettrack.pro',
    phone: '+1 (555) 567-8901',
    department: 'Finance',
    jobTitle: 'Financial Analyst',
    location: 'New York, NY — Floor 6',
    startDate: '2022-06-13',
    status: 'On Leave',
    compliance: 76.3,
    avatar: null,
    assets: [
      { id: 'A040', name: 'ThinkPad X1 Carbon', type: 'Laptop', status: 'In Storage' },
    ],
    recentActivity: [],
    notes: 'Currently on parental leave until Q3.',
  },
  {
    id: 6,
    name: 'Sofia Nguyen',
    email: 'sofia.nguyen@assettrack.pro',
    phone: '+1 (555) 678-9012',
    department: 'Design',
    jobTitle: 'UX Lead',
    location: 'Los Angeles, CA — Floor 1',
    startDate: '2020-01-06',
    status: 'Active',
    compliance: 97.8,
    avatar: null,
    assets: [
      { id: 'A050', name: 'MacBook Pro 16"', type: 'Laptop', status: 'Assigned' },
      { id: 'A051', name: 'iPad Pro 12.9"', type: 'Tablet', status: 'Assigned' },
      { id: 'A052', name: 'Apple Pencil', type: 'Peripherals', status: 'Assigned' },
    ],
    recentActivity: [
      { type: 'asset', description: 'iPad Pro assigned', time: '2 weeks ago' },
    ],
    notes: '',
  },
  {
    id: 7,
    name: 'Daniel Brooks',
    email: 'daniel.brooks@assettrack.pro',
    phone: '+1 (555) 789-0123',
    department: 'Sales',
    jobTitle: 'Account Executive',
    location: 'Boston, MA — Remote',
    startDate: '2023-03-01',
    status: 'Active',
    compliance: 82.4,
    avatar: null,
    assets: [
      { id: 'A060', name: 'MacBook Air M3', type: 'Laptop', status: 'Assigned' },
      { id: 'A061', name: 'iPhone 15', type: 'Mobile', status: 'Assigned' },
    ],
    recentActivity: [],
    notes: 'New hire. Onboarding assets issued.',
  },
  {
    id: 8,
    name: 'Aisha Patel',
    email: 'aisha.patel@assettrack.pro',
    phone: '+1 (555) 890-1234',
    department: 'Engineering',
    jobTitle: 'DevOps Engineer',
    location: 'Seattle, WA — Remote',
    startDate: '2019-08-19',
    status: 'Inactive',
    compliance: 65.0,
    avatar: null,
    assets: [],
    recentActivity: [
      { type: 'security', description: 'Account deactivated', time: '1 month ago' },
    ],
    notes: 'Departed. All assets returned and logged.',
  },
];

const EmployeeContext = createContext(null);

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(initialEmployees);

  function addEmployee(data) {
    const newEmployee = {
      ...data,
      id: Date.now(),
      compliance: 100,
      assets: data.assets || [],
      recentActivity: [{ type: 'asset', description: 'Employee added', time: 'Just now' }],
    };
    setEmployees((prev) => [newEmployee, ...prev]);
    return newEmployee.id;
  }

  function updateEmployee(id, data) {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...data } : emp))
    );
  }

  function addAsset(employeeId, asset) {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === Number(employeeId)
          ? {
              ...emp,
              assets: [...emp.assets, asset],
              recentActivity: [
                { type: 'asset', description: `Asset "${asset.name}" assigned`, time: 'Just now' },
                ...emp.recentActivity,
              ],
            }
          : emp
      )
    );
  }

  function removeAsset(employeeId, assetId) {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === Number(employeeId)
          ? {
              ...emp,
              assets: emp.assets.filter((a) => a.id !== assetId),
              recentActivity: [
                { type: 'asset', description: `Asset removed`, time: 'Just now' },
                ...emp.recentActivity,
              ],
            }
          : emp
      )
    );
  }

  function deleteEmployee(id) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  }

  function getEmployee(id) {
    return employees.find((emp) => emp.id === Number(id));
  }

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee, getEmployee, addAsset, removeAsset }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}
