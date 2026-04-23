import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '../types/database';

interface AuthUser {
  id: string;
  email: string;
}

interface ApiUser {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  role: User['role'];
  statut: User['statut'];
  avatar?: string;
  dateCreation?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  token: string;
  user: ApiUser;
}

interface AuthContextType {
  user: AuthUser | null;
  profile: User | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const apiBaseUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api`;
  const getAuthToken = () => localStorage.getItem('auth_token');
  const mapApiUserToProfile = (data: ApiUser): User => ({
    id: data.id,
    nom: data.nom,
    prenom: data.prenom,
    email: data.email,
    telephone: data.telephone,
    role: data.role,
    avatar: data.avatar,
    statut: data.statut,
    date_creation: data.dateCreation || '',
    created_at: data.createdAt || '',
    updated_at: data.updatedAt || '',
  });

  useEffect(() => {
    const token = getAuthToken();
    const savedUserId = localStorage.getItem('auth_user_id');
    if (!token || !savedUserId) {
      setLoading(false);
      return;
    }
    loadProfile(savedUserId);
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Session invalide');
      }
      const response = await fetch(`${apiBaseUrl}/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        throw new Error('Impossible de charger le profil');
      }
      const data = (await response.json()) as ApiUser;
      setUser({ id: data.id, email: data.email });
      setProfile(mapApiUserToProfile(data));
    } catch (error) {
      console.error('Error loading profile:', error);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user_id');
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, userData: Partial<User>) => {
    if (password.length < 6) {
      throw new Error('Le mot de passe doit contenir au moins 6 caractères');
    }

    const response = await fetch(`${apiBaseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        nom: userData.nom || '',
        prenom: userData.prenom || '',
        telephone: userData.telephone || '',
        role: userData.role || 'JOUEUR',
        password,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw new Error(errorBody?.message || "Impossible d'inscrire l'utilisateur");
    }
    const authResponse = (await response.json()) as AuthResponse;
    localStorage.setItem('auth_token', authResponse.token);
    localStorage.setItem('auth_user_id', authResponse.user.id);
    setUser({ id: authResponse.user.id, email: authResponse.user.email });
    setProfile(mapApiUserToProfile(authResponse.user));
  };

  const signIn = async (email: string, password: string) => {
    if (!password) {
      throw new Error('Mot de passe requis');
    }
    const response = await fetch(`${apiBaseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw new Error(errorBody?.message || 'Email ou mot de passe incorrect');
    }
    const authResponse = (await response.json()) as AuthResponse;
    localStorage.setItem('auth_token', authResponse.token);
    localStorage.setItem('auth_user_id', authResponse.user.id);
    setUser({ id: authResponse.user.id, email: authResponse.user.email });
    setProfile(mapApiUserToProfile(authResponse.user));
  };

  const signOut = async () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user_id');
    setUser(null);
    setProfile(null);
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) throw new Error('No user logged in');

    const token = getAuthToken();
    if (!token) {
      throw new Error('Session invalide');
    }

    const response = await fetch(`${apiBaseUrl}/users/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...(profile || {}),
        ...updates,
      }),
    });
    if (!response.ok) {
      throw new Error('Impossible de mettre a jour le profil');
    }
    await loadProfile(user.id);
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
