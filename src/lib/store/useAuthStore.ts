import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string
}

interface AuthState {
  user: User | null;
  token: string | null;
  currentWorkspaceId: string | null;
  setAuth: (user: User, token: string) => void;
  setWorkspace: (workspaceId: string) => void;
  logout: () => void;
}

export const useAuthStore =  create<AuthState>() (
  persist(
    (set) => ({
      user: null,
      token: null,
      currentWorkspaceId: null,
      
      setAuth: (user, token) => set({ user, token }),
      
      setWorkspace: (workspaceId) => set({ currentWorkspaceId: workspaceId }),
      
      logout: () => set({ user: null, token: null, currentWorkspaceId: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
)