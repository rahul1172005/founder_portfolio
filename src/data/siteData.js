export const SITE_INFO = {
  title: 'Deva Naman - Meditation Facilitator And Therapist In India',
  logoUrl: 'https://www.devanaman.com/wp-content/uploads/2020/06/Untitled-2.png',
  welcomePhotoUrl: 'https://www.devanaman.com/wp-content/uploads/2021/07/Sw-Deva-Naman-16.jpg',
  photographerPhotoUrl: 'https://www.devanaman.com/wp-content/uploads/2020/06/devanaman.jpg.webp',
  wandererPhotoUrl: 'https://www.devanaman.com/wp-content/uploads/2020/06/DSC01669-768x510.jpg.webp',
  facilitatorPhotoUrl: 'https://www.devanaman.com/wp-content/uploads/2021/07/FB_IMG_1606466919437.jpg',
  oshoPhotoUrl: 'https://www.devanaman.com/wp-content/uploads/2023/07/osho199.jpg',
  contactBgUrl: 'https://www.devanaman.com/wp-content/uploads/2020/06/pixie_1592901684142-1536x1026-1-1536x1536.png',
  testimonyCandleUrl: 'https://www.devanaman.com/wp-content/uploads/2021/10/buddha-golden-statuette-religion-ritual-spiritual-calm-meditation-culture-asian-ambiance-aura_t20_nLaY3R.jpg',
  eventBalloonUrl: 'https://www.devanaman.com/wp-content/uploads/2021/07/FB_IMG_1627390797931.jpg',
};

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'http://facebook.com/yesdevanaman', color: '#4A73C9' },
  { name: 'Instagram', href: 'http://instagram.com/swamidevanaman', color: '#405DE6' },
  { name: 'Twitter', href: 'http://twitter.com/devanaman', color: '#1DA1F2' },
  { name: 'Pinterest', href: 'https://in.pinterest.com/yesdevanaman/', color: '#BD081C' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/devanaman/', color: '#0077B5' },
  { name: 'Telegram', href: 'https://t.me/devanaman', color: '#0088cc' },
];

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery/' },
  {
    label: 'Blog',
    to: '/namans-blog/',
    children: [
      { label: 'Osho', to: '/osho/' },
      { label: 'Osho Says', to: '/osho-says/' },
      { label: 'Meditations', to: '/category/meditations/' },
      { label: 'Osho Meditation Centers', to: '/category/osho-meditation-centers/' },
    ],
  },
  {
    label: 'Contact',
    to: '/contact-us/',
    children: [
      { label: 'Write us', to: '/contact-us/' },
      { label: 'Testimony form', to: '/testimony-form/' },
    ],
  },
  {
    label: 'Events',
    to: '/events/',
    children: [{ label: 'Calendar', to: '/events/' }],
  },
];

export const HERO_SLIDES = [
  {
    title: 'Deva Naman',
    subtitle: 'Learning through sharing',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/07/Sw-Deva-Naman-16-1536x1024.jpg',
  },
  {
    title: 'Way of the white clouds',
    subtitle: 'On the way to Oshogram',
    image: 'https://www.devanaman.com/wp-content/uploads/2020/06/pixie_1592901637542-1536x863-1.png',
  },
  {
    title: 'Leh Trip',
    subtitle: 'Stupas of Monks in Leh',
    image: 'https://www.devanaman.com/wp-content/uploads/2020/06/DSC02350-scaled.jpg',
  },
  {
    title: 'Dharamshala - view from Osho Nisarga',
    subtitle: '',
    image: 'https://www.devanaman.com/wp-content/uploads/2024/04/IMG20240325181841-EDIT-scaled.jpg',
  },
  {
    title: 'Maitreya Monastery',
    subtitle: '',
    image: 'https://www.devanaman.com/wp-content/uploads/2020/06/DSC01887-scaled.jpg',
  },
  {
    title: 'Looking Through Camera',
    subtitle: '',
    image: 'https://www.devanaman.com/wp-content/uploads/2020/06/DSC01442-scaled.jpg',
  },
  {
    title: 'Leh Trip',
    subtitle: 'Survival in forest',
    image: 'https://www.devanaman.com/wp-content/uploads/2020/06/DSC02413-scaled.jpg',
  },
];

export const HOME_BLOG_POSTS = [
  {
    id: 'way-of-heart',
    slug: '/the-way-of-the-heart/',
    title: 'The way of the heart',
    subtitle: 'Osho Meditation Camp',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/07/20160615-Way-of-the-Heart-Naman-10-768x512.jpg.webp',
    excerpt:
      'The way of the heart Osho Meditation Camp The Way of the Heart : An inner journey of Love and Prayer facilitated by Swami Naman. Prayer is not a ritual and it',
    likes: 9,
    date: 'July 11, 2021',
    commentsLabel: '1 Comment',
    category: 'Meditation camps and groups',
    tags: ['HEART', 'LOVE', 'MEDITATION CAMP', 'PRAYER'],
    body: [
      'The Way of the Heart : An inner journey of Love and Prayer facilitated by Swami Naman.',
      'Prayer is not a ritual and it does not belong to any religion. It is an alchemy of moving from head to heart, an opening to existence and feeling gratitude. It is essentially love in its purest form. The existence opens all its mysteries and treasures the one who is loving and prayerful.',
      '"If you can love, if you can pray, it doesn’t matter whether God exists or not, whether your prayer is heard or not. Praying itself is transforming; heard, not heard, is beside the point. In deep prayer you dissolve your ego." – Osho',
      'Source – Osho Nisarga',
    ],
  },
  {
    id: 'mystic-rose',
    slug: '/mystic-rose/',
    title: 'Mystic Rose : Osho Meditative Therapy Group',
    subtitle: 'Osho Meditative Therapy',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/04/Mystic-Rose-Ma-Neelam-and-Swami-Naman.jpg',
    excerpt:
      'Mystic Rose – Osho Meditative Therapy Osho Mystic Rose – This dynamic healing and transformative process penetrates to the deepest layer of our energy through the three elements of Laughter,',
    likes: 7,
    date: 'April 13, 2021',
    commentsLabel: 'No Comments',
    category: 'Meditation camps and groups',
    tags: ['LAUGHTER', 'MEDITATION', 'MYSTIC ROSE', 'OSHO MYSTIC ROSE'],
    body: [
      'Osho Mystic Rose – This dynamic healing and transformative process penetrates to the deepest layer of our energy through the three elements of Laughter, Tears, and Silent Sitting.',
      'Created by Osho, this 21-day meditative therapy dedicates the first seven days to three hours of laughter each day, the second seven days to three hours of crying and tears, and the final seven days to three hours of silent witnessing ("the watcher on the hills").',
      'By clearing layers of repressed laughter and uncried tears, participants naturally drop into deep silence, lightness, and inner stillness without effort.',
    ],
  },
  {
    id: 'mystery-of-love-2026',
    slug: '/mystery-of-love-2026/',
    title: 'Mystery of Love – 2026',
    subtitle: 'Osho Nisarga, Himachal Pradesh',
    image: 'https://www.devanaman.com/wp-content/uploads/2026/06/1212-1-800x533.png',
    excerpt:
      'Mystery of Love The “Mystery of Love* meditation retreat was a beautiful and heart-opening experience held at **Osho Nisarga, Himachal Pradesh**, surrounded by the breathtaking beauty of nature. Nestled among',
    likes: 4,
    date: 'June 16, 2026',
    commentsLabel: 'No Comments',
    category: 'Meditation camps and groups',
    tags: ['LOVE', 'MEDITATION CAMP', 'OSHO ASHRAM'],
    body: [
      'The “Mystery of Love” meditation retreat was a beautiful and heart-opening experience held at Osho Nisarga, Himachal Pradesh, surrounded by the breathtaking beauty of nature.',
      'Nestled among the serene Himalayan foothills and flowing mountain streams, seekers came together to celebrate, dance, sit in silence, and open their hearts to the mystery of unconditional love and prayerfulness.',
    ],
  },
];

export const BLOG_ARCHIVE_POSTS = [
  {
    id: 'home-with-existence',
    slug: '/we-start-feeling-at-home-with-existence/',
    title: 'Life is fulfilled only when we start feeling at home with existence.',
    date: 'September 2, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/07/osho199.jpg',
    excerpt:
      '“Life is fulfilled only when we start feeling at home with existence. That’s what sannyas is all about: helping you to feel at home with existence, with the trees, with…',
    tags: ['LIFE', 'OSHO', 'OSHO SAYS'],
    body: [
      '“Life is fulfilled only when we start feeling at home with existence. That’s what sannyas is all about: helping you to feel at home with existence, with the trees, with the stars, with the people, with your own body, with your own mind.”',
      'When we drop the constant struggle to prove ourselves or fight reality, existence welcomes us back into deep belonging, joy, and relaxation.',
    ],
  },
  {
    id: 'settling-in-oneself',
    slug: '/meditation-is-a-way-of-settling-in-oneself-at-the-innermost-core-of-your-being-2/',
    title: 'Meditation is a way of settling in oneself, at the innermost core of your being.',
    date: 'September 1, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/10/385311340_10161248516716948_4978837278005246307_n.jpg',
    excerpt:
      '“Meditation is a way of settling in oneself, at the innermost core of your being. Once you have found the center of your existence, you will have found both the…',
    tags: ['MEDITATION', 'OSHO', 'OSHO SAYS'],
    body: [
      '“Meditation is a way of settling in oneself, at the innermost core of your being. Once you have found the center of your existence, you will have found both the root and the flowering of your life.”',
      'Outside, everything keeps changing — thoughts, moods, relationships, seasons — yet at the center there is an untouched silence.',
    ],
  },
  {
    id: 'body-is-your-friend',
    slug: '/the-body-is-your-friend-it-is-not-your-enemy/',
    title: 'The Body is your friend; it is not your enemy.',
    date: 'August 31, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/08/30729525_10160424975295232_980745095727471114_n.jpg',
    excerpt:
      '“The Body is your friend; it is not your enemy. Listen to it’s language, decode it’s language, and by and by, as you enter into the book of the Body…',
    tags: ['OSHO', 'OSHO SAYS', 'THE BODY'],
    body: [
      '“The Body is your friend; it is not your enemy. Listen to it’s language, decode it’s language, and by and by, as you enter into the book of the Body, you will discover an immense wisdom hidden within it.”',
      'Through Osho’s active meditations — shaking, dancing, breathing deeply — we befriend our energy and let the body become a natural doorway into stillness.',
    ],
  },
  {
    id: 'religious-mind-nonphilosophical',
    slug: '/a-religious-mind-is-a-nonphilosophical-mind/',
    title: 'A religious mind is a nonphilosophical mind',
    date: 'July 22, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/10/CD24_68.jpg',
    excerpt:
      'A religious mind is a nonphilosophical mind. A religious mind is an innocent, intelligent mind. The mirror is clear, the dust has not been gathered; and every day a continuous…',
    tags: ['MEDITATION', 'RELIGIOUS MIND'],
    body: [
      'A religious mind is a nonphilosophical mind. A religious mind is an innocent, intelligent mind. The mirror is clear, the dust has not been gathered; and every day a continuous freshness flows through awareness.',
    ],
  },
  {
    id: 'master-functions-as-friend',
    slug: '/the-master-functions-as-a-friend-3/',
    title: 'The master functions as a friend',
    date: 'July 21, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2024/01/417537851_10231020850933288_6161625354051017228_n.jpg',
    excerpt:
      '“The master functions as a friend. He holds your hand and takes you on the right path, helps you to open your eyes, helps you to be capable of transcending…',
    tags: ['MASTER'],
    body: [
      '“The master functions as a friend. He holds your hand and takes you on the right path, helps you to open your eyes, helps you to be capable of transcending the mind and realizing your own inner Buddha.”',
    ],
  },
  {
    id: 'meditation-not-effort',
    slug: '/meditation-is-not-an-effort-against-the-mind-2/',
    title: 'Meditation is not an effort against the mind',
    date: 'July 15, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/10/385311340_10161248516716948_4978837278005246307_n.jpg',
    excerpt:
      '“Meditation is not an effort against the mind. It is a way of understanding the mind. It is a very loving way of witnessing the mind…” – Osho',
    tags: ['MEDITATION'],
    body: [
      '“Meditation is not an effort against the mind. It is a way of understanding the mind. It is a very loving way of witnessing the mind…” – Osho',
    ],
  },
  {
    id: 'let-sannyas-turning-point',
    slug: '/let-sannyas-be-the-turning-point-3/',
    title: 'Let sannyas be the turning point',
    date: 'July 10, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-10-at-9.26.04-AM-2.jpeg',
    excerpt:
      '“Let sannyas be the turning point. That’s what sannyas is all about: a return journey. One starts moving inwards rather than moving outwards.” – Osho',
    tags: ['OSHO', 'OSHO SAYS', 'SANNYAS'],
    body: [
      '“Let sannyas be the turning point. That’s what sannyas is all about: a return journey. One starts moving inwards rather than moving outwards.” – Osho',
    ],
  },
  ...HOME_BLOG_POSTS.filter((p) => p.id === 'mystery-of-love-2026').map((p) => ({
    ...p,
    commentsCount: 0,
    tags: ['HEART', 'LOVE', 'LOVING HEART'],
  })),
  {
    id: 'unless-you-know-yourself',
    slug: '/unless-you-know-yourself/',
    title: 'Unless you know yourself',
    date: 'May 20, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2023/11/folder.jpg',
    excerpt:
      '“Unless you know yourself exactly, you will not be able to know what is real and what is projection. You will also not be able to know about others. Self-knowledge…',
    tags: ['OSHO', 'OSHO SAYS', 'UNLESS YOU KNOW YOURSELF'],
    body: [
      '“Unless you know yourself exactly, you will not be able to know what is real and what is projection. You will also not be able to know about others. Self-knowledge is the foundation of all true understanding.” – Osho',
    ],
  },
  {
    id: 'one-falls-in-love-with-god',
    slug: '/one-falls-in-love-with-god-there-is-infinite-splendour/',
    title: 'One falls in love with god there is infinite splendour',
    date: 'April 18, 2026',
    category: 'Osho Quotes',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2024/01/OSHO-A-420.jpg',
    excerpt:
      '“Life remains a discontentment unless something bigger than you claims you; unless you become a part of something vast, you go on missing meaning. Meaning comes only in the context…',
    tags: ['GOD', 'LOVE', 'OSHO', 'OSHO SAYS'],
    body: [
      '“Life remains a discontentment unless something bigger than you claims you; unless you become a part of something vast, you go on missing meaning. Meaning comes only in the context of the whole.” – Osho',
    ],
  },
  ...HOME_BLOG_POSTS.filter((p) => p.id !== 'mystery-of-love-2026').map((p) => ({
    ...p,
    commentsCount: p.id === 'way-of-heart' ? 1 : 0,
  })),
  {
    id: 'osho-born-again-article',
    slug: '/osho-born-again-meditative-therapy-group/',
    title: 'Osho Born Again : Meditative Therapy Group',
    date: 'June 10, 2025',
    category: 'Meditations',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2021/07/FB_IMG_1627390797931.jpg',
    excerpt:
      'Osho Born Again is a seven-day meditative therapy where participants spend an hour being playful like children followed by an hour of silent sitting.',
    tags: ['BORN AGAIN', 'MEDITATION', 'JOY'],
    body: [
      'Osho Born Again is a seven-day meditative therapy designed by Osho. Each day consists of two hours: the first hour is spent completely playfully, innocently, and spontaneously like a child; the second hour is spent sitting quietly in meditation.',
      'By reclaiming the innocence and wonder of childhood, seriousness melts away and silent awareness arises naturally.',
    ],
  },
  {
    id: 'guru-purnima-nisarga',
    slug: '/guru-purnima-osho-nisarga/',
    title: 'Guru Purnima & Bhakti Meditation Camp',
    date: 'July 14, 2024',
    category: 'Meditation camps and groups',
    commentsCount: 0,
    image: 'https://www.devanaman.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-10-at-9.26.04-AM-2.jpeg',
    excerpt:
      'Celebrating Guru Purnima with devotional Bhakti, Sufi whirling, music, dance, and deep gratitude in the Himalayas.',
    tags: ['GURU PURNIMA', 'DANCE', 'CELEBRATION'],
    body: [
      'Guru Purnima is a celebration of gratitude toward the Master who points us to our inner light. Through Bhakti, singing, dancing, and silence, the heart overflows in joy.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Srishti Milind Trivedi',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/07/WhatsApp-Image-2021-07-11-at-4.53.19-PM-e1626003294216-200x200.jpeg',
    quote:
      "My name is Srishti Milind Trivedi (dollsiiii). I have been an Osho child. I was 8 years old when I took sanyas. Since then osho has been a part of my heart. Osho taught me so much about life through great mentors like Naman Ji He played a very important role to teach me the things osho couldn't in person. My experience with Deva Naman Swami has been a bond of friendship where he told me the opportunity, not the decisions. I have attended his camps and those were the best magical days of my life. He lets us free, understands us, and guides us for life. A good spiritual facilitator is a rare blessing and my energy has been the happiest around him. Thank you Naman Ji for everything ☺️",
  },
  {
    name: 'Swami Khirad',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/07/WhatsApp-Image-2021-07-11-at-4.09.35-PM-200x200.jpeg',
    quote:
      'The Presence of Swami Naman is Meditative.. He is very caring heart human.... Creation gifts him very beautiful heart.... When he teaches , he indulge himself totally....',
  },
  {
    name: 'Happy',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/07/WhatsApp-Image-2021-07-11-at-5.50.17-PM-200x200.jpeg',
    quote:
      'I just met Naman sir ( deva naman ) For one day workshop I.e.1.may.2016, Since then my life changed The way sir ji taught about life wisdom and feeling free and blessed that my elder son sometimes asks me, Papa itni tension ka mahol hai ap fir bhi itne relaxed kaise rehte ho? I know deep beneath me That magic deva naman sir has done to my life magically. Looking forward since then to get some more from sirji. Faithfully Happy 🙏🏻😊💕',
  },
  {
    name: 'Prem Roohi',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/07/Prem-Roohi-200x200.jpg',
    quote:
      "Naman, the name that hits my head when whole of myself is in turmoil Deva Naman , Yes he is Deva Naman . A 'Divine Salutation' to this existence . He will look once in your eyes and you are bound to fall in love with him again and again. This man really has 'The Way of The Heart'. And he will make you walk on that way too . So radiant , so charismatic ,he is doing all with his heart to spread the fragrance that has blossomed in his inner garden . Am so lucky to be blessed with sannyas through him . After that my life has took a beautiful turn .. Prem Roohi - Loving Soul ..Thankyou so much for blessing me with a lovely name , my life and many more ...... Much Love 💕",
  },
  {
    name: 'Swami Dhyan Pathik',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/07/dhyan-pathik-250x250.png',
    quote:
      'Swami Dev Naman is super cool facilitator I have ever come across, his style of teaching is intense but yet so subtle. I met him in Osho Nisarga and since then I have been in touch with this beautiful soul. Keep inspiring us with all the great things you do.',
  },
  {
    name: 'Stefanie',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2021/12/265805464_282485177233358_1518692049235080552_n-250x250.jpg',
    quote:
      'We met in Osho Nisarga 2020. You are one of the Person who truly embody "the way of the heart" for me. In this experience I felt always seen and supported with your warm and heard open presence. I am grateful that our path crossed. Thanks for having the courage to walk your path with your open heart. To bring more empathy and compassion in this World what we more needed then ever right know. In German we would say. " Mann sieht nur mit dem Herzen gut." 🙏❤ Thanks for you beautiful soul Deva Much love Stefanie',
  },
  {
    name: 'Swami Anand Prakash',
    avatar: 'https://www.devanaman.com/wp-content/uploads/2023/06/WhatsApp-Image-2023-06-01-at-6.09.53-PM-250x250.jpeg',
    quote:
      'आह नमन स्वामीजी एक ऐसे मित्र जिनसे आप बेहिचक अपने दिल की बाते कर सकते है, खुद को उनके सामने खोल कर रख सकते है, और यकीन मानिए वे भी आपसे उतने ही अंतरंग होते चले जाते है। मैंने नमन स्वामीजी को हमेशा प्रमाणिक और सहृदय पाया, दूसरे को उनकी कमियों के साथ आदर सहित स्वीकार करने वाले दुर्लभ व्यक्तियों में से एक, हमारे नमन स्वामीजी, जो आपको ध्यान में भी ऐसे ही हंसते खेलते प्रवेश करवा देते हैं और आपको पता भी नही चलता। इनके कैंप में चलने वाले संगीत हर किसी को मदमस्त कर देता है, इनका कराया हुआ जिक्र ध्यान आपको भक्त होने का आनंद और गरिमा देता है। एक ऐसे संचालक जिनका कैंप में कभी मिस नही करना चाहता। प्रेम सहित आनंद प्रकाश',
  },
];

export const EVENTS = [
  {
    id: 'born-again-2026',
    slug: '/event/born-again-osho-meditative-therapy/',
    title: 'Born Again- Osho Meditative Therapy',
    monthShort: 'DEC',
    dayNum: '18',
    weekday: 'FRI',
    monthHeading: 'December 2026',
    dateRange: 'Dec 18 - Dec 25',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/07/FB_IMG_1627390797931.jpg',
    excerpt:
      'Born Again is an Osho meditative therapy designed to help individuals reconnect with their natural, playful, and spontaneous selves. It encourages participants to temporarily let go of social conditioning, habitual...',
    details: [
      'Born Again is an Osho meditative therapy designed to help individuals reconnect with their natural, playful, and spontaneous selves. It encourages participants to temporarily let go of social conditioning, habitual seriousness, and rigid mental patterns.',
      'Over 7 transformative days, the group meets daily for two hours: one hour of total, uninhibited childlike playfulness, laughter, and movement, followed by one hour of deep, silent sitting in awareness.',
      'Facilitated by Swami Deva Naman. Open to both beginners and experienced meditators seeking emotional lightness, inner freedom, and joyful presence.',
    ],
    venue: 'Osho Meditation Center, India',
    schedule: 'December 18 – December 25, 2026',
  },
];

export const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'My Blog', to: '/namans-blog/' },
  { label: 'Contact us', to: '/contact-us/' },
  { label: 'Meditation Facilitator', to: '/meditation-facilitator/' },
  { label: 'Testimony form', to: '/testimony-form/' },
  { label: 'Kuch Meri Kalam Se', to: '/kuch-meri-kalam-se/' },
  { label: 'Osho Meditation Centers in India', to: '/osho-meditation-centers-in-india/' },
  { label: 'Events', to: '/events/' },
  { label: 'Cookie Policy (UK)', to: '/cookie-policy-uk/' },
];

export const RECENT_POSTS = [
  {
    title: 'Life is fulfilled only when we start feeling at home with existence.',
    to: '/we-start-feeling-at-home-with-existence/',
    date: 'September 2, 2026',
  },
  {
    title: 'Meditation is a way of settling in oneself, at the innermost core of your being.',
    to: '/meditation-is-a-way-of-settling-in-oneself-at-the-innermost-core-of-your-being-2/',
    date: 'September 1, 2026',
  },
  {
    title: 'The Body is your friend; it is not your enemy.',
    to: '/the-body-is-your-friend-it-is-not-your-enemy/',
    date: 'August 31, 2026',
  },
  {
    title: 'A religious mind is a nonphilosophical mind',
    to: '/a-religious-mind-is-a-nonphilosophical-mind/',
    date: 'July 22, 2026',
  },
  {
    title: 'The master functions as a friend',
    to: '/the-master-functions-as-a-friend-3/',
    date: 'July 21, 2026',
  },
];

export const TAGS_CLOUD = [
  'ALONENESS', 'AWARENESS', 'BLISS', 'BORN AGAIN', 'BUDDHA',
  'CELEBRATION', 'COMPASSION', 'CONSCIOUSNESS', 'COURAGE',
  'CREATIVITY', 'DANCE', 'DISCIPLE', 'ECSTASY', 'EFFORTLESS',
  'FREEDOM', 'GOD', 'GURU PURNIMA', 'HAPPINESS', 'HEART',
  'INSPIRATION', 'JOY', 'LAUGHTER', 'LIFE', 'LOVE', 'MASTER',
  'MEDITATION', 'MEDITATION CAMP', 'MEDITATION TEACHER',
  'MYSTIC ROSE', 'OSHO', 'OSHO ASHRAM',
  'OSHO MEDITATION CENTER', 'OSHO MYSTIC ROSE', 'OSHO QUOTES',
  'OSHO SAYS', 'PRAYER', 'RELATIONSHIP', 'RELAX', 'RELIGION',
  'SANNYAS', 'SILENCE', 'SURRENDER', 'THIS MOMENT', 'TRUTH',
  'WORK',
].map((label) => ({
  label,
  slug: label.toLowerCase().replace(/\s+/g, '-'),
}));

const BASE_UP = 'https://www.devanaman.com/wp-content/uploads/';

const RAW_GALLERY = [
  ['2020/06/17799128_10212660293410825_6068995101556792159_n.jpg', 'Deva Naman', 'Nature'],
  ['2020/06/IMG_20180709_180704_857.jpg', 'Meditation Camp', 'Meditation Camps'],
  ['2021/07/WhatsApp-Image-2020-11-28-at-8.56.09-AM.jpeg', 'Meditation Camp', 'Meditation Camps'],
  ['2020/06/DSC3404-scaled.jpg', 'Meditation Camp', 'Meditation Camps'],
  ['2020/06/IMG_20200315_091200-1-scaled.jpg', 'Nature view', 'Nature'],
  ['2020/06/DSC3531-scaled.jpg', 'Meditation', 'Meditation Camps'],
  ['2020/06/DSC02044-scaled.jpg', 'Leh Trip', 'My Trips'],
  ['2020/06/DSC01477-scaled.jpg', 'My Trips', 'My Trips'],
  ['2020/06/IMG_20200320_172015-scaled.jpg', 'Nature landscape', 'Nature'],
  ['2020/06/DSC01895-scaled.jpg', 'Mountain trip', 'My Trips'],
  ['2020/06/DSC01169-scaled.jpg', 'Himalayas Trip', 'My Trips'],
  ['2020/06/DSC02605-scaled.jpg', 'Ladakh landscape', 'Nature'],
  ['2020/06/FB_IMG_1531129025333.jpg', 'The way of the heart', 'Meditation Camps'],
  ['2020/06/DSC02443-scaled.jpg', 'Travel photography', 'My Trips'],
  ['2020/06/IMG_1080-scaled.jpg', 'Meditation session', 'Meditation Camps'],
  ['2020/06/DSC01676-scaled.jpg', 'Khardung La Trip', 'My Trips'],
  ['2020/06/62527100_2244152622289245_2199089990753845248_o.jpg', 'Meditation Camp', 'Meditation Camps'],
  ['2020/06/DSC03840-scaled.jpg', 'Nature photography', 'Nature'],
  ['2020/06/DSC02130-scaled.jpg', 'Leh Monastery', 'My Trips'],
  ['2020/06/DSC03846-scaled.jpg', 'Mountain sunset', 'Nature'],
  ['2020/06/DSC01934-scaled.jpg', 'Leh Trip', 'My Trips'],
  ['2020/06/SAVE_20200126_090601.jpg', 'Nature morning', 'Nature'],
  ['2020/06/DSC03808-scaled.jpg', 'Nature blossoms', 'Nature'],
  ['2020/06/DSC01669-scaled.jpg', 'Deva Naman - Leh', 'My Trips'],
  ['2020/06/IMG_20200225_180716-1-scaled.jpg', 'Evening sky', 'Nature'],
  ['2020/06/SAVE_20190917_140432.jpg', 'Opening to the heart', 'Meditation Camps'],
  ['2020/06/DSC01780-scaled.jpg', 'Mountain road', 'My Trips'],
  ['2021/07/128046087_3509313142439847_7833539289486653187_o.jpg', 'Meditation Camp', 'Meditation Camps'],
  ['2020/06/IMG_20200113_073237-1-scaled.jpg', 'Nature sunrise', 'Nature'],
  ['2020/06/DSC02670-scaled.jpg', 'Mountain valley', 'My Trips'],
  ['2020/06/DSC04063-scaled.jpg', 'Himalayan nature', 'Nature'],
  ['2020/06/DSC02350-scaled.jpg', 'Stupas of Monks in Leh', 'My Trips'],
  ['2020/06/IMG_1037-scaled.jpg', 'Meditation Group', 'Meditation Camps'],
  ['2020/06/20072011248-scaled.jpg', 'Road trip', 'My Trips'],
  ['2020/06/20150524-Way-of-The-Heart-69.jpg', 'Way of the Heart', 'Meditation Camps'],
  ['2020/06/DSC01762-scaled.jpg', 'Nubra Valley', 'My Trips'],
  ['2020/06/DSC02353-scaled.jpg', 'Leh Stupas', 'My Trips'],
  ['2020/06/DSC03769-scaled.jpg', 'Forest nature', 'Nature'],
  ['2021/07/FB_IMG_1606466919437.jpg', 'Meditation Facilitator', 'Meditation Camps'],
  ['2020/06/DSC01887-scaled.jpg', 'Maitreya Monastery', 'My Trips'],
  ['2020/06/DSC01836-scaled.jpg', 'Ladakh Trip', 'My Trips'],
  ['2020/06/20150524-Way-of-The-Heart-71.jpg', 'Way of the Heart', 'Meditation Camps'],
  ['2021/07/Sannyas-Rakesh-1.jpg', 'Sannyas Celebration', 'Meditation Camps'],
  ['2020/06/DSC03707-scaled.jpg', 'Nature greenery', 'Nature'],
  ['2020/06/DSC03797-scaled.jpg', 'Nature light', 'Nature'],
  ['2021/07/Sw-Deva-Naman-6.jpg', 'Swami Deva Naman', 'Meditation Camps'],
  ['2021/07/20160615-Way-of-the-Heart-Naman-1.jpg', 'Way of the Heart', 'Meditation Camps'],
  ['2020/06/DSC3619-1-scaled.jpg', 'Love and Meditation', 'Meditation Camps'],
  ['2020/06/DSC02415-scaled.jpg', 'Mountain stream', 'My Trips'],
  ['2020/06/SAVE_20190917_140445.jpg', 'Meditation Celebration', 'Meditation Camps'],
  ['2020/06/DSC03827-scaled.jpg', 'Nature trail', 'Nature'],
  ['2020/06/20190606-In-Wonder-Naman-3.jpg', 'Meditation Facilitator - Osho Nisarga', 'Meditation Camps'],
  ['2020/06/IMG_1030-scaled.jpg', 'Meditation Hall', 'Meditation Camps'],
  ['2020/06/DSC02067-scaled.jpg', 'Ladakh Mountains', 'My Trips'],
  ['2020/06/Sw-Deva-Naman-22.jpg', 'Osho Nisarga – Osho Birthday', 'Meditation Camps'],
  ['2020/06/DSC01136-scaled.jpg', 'Travel scenery', 'My Trips'],
  ['2020/06/DSC01536-scaled.jpg', 'Leh Trip', 'My Trips'],
  ['2020/06/DSC04389-scaled.jpg', 'Nature trees', 'Nature'],
  ['2021/07/WhatsApp-Image-2020-11-28-at-8.56.02-AM-1.jpeg', 'Meditation Camp', 'Meditation Camps'],
  ['2021/07/128788233_3509313472439814_1130470337027431948_o.jpg', 'Meditation Group', 'Meditation Camps'],
  ['2021/07/WhatsApp-Image-2020-11-30-at-7.32.07-AM.jpeg', 'Meditation Gathering', 'Meditation Camps'],
  ['2020/06/FB_IMG_1588751824010.jpg', 'Osho Camp', 'Meditation Camps'],
  ['2020/06/IMG_20190914_182248.jpg', 'Swami Naman - Osho Vatika', 'Meditation Camps'],
  ['2020/06/FB_IMG_1541202943160.jpg', 'Meditation Circle', 'Meditation Camps'],
  ['2020/06/DSC01649-scaled.jpg', 'Leh Highway', 'My Trips'],
  ['2020/06/DSC02358-scaled.jpg', 'Monastery view', 'My Trips'],
  ['2020/06/DSC01761-scaled.jpg', 'Sand dunes trip', 'My Trips'],
  ['2020/06/IMG_20200124_173310-scaled.jpg', 'Sunset nature', 'Nature'],
  ['2020/06/DSC02587-Copy-scaled.jpg', 'Lake view', 'Nature'],
  ['2020/06/DSC02061-scaled.jpg', 'High pass trip', 'My Trips'],
  ['2020/06/IMG_1013-scaled.jpg', 'Meditation Workshop', 'Meditation Camps'],
  ['2020/06/FB_IMG_1543155513133.jpg', 'Celebration', 'Meditation Camps'],
  ['2020/06/DSC01442-scaled.jpg', 'Looking Through Camera', 'My Trips'],
  ['2020/06/DSC04263-scaled.jpg', 'Mountain mist', 'Nature'],
  ['2020/06/DSC02413-scaled.jpg', 'Leh Trip', 'My Trips'],
  ['2020/06/DSC04093-scaled.jpg', 'Nature hills', 'Nature'],
  ['2020/06/DSC01684-scaled.jpg', 'Trip mountains', 'My Trips'],
  ['2020/06/DSC02645-scaled.jpg', 'Pangong Lake', 'My Trips'],
  ['2020/06/IMG_1022-scaled.jpg', 'Meditation Camp', 'Meditation Camps'],
  ['2020/06/DSC03794-scaled.jpg', 'Nature garden', 'Nature'],
  ['2020/06/IMG_1028-scaled.jpg', 'Ashram gathering', 'Meditation Camps'],
  ['2020/06/25072011744-scaled.jpg', 'Hill station trip', 'My Trips'],
  ['2020/06/22072011481-scaled.jpg', 'Mountain trip', 'My Trips'],
  ['2020/06/FB_IMG_1514033111465.jpg', 'Photo Gallery', 'Meditation Camps'],
  ['2020/06/DSC03636-scaled.jpg', 'Nature peace', 'Nature'],
  ['2020/06/DSC02433-scaled.jpg', 'Ladakh lake', 'My Trips'],
  ['2020/06/DSC01339-scaled.jpg', 'Travel road', 'My Trips'],
  ['2020/06/23072011563-scaled.jpg', 'Mountain clouds', 'Nature'],
  ['2020/06/20160615-Way-of-the-Heart-Naman-9-scaled.jpg', 'Swami Deva Naman', 'Meditation Camps'],
  ['2020/06/DSC01277-scaled.jpg', 'Trip skyline', 'My Trips'],
  ['2020/06/IMG_5415-scaled.jpg', 'Nature peaks', 'Nature'],
  ['2020/06/DSC04188-scaled.jpg', 'Forest leaves', 'Nature'],
  ['2020/06/DSC02319-scaled.jpg', 'Leh valley', 'My Trips'],
];

export const GALLERY_PHOTOS = RAW_GALLERY.map(([path, alt, category], index) => ({
  id: index + 1,
  src: BASE_UP + path,
  alt,
  category,
}));

export const OSHO_CENTERS = [
  {
    title: 'OSHO NISARGA',
    slug: '/osho-nisarga/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/10/image-7.jpg',
    excerpt:
      'A Meditation Centre in Himalayas, a paradise for seekers and meditators – Nestled amidst a lush green natural environment, streams flowing majestically, Beautifully built and well maintained ashram',
    website: 'https://oshonisarga.com',
    location: 'Dharamshala, Himachal Pradesh',
  },
  {
    title: 'OSHO DHAM – NEW DELHI',
    slug: '/osho-dham/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/10/Oshodham-1536x898.jpg',
    excerpt:
      'About 30 miles south, on the outskirts of Delhi, Osho Dham is a pristine and peaceful space for the spiritually inclined seeker.',
    website: 'https://oshodham.com',
    location: 'Najafgarh, New Delhi',
  },
  {
    title: 'OSHO SANZEN MEDITATION CENTER',
    slug: '/osho-sanzen-meditation-center/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/11/245946384_6134455266624986_5859479064794502662_n.jpg',
    excerpt:
      'Sanzen is a meditation center situated in the beautiful valley of Solan, Himachal Pradesh. This center is 21 km away from the city of Solan, thereby offering serene stillness.',
    website: 'https://oshosanzen.com',
    location: 'Solan, Himachal Pradesh',
  },
  {
    title: 'OSHO MANDAKINI MEDITATION CENTRE – VARANASI',
    slug: '/osho-mandakini-meditation-centre/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/11/61.jpg',
    excerpt:
      'The Osho Mandakini Meditation Centre Osho ashram at Varanasi-India is the place to take a holiday from the external stresses of life and nourish the soul.',
    location: 'Varanasi, Uttar Pradesh',
  },
  {
    title: 'OSHOGRAM',
    slug: '/oshogram/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/10/146137806_3247788328655132_1563119907129686280_n.jpg',
    excerpt:
      'Oshogram is a small, intimate Osho ashram situated at an altitude of 2238 meters in the central mountain ranges of western Himalayas inside Himachal Pradesh.',
    website: 'https://oshogram.in',
    location: 'Mandi District, Himachal Pradesh',
  },
  {
    title: 'OSHO OM BODHISATVA COMMUNE',
    slug: '/osho-om-bodhisatva-commune/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/11/osho-om-bodhisatva-comune-image-03.jpg',
    excerpt:
      'Osho Om Bodhisatva Commune is here simply to help you realize your Buddhahood. You are a Buddha, but you have forgotten.',
    location: 'Dehradun, Uttarakhand',
  },
  {
    title: 'OSHO VATIKA – RAJKOT',
    slug: '/osho-vatika-rajkot/',
    image: 'https://www.devanaman.com/wp-content/uploads/2021/11/Osho-Vatika.jpg',
    excerpt:
      'Currently, Osho Vatika stands as one of the most vibrant meditation centers in Gujarat. Together with Swami Sanjay and Kammo Ma...',
    location: 'Rajkot, Gujarat',
  },
  {
    title: 'OSHO GANGA DHAM – RISHIKESH',
    slug: '/osho-ganga-dham-rishikesh/',
    image: 'https://www.devanaman.com/wp-content/uploads/2022/10/268780777_5561028147259843_8602815878737424560_n.jpg',
    excerpt:
      'Are you seeking solace, tranquility, and a deeper connection with yourself? Look no further than the sacred banks of the Ganga at Osho Ganga Dham.',
    location: 'Rishikesh, Uttarakhand',
  },
  {
    title: 'OSHO SILENCE VALLEY – HOSHIARPUR',
    slug: '/osho-silence-valley-hoshiarpur/',
    image: 'https://www.devanaman.com/wp-content/uploads/2023/09/16106070_1469227739817192_3674680898205862524_n.jpg',
    excerpt:
      'Osho Ashram in Punjab – Osho Silence Valley is an endeavour of a group of young Osho Sanyassins who have created an oasis of stillness.',
    location: 'Hoshiarpur, Punjab',
  },
  {
    title: 'OM M OSHOMERU MYSTICA',
    slug: '/om-m-oshomeru-mystica/',
    image: 'https://www.devanaman.com/wp-content/uploads/2023/09/WhatsApp-Image-2023-09-07-at-12.14.52-PM-1-768x1021.jpeg',
    excerpt:
      'Location – Siliguri, West Bengal Address – himul last gate, guria jote, khaprail more, Matigara , Siliguri – 734010 E-mail – oshomerumystica@gmail.com',
    location: 'Siliguri, West Bengal',
  },
  {
    title: 'OSHO DIVINE DOORS – NEPAL',
    slug: '/osho-divine-doors-nepal/',
    image: 'https://www.devanaman.com/wp-content/uploads/2023/10/386717387_711737114315615_4769647128644053613_n-e1697691961189.jpg',
    excerpt:
      'Continuous meditation practices, every single day, since its inception, and the presence of many enlightened masters, has activated a Buddha Field around.',
    location: 'Nepal',
  },
  {
    title: 'OSHO TAPOBAN – KATHMANDU, NEPAL',
    slug: '/osho-tapoban-nepal/',
    image: 'https://www.devanaman.com/wp-content/uploads/2023/10/2-Nov-Samadhi_tif-copy-1536x1162.jpg',
    excerpt:
      'Osho Tapoban is dedicated towards sharing the vision of the enlightened mystic Osho. It stands for all that is life affirmative and elevating.',
    location: 'Kathmandu, Nepal',
  },
];
