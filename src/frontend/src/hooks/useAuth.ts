import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const {
    identity,
    login,
    clear,
    loginStatus,
    isInitializing,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError,
  } = useInternetIdentity();

  const isAuthenticated = !!identity && isLoginSuccess;
  const isLoading = isInitializing || isLoggingIn;

  return {
    identity,
    isAuthenticated,
    isLoading,
    isInitializing,
    isLoggingIn,
    isLoginError,
    loginError,
    loginStatus,
    login,
    logout: clear,
  };
}
