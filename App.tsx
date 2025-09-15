import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import { colors } from './src/theme/colors';
import AIAdvisorSheet from './src/components/AIAdvisorSheet';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SecureStore from 'expo-secure-store';
import { setOandaCredentials, getDefaultCredentials } from './src/services/oandaService';

export default function App() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);
  const [currencyPair, setCurrencyPair] = useState<string>('');
  const [selectedInterval, setSelectedInterval] = useState<number>(5);
  
  // Initialize OANDA credentials
  useEffect(() => {
    initializeOandaCredentials();
  }, []);
  
  const initializeOandaCredentials = async () => {
    try {
      // Try to load saved credentials
      const savedApiKey = await SecureStore.getItemAsync('oanda_api_key');
      const savedAccountId = await SecureStore.getItemAsync('oanda_account_id');
      
      if (savedApiKey && savedAccountId) {
        // Use saved credentials
        setOandaCredentials(savedApiKey, savedAccountId);
      } else {
        // Use default credentials
        const { apiKey, accountId } = getDefaultCredentials();
        setOandaCredentials(apiKey, accountId);
      }
    } catch (error) {
      console.error('Error initializing OANDA credentials:', error);
      // Fallback to default credentials
      const { apiKey, accountId } = getDefaultCredentials();
      setOandaCredentials(apiKey, accountId);
    }
  };

  const navTheme: Theme = useMemo(
    () => ({
      ...DefaultTheme,
      dark: true,
      colors: {
        ...DefaultTheme.colors,
        background: colors.background,
        card: colors.background,
        border: 'transparent',
        text: colors.text,
        primary: colors.accent,
      },
    }),
    []
  );

  const openAdvisor = useCallback((newChartData: any[] = [], newCurrencyPair: string = '', newSelectedInterval: number = 5) => {
    setChartData(newChartData);
    setCurrencyPair(newCurrencyPair);
    setSelectedInterval(newSelectedInterval);
    setSheetOpen(true);
  }, []);
  
  const closeAdvisor = useCallback(() => setSheetOpen(false), []);

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="light" />
        <RootNavigator onPressPlus={openAdvisor} overlayVisible={sheetOpen} />
        <AIAdvisorSheet 
          visible={sheetOpen} 
          onClose={closeAdvisor} 
          chartData={chartData}
          currencyPair={currencyPair}
          selectedInterval={selectedInterval}
        />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
