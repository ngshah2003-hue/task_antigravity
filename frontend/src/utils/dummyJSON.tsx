export const categoryJSON = {
  total: 2,
  records: [
    {
      _id: '682d96e1f390ec8e8773ca19',
      name: 'Wellness & Guidance Preferences',
      active: true,
      image: 'https://picsum.photos/204',
    },
    {
      _id: '66d7059ba0ddc6e77345c26f',
      name: 'Comfort & Support Techniques',
      active: false,
      image: 'https://picsum.photos/200',
    },
    {
      _id: '66d7059ba0ddc6e77345c29f',
      name: 'Your Birth Plan Basics',
      active: true,
      image: 'https://picsum.photos/201',
    },
  ],
};

export const questionJSON = {
  total: 3,
  records: [
    {
      _id: '66acc441c19be37365d7b4a3',
      questionName: 'What are your top wellness goals?',
      choices: ['Better sleep', 'Stress reduction', 'Improved nutrition', 'Increased energy'],
      multiSelect: true,
      category: {
        reference: '66acc441c19be37365d7b4a33q',
        name: 'Postpatrum',
      },
      active: true,
      createdAt: '2025-05-29T10:00:00Z',
      updatedAt: '2025-05-29T10:00:00Z',
    },
    {
      _id: '66acc441c19be37365d7b4a5',
      questionName: 'Which comfort techniques have you tried before?',
      choices: ['Breathing exercises', 'Massage', 'Warm bath', 'Visualization'],
      multiSelect: true,
      category: {
        reference: '66acc441c19be37365d7b4a33q',
        name: 'Postpatrum',
      },
      active: false,
      createdAt: '2025-05-29T10:05:00Z',
      updatedAt: '2025-05-29T10:05:00Z',
    },
    {
      _id: '66acc441c19be37365d7b4a7',
      questionName: 'Do you already have a birth plan in place?',
      choices: ['Yes', 'No', 'Still working on it'],
      multiSelect: false,
      category: {
        reference: '66acc441c19be37365d7b4a33q',
        name: 'Postpatrum',
      },
      active: true,
      createdAt: '2025-05-29T10:10:00Z',
      updatedAt: '2025-05-29T10:10:00Z',
    },
  ],
};

export const productCategoryJSON = [
  {
    _id: '66acc441c19be37365d7b4a3',
    name: 'Comfort',
    active: true,
    _createdAt: '2025-02-02T11:34:25.339Z',
  },
  {
    _id: '66acc441c19be37365d7b4a2',
    name: 'Postpartum',
    active: true,
    _createdAt: '2025-04-19T11:34:25.339Z',
  },
  {
    _id: '66acc441c19be37365d7b4a7',
    name: 'Mental Wellness',
    active: false,
    _createdAt: '2025-05-02T11:34:25.339Z',
  },
  {
    _id: '66acc441c19be37365d7b4a6',
    name: 'Baby Gear',
    active: true,
    _createdAt: '2025-05-28T11:34:25.339Z',
  },
  {
    _id: '66acc441c19be37365d7b4a5',
    name: 'Postpartum Care ',
    active: true,
    _createdAt: '2025-05-23T11:34:25.339Z',
  },
];

export const categoryDetaillsJSON = {
  _id: '682d9e5f64d1b81766586a58',
  name: 'Postpatrum',
  subCategories: [
    {
      name: 'dddd',
      _id: '66d7059ba0ddc6e77345c270',
    },
    {
      name: 'dddd',
      _id: '66d7059ba0ddc6e77345c272',
    },
    {
      name: 'dddd',
      _id: '66d7059ba0ddc6e77345c273',
    },
  ],
};

export const questionDetailsJSON = {
  _id: '682d9e5f64d1b81766586a58',
  name: 'Sample Question',
  isMultipleChoice: true,
  choices: ['Choice 1', 'Choice 2', 'Choice 3'],
  category: { reference: '682d96e1f390ec8e8773ca19', name: 'Wellness & Guidance Preferences' },
};

export const contactJSON = [
  {
    _id: '66acc441c19be37365d7b4a3',
    types: 1,
    name: 'Rayan',
    email: 'rayan@yopmail.com',
    message: 'This is from college',
    type: 'collegeAdmin',
    _createdAt: '2024-08-02T11:34:25.339Z',
  },
  {
    _id: '66acc441c19be37365d7b4a2',
    types: 1,
    name: 'Sreen',
    email: 'Sreen@yopmail.com',
    message: 'This is from college',
    type: 'collegeAdmin',
    _createdAt: '2024-08-02T11:34:25.339Z',
  },
];

export const questionFilterList = [
  { _id: '1', value: '1', title: 'Sigle', label: 'Sigle' },
  { _id: '2', value: '2', title: 'Multi Select', label: 'Multi Select' },
];

export const resourceJSON = {
  total: 4,
  records: [
    {
      _id: '68305b7f81b5b0ff38952646',
      title: 'Partner Support: How to Show Up During Labor',
      summary:
        'Image Edited lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed similique sint, a vel totam cumque, veritatis quisquam dicta eaque modi dolorem eius eos dolores! Provident porro assumenda voluptatibus deleniti fugit! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione suscipit tempora facere adipisci, dicta quod! Saepe minus neque alias itaque rem asperiores aliquid illo quidem? Sint quis deleniti id placeat! Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas laboriosam, maiores voluptates esse quaerat, consectetur, neque deserunt ad assumenda voluptatibus quam possimus labore pariatur amet officiis? Voluptatibus laudantium odit officiis.',
      category: 'JPG',
      mimeType: 1,
      active: true,
      attachments: [
        {
          image: 'https://picsum.photos/209',
          thumbnail: 'https://picsum.photos/210',
          index: '0',
          duration: 42,
          pages: 0,
          _id: '6833ec378e0d530e4f1ebe68',
        },
        {
          image: 'https://picsum.photos/202',
          thumbnail: 'https://picsum.photos/211',
          index: '0',
          duration: 42,
          pages: 0,
          _id: '6833ec378e0d530e4f1ebe60',
        },
        {
          image: 'https://picsum.photos/208',
          thumbnail: 'https://picsum.photos/222',
          index: '0',
          duration: 42,
          pages: 0,
          _id: '6833ec378e0d530e4f1ebe90',
        },
      ],
      _createdAt: '2025-05-23T11:26:55.480Z',
      _updatedAt: '2025-05-26T04:21:11.832Z',
    },
    {
      _id: '68305b7f81b5b0ff38952649',
      title: 'Coping After Loss: A Partner Guide',
      summary:
        'Support-focused guidance for partners navigating emotional impact after pregnancy loss. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis non quae vero nostrum! Omnis maiores ab temporibus soluta sint iste nihil obcaecati aliquid magni repellat, suscipit laboriosam iusto minima aut.',
      category: 'JPG',
      mimeType: 2,
      active: true,
      attachments: [
        {
          image: 'https://picsum.photos/205',
          thumbnail: 'https://picsum.photos/202',
          index: '0',
          duration: '',
          pages: '',
          _id: '6833ec378e0d530e4f1ebe68',
        },
      ],
      _createdAt: '2025-05-23T11:26:55.480Z',
      _updatedAt: '2025-05-26T04:21:11.832Z',
    },
    {
      _id: '68305be881b5b0ff38952655',
      title: 'Soothing Sounds for Postpartum Rest',
      summary: 'Hospital Bag Checklist',
      category: 'Img',
      mimeType: 3,
      active: true,
      attachments: [
        {
          image: 'https://yashtest.tiiny.site',
          thumbnail: '',
          index: '0',
          duration: 0,
          pages: 5,
          _id: '68305be881b5b0ff38952654',
        },
      ],
      _createdAt: '2025-05-23T11:28:40.872Z',
      _updatedAt: '2025-05-23T11:28:40.872Z',
    },
    {
      _id: '6830624efae28f6ecdd71c40',
      title: 'Postpartum Body Changes – What Normal',
      summary: 'Audio',
      category: 'Img',
      mimeType: 4,
      active: false,
      attachments: [
        {
          image: 'uploads/resource/1748001357956_1503148635012402.mp3',
          thumbnail: '',
          index: '0',
          duration: 42,
          pages: 0,
          _id: '6830624efae28f6ecdd71c3f',
        },
      ],
      _createdAt: '2025-05-23T11:55:58.010Z',
      _updatedAt: '2025-05-23T11:55:58.010Z',
    },
    {
      _id: 'Birth Positions Visual Guide',
      title: 'Guided Meditation for Prenatal Calm',
      summary: 'Audio',
      category: 'Img',
      mimeType: 2,
      active: true,
      attachments: [
        {
          image: 'https://picsum.photos/200',
          thumbnail: 'https://picsum.photos/200',
          index: '0',
          duration: 30,
          pages: 0,
          _id: '68306272fae28f6ecdd71c45',
        },
      ],
      _createdAt: '2025-05-23T11:56:34.715Z',
      _updatedAt: '2025-05-23T11:56:34.715Z',
    },
  ],
};
export const productJSON = {
  total: 4,
  records: [
    {
      _id: 'prod001',
      image: 'https://picsum.photos/201',
      name: 'Prenatal Vitamin Pack',
      category: {
        reference: 'cat001',
        name: 'Supplements',
      },
      price: 899.99,
      maternityKit: true,
    },
    {
      _id: 'prod002',
      name: 'Maternity Support Belt',
      image: 'https://picsum.photos/202',
      category: {
        reference: 'cat002',
        name: 'Apparel',
      },
      price: 1299.5,
      maternityKit: false,
    },
    {
      _id: 'prod003',
      name: 'Breastfeeding Starter Kit',
      image: 'https://picsum.photos/203',
      category: {
        reference: 'cat003',
        name: 'Feeding Essentials',
      },
      price: 1599.0,
      maternityKit: true,
    },
    {
      _id: 'prod004',
      name: 'Postpartum Recovery Box',
      image: 'https://picsum.photos/204',
      category: {
        reference: 'cat004',
        name: 'Recovery',
      },
      price: 1799.75,
      maternityKit: true,
    },
  ],
};

export const productDetailJSON = {
  id: '1',
  name: 'Organic Baby Blanket',
  price: '32.50',
  category: { value: 'blankets', label: 'Blankets', title: 'Blankets' },
  isMaternityKit: true,
  description: 'Soft organic cotton blanket for your newborn.',
  images: [
    { url: 'https://picsum.photos/205', file: null },
    { url: 'https://picsum.photos/206', file: null },
  ],
  stockStatus: 'in_stock',
};

export const userJSON = {
  total: 5,
  records: [
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      firstName: 'Emma',
      lastName: 'Watson',
      phoneCountry: '+33',
      phone: '9900990090',
      userType: 2,
      gender: 2,
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
      birthPartner: 1,
      friendAndFamily: 1,
    },
    {
      image: 'https://randomuser.me/api/portraits/women/15.jpg',
      _id: '66acc441c19be37365d7b4a2',
      firstName: 'Taylor',
      lastName: 'Swift',
      phoneCountry: '+33',
      phone: '9900990090',
      userType: 3,
      gender: 2,
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
      birthPartner: 1,
      friendAndFamily: 1,
    },
    {
      image: 'https://randomuser.me/api/portraits/women/16.jpg',
      _id: '66acc441c19be37365d7b4a3',
      firstName: 'Ariana',
      lastName: 'Grande',
      phoneCountry: '+33',
      phone: '9900990090',
      userType: 1,
      gender: 2,
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
      birthPartner: 1,
      friendAndFamily: 1,
    },
    {
      image: 'https://randomuser.me/api/portraits/women/19.jpg',
      _id: '66acc441c19be37365d7b4a4',
      firstName: 'Jennifer',
      lastName: 'Lopez',
      phoneCountry: '+33',
      phone: '9900990090',
      userType: 2,
      gender: 2,
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
      birthPartner: 1,
      friendAndFamily: 1,
    },
    {
      image: 'https://randomuser.me/api/portraits/women/18.jpg',
      _id: '66acc441c19be37365d7b4a5',
      firstName: 'Selena',
      lastName: 'Gomez',
      phoneCountry: '+33',
      phone: '9900990090',
      userType: 3,
      gender: 2,
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
      birthPartner: 1,
      friendAndFamily: 1,
    },
  ],
};
export const groupJSON = {
  total: 5,
  records: [
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      name: 'Emma',
      members: 3,
      createdAt: '2024-08-02T11:34:25.339Z',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      name: 'Emma',
      members: 3,
      createdAt: '2024-08-02T11:34:25.339Z',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      name: 'Emma',
      members: 3,
      createdAt: '2024-08-02T11:34:25.339Z',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      name: 'Emma',
      members: 3,
      createdAt: '2024-08-02T11:34:25.339Z',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      _id: '66acc441c19be37365d7b4a1',
      name: 'Emma',
      members: 3,
      createdAt: '2024-08-02T11:34:25.339Z',
    },
  ],
};

export const birthPartnerJSON = {
  total: 5,
  records: [
    {
      user: {
        image:
          'https://preview.keenthemes.com/metronic-v4/theme/assets/pages/media/profile/profile_user.jpg',
        _id: '66acc441c19be37365d7b4a1',
        firstName: 'Emma',
        lastName: 'Thompson',
        phoneCountry: '+33',
        phone: '9900990090',
        userType: 2,
      },
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      _id: 'bp1',
      firstName: 'Emma',
      lastName: 'Thompson',
      phoneCountry: '+33',
      phone: '9900999121',
      userType: 2,
      active: true,
      assistedBirths: 12,
      aiGuidanceStats: {
        sessionsUsed: 7,
        lastUsed: '2024-12-01T15:34:00.000Z',
      },
      ratingsReviews: {
        averageRating: 4.6,
        reviews: [
          {
            reviewer: 'Midwife Maria',
            comment: 'Very supportive and calm in intense situations.',
            rating: 5,
          },
          {
            reviewer: 'Mother Asha',
            comment: 'A dependable and empathetic birth partner.',
            rating: 4.2,
          },
        ],
      },
      performanceMetrics: {
        birthsAssistedSuccessfully: 11,
        communityEngagement: 'High',
        feedback: 'Consistently appreciated for responsiveness and empathy.',
      },
      createdAt: '2024-08-02T11:34:25.339Z',
      updatedAt: '2024-08-02T11:34:25.339Z',
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/men/15.jpg',
        _id: '66acc441c19be37365d7b4a2',
        firstName: 'Sarah',
        lastName: 'Chen',
        phoneCountry: '+33',
        phone: '9900990090',
        userType: 3,
      },
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      _id: 'bp2',
      firstName: 'Sarah',
      lastName: 'Chen',
      phoneCountry: '+33',
      phone: '9900998122',
      userType: 3,
      active: false,
      assistedBirths: 8,
      aiGuidanceStats: {
        sessionsUsed: 4,
        lastUsed: '2024-10-18T10:00:00.000Z',
      },
      ratingsReviews: {
        averageRating: 4.1,
        reviews: [
          {
            reviewer: 'Midwife Tanya',
            comment: 'Good under pressure, though needs clearer communication.',
            rating: 4.0,
          },
        ],
      },
      performanceMetrics: {
        birthsAssistedSuccessfully: 7,
        communityEngagement: 'Moderate',
        feedback: 'Generally reliable and calm demeanor.',
      },
      createdAt: '2024-08-01T10:20:25.339Z',
      updatedAt: '2024-08-03T12:34:25.339Z',
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/men/16.jpg',
        _id: '66acc441c19be37365d7b4a3',
        firstName: 'Maria',
        lastName: 'Rodriguez',
        phoneCountry: '+33',
        phone: '9900990090',
        userType: 1,
      },
      image: 'https://randomuser.me/api/portraits/women/3.jpg',
      _id: 'bp3',
      firstName: 'Maria',
      lastName: 'Rodriguez',
      phoneCountry: '+33',
      phone: '9900998233',
      userType: 1,
      active: true,
      assistedBirths: 15,
      aiGuidanceStats: {
        sessionsUsed: 9,
        lastUsed: '2024-11-12T08:45:00.000Z',
      },
      ratingsReviews: {
        averageRating: 4.9,
        reviews: [
          {
            reviewer: 'Dr. Malik',
            comment: 'Extremely professional and intuitive.',
            rating: 5,
          },
        ],
      },
      performanceMetrics: {
        birthsAssistedSuccessfully: 15,
        communityEngagement: 'Excellent',
        feedback: 'Frequently requested and praised.',
      },
      createdAt: '2024-07-31T08:15:25.339Z',
      updatedAt: '2024-08-02T09:40:25.339Z',
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/men/19.jpg',
        _id: '66acc441c19be37365d7b4a4',
        firstName: 'Rachel',
        lastName: 'Kim',
        phoneCountry: '+33',
        phone: '9900990090',
        userType: 2,
      },
      image: 'https://randomuser.me/api/portraits/women/4.jpg',
      _id: 'bp4',
      firstName: 'Rachel',
      lastName: 'Kim',
      phoneCountry: '+33',
      phone: '9900998344',
      userType: 2,
      active: false,
      assistedBirths: 5,
      aiGuidanceStats: {
        sessionsUsed: 2,
        lastUsed: '2024-09-10T12:00:00.000Z',
      },
      ratingsReviews: {
        averageRating: 3.8,
        reviews: [
          {
            reviewer: 'Mother Sheila',
            comment: 'Nice presence, but not very experienced.',
            rating: 3.5,
          },
        ],
      },
      performanceMetrics: {
        birthsAssistedSuccessfully: 4,
        communityEngagement: 'Low',
        feedback: 'Could benefit from more training.',
      },
      createdAt: '2024-07-30T14:50:25.339Z',
      updatedAt: '2024-08-01T16:45:25.339Z',
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/men/18.jpg',
        _id: '66acc441c19be37365d7b4a5',
        firstName: 'Olivia',
        lastName: 'Patel',
        phoneCountry: '+33',
        phone: '9900990090',
        userType: 3,
      },
      image: 'https://randomuser.me/api/portraits/women/5.jpg',
      _id: 'bp5',
      firstName: 'Olivia',
      lastName: 'Patel',
      phoneCountry: '+33',
      phone: '9900998455',
      userType: 3,
      active: true,
      assistedBirths: 10,
      aiGuidanceStats: {
        sessionsUsed: 6,
        lastUsed: '2024-11-28T18:20:00.000Z',
      },
      ratingsReviews: {
        averageRating: 4.4,
        reviews: [
          {
            reviewer: 'Midwife Hanna',
            comment: 'Friendly and present, shows leadership.',
            rating: 4.5,
          },
        ],
      },
      performanceMetrics: {
        birthsAssistedSuccessfully: 10,
        communityEngagement: 'Good',
        feedback: 'A positive influence on team dynamics.',
      },
      createdAt: '2024-08-02T07:25:25.339Z',
      updatedAt: '2024-08-04T11:15:25.339Z',
    },
  ],
};

export const familyFriendsJSON = {
  total: 5,
  records: [
    {
      user: {
        image: 'https://randomuser.me/api/portraits/women/20.jpg',
        _id: 'ff1',
        firstName: 'James',
        lastName: 'Thompson',
        phoneCountry: '+33',
        phone: '9900990091',
        userType: 4,
      },
      birthPartner: {
        _id: 'bp1',
        firstName: 'Emma',
        lastName: 'Thompson',
      },
      image: 'https://randomuser.me/api/portraits/women/21.jpg',
      _id: 'ff1',
      firstName: 'Jimi',
      lastName: 'Thompson',
      phoneCountry: '+33',
      phone: '9900990091',
      relationship: 'Husband',
      active: true,
      birthUpdates: {
        total: 25,
        lastUpdate: '2025-06-03T10:30:00Z',
      },
      messagingStats: {
        total: 150,
        voiceNotes: 10,
        textMessages: 135,
        mediaShared: 5,
      },
      giftStats: {
        shared: 3,
        lastGift: '2025-06-02T15:45:00Z',
      },
      contentModeration: {
        reports: 0,
        warnings: 0,
        status: 'good',
      },
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/women/22.jpg',
        _id: 'ff2',
        firstName: 'Li',
        lastName: 'Chen',
        phoneCountry: '+33',
        phone: '9900990092',
        userType: 4,
      },
      birthPartner: {
        _id: 'bp2',
        firstName: 'Sarah',
        lastName: 'Chen',
      },
      image: 'https://randomuser.me/api/portraits/women/23.jpg',
      _id: 'ff2',
      firstName: 'Li',
      lastName: 'Chen',
      phoneCountry: '+33',
      phone: '9900990092',
      relationship: 'Sister',
      active: true,
      birthUpdates: {
        total: 18,
        lastUpdate: '2025-06-03T09:15:00Z',
      },
      messagingStats: {
        total: 120,
        voiceNotes: 15,
        textMessages: 100,
        mediaShared: 5,
      },
      giftStats: {
        shared: 2,
        lastGift: '2025-06-01T14:20:00Z',
      },
      contentModeration: {
        reports: 0,
        warnings: 0,
        status: 'good',
      },
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/women/24.jpg',
        _id: 'ff3',
        firstName: 'Carlos',
        lastName: 'Rodriguez',
        phoneCountry: '+33',
        phone: '9900990093',
        userType: 4,
      },
      birthPartner: {
        _id: 'bp3',
        firstName: 'Maria',
        lastName: 'Rodriguez',
      },
      image: 'https://randomuser.me/api/portraits/women/25.jpg',
      _id: 'ff3',
      firstName: 'Avani',
      lastName: 'Rodriguez',
      phoneCountry: '+33',
      phone: '9900990093',
      relationship: 'Brother',
      active: true,
      birthUpdates: {
        total: 30,
        lastUpdate: '2025-06-03T11:00:00Z',
      },
      messagingStats: {
        total: 200,
        voiceNotes: 20,
        textMessages: 170,
        mediaShared: 10,
      },
      giftStats: {
        shared: 4,
        lastGift: '2025-06-03T08:30:00Z',
      },
      contentModeration: {
        reports: 1,
        warnings: 1,
        status: 'warning',
      },
    },
    {
      user: {
        image: 'https://randomuser.me/api/portraits/women/26.jpg',
        _id: 'ff4',
        firstName: 'Imean',
        lastName: 'Kim',
        phoneCountry: '+33',
        phone: '9900990094',
        userType: 4,
      },
      birthPartner: {
        _id: 'bp4',
        firstName: 'Rachel',
        lastName: 'Kim',
      },
      image: 'https://randomuser.me/api/portraits/women/27.jpg',
      _id: 'ff4',
      firstName: 'Min',
      lastName: 'Kim',
      phoneCountry: '+33',
      phone: '9900990094',
      relationship: 'Mother',
      active: false,
      birthUpdates: {
        total: 12,
        lastUpdate: '2025-06-02T16:45:00Z',
      },
      messagingStats: {
        total: 80,
        voiceNotes: 5,
        textMessages: 70,
        mediaShared: 5,
      },
      giftStats: {
        shared: 1,
        lastGift: '2025-05-30T12:15:00Z',
      },
      contentModeration: {
        reports: 2,
        warnings: 1,
        status: 'restricted',
      },
    },
    {
      user: {
        image: 'https://preview.keenthemes.com/metronic8/demo1/assets/media/avatars/300-2.jpg',
        _id: 'ff5',
        firstName: 'Raj',
        lastName: 'Patel',
        phoneCountry: '+33',
        phone: '9900990095',
        userType: 4,
      },
      birthPartner: {
        _id: 'bp5',
        firstName: 'Olivia',
        lastName: 'Patel',
      },
      image: 'https://preview.keenthemes.com/metronic8/demo1/assets/media/avatars/300-18.jpg',
      _id: 'ff5',
      firstName: 'Krina',
      lastName: 'Patel',
      phoneCountry: '+33',
      phone: '9900990095',
      relationship: 'Husband',
      active: true,
      birthUpdates: {
        total: 22,
        lastUpdate: '2025-06-03T10:00:00Z',
      },
      messagingStats: {
        total: 160,
        voiceNotes: 12,
        textMessages: 140,
        mediaShared: 8,
      },
      giftStats: {
        shared: 3,
        lastGift: '2025-06-02T19:30:00Z',
      },
      contentModeration: {
        reports: 0,
        warnings: 0,
        status: 'good',
      },
    },
  ],
};

export const birthingPersonGiftRegistry = {
  total: 12,
  records: [
    {
      _id: '68594747b040ee1b7b008186',
      product: {
        reference: '6859471db040ee1b7b00817f',
        name: 'Comfort Pillow for Sleep',
        description:
          'A thoughtfully curated bundle featuring newborn must-haves—soft swaddles, organic onesies, baby-safe toiletries, and more. Perfect for first-time parents to feel prepared and supported from day one.',
        active: true,
        url: 'http://admin.freekel.imperoserver.in/skincare-products-management',
        category: {
          reference: '68467e607065db986804f7cb',
          name: 'Sleep & Comfort',
        },
        maternityKit: true,
      },
      isPicked: true,
      birthingPerson: {
        reference: '685941cf9f19865b5c042606',
        firstName: 'Samnatha',
        lastName: 'P',
        image: 'uploads/user/1750743604622_942124201414845.jpg',
        thumbnail: 'uploads/userThumbnail/1750743604795_7564764697016845.jpg',
        userType: 2,
      },
      pickedBy: {
        reference: '685943de9f19865b5c042626',
        firstName: 'Mssi',
        lastName: 'Roy',
        // image: 'https://randomuser.me/api/portraits/men/44.jpg',
        thumbnail: 'uploads/userThumbnail/1750682710799_3050252188971011.jpg',
        userType: 2,
        pickedAt: '2025-06-23T12:23:56.706Z',
      },
      _createdAt: '2025-06-23T12:23:35.661Z',
      _updatedAt: '2025-06-23T12:23:56.706Z',
    },
    {
      _id: '68594747b040ee1b7b008187',
      product: {
        reference: '6859471db040ee1b7b008180',
        name: 'Organic Baby Care Bundle',
        description:
          'Complete baby care set with organic shampoo, lotion, diapers, and gentle wipes. All natural ingredients safe for sensitive newborn skin.',
        active: true,
        url: 'http://admin.freekel.imperoserver.in/baby-care-products',
        category: {
          reference: '68467e607065db986804f7cc',
          name: 'Baby Care',
        },
        maternityKit: false,
      },
      isPicked: false,
      birthingPerson: {
        reference: '685941cf9f19865b5c042606',
        firstName: 'Samnatha',
        lastName: 'P',
        image: 'uploads/user/1750743604622_942124201414845.jpg',
        thumbnail: 'uploads/userThumbnail/1750743604795_7564764697016845.jpg',
        userType: 2,
      },
      _createdAt: '2025-06-23T10:15:00.000Z',
      _updatedAt: '2025-06-23T10:15:00.000Z',
    },
    {
      _id: '68594747b040ee1b7b008188',
      product: {
        reference: '6859471db040ee1b7b008181',
        name: 'Nursing Essentials Kit',
        description:
          'Everything needed for comfortable nursing - soft cushions, nursing covers, breast pump accessories, and soothing balms.',
        active: true,
        url: 'http://admin.freekel.imperoserver.in/nursing-products',
        category: {
          reference: '68467e607065db986804f7cd',
          name: 'Nursing',
        },
        maternityKit: true,
      },
      isPicked: true,
      birthingPerson: {
        reference: '685941cf9f19865b5c042606',
        firstName: 'Samnatha',
        lastName: 'P',
        image: 'uploads/user/1750743604622_942124201414845.jpg',
        thumbnail: 'uploads/userThumbnail/1750743604795_7564764697016845.jpg',
        userType: 2,
      },
      pickedBy: {
        reference: '685943de9f19865b5c042627',
        firstName: 'Jennifer',
        lastName: 'Smith',
        image: 'https://randomuser.me/api/portraits/men/46.jpg',
        thumbnail: 'uploads/userThumbnail/1750682710799_3050252188971012.jpg',
        userType: 2,
        pickedAt: '2025-06-22T15:30:00.000Z',
      },
      _createdAt: '2025-06-22T09:20:00.000Z',
      _updatedAt: '2025-06-22T15:30:00.000Z',
    },
    {
      _id: '68594747b040ee1b7b008189',
      product: {
        reference: '6859471db040ee1b7b008182',
        name: 'Baby Monitor with Camera',
        description:
          'Advanced baby monitor with HD camera, night vision, two-way audio, and mobile app connectivity for peace of mind.',
        active: true,
        url: 'http://admin.freekel.imperoserver.in/tech-products',
        category: {
          reference: '68467e607065db986804f7ce',
          name: 'Technology',
        },
        maternityKit: false,
      },
      isPicked: false,
      birthingPerson: {
        reference: '685941cf9f19865b5c042606',
        firstName: 'Samnatha',
        lastName: 'P',
        image: 'https://randomuser.me/api/portraits/men/47.jpg',
        thumbnail: 'uploads/userThumbnail/1750743604795_7564764697016845.jpg',
        userType: 2,
      },
      _createdAt: '2025-06-21T14:45:00.000Z',
      _updatedAt: '2025-06-21T14:45:00.000Z',
    },
  ],
};

export const userStatusList = [
  { _id: '1', value: 1, title: 'Active', label: 'Active' },
  { _id: '2', value: 2, title: 'Deactivate', label: 'Deactivate' },
];

export const productCategoryList = [
  { _id: '1', value: 1, title: 'Postpatrum', label: 'Postpatrum' },
  { _id: '2', value: 2, title: 'Comfort', label: 'Comfort' },
  { _id: '3', value: 3, title: 'Wellness', label: 'Wellness' },
];

export const maternityKitFilter = [
  { _id: '1', value: 1, title: 'Yes', label: 'Yes' },
  { _id: '2', value: 2, title: 'No', label: 'No' },
];

export const questionTypeFilter = [
  { _id: '1', value: 1, title: 'Single', label: 'Single' },
  { _id: '2', value: 2, title: 'Multi Choice', label: 'Multi Choice' },
];
