import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import mesasReducer from './slices/mesasSlice';

/*
    Persistência do slice de mesas no AsyncStorage.
    whitelist: só salva os dados. "status" e "erro" são do momento e não fazem
    sentido ao reabrir o app.
 */
const mesasPersistConfig = {
  key: 'mesas',
  storage: AsyncStorage,
  whitelist: ['itens', 'atualizadoEm'],
};

const rootReducer = combineReducers({
  mesas: persistReducer(mesasPersistConfig, mesasReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // As ações internas do redux-persist carregam funções; o Redux
        // reclamaria delas sem esta exceção.
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

/** Controla quando o estado salvo termina de ser lido do AsyncStorage. */
export const persistor = persistStore(store);

/** Tipos derivados da store, usados pelos hooks tipados. */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
