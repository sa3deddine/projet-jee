export type UserRole = 'SUPER_ADMIN' | 'GESTIONNAIRE' | 'RESPONSABLE_CLUB' | 'JOUEUR' | 'ARBITRE';
export type UserStatut = 'ACTIF' | 'INACTIF' | 'SUSPENDU';
export type SurfaceType = 'GAZON_NATUREL' | 'SYNTHETIQUE' | 'SALLE';
export type TerrainStatut = 'ACTIF' | 'INACTIF' | 'MAINTENANCE';
export type CreneauStatut = 'LIBRE' | 'RESERVE' | 'BLOQUE';
export type ReservationStatut = 'EN_ATTENTE' | 'CONFIRMEE' | 'ANNULEE' | 'TERMINEE' | 'NO_SHOW';
export type PaiementMethode = 'CARTE_BANCAIRE' | 'PAYPAL' | 'VIREMENT' | 'ESPECES' | 'CHEQUE';
export type TournoiFormat = 'ELIMINATION_DIRECTE' | 'GROUPES_PLAYOFFS' | 'CHAMPIONNAT' | 'GROUPES_SEULEMENT';
export type MatchPhase = 'GROUPES' | 'HUITIEMES' | 'QUARTS' | 'DEMIES' | 'TROISIEME_PLACE' | 'FINALE';
export type MatchStatut = 'PROGRAMME' | 'EN_COURS' | 'TERMINE' | 'REPORTE' | 'ANNULE';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  role: UserRole;
  avatar?: string;
  statut: UserStatut;
  date_creation: string;
  created_at: string;
  updated_at: string;
}

export interface Terrain {
  id: number;
  nom: string;
  description?: string;
  type_surface: SurfaceType;
  longueur: number;
  largeur: number;
  capacite: number;
  adresse: string;
  gps_lat?: number;
  gps_lng?: number;
  tarif_horaire: number;
  statut: TerrainStatut;
  photos: string[];
  equipements: string[];
  gestionnaire_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Creneau {
  id: number;
  terrain_id: number;
  date: string;
  heure_debut: string;
  heure_fin: string;
  prix: number;
  statut: CreneauStatut;
  type_recurrence?: string;
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  id: string;
  user_id: string;
  creneau_id: number;
  date_reservation: string;
  nb_joueurs: number;
  statut: ReservationStatut;
  montant_total: number;
  code_confirmation: string;
  mode_paiement?: string;
  note_client?: string;
  created_at: string;
  updated_at: string;
}

export interface Paiement {
  id: string;
  reservation_id: string;
  montant: number;
  date: string;
  methode: PaiementMethode;
  statut: string;
  reference_externe?: string;
  facture_pdf?: string;
  created_at: string;
  updated_at: string;
}

export interface Tournoi {
  id: number;
  nom: string;
  description?: string;
  date_debut: string;
  date_fin: string;
  format: TournoiFormat;
  nb_equipes_max: number;
  frais_inscription: number;
  statut: string;
  affiche?: string;
  reglement?: string;
  gestionnaire_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Equipe {
  id: number;
  nom: string;
  logo?: string;
  couleur_primaire: string;
  couleur_secondaire: string;
  date_creation: string;
  description?: string;
  classement_general: number;
  responsable_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Joueur {
  id: number;
  equipe_id: number;
  nom: string;
  prenom: string;
  date_naissance?: string;
  poste?: string;
  numero_maillot?: number;
  photo?: string;
  statut: string;
  created_at: string;
  updated_at: string;
}

export interface Match {
  id: number;
  tournoi_id: number;
  equipe1_id?: number;
  equipe2_id?: number;
  terrain_id?: number;
  arbitre_id?: string;
  date_heure: string;
  score_equipe1: number;
  score_equipe2: number;
  phase: MatchPhase;
  statut: MatchStatut;
  duree_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface Groupe {
  id: number;
  tournoi_id: number;
  nom: string;
  phase: string;
  ordre: number;
  created_at: string;
  updated_at: string;
}

export interface StatistiqueJoueur {
  id: number;
  joueur_id: number;
  match_id: number;
  buts: number;
  passes: number;
  cartons_jaunes: number;
  cartons_rouges: number;
  minutes_jouees: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: number;
  user_id: string;
  titre: string;
  message: string;
  type: string;
  est_lu: boolean;
  date_creation: string;
  created_at: string;
}

export interface TournoiEquipe {
  tournoi_id: number;
  equipe_id: number;
  date_inscription: string;
  statut_paiement: string;
}

export interface GroupeEquipe {
  groupe_id: number;
  equipe_id: number;
}
