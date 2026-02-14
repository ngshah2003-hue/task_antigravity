export type UserRecord = {
  _id: string;
  image: string;
  firstName: string;
  lastName: string;
  phoneCountry: string;
  phone: string;
  userType: number;
  createdAt: string;
  updatedAt: string;
};

export type GroupRecord = {
  _id: string;
  name: string;
  image: string;
  members: number;
};

export type EmbeddedUser = Omit<UserRecord, 'createdAt' | 'updatedAt'>;

export type FamilyFriendRecord = {
  user: EmbeddedUser;
  birthPartner: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  _id: string;
  image: string;
  firstName: string;
  lastName: string;
  phoneCountry: string;
  phone: string;
  relationship: string;
  active: boolean;
  birthUpdates: {
    total: number;
    lastUpdate: string;
  };
  messagingStats: {
    total: number;
    voiceNotes: number;
    textMessages: number;
    mediaShared: number;
  };
  giftStats: {
    shared: number;
    lastGift: string;
  };
  contentModeration: {
    reports: number;
    warnings: number;
    status: string;
  };
};

export type ProductRecord = {
  _id: string;
  name: string;
  category: {
    reference: string;
    name: string;
  };
  price: number;
  maternityKit: boolean;
};

export type BirthPartnerRecord = {
  _id: string;
  image: string;
  firstName: string;
  lastName: string;
  phoneCountry: string;
  phone: string;
  userType: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  assistedBirths: number;

  user: {
    _id: string;
    image: string;
    firstName: string;
    lastName: string;
    phoneCountry: string;
    phone: string;
    userType: number;
  };

  aiGuidanceStats: {
    sessionsUsed: number;
    lastUsed: string;
  };

  ratingsReviews: {
    averageRating: number;
    reviews: {
      reviewer: string;
      comment: string;
      rating: number;
    }[];
  };

  performanceMetrics: {
    birthsAssistedSuccessfully: number;
    communityEngagement: string;
    feedback: string;
  };
};
