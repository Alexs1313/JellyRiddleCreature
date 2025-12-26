import { NavigationContainer } from '@react-navigation/native';

import { useEffect, useState } from 'react';
import Jellyriddlecreatureld from './Jellyriddlecreaturesrc/Jellyriddlecreaturecmpnts/Jellyriddlecreatureld';
import Jellyriddlecreaturerts from './Jellyriddlecreaturesrc/Jellyriddlecreaturenv/Jellyriddlecreaturerts';
import { ContextProvider } from './Jellyriddlecreaturesrc/Jellyriddlecreaturestr/jellyriddlecreaturecntxt';
import Toast from 'react-native-toast-message';

const App = () => {
  const [isLdng, setIsLdng] = useState(true);

  useEffect(() => {
    const ldngtmr = setTimeout(() => {
      setIsLdng(false);
    }, 6000);

    return () => clearTimeout(ldngtmr);
  }, []);

  return (
    <NavigationContainer>
      <ContextProvider>
        {isLdng ? <Jellyriddlecreatureld /> : <Jellyriddlecreaturerts />}
        <Toast position="top" topOffset={40} />
      </ContextProvider>
    </NavigationContainer>
  );
};

export default App;
