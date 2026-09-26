export const site = {
  name: 'CyNetX',
  contact: {
    phone: '+95 9 773 116 777',
    phoneHref: 'tel:+959773116777',
    email: 'info@cynetx-mm.com',
    location: 'Bahan, Yangon, Myanmar',
    headquarters: 'Pearl Condo, Bahan, Yangon',
    shortHeadquarters: 'Pearl Condominium, Yangon',
    address: ['Building E, Room 106, Pearl Condominium,', 'Kabar Aye Pagoda Road, Bahan Township,', 'Yangon, Myanmar'],
    portal: 'www.cynetx-mm.com',
    portalHref: 'https://www.cynetx-mm.com',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=Pearl%20Condominium%20Building%20E%20Kabar%20Aye%20Pagoda%20Road%20Bahan%20Yangon%20Myanmar',
    hours: 'Mon–Sat · 08:30–17:30 (MMT)',
    desks: {
      noc: 'noc@cynetx-mm.com',
      logistics: 'logistics@cynetx-mm.com',
      projects: 'projects@cynetx-mm.com',
    },
  },
  aboutImage: {
    src: '',
    alt: 'CyNetX specialists working with network infrastructure',
  },
  facilityImage: {
    src: '/images/facility-fiber-distribution.png',
    alt: 'Illustrative enterprise fiber distribution racks with blue network cables',
  },
  projectImages: {
    coreNetwork: {
      src: '/images/project-network-installation-illustrative.png',
      alt: 'Illustrative network engineer inspecting fiber connections in a data center rack',
    },
    callCenter: {
      src: '/images/project-call-center-illustrative.png',
      alt: 'Illustrative call center operations floor with agents wearing headsets',
    },
    campus: {
      src: '',
      alt: 'University campus Wi-Fi and network deployment',
    },
    hospital: {
      src: '',
      alt: 'Hospital critical care network and clinical telemetry infrastructure',
    },
  },
  productImages: {
    serversStorage: {
      src: '',
      alt: 'Enterprise rackmount server and scalable storage arrays',
    },
    networking: {
      src: '',
      alt: 'Managed enterprise network switch with connected fiber and Ethernet cables',
    },
    securityAppliance: {
      src: '/images/security-appliance-illustrative.png',
      alt: 'Illustrative rackmount security appliance with blue network cables in a data center',
    },
    voipPhone: {
      src: '/images/voip-phone-illustrative.png',
      alt: 'Illustrative black enterprise VoIP desk phone in a modern office',
    },
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Solutions', href: '/solutions/' },
    { label: 'Products', href: '/products/' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Contact', href: '/contact/' },
  ],
} as const
