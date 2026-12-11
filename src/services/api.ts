import axios from 'axios';
import { Platform } from 'react-native';

/**
 * Endereço da API (json-server rodando no seu PC, porta 3000).
 * - Emulador Android: o "localhost" do PC é acessado por 10.0.2.2.
 * - Simulador iOS: não existe kkk
 */
const BASE_URL = Platform.select({
  android: 'http://10.0.2.2:3000',
  default: 'http://localhost:3000',
});

/** Instância única do axios, reaproveitada por todos os services. */
export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 s: em aparelho fraco ou rede ruim, não trava para sempre
});
