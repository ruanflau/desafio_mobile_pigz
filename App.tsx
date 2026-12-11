/**
  Ponto de entrada do app.
  @format
 */

import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './src/store';
import { MesasScreen } from './src/views/MesasScreen';

function App() {
  return (
    // Provider: deixa a store acessível para qualquer componente do app.
    <Provider store={store}>
      {/* PersistGate: só renderiza o app depois de ler as mesas salvas no AsyncStorage. */}
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          {/* Fundo branco no topo: ícones da barra de status escuros. */}
          <StatusBar barStyle="dark-content" />
          <MesasScreen />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
