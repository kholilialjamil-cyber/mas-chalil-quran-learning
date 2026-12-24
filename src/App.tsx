import { BrandingModal } from './components/BrandingModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MasChalilCornerBadge } from './components/MasChalilCornerBadge';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { AppProvider, useApp } from './context/AppContext';
import { AdminPage } from './pages/AdminPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { GamesPage } from './pages/GamesPage';
import { HarakatPage } from './pages/HarakatPage';
import { HijaiyahPage } from './pages/HijaiyahPage';
import { IqroPage } from './pages/IqroPage';
import { LandingPage } from './pages/LandingPage';
import { MakharijPage } from './pages/MakharijPage';
import { MushafPage } from './pages/MushafPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuizPage } from './pages/QuizPage';
import { SambungPage } from './pages/SambungPage';
import { TajwidPage } from './pages/TajwidPage';
import { UstadzPage } from './pages/UstadzPage';

function AppShell() {
  const { page } = useApp();

  if (page === 'landing') return <LandingPage />;
  if (page === 'auth') return <AuthPage />;

  const renderWorkspacePage = () => {
    switch (page) {
      case 'dashboard':
        return <DashboardPage />;
      case 'hijaiyah':
        return <HijaiyahPage />;
      case 'iqro':
        return <IqroPage />;
      case 'harakat':
        return <HarakatPage />;
      case 'sambung':
        return <SambungPage />;
      case 'mad':
        return <TajwidPage mode="mad" />;
      case 'tajwid':
        return <TajwidPage mode="tajwid" />;
      case 'makharij':
        return <MakharijPage />;
      case 'mushaf':
        return <MushafPage />;
      case 'games':
        return <GamesPage />;
      case 'quiz':
        return <QuizPage />;
      case 'ustadz':
        return <UstadzPage />;
      case 'profile':
        return <ProfilePage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <DashboardPage />;
    }
  };

  return <WorkspaceLayout>{renderWorkspacePage()}</WorkspaceLayout>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
        <MasChalilCornerBadge />
        <BrandingModal />
      </AppProvider>
    </ErrorBoundary>
  );
}
