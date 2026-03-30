import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

const oAuthConfig = {
  issuer: 'https://localhost:44393/',
  redirectUri: baseUrl,
  clientId: 'ToDoApp_App',
  responseType: 'code',
  scope: 'offline_access ToDoApp',
  requireHttps: true,
};

export const environment = {
  production: true,
  application: {
    baseUrl,
    name: 'ToDoApp',
  },
  oAuthConfig,
  apis: {
    default: {
      url: 'https://localhost:44393',
      rootNamespace: 'ToDoApp',
    },
    AbpAccountPublic: {
      url: oAuthConfig.issuer,
      rootNamespace: 'AbpAccountPublic',
    },
  },
  remoteEnv: {
    url: '/getEnvConfig',
    mergeStrategy: 'deepmerge'
  }
} as Environment;
