import { useState, useEffect } from 'react';
import { Screen } from './types';
import StatusBar from './components/StatusBar';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import ProposalsScreen from './screens/ProposalsScreen';
import ProposalCreateScreen from './screens/ProposalCreateScreen';
import ProposalDetailScreen from './screens/ProposalDetailScreen';
import TrainingScreen from './screens/TrainingScreen';
import TrainingCourseScreen from './screens/TrainingCourseScreen';
import TrainingQuizScreen from './screens/TrainingQuizScreen';
import RulesScreen from './screens/RulesScreen';
import ViolationsScreen from './screens/ViolationsScreen';
import ViolationCreateScreen from './screens/ViolationCreateScreen';
import ViolationDetailScreen from './screens/ViolationDetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import NotificationsScreen from './screens/NotificationsScreen';

function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const navigate = (s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    if (screen === 'proposal-create' || screen === 'proposal-detail') navigate('proposals');
    else if (screen === 'training-course' || screen === 'training-quiz') navigate('training');
    else if (screen === 'violation-create' || screen === 'violation-detail') navigate('violations');
    else if (screen === 'notifications') navigate('profile');
    else navigate('home');
  };

  const showBottomNav = !['proposal-create', 'proposal-detail', 'training-course', 'training-quiz', 'violation-create', 'violation-detail', 'notifications'].includes(screen);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      {/* Phone frame */}
      <div className="w-full max-w-[430px] bg-gray-50 min-h-screen relative shadow-xl">
        <StatusBar />
        <div className="flex-1">
          {screen === 'home' && <HomeScreen onNavigate={navigate} />}
          {screen === 'proposals' && <ProposalsScreen onNavigate={navigate} />}
          {screen === 'proposal-create' && <ProposalCreateScreen onBack={goBack} onNavigate={navigate} />}
          {screen === 'proposal-detail' && <ProposalDetailScreen onBack={goBack} />}
          {screen === 'training' && <TrainingScreen onNavigate={navigate} />}
          {screen === 'training-course' && <TrainingCourseScreen onBack={goBack} onNavigate={navigate} />}
          {screen === 'training-quiz' && <TrainingQuizScreen onBack={goBack} />}
          {screen === 'rules' && <RulesScreen />}
          {screen === 'violations' && <ViolationsScreen onNavigate={navigate} />}
          {screen === 'violation-create' && <ViolationCreateScreen onBack={goBack} onNavigate={navigate} />}
          {screen === 'violation-detail' && <ViolationDetailScreen onBack={goBack} />}
          {screen === 'profile' && <ProfileScreen onNavigate={navigate} />}
          {screen === 'notifications' && <NotificationsScreen onBack={goBack} />}
        </div>
        {showBottomNav && <BottomNav active={screen} onNavigate={navigate} />}
      </div>
    </div>
  );
}

export default App;
