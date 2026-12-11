/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { NavisafeProvider, useNavisafe } from './context/NavisafeContext';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { DriverDashboardScreen } from './screens/DriverDashboardScreen';
import { LiveNavigationScreen } from './screens/LiveNavigationScreen';
import { GpsSignalLostScreen } from './screens/GpsSignalLostScreen';
import { EmergencySosConfirmScreen } from './screens/EmergencySosConfirmScreen';
import { EmergencyMessagePreviewScreen } from './screens/EmergencyMessagePreviewScreen';
import { JourneyHistoryScreen } from './screens/JourneyHistoryScreen';
import { ReceiverDashboardScreen } from './screens/ReceiverDashboardScreen';
import { EmergencyAlertDetailsScreen } from './screens/EmergencyAlertDetailsScreen';
import { EmergencyLocationMapScreen } from './screens/EmergencyLocationMapScreen';
import { UserProfileScreen } from './screens/UserProfileScreen';
import { EmergencyContactScreen } from './screens/EmergencyContactScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PermissionsSensorScreen } from './screens/PermissionsSensorScreen';
import { NavigationPreferencesScreen } from './screens/NavigationPreferencesScreen';
import { AboutNavisafeScreen } from './screens/AboutNavisafeScreen';
import { MaterialIcon } from './components/MaterialIcon';

const ScreenRenderer: React.FC = () => {
  const { screen, transitionDirection, toastMessage } = useNavisafe();

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'driver-dashboard':
        return <DriverDashboardScreen />;
      case 'live-navigation':
        return <LiveNavigationScreen />;
      case 'gps-signal-lost':
        return <GpsSignalLostScreen />;
      case 'sos-confirm':
        return <EmergencySosConfirmScreen />;
      case 'sos-preview':
        return <EmergencyMessagePreviewScreen />;
      case 'journey-history':
        return <JourneyHistoryScreen />;
      case 'receiver-dashboard':
        return <ReceiverDashboardScreen />;
      case 'alert-details':
        return <EmergencyAlertDetailsScreen />;
      case 'emergency-map':
        return <EmergencyLocationMapScreen />;
      case 'profile':
        return <UserProfileScreen />;
      case 'emergency-contact':
        return <EmergencyContactScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'permissions':
        return <PermissionsSensorScreen />;
      case 'nav-preferences':
        return <NavigationPreferencesScreen />;
      case 'about':
        return <AboutNavisafeScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  const variants = {
    initial: (dir: 'forward' | 'back' | 'tab') => ({
      opacity: 0,
      x: dir === 'forward' ? 24 : dir === 'back' ? -24 : 0,
    }),
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.24,
        ease: [0.2, 0, 0, 1] as const,
      },
    },
    exit: (dir: 'forward' | 'back' | 'tab') => ({
      opacity: 0,
      x: dir === 'forward' ? -16 : dir === 'back' ? 16 : 0,
      transition: {
        duration: 0.16,
        ease: [0.3, 0, 1, 1] as const,
      },
    }),
  };

  return (
    <div className="min-h-screen w-full bg-[#070E1D] flex justify-center">
      <div className="relative w-full max-w-[390px] min-h-screen bg-surface md:border-x md:border-outline-variant/40 md:shadow-2xl overflow-x-hidden">
        <AnimatePresence mode="wait" custom={transitionDirection}>
          <motion.div
            key={screen}
            custom={transitionDirection}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-screen"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>

        {/* Non-intrusive Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.18 } }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.14 } }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[358px] z-50 rounded-md bg-surface-container-highest border border-primary/40 px-3.5 py-2.5 shadow-xl flex items-center gap-2.5 pointer-events-none"
            >
              <MaterialIcon name="info" className="text-primary text-[18px] shrink-0" />
              <span className="text-body-md text-on-surface">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <NavisafeProvider>
        <ScreenRenderer />
      </NavisafeProvider>
    </MotionConfig>
  );
}
