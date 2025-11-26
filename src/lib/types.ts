

export type ServerStatus = {
  online: boolean;
  players: number;
  maxPlayers: number;
};

export type Comment = {
  id: number;
  author: string;
  avatarId: string;
  timestamp: string;
  content: string;
  replies?: Comment[];
  role?: UserRole;
};

export type CommunityPost = {
  id: number;
  title: string;
  author: string;
  avatarId: string;
  timestamp: string;
  content: string;
  votes: number;
  comments?: Comment[];
  role?: UserRole;
};

export type Rule = {
  title: string;
  description: string;
};

export type RuleCategory = {
  id: string;
  title: string;
  rules: Rule[];
};

export type MainRuleCategory = {
    id: string;
    title: string;
    categories: RuleCategory[];
}

export type WhitelistApplication = {
  id: number;
  applicant: string;
  discord: string;
  age: number;
  reason: string;
  experience: string;
  characterStory: string;
  status: 'En attente' | 'Approuvée' | 'Rejetée';
};

export type UserRole = 
  | 'user'
  | 'Fondateur'
  | 'Super Admin'
  | 'Admin Pole Légal'
  | 'Admin Pole Illégal'
  | 'modérateur'
  | 'helpeur'
  | 'animateur'
  | 'community manager'
  | 'Membre';

export const ALL_ROLES: UserRole[] = [
  'user',
  'Fondateur',
  'Super Admin',
  'Admin Pole Légal',
  'Admin Pole Illégal',
  'modérateur',
  'helpeur',
  'animateur',
  'community manager',
  'Membre'
];

export const ROLE_DISPLAY_NAMES: Record<UserRole, string> = {
    'user': 'Membre',
    'Membre': 'Membre',
    'Fondateur': 'Fondateur',
    'Super Admin': 'Super Admin',
    'Admin Pole Légal': 'Admin Pôle Légal',
    'Admin Pole Illégal': 'Admin Pôle Illégal',
    'modérateur': 'Modérateur',
    'helpeur': 'Helpeur',
    'animateur': 'Animateur',
    'community manager': 'Community Manager',
};


export const STAFF_ROLES: UserRole[] = ALL_ROLES.filter(r => r !== 'user' && r !== 'Membre');
export const ADMIN_ROLES: UserRole[] = ['Fondateur', 'Super Admin'];

// Définition des permissions granulaires
export type Permission = 
  | 'canManageWhitelist'
  | 'canBanUsers'
  | 'canEditRoles'
  | 'canDeleteMessages'
  | 'canPostAnnouncements';

export type Permissions = Partial<Record<Permission, boolean>>;

export const ALL_PERMISSIONS: { id: Permission; label: string; description: string }[] = [
    { id: 'canManageWhitelist', label: 'Gérer la Whitelist', description: 'Peut accepter ou rejeter les candidatures à la whitelist.' },
    { id: 'canBanUsers', label: 'Bannir des Utilisateurs', description: 'Peut bannir ou débannir des utilisateurs du serveur.' },
    { id: 'canEditRoles', label: 'Modifier les Rôles', description: 'Peut changer le rôle des autres utilisateurs (sauf Fondateur/Super Admin).' },
    { id: 'canDeleteMessages', label: 'Supprimer des Messages', description: 'Peut supprimer les messages des utilisateurs dans les sections communautaires.' },
    { id: 'canPostAnnouncements', label: 'Poster des Annonces', description: 'Peut créer des annonces globales sur le serveur.' },
];


export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  profileImageUrl?: string;
  role?: UserRole;
  banned?: boolean;
  permissions?: Permissions;
  bannedBy?: string;
  bannedAt?: any;
  lastLogin?: any; // For Firestore Timestamp
};

export type Organization = {
  id: number;
  name: string;
  type: 'Entreprise' | 'Groupe Illégal' | 'Club';
  subType?: 'Entreprise Légal' | 'Entreprise Illégal' | 'Organisation Officielle' | 'Gang Afro' | 'Gang Latino' | 'MC' | 'Cartel' | 'Organisation Criminelle' | 'Groupe GM';
  description: string;
  recruiting: boolean;
  logoId: string;
  imageId: string;
  discordUrl?: string;
};

export type OrganizationPost = {
  id: number;
  orgId: number;
  author: string;
  avatarId: string;
  timestamp: string;
  content: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  comments: Comment[];
  role?: UserRole;
};

export type UpdatePost = {
  id: string;
  title: string;
  category: 'server-updates' | 'rules-updates';
  content: string;
  authorId: string;
  authorName: string;
  createdAt: any; // Firestore Timestamp
};

export type UpdateCategory = {
  id: 'server-updates' | 'rules-updates';
  title: string;
  posts: UpdatePost[];
};

export type MusicTrack = {
    id: number;
    title: string;
    artist: string;
    duration: number; // in seconds
    url: string; // Placeholder for audio file URL
    coverArtId: string;
    likes: number;
    comments: Comment[];
};

export type MusicCategory = {
    id:string;
    title: string;
    tracks: MusicTrack[];
};

export type StaffNotification = {
    id: string;
    senderId: string;
    senderName: string;
    message: string;
    timestamp: string; // ISO 8601 format
    read: boolean;
};

export type IntranetPost = {
  id: string; // Firestore document ID
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  authorRole?: UserRole;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  createdAt: any; // Firestore Timestamp
  likes: string[]; // Array of user IDs who liked the post
  commentCount: number;
};

export type IntranetComment = {
    id: string; // Firestore document ID
    postId: string;
    authorId: string;
    authorName: string;
    authorAvatarUrl?: string;
    authorRole?: UserRole;
    content: string;
    createdAt: any; // Firestore Timestamp
};

export type ShopItem = {
    id: string;
    name: string;
    price: string; // The main price display (e.g., in outcoin)
    priceEur?: string; // The secondary price display in Euros
    description: string;
    imageId: string;
};

export type ShopSubCategory = {
    id: string;
    title: string;
    items: ShopItem[];
}

export type ShopCategory = {
    id: string;
    title: string;
    description: string;
    imageId: string;
    subCategories: ShopSubCategory[];
};
