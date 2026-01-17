export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api', // URL de votre Gateway
  apiVersion: 'v1',
  endpoints: {
    auth: '/auth',
    users: '/users',
    events: '/events',
    tickets: '/tickets',
    payments: '/payments'
  }
};