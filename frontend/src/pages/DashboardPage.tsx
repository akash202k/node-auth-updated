import React from 'react';
import { useAuth } from '../context/AuthContext';
import NotesList from '../components/NotesList';

const DashboardPage: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div>
      <NotesList onLogout={logout} />
    </div>
  );
};

export default DashboardPage;
