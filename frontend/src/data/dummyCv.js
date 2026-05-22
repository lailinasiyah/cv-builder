export const emptyCv = {
  meta: { createdYear: '', createdMonth: '', createdDay: '' },
  biodata: {
    furigana: '',
    fullName: '',
    birthDate: '',
    birthYear: '',
    birthMonth: '',
    birthDay: '',
    nationality: 'インドネシア',
    maritalStatus: '',
    gender: '',
    religion: '',
    placeOfBirth: '',
    address: '',
    nickname: '',
    weight: '',
    height: '',
    age: '',
    bloodType: '',
    entryYear: '',
    entryMonth: '',
    phone: '',
    email: ''
  },
  education: [
    { school: '', major: '', degree: '', graduation: '' },
    { school: '', major: '', degree: '', graduation: '' },
    { school: '', major: '', degree: '', graduation: '' }
  ],
  qualifications: [
    { name: '', acquired: '' },
    { name: '', acquired: '' }
  ],
  languages: {
    japanese: { name: '', score: '', acquired: '' },
    english: { name: '', score: '', acquired: '' }
  },
  workExperience: [
    { startYear: '', startMonth: '', endYear: '', endMonth: '', company: '', description: '', status: '', place: '' }
  ],
  familyStructure: [{ relation: '', name: '', age: '', livingTogether: '', occupation: '' }],
  clinical: {
    medicalRecord: '無（No）',
    seriousInjury: '無（No）',
    visionRight: '',
    visionLeft: '',
    alcohol: '',
    smoking: ''
  },
  other: {
    strongPoints: '',
    weakPoints: '',
    achievement1: '',
    achievement2: '',
    achievement3: '',
    achievement4: '',
    purpose: '',
    hobby: '',
    specialSkill: ''
  },
  selfPromotion: '',
  confirmations: {
    acquaintancesInJapan: '',
    pastEntry: '',
    pastEntryTimes: '',
    latestEntryFrom: '',
    latestEntryTo: '',
    coeHistory: '',
    coeTimes: '',
    coeNonIssuance: ''
  },
  photo: null
};

export const dummyCv = {
  meta: { createdYear: '2026', createdMonth: '5', createdDay: '8' },
  biodata: {
    furigana: 'アフマド リズキ プラタマ',
    fullName: 'Ahmad Rizky Pratama',
    birthDate: '1998-03-21',
    birthYear: '1998',
    birthMonth: '03',
    birthDay: '21',
    nationality: 'インドネシア',
    maritalStatus: '独身 (Single)',
    gender: 'Male',
    religion: 'Islam',
    placeOfBirth: 'Bandung, Indonesia',
    address: 'Jl. Melati No. 12, Bandung',
    nickname: 'Rizky',
    weight: '68 kg',
    height: '172 cm',
    age: '28',
    bloodType: 'O',
    entryYear: '2026',
    entryMonth: '10',
    phone: '+62 812 3456 7890',
    email: 'rizky.pratama@example.com'
  },
  education: [
    { school: 'Bandung State Polytechnic', major: 'Informatics', degree: 'Bachelor', graduation: '2020/08' },
    { school: 'SMA Negeri 1 Bandung', major: 'Science', degree: 'High School', graduation: '2016/06' },
    { school: 'SMP Negeri 5 Bandung', major: 'General', degree: 'Junior HS', graduation: '2013/06' }
  ],
  qualifications: [
    { name: 'JLPT N4', acquired: '2024/12' },
    { name: 'Computer Operation', acquired: '2023/08' }
  ],
  languages: {
    japanese: { name: 'JFT-BASIC A2', score: 'JFT A2', acquired: '2025/03' },
    english: { name: 'TOEIC', score: 'Basic', acquired: '2022/09' }
  },
  workExperience: [
    {
      startYear: '2021',
      startMonth: '02',
      endYear: '2023',
      endMonth: '07',
      company: 'PT Sakura Teknologi',
      description: 'Production report and quality check',
      status: 'Full-time',
      place: 'Bandung'
    },
    {
      startYear: '2020',
      startMonth: '01',
      endYear: '2021',
      endMonth: '01',
      company: 'CV Maju Bersama',
      description: 'Data entry and inventory record',
      status: 'Contract',
      place: 'Bandung'
    }
  ],
  familyStructure: [
    { relation: 'Father', name: 'Budi Santoso', age: '56', livingTogether: 'No', occupation: 'Farmer' },
    { relation: 'Mother', name: 'Siti Aminah', age: '52', livingTogether: 'Yes', occupation: 'Housewife' },
    { relation: 'Sister', name: 'Dina Pratama', age: '23', livingTogether: 'Yes', occupation: 'Student' }
  ],
  clinical: {
    medicalRecord: '無（No）',
    seriousInjury: '無（No）',
    visionRight: '1.0',
    visionLeft: '1.0',
    alcohol: 'No',
    smoking: 'No'
  },
  other: {
    strongPoints: 'Punctual and careful',
    weakPoints: 'Too detail-oriented',
    achievement1: 'Best trainee 2024',
    achievement2: 'JLPT N4 passed',
    achievement3: 'Production award',
    achievement4: 'Team leader assistant',
    purpose: 'To learn Japanese work culture and improve technical skills.',
    hobby: 'Reading and jogging',
    specialSkill: 'Basic Japanese conversation'
  },
  selfPromotion: 'I am disciplined, responsible, and willing to adapt to Japanese workplace rules. I can work with a team and follow detailed procedures.',
  confirmations: {
    acquaintancesInJapan: 'No',
    pastEntry: 'No',
    pastEntryTimes: '0',
    latestEntryFrom: '',
    latestEntryTo: '',
    coeHistory: 'No',
    coeTimes: '0',
    coeNonIssuance: '0'
  },
  photo: null
};
