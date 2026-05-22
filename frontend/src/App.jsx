import React, { useEffect, useMemo, useState } from 'react';
import { Download, FileText, Loader2, RotateCcw, Save } from 'lucide-react';
import DateField from './components/DateField.jsx';
import DynamicFieldArray from './components/DynamicFieldArray.jsx';
import InputField from './components/InputField.jsx';
import ExportPreview from './components/ExportPreview.jsx';
import PhotoUpload from './components/PhotoUpload.jsx';
import SelectField from './components/SelectField.jsx';
import TextAreaField from './components/TextAreaField.jsx';
import { dummyCv, emptyCv } from './data/dummyCv.js';
import { downloadBlob, generateCvXlsx } from './services/xlsxService.js';
import { clearDraft, loadDraft, saveDraft } from './utils/storage.js';
import { validateCv } from './utils/validation.js';

const relationshipOptions = [
  '父(Father)',
  '母(Mother)',
  '兄(Older Brother)',
  '姉(Older Sister)',
  '弟(Younger Brother)',
  '妹(Younger Sister)',
  '祖父(Grandfather)',
  '祖母(Grandmother)',
  '叔父(Uncle)',
  '叔母(Aunt)',
  '息子(Son)',
  '娘(Daughter)',
  '夫(Husband)',
  '妻(Wife)'
];
const yesNoOptions = ['有(Yes)', '無(No)'];
const employmentStatusOptions = ['正社員(regular employee)', '契約社員(contract employee)', 'アルバイト(part-time worker)', 'インターン(intern)', '家族の手伝い(help family)'];

const workFields = [
  { name: 'company', label: '会社名 (Name of Company)' },
  { name: 'status', label: '雇用形態 (Employment Status)', options: employmentStatusOptions },
  { name: 'place', label: '勤務地 (Place of Employment)' },
  { name: 'startYear', label: 'Start Year',  placeholder: 'yyyy' },
  { name: 'startMonth', label: 'Start Month',  placeholder: 'mm' },
  { name: 'endYear', label: 'End Year',  placeholder: 'yyyy' },
  { name: 'endMonth', label: 'End Month',  placeholder: 'mm' },
  { name: 'description', label: '業務内容 (Job Description)', full: true }
];

const familyFields = [
  { name: 'relation', label: '続柄 (Relationship)', options: relationshipOptions },
  { name: 'name', label: '名前 (Name)' },
  { name: 'age', label: '年齢 (Age)', type: 'number' },
  { name: 'livingTogether', label: '同居 (Living Together)', options: yesNoOptions },
  { name: 'occupation', label: '職業 (Job)', full: true }
];

const degreeOptions = [
  '日本語学校（Language School）',
  '専門士（Diploma）',
  '短期大学士（Associate Degree）',
  '学士（Bachelor）',
  '修士（Master）',
  '博士（Doctor）',
  '専門学校',
  '専門高校',
  '高校生',
  '中学生',
  '小学生'
];

const educationFields = [
  { name: 'school', label: '学校名 (Name of School)' },
  { name: 'major', label: '専攻学科 (Major)' },
    {
    name: 'degree',
    label: '学位 (Degree)',
    options: degreeOptions
  },
  { name: 'graduation', label: '卒業（予定）年月 (Date of Graduation)', placeholder: 'yyyy/mm' }
];

const qualificationFields = [
  { name: 'name', label: '資格名 (Name of Certificate)' },
  { name: 'acquired', label: '取得年月 (Acquisition Date)', placeholder: 'yyyy/mm' }
];

const religionOptions = ['イスラム教 (Islam)', 'キリスト教 (Christian)', 'カトリック (Catholic)', 'ヒンドゥー教 (Hinduism)', '仏教 (Buddhism)', '儒教 (Confucianism)', '他 (Other)'];
const statusOptions = ['既婚 (Married)', '独身 (Single)'];
const genderOptions = ['男性 (Male)', '女性 (Female)'];
const bloodTypeOptions = ['A型', 'B型', 'O型', 'AB型'];
const japaneseLanguageNameOptions = ['JFT-BASIC A2', 'JLPT N4'];

function getCvFilename(fullName) {
  const name = String(fullName || 'Candidate')
    .trim()
    .replace(/[<>:"/\\|?*]+/g, '')
    .replace(/\s+/g, ' ');
  return `${name || 'Candidate'}_履歴書.xlsx`;
}

export default function App() {
  const [cv, setCv] = useState(() => loadDraft(emptyCv));
  const [errors, setErrors] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [xlsxUrl, setXlsxUrl] = useState('');
  const [xlsxBlob, setXlsxBlob] = useState(null);
  const [status, setStatus] = useState('Draft saved locally');

  useEffect(() => {
    saveDraft(cv);
    setStatus('Draft saved locally');
  }, [cv]);

  useEffect(() => {
    return () => {
      if (xlsxUrl) URL.revokeObjectURL(xlsxUrl);
    };
  }, [xlsxUrl]);

  const completion = useMemo(() => {
    const validation = validateCv(cv);
    return Math.max(0, Math.round(((8 - Object.keys(validation).length) / 8) * 100));
  }, [cv]);

  function updatePath(path, value) {
    setCv((current) => {
      const next = structuredClone(current);
      const parts = path.split('.');
      let target = next;
      parts.slice(0, -1).forEach((part) => {
        target = target[part];
      });
      target[parts.at(-1)] = value;
      return next;
    });
  }

  function updateArray(arrayName, index, field, value) {
    setCv((current) => ({
      ...current,
      [arrayName]: current[arrayName].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    }));
  }

  function addArrayItem(arrayName, template) {
    setCv((current) => ({ ...current, [arrayName]: [...current[arrayName], template] }));
  }

  function removeArrayItem(arrayName, index) {
    setCv((current) => ({
      ...current,
      [arrayName]: current[arrayName].filter((_, itemIndex) => itemIndex !== index)
    }));
  }

  async function handleGenerate() {
    const validation = validateCv(cv);
    setErrors(validation);
    if (Object.keys(validation).length) {
      setStatus('Please complete required fields before generating XLSX');
      return;
    }

    setIsGenerating(true);
      setStatus('Generating XLSX from template...');
    try {
      const blob = await generateCvXlsx(cv);
      if (xlsxUrl) URL.revokeObjectURL(xlsxUrl);
      const nextUrl = URL.createObjectURL(blob);
      setXlsxBlob(blob);
      setXlsxUrl(nextUrl);
      downloadBlob(blob, getCvFilename(cv.biodata.fullName));
      setStatus('XLSX generated from original template');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsGenerating(false);
    }
  }

  function resetDraft() {
    clearDraft();
    setCv(emptyCv);
    setErrors({});
    setXlsxUrl('');
    setXlsxBlob(null);
    setStatus('Draft cleared');
  }

  return (
    <main className="min-h-screen bg-[#f4f6f8]">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Japan CV Template Candidate</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-950">CV BUILDER</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setCv(dummyCv)} className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <FileText size={16} />
              Dummy Data
            </button>
            <button type="button" onClick={resetDraft} className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <RotateCcw size={16} />
              Reset
            </button>
            <button type="button" onClick={handleGenerate} disabled={isGenerating} className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70">
              {isGenerating ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
              Generate XLSX
            </button>
          </div>
        </header>

        <div className="mb-4 flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2">
            <Save size={16} />
            <span>{status}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 sm:w-56">
            <div className="h-full bg-emerald-600 transition-all" style={{ width: `${completion}%` }} />
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
          <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
            <section className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">履歴書／CV</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InputField label="フリガナ" value={cv.biodata.furigana} error={errors['biodata.furigana']} onChange={(e) => updatePath('biodata.furigana', e.target.value)} />
                <InputField label="氏名 (Name)" value={cv.biodata.fullName} error={errors['biodata.fullName']} onChange={(e) => updatePath('biodata.fullName', e.target.value)} />
                <DateField label="生年月日 (Date of Birth)" value={cv.biodata.birthDate} error={errors['biodata.birthDate']} onChange={(e) => updatePath('biodata.birthDate', e.target.value)} />
                <InputField label="国籍 (Nationality)" value={cv.biodata.nationality} error={errors['biodata.nationality']} onChange={(e) => updatePath('biodata.nationality', e.target.value)} />
                <SelectField label="宗教 (Religion)" options={religionOptions} value={cv.biodata.religion} onChange={(e) => updatePath('biodata.religion', e.target.value)} />
                <SelectField label="配偶者 (Status)" options={statusOptions} value={cv.biodata.maritalStatus} onChange={(e) => updatePath('biodata.maritalStatus', e.target.value)} />
                <SelectField label="性別 (Gender)" options={genderOptions} value={cv.biodata.gender} error={errors['biodata.gender']} onChange={(e) => updatePath('biodata.gender', e.target.value)} />
                <InputField label="生れた国・都市 (Place of Birth)" value={cv.biodata.placeOfBirth} onChange={(e) => updatePath('biodata.placeOfBirth', e.target.value)} />
                <InputField label="母国の住所 (Address in Hometown)" value={cv.biodata.address} error={errors['biodata.address']} onChange={(e) => updatePath('biodata.address', e.target.value)} />
                <InputField label="呼び名 (Nickname)" value={cv.biodata.nickname} onChange={(e) => updatePath('biodata.nickname', e.target.value)} />
                <InputField label="体重 (Weight)" value={cv.biodata.weight} onChange={(e) => updatePath('biodata.weight', e.target.value)} />
                <InputField label="身長 (Height)" value={cv.biodata.height} onChange={(e) => updatePath('biodata.height', e.target.value)} />
                <InputField label="年齢 (Age)" value={cv.biodata.age} onChange={(e) => updatePath('biodata.age', e.target.value)} />
                <SelectField label="血液型 (Blood Type)" options={bloodTypeOptions} value={cv.biodata.bloodType} onChange={(e) => updatePath('biodata.bloodType', e.target.value)} />
                <InputField label="入学年月 (Date of Entry Year)" value={cv.biodata.entryYear} onChange={(e) => updatePath('biodata.entryYear', e.target.value)} />
                <InputField label="入学月 (Date of Entry Month)" value={cv.biodata.entryMonth} onChange={(e) => updatePath('biodata.entryMonth', e.target.value)} />
              </div>
            </section>

            <PhotoUpload photo={cv.photo} onChange={(photo) => updatePath('photo', photo)} />

            <DynamicFieldArray
              title="■最後学歴/Last Education"
              items={cv.education}
              fields={educationFields}
              error={errors.education}
              onChange={(index, field, value) => updateArray('education', index, field, value)}
              onAdd={() => addArrayItem('education', { school: '', major: '', degree: '', graduation: '' })}
              onRemove={(index) => removeArrayItem('education', index)}
            />

            <DynamicFieldArray
              title="■ 資格／Qualification"
              items={cv.qualifications}
              fields={qualificationFields}
              onChange={(index, field, value) => updateArray('qualifications', index, field, value)}
              onAdd={() => addArrayItem('qualifications', { name: '', acquired: '' })}
              onRemove={(index) => removeArrayItem('qualifications', index)}
            />

            <section className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">■ 言語 Language</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <SelectField label="日本語 (Japanese Name)" options={japaneseLanguageNameOptions} value={cv.languages.japanese.name || ''} onChange={(e) => updatePath('languages.japanese.name', e.target.value)} />
                <InputField label="日本語スコア (Japanese Score)" value={cv.languages.japanese.score} onChange={(e) => updatePath('languages.japanese.score', e.target.value)} />
                <InputField label="日本語取得年月 (Japanese Acquisition Date)" placeholder="yyyy/mm" value={cv.languages.japanese.acquired} onChange={(e) => updatePath('languages.japanese.acquired', e.target.value)} />
                <InputField label="英語資格名 (English Name of Certificate)" value={cv.languages.english.name || ''} onChange={(e) => updatePath('languages.english.name', e.target.value)} />
                <InputField label="英語スコア (English Score)" value={cv.languages.english.score} onChange={(e) => updatePath('languages.english.score', e.target.value)} />
                <InputField label="英語取得年月 (English Acquisition Date)" placeholder="yyyy/mm" value={cv.languages.english.acquired} onChange={(e) => updatePath('languages.english.acquired', e.target.value)} />
              </div>
            </section>


            <DynamicFieldArray
              title="■家族構成／Family Structure"
              items={cv.familyStructure}
              fields={familyFields}
              error={errors.familyStructure}
              onChange={(index, field, value) => updateArray('familyStructure', index, field, value)}
              onAdd={() => addArrayItem('familyStructure', { relation: '', name: '', age: '', livingTogether: '', occupation: '' })}
              onRemove={(index) => removeArrayItem('familyStructure', index)}
            />

            <DynamicFieldArray
              title="■ 職歴／Work Experience"
              items={cv.workExperience}
              fields={workFields}
              error={errors.workExperience}
              onChange={(index, field, value) => updateArray('workExperience', index, field, value)}
              onAdd={() => addArrayItem('workExperience', { company: '', startYear: '', startMonth: '', endYear: '', endMonth: '', description: '', status: '', place: '' })}
              onRemove={(index) => removeArrayItem('workExperience', index)}
            />

            <section className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">■ カルテ／Clinical Record</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InputField label="病歴 (Medical Record)" value={cv.clinical.medicalRecord} onChange={(e) => updatePath('clinical.medicalRecord', e.target.value)} />
                <InputField label="大ケガ歴 (Serious Injury Record)" value={cv.clinical.seriousInjury} onChange={(e) => updatePath('clinical.seriousInjury', e.target.value)} />
                <InputField label="視力右 (Vision Right)" value={cv.clinical.visionRight} onChange={(e) => updatePath('clinical.visionRight', e.target.value)} />
                <InputField label="視力左 (Vision Left)" value={cv.clinical.visionLeft} onChange={(e) => updatePath('clinical.visionLeft', e.target.value)} />
                <SelectField label="飲酒 (Alcohol Consumption)" options={yesNoOptions} value={cv.clinical.alcohol} onChange={(e) => updatePath('clinical.alcohol', e.target.value)} />
                <SelectField label="喫煙 (Smoking)" options={yesNoOptions} value={cv.clinical.smoking} onChange={(e) => updatePath('clinical.smoking', e.target.value)} />
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">■ その他／Other</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <InputField label="長所 (Strong Points)" value={cv.other.strongPoints} onChange={(e) => updatePath('other.strongPoints', e.target.value)} />
                <InputField label="短所 (Weak Points)" value={cv.other.weakPoints} onChange={(e) => updatePath('other.weakPoints', e.target.value)} />
                <InputField label="趣味 (Hobby)" value={cv.other.hobby} onChange={(e) => updatePath('other.hobby', e.target.value)} />
                <InputField label="特技 (Special Skill)" value={cv.other.specialSkill} onChange={(e) => updatePath('other.specialSkill', e.target.value)} />
                <InputField label="実績 (Achievement 1)" value={cv.other.achievement1} onChange={(e) => updatePath('other.achievement1', e.target.value)} />
                <InputField label="実績 (Achievement 2)" value={cv.other.achievement2} onChange={(e) => updatePath('other.achievement2', e.target.value)} />
                <InputField label="実績 (Achievement 3)" value={cv.other.achievement3} onChange={(e) => updatePath('other.achievement3', e.target.value)} />
                <InputField label="実績 (Achievement 4)" value={cv.other.achievement4} onChange={(e) => updatePath('other.achievement4', e.target.value)} />
                <TextAreaField label="日本に行く目的 (Purpose of Going to Japan)" value={cv.other.purpose} error={errors['other.purpose']} onChange={(e) => updatePath('other.purpose', e.target.value)} className="md:col-span-2" />
                <TextAreaField label="自己アピール (Self Promotion)" value={cv.selfPromotion} error={errors.selfPromotion} onChange={(e) => updatePath('selfPromotion', e.target.value)} className="md:col-span-2" />
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="mb-4 text-base font-semibold text-slate-900">■ 確認事項／Confirmations</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <SelectField label="日本にいる知り合いはいますか？(Acquaintances in Japan)" options={yesNoOptions} value={cv.confirmations.acquaintancesInJapan} onChange={(e) => updatePath('confirmations.acquaintancesInJapan', e.target.value)} />
                <SelectField label="日本に来たことはありますか？(Past Entry to Japan)" options={yesNoOptions} value={cv.confirmations.pastEntry} onChange={(e) => updatePath('confirmations.pastEntry', e.target.value)} />
                <InputField label="Times" value={cv.confirmations.pastEntryTimes} onChange={(e) => updatePath('confirmations.pastEntryTimes', e.target.value)} />
                <InputField label="Latest Entry From" value={cv.confirmations.latestEntryFrom}   placeholder="yyyy/mm/dd" onChange={(e) => updatePath('confirmations.latestEntryFrom', e.target.value)} />
                <InputField label="Latest Entry To" value={cv.confirmations.latestEntryTo}   placeholder="yyyy/mm/dd" onChange={(e) => updatePath('confirmations.latestEntryTo', e.target.value)} />
                <SelectField label="過去に日本で中長期ビザを申請したことがありますか？(Past history of applying for a Certificate of Eligibility)" options={yesNoOptions} value={cv.confirmations.coeHistory} onChange={(e) => updatePath('confirmations.coeHistory', e.target.value)} />
                <InputField label="Times" type="number" value={cv.confirmations.coeTimes} onChange={(e) => updatePath('confirmations.coeTimes', e.target.value)} />
                <InputField label="不交付になった回数(Of these applications, the number of non-issuance)" type="number" value={cv.confirmations.coeNonIssuance} onChange={(e) => updatePath('confirmations.coeNonIssuance', e.target.value)} />
              </div>
            </section>
          </form>

          <ExportPreview cv={cv} fileUrl={xlsxUrl} fileBlob={xlsxBlob} filename={getCvFilename(cv.biodata.fullName)} onStatusChange={setStatus} />
        </div>
      </div>
    </main>
  );
}
