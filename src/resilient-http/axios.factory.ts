import { ResilientHttpOptions } from './resilient-http.types';
import axios, { AxiosInstance } from 'axios';
import { createPooledAgents } from './agents';

export function createAxiosInstance(
  options: ResilientHttpOptions,
): AxiosInstance {
  const { httpAgent, httpsAgent } = createPooledAgents(options.keepAlive);

  return axios.create({
    baseURL: options.baseURL,
    timeout: options.timeoutMs ?? 10_000,
    headers: options.headers,
    httpAgent: httpAgent,
    httpsAgent: httpsAgent,
  });
}
