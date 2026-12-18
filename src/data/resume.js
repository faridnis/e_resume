// All resume content lives here. In Phase 2 this can be replaced by a Supabase fetch
// with the same shape (see README).
export const profile = {
  name: 'Farid Anuar',
  title: 'System Engineer & Software Developer',
  tagline:
    'I build and support the software that keeps semiconductor factories running: equipment automation, MES and data systems.',
  email: 'faridanuar26@gmail.com',
  location: 'Malacca, Malaysia',
  linkedin: 'https://www.linkedin.com/in/muhamadfaridanuar/',
  github: 'https://github.com/faridnis',
  cv: 'assets/Sample%20Resume.pdf',
  about: [
    'I am a System Engineer with extensive experience in semiconductor manufacturing systems and software development. I currently work as a Software Engineer at Dominant Opto Technologies, focused on manufacturing systems, application development and system maintenance.',
    'With over 5 years in the semiconductor industry, I have built strong expertise in Equipment Automation Framework (EAF), Equipment Data Acquisition (EDA) and Manufacturing Execution Systems (MES). I work mainly with C#, .NET and MSSQL, and I care about continuous improvement, efficiency and product quality.',
  ],
}

export const stats = [
  { value: '5+', label: 'Years in semiconductors' },
  { value: '6', label: 'Roles across IT & engineering' },
  { value: 'EAF · EDA · MES', label: 'Core domains' },
]

export const skills = [
  { group: 'Software Development', items: ['C# & .NET Framework', 'MSSQL Database Design', 'System Architecture', 'API Development'] },
  { group: 'Manufacturing Systems', items: ['Equipment Automation (EAF)', 'Data Acquisition (EDA)', 'MES Implementation', 'Equipment Integration'] },
  { group: 'System & Infrastructure', items: ['SECS/GEM Protocols', 'System Monitoring', 'Database Optimization', 'Windows Environment'] },
  { group: 'Technical Expertise', items: ['Full Stack Development', 'System Integration', 'Troubleshooting & Support', 'DevOps & Cloud'] },
]

export const stack = ['C#', '.NET', 'MSSQL', 'EAF', 'EDA', 'APC', 'MES', 'SECS/GEM', 'DevOps', 'Virtual Cloud', 'React', 'Tailwind CSS']

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Dominant Opto Technologies Sdn Bhd',
    place: 'Malacca, Malaysia · On-site',
    period: 'Nov 2024 – Dec 2025',
    summary: 'Software development, maintenance and support of manufacturing systems and in-house applications.',
    points: [
      'Developed and enhanced system applications for seamless functionality and better daily business operations.',
      'Maintained and supported production shop-floor systems with a focus on data integrity and high availability.',
      'Maintained and enhanced database systems, optimizing queries for performance and reliability.',
      'Troubleshot and analyzed system issues and integration interfaces between systems.',
      'Worked with vendors on integration testing to ensure compatibility with existing infrastructure.',
    ],
  },
  {
    role: 'System Engineer',
    company: 'Fab Integration Sdn Bhd',
    place: 'Malacca, Malaysia · On-site at Infineon Technologies Malacca',
    period: 'Jul 2020 – Nov 2024',
    summary: 'Team leader for onsite system engineering; EAF and EDA upgrades for backend equipment at the Infineon Melaka site.',
    points: [
      'Led the team on EAF/EDA version upgrades and equipment integration across multiple equipment platforms.',
      'Configured and managed the equipment controller (EAF) and Advanced Process Control (APC) interfaces for Infineon host applications.',
      'Coordinated equipment downtime with owners to keep production impact minimal during upgrades.',
      'Validated corrected items and documented EAF local adaptation functionality.',
      'Provided C# support for local adaptation enhancements, compatible with the latest system versions.',
      'Configured EAF, EDA and APC, and ran communication and integration tests on every equipment instance.',
    ],
  },
  {
    role: 'System Engineer',
    company: 'Infineon Technologies',
    place: 'Malacca',
    period: 'Aug 2019 – Feb 2020',
    summary: 'Designed and implemented DevOps, Virtual Cloud and Windows environments for global Infineon operations.',
    points: [
      'Designed and maintained DevOps and Virtual Cloud infrastructure environments.',
      'Ensured compliance with IT security standards, policies and database security procedures.',
      'Supported middleware applications for global Infineon operations.',
      'Provided field service for troubleshooting and repair of IT systems at customer sites.',
      'Implemented automated process monitoring and control systems.',
    ],
  },
  {
    role: 'IT Support Executive',
    company: 'Rentalworks Sdn Bhd',
    place: 'Klang Baru',
    period: 'Mar 2018 – May 2019',
    summary: 'IT maintenance and support for rental laptops and computers.',
    points: [
      'Managed IT maintenance for the rental computer fleet.',
      'Performed on-site repair and troubleshooting of hardware issues.',
      'Provided remote and on-site technical support to clients.',
    ],
  },
  {
    role: 'Network Operations Center Engineer (Internship)',
    company: 'Ipeninsula Sdn Bhd',
    place: 'Icity Shah Alam',
    period: 'Aug 2017 – Jan 2018',
    summary: 'Network trainee in the Network Operations Centre, learning network monitoring and management.',
    points: ['Hands-on experience with network monitoring tools.', 'Developed computer hardware troubleshooting skills.'],
  },
  {
    role: 'Book Store Assistant',
    company: 'Pintar Bookstore',
    place: 'Cheng, Melaka',
    period: 'Nov 2012 – Feb 2013',
    summary: 'Bookstore operations and customer service.',
    points: ['Learned purchasing and inventory management.', 'Took part in the 1 Malaysia book voucher data entry project.'],
  },
]

export const projects = [
  { icon: 'cog', title: 'EAF/EDA Version Upgrade', text: 'Led Equipment Automation Framework and Data Acquisition upgrades across multiple equipment platforms at Infineon Malacca.', tags: ['EAF/EDA', 'Equipment Integration', 'C#'] },
  { icon: 'factory', title: 'MES System Support', text: 'Kept the Manufacturing Execution System running without interruption for smooth, effective shop-floor execution.', tags: ['MES', 'Shop Floor', 'Database Optimization'] },
  { icon: 'plug', title: 'Equipment Integration & Testing', text: 'Configured and ran communication and integration tests between equipment instances and host applications.', tags: ['SECS/GEM', 'Integration Testing', 'Equipment Controller'] },
  { icon: 'database', title: 'Database Management & Optimization', text: 'Maintained and enhanced database systems with a focus on query optimization and high availability for production.', tags: ['MSSQL', 'Query Optimization', 'Data Integrity'] },
  { icon: 'cloud', title: 'DevOps & Cloud Infrastructure', text: 'Designed and implemented DevOps and Virtual Cloud environments with IT security compliance and operational excellence.', tags: ['DevOps', 'Cloud', 'IT Security'] },
  { icon: 'wrench', title: 'System Integration & Troubleshooting', text: 'Analyzed and resolved integration and interface problems, with comprehensive technical support.', tags: ['System Integration', 'Troubleshooting', 'Support'] },
]
