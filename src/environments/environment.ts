const localApiBaseUrl = 'http://localhost:5164/sms';
const localHosts = ['localhost', '127.0.0.1', '::1'];
const isRunningOnLocalHost =
  typeof window !== 'undefined' && localHosts.includes(window.location.hostname);

export const environment = {
  production: true,
  apiBaseUrl: isRunningOnLocalHost
    ? localApiBaseUrl
    : 'https://schoolmanagementsystem-asp-net.onrender.com/sms',
};
