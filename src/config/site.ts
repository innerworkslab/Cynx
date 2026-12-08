export const site = {
  name: 'CyNetX',
  contact: {
    phone: '+95 9 771 316 777',
    phoneHref: 'tel:+959771316777',
    email: 'info@cynetx-mm.com',
    location: 'Building E, Room 106, Pearl Condominium, Kabar Aye Pagoda Road, Bahan Township, Yangon, Myanmar',
    headquarters: 'Pearl Condo, Bahan, Yangon',
    shortHeadquarters: 'Pearl Condominium, Yangon',
    address: ['Building E, Room 106, Pearl Condominium,', 'Kabar Aye Pagoda Road, Bahan Township,', 'Yangon, Myanmar'],
    portal: 'www.cynetx-mm.com',
    portalHref: 'https://www.cynetx-mm.com',
    mapsHref: 'https://maps.app.goo.gl/XR7WPjH44p2eW7US8',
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
    { label: 'Home', href: '/', children: [
      { label: 'Professional Services', href: '/#solutions' },
      { label: 'Our Trusted Partners', href: '/#partners' },
    ] },
    { label: 'Solutions', href: '/solutions/', children: [
      { label: 'Network Core Infrastructure & Engineering', href: '/solutions/#network-core' },
      { label: 'Cybersecurity Solutions', href: '/solutions/#cybersecurity' },
      { label: 'Call Center & Unified Communications', href: '/solutions/#communications' },
      { label: 'IT Consultancy & Specialized Solutions', href: '/solutions/#consultancy' },
      { label: 'Enterprise Technology Products', href: '/solutions/#technology-products' },
    ] },
    { label: 'About Us', href: '/about/', children: [
      { label: 'Our Vision', href: '/about/#our-vision' },
      { label: 'Our Mission', href: '/about/#our-mission' },
      { label: 'Core Values', href: '/about/#values' },
    ] },
    { label: 'Projects', href: '/projects/', children: [
      { label: 'Project Highlights', href: '/projects/#project-highlights' },
      { label: 'Delivered Projects', href: '/projects/#delivered-projects' },
    ] },
    { label: 'Contact Us', href: '/contact/', children: [
      { label: 'Send Us an Enquiry', href: '/contact/#contact-inquiry' },
      { label: 'Visit Our Office', href: '/contact/#visit-office' },
    ] },
  ],
} as const
