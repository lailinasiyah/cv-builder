const API_URL = window.APP_CONFIG?.apiUrl || 'http://localhost:4000';
const STORAGE_KEY = 'japan-cv-draft-v1';

const emptyCv = {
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

const dummyCv = {
  ...structuredClone(emptyCv),
  meta: { createdYear: '2026', createdMonth: '5', createdDay: '13' },
  biodata: {
    ...structuredClone(emptyCv.biodata),
    furigana: 'アフマド リズキ プラタマ',
    fullName: 'Ahmad Rizky Pratama',
    birthDate: '1998-03-21',
    birthYear: '1998',
    birthMonth: '03',
    birthDay: '21',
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
    entryMonth: '10'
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
    { startYear: '2021', startMonth: '02', endYear: '2023', endMonth: '07', company: 'PT Sakura Teknologi', description: 'Production report and quality check', status: 'Full-time', place: 'Bandung' },
    { startYear: '2020', startMonth: '01', endYear: '2021', endMonth: '01', company: 'CV Maju Bersama', description: 'Data entry and inventory record', status: 'Contract', place: 'Bandung' }
  ],
  familyStructure: [
    { relation: 'Father', name: 'Budi Santoso', age: '56', livingTogether: 'No', occupation: 'Farmer' },
    { relation: 'Mother', name: 'Siti Aminah', age: '52', livingTogether: 'Yes', occupation: 'Housewife' },
    { relation: 'Sister', name: 'Dina Pratama', age: '23', livingTogether: 'Yes', occupation: 'Student' }
  ],
  clinical: { medicalRecord: '無（No）', seriousInjury: '無（No）', visionRight: '1.0', visionLeft: '1.0', alcohol: 'No', smoking: 'No' },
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
  selfPromotion: 'I am disciplined, responsible, and willing to adapt to Japanese workplace rules.',
  confirmations: { acquaintancesInJapan: 'No', pastEntry: 'No', pastEntryTimes: '0', latestEntryFrom: '', latestEntryTo: '', coeHistory: 'No', coeTimes: '0', coeNonIssuance: '0' },
  photo: null
};

const relationshipOptions = ['父(Father)', '母(Mother)', '兄(Older Brother)', '姉(Older Sister)', '弟(Younger Brother)', '妹(Younger Sister)', '祖父(Grandfather)', '祖母(Grandmother)', '夫(Husband)', '妻(Wife)'];
const yesNoOptions = ['有(Yes)', '無(No)'];
const employmentStatusOptions = ['正社員(regular employee)', '契約社員(contract employee)', 'アルバイト(part-time worker)', 'インターン(intern)', '家族の手伝い(help family)'];
const religionOptions = ['イスラム教 (Islam)', 'キリスト教 (Christian)', 'カトリック (Catholic)', 'ヒンドゥー教 (Hinduism)', '仏教 (Buddhism)', '他 (Other)'];
const statusOptions = ['既婚 (Married)', '独身 (Single)'];
const genderOptions = ['男性 (Male)', '女性 (Female)', 'Male', 'Female'];
const bloodTypeOptions = ['A型', 'B型', 'O型', 'AB型'];
const japaneseLanguageNameOptions = ['JFT-BASIC A2', 'JLPT N4'];

let cv = loadDraft();
let errors = {};
let currentBlobUrl = '';
let currentFilename = '';

const form = document.querySelector('#cvForm');
const statusText = document.querySelector('#statusText');
const progressFill = document.querySelector('#progressFill');
const generateBtn = document.querySelector('#generateBtn');
const exportBox = document.querySelector('#exportBox');

document.querySelector('#dummyBtn').addEventListener('click', () => {
  cv = structuredClone(dummyCv);
  errors = {};
  setStatus('Dummy data loaded');
  render();
});

document.querySelector('#resetBtn').addEventListener('click', () => {
  cv = structuredClone(emptyCv);
  errors = {};
  if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
  currentBlobUrl = '';
  localStorage.removeItem(STORAGE_KEY);
  setStatus('Draft cleared');
  render();
});

generateBtn.addEventListener('click', generateXlsx);

function render() {
  form.innerHTML = '';
  form.append(
    section('Entry Form', [
      inputField('Entry Year', 'meta.createdYear', { placeholder: 'yyyy' }),
      inputField('Entry Month', 'meta.createdMonth', { placeholder: 'm' }),
      inputField('Entry Day', 'meta.createdDay', { placeholder: 'd' })
    ], 'three'),
    section('履歴書 / CV', [
      inputField('フリガナ', 'biodata.furigana'),
      inputField('氏名 (Name)', 'biodata.fullName'),
      inputField('生年月日 (Date of Birth)', 'biodata.birthDate', { type: 'date' }),
      inputField('国籍 (Nationality)', 'biodata.nationality'),
      selectField('宗教 (Religion)', 'biodata.religion', religionOptions),
      selectField('配偶者 (Status)', 'biodata.maritalStatus', statusOptions),
      selectField('性別 (Gender)', 'biodata.gender', genderOptions),
      inputField('生まれた国・都市 (Place of Birth)', 'biodata.placeOfBirth'),
      inputField('母国の住所 (Address in Hometown)', 'biodata.address'),
      inputField('呼び名 (Nickname)', 'biodata.nickname'),
      inputField('体重 (Weight)', 'biodata.weight'),
      inputField('身長 (Height)', 'biodata.height'),
      inputField('年齢 (Age)', 'biodata.age'),
      selectField('血液型 (Blood Type)', 'biodata.bloodType', bloodTypeOptions),
      inputField('入学年月 (Date of Entry Year)', 'biodata.entryYear'),
      inputField('入学月 (Date of Entry Month)', 'biodata.entryMonth')
    ]),
    photoSection(),
    arraySection('■ 最後学歴 / Last Education', 'education', { school: '', major: '', degree: '', graduation: '' }, [
      ['Name of School', 'school'],
      ['Major', 'major'],
      ['Degree', 'degree'],
      ['Date of Graduation', 'graduation', { placeholder: 'yyyy/mm' }]
    ]),
    arraySection('■ 資格 / Qualification', 'qualifications', { name: '', acquired: '' }, [
      ['Name of Certificate', 'name'],
      ['Acquisition Date', 'acquired', { placeholder: 'yyyy/mm' }]
    ]),
    section('■ 言語 / Language', [
      selectField('Japanese Name', 'languages.japanese.name', japaneseLanguageNameOptions),
      inputField('Japanese Score', 'languages.japanese.score'),
      inputField('Japanese Acquisition Date', 'languages.japanese.acquired', { placeholder: 'yyyy/mm' }),
      inputField('English Name of Certificate', 'languages.english.name'),
      inputField('English Score', 'languages.english.score'),
      inputField('English Acquisition Date', 'languages.english.acquired', { placeholder: 'yyyy/mm' })
    ]),
    arraySection('■ 家族構成 / Family Structure', 'familyStructure', { relation: '', name: '', age: '', livingTogether: '', occupation: '' }, [
      ['Relationship', 'relation', { options: relationshipOptions }],
      ['Name', 'name'],
      ['Age', 'age', { type: 'number' }],
      ['Living Together', 'livingTogether', { options: yesNoOptions }],
      ['Job', 'occupation', { full: true }]
    ]),
    arraySection('■ 職歴 / Work Experience', 'workExperience', { startYear: '', startMonth: '', endYear: '', endMonth: '', company: '', description: '', status: '', place: '' }, [
      ['Name of Company', 'company'],
      ['Employment Status', 'status', { options: employmentStatusOptions }],
      ['Place of Employment', 'place'],
      ['Start Year', 'startYear', { placeholder: 'yyyy' }],
      ['Start Month', 'startMonth', { placeholder: 'mm' }],
      ['End Year', 'endYear', { placeholder: 'yyyy' }],
      ['End Month', 'endMonth', { placeholder: 'mm' }],
      ['Job Description', 'description', { full: true }]
    ]),
    section('■ カルテ / Clinical Record', [
      inputField('Medical Record', 'clinical.medicalRecord'),
      inputField('Serious Injury Record', 'clinical.seriousInjury'),
      inputField('Vision Right', 'clinical.visionRight'),
      inputField('Vision Left', 'clinical.visionLeft'),
      selectField('Alcohol Consumption', 'clinical.alcohol', yesNoOptions),
      selectField('Smoking', 'clinical.smoking', yesNoOptions)
    ]),
    section('■ その他 / Other', [
      inputField('Strong Points', 'other.strongPoints'),
      inputField('Weak Points', 'other.weakPoints'),
      inputField('Hobby', 'other.hobby'),
      inputField('Special Skill', 'other.specialSkill'),
      inputField('Achievement 1', 'other.achievement1'),
      inputField('Achievement 2', 'other.achievement2'),
      inputField('Achievement 3', 'other.achievement3'),
      inputField('Achievement 4', 'other.achievement4'),
      textAreaField('Purpose of Going to Japan', 'other.purpose'),
      textAreaField('Self Promotion', 'selfPromotion')
    ]),
    section('■ 確認事項 / Confirmations', [
      selectField('Acquaintances in Japan', 'confirmations.acquaintancesInJapan', yesNoOptions),
      selectField('Past Entry to Japan', 'confirmations.pastEntry', yesNoOptions),
      inputField('Past Entry Times', 'confirmations.pastEntryTimes'),
      inputField('Latest Entry From', 'confirmations.latestEntryFrom', { placeholder: 'yyyy/mm/dd' }),
      inputField('Latest Entry To', 'confirmations.latestEntryTo', { placeholder: 'yyyy/mm/dd' }),
      selectField('Past COE Application', 'confirmations.coeHistory', yesNoOptions),
      inputField('COE Times', 'confirmations.coeTimes', { type: 'number' }),
      inputField('COE Non Issuance', 'confirmations.coeNonIssuance', { type: 'number' })
    ])
  );

  updatePreview();
  updateCompletion();
  saveDraft();
}

function section(title, fields, gridClass = '') {
  const el = document.createElement('section');
  el.className = 'panel';
  el.append(heading(title));
  const grid = document.createElement('div');
  grid.className = `grid ${gridClass}`.trim();
  grid.append(...fields);
  el.append(grid);
  return el;
}

function arraySection(title, key, template, fields) {
  const panel = document.createElement('section');
  panel.className = 'panel';
  const header = document.createElement('div');
  header.className = 'array-header';
  header.append(heading(title));
  const addBtn = button('Add', 'btn light', () => {
    cv[key].push(structuredClone(template));
    setStatus('Draft saved locally');
    render();
  });
  header.append(addBtn);
  panel.append(header);

  if (errors[key]) panel.append(errorText(errors[key]));

  const items = document.createElement('div');
  items.className = 'array-items';
  cv[key].forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'array-card';
    const cardHeader = document.createElement('div');
    cardHeader.className = 'array-header';
    const label = document.createElement('strong');
    label.textContent = `${title.replace(/^■\s*/, '')} ${index + 1}`;
    cardHeader.append(label);
    if (cv[key].length > 1) {
      cardHeader.append(button('Remove', 'btn light', () => {
        cv[key].splice(index, 1);
        setStatus('Draft saved locally');
        render();
      }));
    }
    card.append(cardHeader);
    const grid = document.createElement('div');
    grid.className = 'grid';
    fields.forEach(([labelText, fieldName, options = {}]) => {
      const path = `${key}.${index}.${fieldName}`;
      grid.append(options.options ? selectField(labelText, path, options.options, options) : inputField(labelText, path, options));
    });
    card.append(grid);
    items.append(card);
  });

  panel.append(items);
  return panel;
}

function photoSection() {
  const el = document.createElement('section');
  el.className = 'panel';
  el.append(heading('Photo'));
  const row = document.createElement('div');
  row.className = 'photo-row';
  const frame = document.createElement('div');
  frame.className = 'photo-frame';
  if (cv.photo?.dataUrl) {
    const img = document.createElement('img');
    img.src = cv.photo.dataUrl;
    img.alt = 'CV preview';
    frame.append(img);
  } else {
    frame.textContent = 'Photo';
  }
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/png,image/jpeg';
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      cv.photo = { name: file.name, type: file.type, dataUrl: reader.result };
      setStatus('Photo loaded');
      render();
    });
    reader.readAsDataURL(file);
  });
  row.append(frame, input);
  el.append(row);
  return el;
}

function inputField(label, path, options = {}) {
  return baseField(label, path, options, 'input');
}

function textAreaField(label, path, options = {}) {
  return baseField(label, path, { ...options, full: true }, 'textarea');
}

function selectField(label, path, optionsList, options = {}) {
  const wrapper = fieldWrapper(label, path, options);
  const select = document.createElement('select');
  select.append(new Option('', ''));
  optionsList.forEach((item) => select.append(new Option(item, item)));
  select.value = getPath(cv, path) || '';
  select.addEventListener('change', () => updatePath(path, select.value));
  wrapper.append(select);
  appendError(wrapper, path);
  return wrapper;
}

function baseField(label, path, options, tagName) {
  const wrapper = fieldWrapper(label, path, options);
  const control = document.createElement(tagName);
  if (tagName === 'input') {
    control.type = options.type || 'text';
  }
  if (options.placeholder) control.placeholder = options.placeholder;
  control.value = getPath(cv, path) || '';
  control.addEventListener('input', () => updatePath(path, control.value));
  wrapper.append(control);
  appendError(wrapper, path);
  return wrapper;
}

function fieldWrapper(labelText, path, options) {
  const wrapper = document.createElement('div');
  wrapper.className = `field ${options.full ? 'full' : ''}`.trim();
  const label = document.createElement('label');
  label.htmlFor = path;
  label.textContent = labelText;
  wrapper.append(label);
  return wrapper;
}

function appendError(wrapper, path) {
  if (errors[path]) wrapper.append(errorText(errors[path]));
}

function errorText(message) {
  const el = document.createElement('div');
  el.className = 'error';
  el.textContent = message;
  return el;
}

function heading(text) {
  const h = document.createElement('h2');
  h.textContent = text;
  return h;
}

function button(text, className, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = className;
  btn.textContent = text;
  btn.addEventListener('click', onClick);
  return btn;
}

function updatePath(path, value) {
  const parts = path.split('.');
  let target = cv;
  parts.slice(0, -1).forEach((part) => {
    target = target[part];
  });
  target[parts.at(-1)] = value;
  setStatus('Draft saved locally');
  updatePreview();
  updateCompletion();
  saveDraft();
}

function getPath(source, path) {
  return path.split('.').reduce((value, part) => value?.[part], source);
}

function validateCv(data) {
  const nextErrors = {};
  ['fullName', 'furigana', 'birthDate', 'gender', 'nationality', 'address'].forEach((field) => {
    if (!String(data.biodata?.[field] || '').trim()) nextErrors[`biodata.${field}`] = 'Required';
  });
  if (!data.education?.[0]?.school?.trim()) nextErrors.education = 'At least one education row is required';
  if (!data.workExperience?.[0]?.company?.trim()) nextErrors.workExperience = 'At least one work experience is required';
  if (!data.familyStructure?.[0]?.name?.trim()) nextErrors.familyStructure = 'At least one family member is required';
  if (!data.other?.purpose?.trim()) nextErrors['other.purpose'] = 'Required';
  if (!data.selfPromotion?.trim()) nextErrors.selfPromotion = 'Required';
  return nextErrors;
}

async function generateXlsx() {
  errors = validateCv(cv);
  if (Object.keys(errors).length) {
    setStatus('Please complete required fields before generating XLSX');
    render();
    return;
  }

  generateBtn.disabled = true;
  setStatus('Generating XLSX from template...');
  try {
    const response = await fetch(`${API_URL}/api/cv/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cv)
    });
    if (!response.ok) throw new Error(await response.text() || 'Failed to generate XLSX');
    const blob = await response.blob();
    if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
    currentBlobUrl = URL.createObjectURL(blob);
    currentFilename = getCvFilename(cv.biodata.fullName);
    downloadBlob(currentBlobUrl, currentFilename);
    renderExportSuccess();
    setStatus('XLSX generated from original template');
  } catch (error) {
    setStatus(error.message);
  } finally {
    generateBtn.disabled = false;
  }
}

function renderExportSuccess() {
  exportBox.className = 'export-box success';
  exportBox.innerHTML = '';
  const title = document.createElement('p');
  title.innerHTML = '<strong>Template XLSX generated.</strong>';
  const row = document.createElement('div');
  row.className = 'download-row';
  const link = document.createElement('a');
  link.href = currentBlobUrl;
  link.download = currentFilename;
  link.textContent = 'Download again';
  row.append(link);
  exportBox.append(title, row);
}

function updatePreview() {
  document.querySelector('#previewName').textContent = cv.biodata.fullName || 'Full Name';
  document.querySelector('#previewFurigana').textContent = cv.biodata.furigana || 'Furigana';
  const photo = document.querySelector('#previewPhoto');
  photo.innerHTML = '';
  if (cv.photo?.dataUrl) {
    const img = document.createElement('img');
    img.src = cv.photo.dataUrl;
    photo.append(img);
  }

  const rows = [
    ['Entry Date', formatEntryDate()],
    ['Birth Date', cv.biodata.birthDate],
    ['Nationality', cv.biodata.nationality],
    ['Education', cv.education?.[0]?.school],
    ['Qualification', cv.qualifications?.[0]?.name],
    ['Purpose', cv.other?.purpose],
    ['Template', '!FORMAT CV LPK MSS NEW.xlsx base']
  ];
  const list = document.querySelector('#previewList');
  list.innerHTML = '';
  rows.forEach(([label, value]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value || '-';
    row.append(dt, dd);
    list.append(row);
  });
}

function updateCompletion() {
  const validation = validateCv(cv);
  const pct = Math.max(0, Math.round(((8 - Object.keys(validation).length) / 8) * 100));
  progressFill.style.width = `${pct}%`;
}

function formatEntryDate() {
  const now = new Date();
  const year = cv.meta.createdYear || String(now.getFullYear());
  const month = stripLeadingZero(cv.meta.createdMonth || String(now.getMonth() + 1));
  const day = stripLeadingZero(cv.meta.createdDay || String(now.getDate()));
  return `${year}年 ${month}月 ${day}日`;
}

function stripLeadingZero(value) {
  return String(value || '').replace(/^0+(\d)/, '$1');
}

function getCvFilename(fullName) {
  const name = String(fullName || 'Candidate')
    .trim()
    .replace(/[<>:"/\\|?*]+/g, '')
    .replace(/\s+/g, ' ');
  return `${name || 'Candidate'}_履歴書.xlsx`;
}

function downloadBlob(url, filename) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...structuredClone(emptyCv), ...JSON.parse(raw) } : structuredClone(emptyCv);
  } catch {
    return structuredClone(emptyCv);
  }
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
}

function setStatus(message) {
  statusText.textContent = message;
}

render();
