import type { CommunityData } from '../types/community';

/**
 * Centralized editable content for the Cybersecurity and Cryptography Community
 * at Bannari Amman Institute of Technology (BIT Sathyamangalam).
 *
 * Update copy, image paths, achievement slots, curated Instagram posts, and
 * social links here without editing component JSX.
 *
 * TEMPORARY IMAGE SWAP CHECKLIST (Target: January 5, 2027):
 * Replace the 4 files inside /public/images/ marked status: 'placeholder' below:
 *   1. /public/images/weekly-quiz-1.jpeg -> Weekly Quiz 1 photo
 *   2. /public/images/event-photo.jpeg   -> Event photo
 *   3. /public/images/team-photo.jpeg    -> Team photo
 *   4. /public/images/shield-photo.jpeg  -> Fallback / extra gallery slot
 */
export const communityData: CommunityData = {
  meta: {
    siteName: 'Cybersecurity and Cryptography Community',
    institution: 'Bannari Amman Institute of Technology',
    shortLocation: 'BIT Sathyamangalam',
    githubRepo: 'https://github.com/ThePrimus-SP448/cybersecurity-community-bit',
    launchDeadline: 'January 8, 2027',
    imageSwapDate: 'January 5, 2027',
  },

  logos: {
    bit: {
      src: '/images/bit-logo.png',
      alt: 'Bannari Amman Institute of Technology',
      width: 103,
      height: 84,
    },
    cyberspace: {
      src: '/images/bit-cyberspace-logo.png',
      alt: 'BIT Cyberspace',
      width: 88,
      height: 88,
    },
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Activities', href: '#activities' },
    { label: 'Highlights', href: '#highlights' },
    { label: 'Follow us', href: '#follow' },
  ],

  hero: {
    title: 'Cybersecurity and Cryptography Community',
    tagline: 'Learn, build, secure',
    subtitle:
      'The student community for security and cryptography at Bannari Amman Institute of Technology.',
    primaryCta: {
      label: 'Follow on Instagram',
      href: 'https://www.instagram.com/cybersecurity_community_bit/',
    },
    secondaryCta: {
      label: 'See what we do',
      href: '#activities',
    },
    hexHint: 'The ring is written in hex. Press the shield to decode it.',
    ringHexText:
      '4C 45 41 52 4E 20 42 55 49 4C 44 20 53 45 43 55 52 45 20 4C 45 41 52 4E 20 42 55 49 4C 44 20 53 45 43 55 52 45 20 4C 45 41 52 4E 20 42 55 49 4C 44 20 53 45 43 55 52 45 20',
    ringPlainText: 'LEARN BUILD SECURE LEARN BUILD SECURE LEARN BUILD SECURE',
  },

  about: {
    heading: 'About the community',
    lead: 'We help BIT students understand how systems are attacked, how they are defended, and how cryptography keeps information safe.',
    body: 'Members meet on campus for weekly events and practise together. Between events, we publish short explainers and safety alerts on Instagram, so the learning reaches students outside the community too.',
    objectivesHeading: 'Our objectives',
    objectives: [
      {
        title: 'Learn',
        description:
          'Build a clear base in security, networks, Linux and cryptography, starting from zero.',
      },
      {
        title: 'Build',
        description:
          'Turn theory into skill through quizzes, workshops, coding challenges and practice labs.',
      },
      {
        title: 'Secure',
        description:
          'Help the whole campus stay safe online, and test only systems we own or have permission to test.',
      },
    ],
  },

  cipher: {
    heading: 'Try a cipher, then break it',
    description:
      'This is the Caesar cipher, about 2,000 years old. Type a message and turn the key.',
    defaultMessage: 'LEARN BUILD SECURE',
    defaultKey: 3,
    maxLength: 22,
    inputLabel: 'Your message',
    keyLabel: 'Key',
    crackButtonLabel: 'Crack it',
    idleNote: 'Pretend you don’t know the key, and try them all.',
  },

  activities: {
    heading: 'Activities, deliverables and outcomes',
    subtitle:
      'What we run, what each activity produces, and what members gain from it.',
    deliverableLabel: 'Deliverable',
    outcomeLabel: 'Outcome',
    items: [
      {
        id: 'weekly-quiz',
        title: 'Weekly quiz',
        description: 'Live quiz on cybersecurity and cryptography.',
        deliverable: 'Quiz set, leaderboard and recap Reel',
        outcome: 'Members find their gaps and fix them',
        icon: 'quiz',
      },
      {
        id: 'technical-sessions',
        title: 'Technical sessions and talks',
        description: 'One topic explained from the basics, with a demo.',
        deliverable: 'Slides and session notes',
        outcome: 'Members can explain the topic to others',
        icon: 'session',
      },
      {
        id: 'workshops',
        title: 'Hands-on workshops',
        description: 'Guided practice on real tools in the lab.',
        deliverable: 'Lab guide and completed exercises',
        outcome: 'Members use the tools on their own',
        icon: 'workshop',
      },
      {
        id: 'ctfs',
        title: 'Coding challenges and CTFs',
        description: 'Timed problems, solved alone or in teams.',
        deliverable: 'Challenge set and written solutions',
        outcome: 'Members are ready for outside contests',
        icon: 'ctf',
      },
      {
        id: 'awareness-reels',
        title: 'Awareness posts and Reels',
        description: 'Short explainers and scam alerts for everyone.',
        deliverable: 'Instagram posts and one-minute videos',
        outcome: 'Students spot scams before they click',
        icon: 'reels',
      },
    ],
  },

  highlights: {
    heading: 'Achievements and highlights',
    featuredQuiz: {
      title: 'Weekly Quiz 1',
      dateRange: '23 and 24 December 2026',
      accuracyPercent: 85,
      accuracyLabelLine1: 'average',
      accuracyLabelLine2: 'accuracy',
      dayOnePlayers: 11,
      playersLabel: 'players on day 1',
    },
    achievementsHeading: 'Achievements',
    // Keep clearly marked as editable placeholders until verified awards are supplied.
    achievements: [
      {
        id: 'achievement-1',
        title: '[ACHIEVEMENT TITLE]',
        details: '[WHO, WHICH EVENT, RESULT, DATE]',
        status: 'placeholder',
      },
      {
        id: 'achievement-2',
        title: '[ACHIEVEMENT TITLE]',
        details: '[WHO, WHICH EVENT, RESULT, DATE]',
        status: 'placeholder',
      },
      {
        id: 'achievement-3',
        title: '[ACHIEVEMENT TITLE]',
        details: '[WHO, WHICH EVENT, RESULT, DATE]',
        status: 'placeholder',
      },
    ],
    // Temporary images wired to /public/images/ — swap files on January 5, 2027.
    photos: {
      weeklyQuiz: {
        id: 'weeklyQuiz',
        label: 'Weekly Quiz 1 photo',
        src: '/images/weekly-quiz-1.jpeg',
        alt: 'Community lab venue at BIT equipped with desktop workstations and projector screen',
        caption: 'Community lab venue (temporary campus photo)',
        status: 'placeholder',
        replaceNote: 'Replace /public/images/weekly-quiz-1.jpeg on January 5, 2027',
      },
      event: {
        id: 'event',
        label: 'Event photo',
        src: '/images/event-photo.jpeg',
        alt: 'Entrance of AS Block at Bannari Amman Institute of Technology',
        caption: 'AS Block campus venue (temporary photo)',
        status: 'placeholder',
        replaceNote: 'Replace /public/images/event-photo.jpeg on January 5, 2027',
      },
      team: {
        id: 'team',
        label: 'Team photo',
        src: '/images/team-photo.jpeg',
        alt: 'Students walking toward the School of Computing building at BIT',
        caption: 'School of Computing entrance (temporary photo)',
        status: 'placeholder',
        replaceNote: 'Replace /public/images/team-photo.jpeg on January 5, 2027',
      },
      extra: {
        id: 'extra',
        label: 'Shield / extra gallery slot',
        src: '/images/shield-photo.jpeg',
        alt: 'Capture The Flag 2026 cybersecurity competition winner shield from BIT Cyber Club',
        caption: 'Extra gallery slot (temporary shield photo)',
        status: 'placeholder',
        replaceNote: 'Replace /public/images/shield-photo.jpeg on January 5, 2027',
      },
    },
  },

  reels: {
    heading: 'Learn in a minute',
    subtitle: 'Our explainer Reels take one topic each and keep it simple.',
    items: [
      {
        id: 'linux',
        titleTop: 'Linux',
        titleAccent: 'Basics',
        command: '7 folders, 8 commands',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        accessibleLabel: 'Watch Linux Basics Reel on Instagram',
      },
      {
        id: 'ports',
        titleTop: 'Open',
        titleAccent: 'Ports',
        command: 'nmap localhost',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        accessibleLabel: 'Watch Open Ports Reel on Instagram',
      },
      {
        id: 'links',
        titleTop: 'Fake',
        titleAccent: 'Links',
        command: 'read before you click',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        accessibleLabel: 'Watch Fake Links Reel on Instagram',
      },
    ],
  },

  // Static, curated Instagram posts list (no client-side scraping).
  // Only BIT CONNECT-approved posts should be added here.
  recentPosts: {
    heading: 'Curated Instagram updates',
    subtitle:
      'Selected posts approved for the college page. For the full feed, visit our official Instagram handle.',
    profileCtaLabel: 'Open Instagram profile',
    profileUrl: 'https://www.instagram.com/cybersecurity_community_bit/',
    items: [
      {
        id: 'post-1',
        title: '[APPROVED POST TITLE]',
        category: 'Explainer Reel',
        dateLabel: '[DATE]',
        summary:
          'Curated slot for an approved cybersecurity explainer or safety alert Reel.',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        status: 'placeholder',
      },
      {
        id: 'post-2',
        title: '[APPROVED POST TITLE]',
        category: 'Weekly Quiz Recap',
        dateLabel: '[DATE]',
        summary:
          'Curated slot for an approved Weekly Quiz recap and leaderboard post.',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        status: 'placeholder',
      },
      {
        id: 'post-3',
        title: '[APPROVED POST TITLE]',
        category: 'Campus Alert',
        dateLabel: '[DATE]',
        summary:
          'Curated slot for an approved online safety notice or event announcement.',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        status: 'placeholder',
      },
    ],
  },

  follow: {
    heading: 'Follow us and join in',
    description:
      'Event dates, new Reels and safety alerts go up on Instagram first. Events are held on campus.',
    links: [
      {
        id: 'instagram',
        label: 'cybersecurity_community_bit',
        href: 'https://www.instagram.com/cybersecurity_community_bit/',
        kind: 'instagram',
        isPlaceholder: false,
      },
      {
        id: 'email',
        label: 'cybercrypt@bitsathy.ac.in',
        href: 'mailto:cybercrypt@bitsathy.ac.in',
        kind: 'email',
        isPlaceholder: false,
      },
      {
        id: 'secondary-social',
        label: '[LINKEDIN OR YOUTUBE LINK]',
        href: null,
        kind: 'link',
        isPlaceholder: true,
      },
    ],
  },

  footer: {
    tagline: 'Challenge, learn, grow together',
  },
};
