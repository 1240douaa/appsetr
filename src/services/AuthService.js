// src/services/authService.js
import { api } from './api';

export const authService = {
  // Connexion
  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login', {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      console.error('Erreur login service:', error);
      throw error;
    }
  },

  // Déconnexion
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Erreur logout service:', error);
    }
  },

  // Vérifier le token
  verifyToken: async (token) => {
    try {
      const response = await api.post('/auth/verify', { token });
      return response.data;
    } catch (error) {
      console.error('Erreur vérification token:', error);
      return { valid: false };
    }
  },
};