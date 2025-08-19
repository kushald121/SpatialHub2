import { useState } from 'react'
import AuthPage from '../components/auth/AuthPage.jsx';
import WorkspaceLayout from '../components/workspace/WorkspaceLayout.jsx';

const Index = () => {
  const [user, setUser] = useState(null)

  const handleAuthSuccess = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />
  }

  return <WorkspaceLayout user={user} onLogout={handleLogout} />
};

export default Index;
