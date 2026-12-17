
import React, {useEffect, useState} from 'react';

import {KeyboardProvider} from 'react-native-keyboard-controller';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import RootNavigation from './src/navigation/RootNavigation';

import {LanguageProvider} from './src/context/LanguageContext';

import SplashScreen from './src/screen/SplashScreen'; 

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{flex: 1}}
        edges={['bottom']}>

        {showSplash ? (
          <SplashScreen />
        ) : (
          <KeyboardProvider>
            <LanguageProvider>
              <NavigationContainer>
                <RootNavigation />
              </NavigationContainer>
            </LanguageProvider>
          </KeyboardProvider>
        )}

      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;


















// import React from 'react';

// import {KeyboardProvider} from 'react-native-keyboard-controller';

// import {
//   NavigationContainer,
// } from '@react-navigation/native';

// import {
//   SafeAreaProvider,
//   SafeAreaView,
// } from 'react-native-safe-area-context';

// import RootNavigation from './src/navigation/RootNavigation';

// import {LanguageProvider} from './src/context/LanguageContext';

// const App = () => {
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView
//         style={{flex: 1}}
//         edges={['bottom']}>

//         <KeyboardProvider>
//           <LanguageProvider>
//             <NavigationContainer>
//               <RootNavigation />
//             </NavigationContainer>
//           </LanguageProvider>
//         </KeyboardProvider>

//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// export default App;











