import React, { createContext, useContext, useMemo } from 'react';
import { useLocale } from 'react-aria';

/**
 * Every piece of text Spark UI writes itself: button labels, screen-reader
 * names, empty states, file-upload errors. Components pick the table for the
 * current locale (`SparkProvider locale="hi-IN"`), and `SparkProvider
 * messages={{ … }}` overrides any key, so you can fix a wording or add a
 * language without waiting for a release.
 *
 * Numbers inside messages arrive already formatted for the locale, so
 * `hi-IN-u-nu-deva` gives Devanagari digits.
 */
export interface SparkMessages {
  close: string;
  dismiss: string;
  clear: string;
  loading: string;
  noResults: string;
  /** Labels React Aria would give in English: it has no Hindi, Gujarati or Tamil. */
  selectAll: string;
  selectRow: string;
  showSuggestions: string;
  numberField: string;
  increase: (label: string) => string;
  decrease: (label: string) => string;
  calendar: string;
  previous: string;
  next: string;
  selected: string;
  /** DataTable's sort picker, shown when rows are stacked as cards. */
  sortBy: string;
  notSorted: string;
  ascending: string;
  descending: string;
  noOptions: string;
  selectPlaceholder: string;
  search: string;
  searchNamed: (name: string) => string;
  notifications: string;
  dismissNotification: string;
  // navigation
  breadcrumb: string;
  moreItems: (n: string) => string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  page: (n: string) => string;
  pageOf: (page: string, count: string) => string;
  rowsPerPage: string;
  mainNavigation: string;
  expandSidebar: string;
  collapseSidebar: string;
  progress: string;
  stepOf: (n: string, total: string) => string;
  stepStatus: { complete: string; current: string; upcoming: string; error: string };
  // dates and times
  today: string;
  thisWeek: string;
  thisMonth: string;
  thisYear: string;
  /** "Next 7 days": `amount` is already a localized "7 days". */
  nextAmount: (amount: string) => string;
  lastAmount: (amount: string) => string;
  clearDate: string;
  clearDates: string;
  clearTime: string;
  showTimes: string;
  times: string;
  // command palette
  commandPalette: string;
  commandPlaceholder: string;
  commands: string;
  searchCommands: string;
  /** Name of the CommandPalette preview pane. */
  preview: string;
  // file upload
  dropFiles: (multiple: boolean) => string;
  browse: string;
  files: string;
  uploaded: string;
  uploading: (name: string) => string;
  uploadFailed: string;
  remove: (name: string) => string;
  fileTypeRejected: (name: string) => string;
  fileTooLarge: (name: string, max: string) => string;
  tooManyFiles: (name: string, max: string) => string;
  upTo: (size: string) => string;
  maxFiles: (n: string) => string;
  // data display
  dataTable: string;
  expandRow: string;
  collapseRow: string;
  resizeColumn: (name: string) => string;
  selectedCount: (n: string) => string;
  clearSelection: string;
  rangeOf: (from: string, to: string, total: string) => string;
  perPage: (n: string) => string;
  series: string;
  chart: string;
  total: string;
}

const en: SparkMessages = {
  close: 'Close',
  dismiss: 'Dismiss',
  clear: 'Clear',
  loading: 'Loading',
  noResults: 'No results',
  selectAll: 'Select all',
  selectRow: 'Select',
  showSuggestions: 'Show suggestions',
  numberField: 'Number field',
  increase: (label) => (label ? `Increase ${label}` : 'Increase'),
  decrease: (label) => (label ? `Decrease ${label}` : 'Decrease'),
  calendar: 'Calendar',
  previous: 'Previous',
  next: 'Next',
  selected: 'selected',
  sortBy: 'Sort by',
  notSorted: 'Not sorted',
  ascending: 'ascending',
  descending: 'descending',
  noOptions: 'No options',
  selectPlaceholder: 'Select an option',
  search: 'Search…',
  searchNamed: (name) => `Search ${name}`,
  notifications: 'Notifications',
  dismissNotification: 'Dismiss notification',
  breadcrumb: 'Breadcrumb',
  moreItems: (n) => `${n} more`,
  pagination: 'Pagination',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  page: (n) => `Page ${n}`,
  pageOf: (p, c) => `Page ${p} of ${c}`,
  rowsPerPage: 'Rows per page',
  mainNavigation: 'Main',
  expandSidebar: 'Expand sidebar',
  collapseSidebar: 'Collapse sidebar',
  progress: 'Progress',
  stepOf: (n, t) => `Step ${n} of ${t}`,
  stepStatus: { complete: 'completed', current: 'current', upcoming: 'not started', error: 'has an error' },
  today: 'Today',
  thisWeek: 'This week',
  thisMonth: 'This month',
  thisYear: 'This year',
  nextAmount: (a) => `Next ${a}`,
  lastAmount: (a) => `Last ${a}`,
  clearDate: 'Clear date',
  clearDates: 'Clear dates',
  clearTime: 'Clear time',
  showTimes: 'Show times',
  times: 'Times',
  commandPalette: 'Command palette',
  commandPlaceholder: 'Type a command or search…',
  commands: 'Commands',
  searchCommands: 'Search commands',
  preview: 'Preview',
  dropFiles: (m) => (m ? 'Drop files here or' : 'Drop a file here or'),
  browse: 'browse',
  files: 'Files',
  uploaded: 'Uploaded',
  uploading: (name) => `Uploading ${name}`,
  uploadFailed: 'Upload failed',
  remove: (name) => `Remove ${name}`,
  fileTypeRejected: (name) => `${name}: this file type isn't accepted.`,
  fileTooLarge: (name, max) => `${name}: larger than ${max}.`,
  tooManyFiles: (name, max) => `${name}: you can add up to ${max} files.`,
  upTo: (s) => `up to ${s}`,
  maxFiles: (n) => `max ${n} files`,
  dataTable: 'Data table',
  expandRow: 'Expand row',
  collapseRow: 'Collapse row',
  resizeColumn: (name) => `Resize ${name}`,
  selectedCount: (n) => `${n} selected`,
  clearSelection: 'Clear',
  rangeOf: (f, t, total) => `${f}–${t} of ${total}`,
  perPage: (n) => `${n} / page`,
  series: 'Series',
  chart: 'Chart',
  total: 'Total',
};

const hi: SparkMessages = {
  close: 'बंद करें',
  dismiss: 'हटाएँ',
  clear: 'साफ़ करें',
  loading: 'लोड हो रहा है',
  noResults: 'कोई परिणाम नहीं',
  selectAll: 'सभी चुनें',
  selectRow: 'चुनें',
  showSuggestions: 'सुझाव दिखाएँ',
  numberField: 'संख्या फ़ील्ड',
  increase: (label) => (label ? `${label} बढ़ाएँ` : 'बढ़ाएँ'),
  decrease: (label) => (label ? `${label} घटाएँ` : 'घटाएँ'),
  calendar: 'कैलेंडर',
  previous: 'पिछला',
  next: 'अगला',
  selected: 'चुना गया',
  sortBy: 'क्रमबद्ध करें',
  notSorted: 'क्रमबद्ध नहीं है',
  ascending: 'बढ़ते क्रम में',
  descending: 'घटते क्रम में',
  noOptions: 'कोई विकल्प नहीं',
  selectPlaceholder: 'एक विकल्प चुनें',
  search: 'खोजें…',
  searchNamed: (name) => `${name} में खोजें`,
  notifications: 'सूचनाएँ',
  dismissNotification: 'सूचना हटाएँ',
  breadcrumb: 'ब्रेडक्रंब',
  moreItems: (n) => `${n} और आइटम`,
  pagination: 'पेज नेविगेशन',
  previousPage: 'पिछला पेज',
  nextPage: 'अगला पेज',
  page: (n) => `पेज ${n}`,
  pageOf: (p, c) => `पेज ${p} / ${c}`,
  rowsPerPage: 'प्रति पेज पंक्तियाँ',
  mainNavigation: 'मुख्य नेविगेशन',
  expandSidebar: 'साइडबार खोलें',
  collapseSidebar: 'साइडबार छोटा करें',
  progress: 'प्रगति',
  stepOf: (n, t) => `चरण ${n} / ${t}`,
  stepStatus: { complete: 'पूरा', current: 'वर्तमान', upcoming: 'शुरू नहीं हुआ', error: 'त्रुटि है' },
  today: 'आज',
  thisWeek: 'इस सप्ताह',
  thisMonth: 'इस महीने',
  thisYear: 'इस साल',
  nextAmount: (a) => `अगले ${a}`,
  lastAmount: (a) => `पिछले ${a}`,
  clearDate: 'तारीख साफ़ करें',
  clearDates: 'तारीखें साफ़ करें',
  clearTime: 'समय साफ़ करें',
  showTimes: 'समय दिखाएँ',
  times: 'समय',
  commandPalette: 'कमांड पैलेट',
  commandPlaceholder: 'कमांड लिखें या खोजें…',
  commands: 'कमांड',
  searchCommands: 'कमांड खोजें',
  preview: 'पूर्वावलोकन',
  dropFiles: (m) => (m ? 'फ़ाइलें यहाँ छोड़ें या' : 'फ़ाइल यहाँ छोड़ें या'),
  browse: 'चुनें',
  files: 'फ़ाइलें',
  uploaded: 'अपलोड हो गई',
  uploading: (name) => `${name} अपलोड हो रही है`,
  uploadFailed: 'अपलोड विफल रहा',
  remove: (name) => `${name} हटाएँ`,
  fileTypeRejected: (name) => `${name}: इस प्रकार की फ़ाइल स्वीकार्य नहीं है।`,
  fileTooLarge: (name, max) => `${name}: ${max} से बड़ी है।`,
  tooManyFiles: (name, max) => `${name}: आप अधिकतम ${max} फ़ाइलें जोड़ सकते हैं।`,
  upTo: (s) => `${s} तक`,
  maxFiles: (n) => `अधिकतम ${n} फ़ाइलें`,
  dataTable: 'डेटा तालिका',
  expandRow: 'पंक्ति खोलें',
  collapseRow: 'पंक्ति बंद करें',
  resizeColumn: (name) => `${name} कॉलम का आकार बदलें`,
  selectedCount: (n) => `${n} चुने गए`,
  clearSelection: 'चयन हटाएँ',
  rangeOf: (f, t, total) => `${total} में से ${f}–${t}`,
  perPage: (n) => `${n} / पेज`,
  series: 'शृंखला',
  chart: 'चार्ट',
  total: 'कुल',
};

const gu: SparkMessages = {
  close: 'બંધ કરો',
  dismiss: 'દૂર કરો',
  clear: 'સાફ કરો',
  loading: 'લોડ થઈ રહ્યું છે',
  noResults: 'કોઈ પરિણામ નથી',
  selectAll: 'બધા પસંદ કરો',
  selectRow: 'પસંદ કરો',
  showSuggestions: 'સૂચનો બતાવો',
  numberField: 'સંખ્યા ફીલ્ડ',
  increase: (label) => (label ? `${label} વધારો` : 'વધારો'),
  decrease: (label) => (label ? `${label} ઘટાડો` : 'ઘટાડો'),
  calendar: 'કૅલેન્ડર',
  previous: 'પાછલું',
  next: 'આગળનું',
  selected: 'પસંદ કરેલું',
  sortBy: 'ક્રમમાં ગોઠવો',
  notSorted: 'ક્રમમાં નથી',
  ascending: 'ચડતા ક્રમમાં',
  descending: 'ઊતરતા ક્રમમાં',
  noOptions: 'કોઈ વિકલ્પ નથી',
  selectPlaceholder: 'એક વિકલ્પ પસંદ કરો',
  search: 'શોધો…',
  searchNamed: (name) => `${name}માં શોધો`,
  notifications: 'સૂચનાઓ',
  dismissNotification: 'સૂચના દૂર કરો',
  breadcrumb: 'બ્રેડક્રમ્બ',
  moreItems: (n) => `${n} વધુ`,
  pagination: 'પેજ નેવિગેશન',
  previousPage: 'પાછલું પેજ',
  nextPage: 'આગલું પેજ',
  page: (n) => `પેજ ${n}`,
  pageOf: (p, c) => `પેજ ${p} / ${c}`,
  rowsPerPage: 'પેજ દીઠ પંક્તિઓ',
  mainNavigation: 'મુખ્ય',
  expandSidebar: 'સાઇડબાર ખોલો',
  collapseSidebar: 'સાઇડબાર નાનું કરો',
  progress: 'પ્રગતિ',
  stepOf: (n, t) => `પગલું ${n} / ${t}`,
  stepStatus: { complete: 'પૂર્ણ', current: 'હાલનું', upcoming: 'શરૂ થયું નથી', error: 'ભૂલ છે' },
  today: 'આજે',
  thisWeek: 'આ અઠવાડિયે',
  thisMonth: 'આ મહિને',
  thisYear: 'આ વર્ષે',
  nextAmount: (a) => `આગામી ${a}`,
  lastAmount: (a) => `છેલ્લા ${a}`,
  clearDate: 'તારીખ સાફ કરો',
  clearDates: 'તારીખો સાફ કરો',
  clearTime: 'સમય સાફ કરો',
  showTimes: 'સમય બતાવો',
  times: 'સમય',
  commandPalette: 'કમાન્ડ પેલેટ',
  commandPlaceholder: 'કમાન્ડ લખો અથવા શોધો…',
  commands: 'કમાન્ડ',
  searchCommands: 'કમાન્ડ શોધો',
  preview: 'પૂર્વાવલોકન',
  dropFiles: (m) => (m ? 'ફાઇલો અહીં મૂકો અથવા' : 'ફાઇલ અહીં મૂકો અથવા'),
  browse: 'પસંદ કરો',
  files: 'ફાઇલો',
  uploaded: 'અપલોડ થઈ ગયું',
  uploading: (name) => `${name} અપલોડ થઈ રહી છે`,
  uploadFailed: 'અપલોડ નિષ્ફળ ગયું',
  remove: (name) => `${name} દૂર કરો`,
  fileTypeRejected: (name) => `${name}: આ પ્રકારની ફાઇલ સ્વીકાર્ય નથી.`,
  fileTooLarge: (name, max) => `${name}: ${max} થી મોટી છે.`,
  tooManyFiles: (name, max) => `${name}: તમે વધુમાં વધુ ${max} ફાઇલો ઉમેરી શકો છો.`,
  upTo: (s) => `${s} સુધી`,
  maxFiles: (n) => `વધુમાં વધુ ${n} ફાઇલો`,
  dataTable: 'ડેટા કોષ્ટક',
  expandRow: 'પંક્તિ ખોલો',
  collapseRow: 'પંક્તિ બંધ કરો',
  resizeColumn: (name) => `${name} કૉલમનું કદ બદલો`,
  selectedCount: (n) => `${n} પસંદ કર્યા`,
  clearSelection: 'પસંદગી હટાવો',
  rangeOf: (f, t, total) => `${total}માંથી ${f}–${t}`,
  perPage: (n) => `${n} / પેજ`,
  series: 'શ્રેણી',
  chart: 'ચાર્ટ',
  total: 'કુલ',
};

const ta: SparkMessages = {
  close: 'மூடு',
  dismiss: 'நீக்கு',
  clear: 'அழி',
  loading: 'ஏற்றப்படுகிறது',
  noResults: 'முடிவுகள் இல்லை',
  selectAll: 'அனைத்தையும் தேர்ந்தெடு',
  selectRow: 'தேர்ந்தெடு',
  showSuggestions: 'பரிந்துரைகளைக் காட்டு',
  numberField: 'எண் புலம்',
  increase: (label) => (label ? `${label} அதிகரி` : 'அதிகரி'),
  decrease: (label) => (label ? `${label} குறை` : 'குறை'),
  calendar: 'நாட்காட்டி',
  previous: 'முந்தைய',
  next: 'அடுத்து',
  selected: 'தேர்ந்தெடுக்கப்பட்டது',
  sortBy: 'வரிசைப்படுத்து',
  notSorted: 'வரிசைப்படுத்தப்படவில்லை',
  ascending: 'ஏறுவரிசை',
  descending: 'இறங்குவரிசை',
  noOptions: 'விருப்பங்கள் இல்லை',
  selectPlaceholder: 'ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்',
  search: 'தேடு…',
  searchNamed: (name) => `${name} இல் தேடு`,
  notifications: 'அறிவிப்புகள்',
  dismissNotification: 'அறிவிப்பை நீக்கு',
  breadcrumb: 'பிரெட்க்ரம்ப்',
  moreItems: (n) => `மேலும் ${n}`,
  pagination: 'பக்க வழிசெலுத்தல்',
  previousPage: 'முந்தைய பக்கம்',
  nextPage: 'அடுத்த பக்கம்',
  page: (n) => `பக்கம் ${n}`,
  pageOf: (p, c) => `பக்கம் ${p} / ${c}`,
  rowsPerPage: 'ஒரு பக்கத்திற்கான வரிசைகள்',
  mainNavigation: 'முதன்மை',
  expandSidebar: 'பக்கப்பட்டியை விரிவாக்கு',
  collapseSidebar: 'பக்கப்பட்டியைச் சுருக்கு',
  progress: 'முன்னேற்றம்',
  stepOf: (n, t) => `படி ${n} / ${t}`,
  stepStatus: { complete: 'முடிந்தது', current: 'தற்போதைய', upcoming: 'தொடங்கவில்லை', error: 'பிழை உள்ளது' },
  today: 'இன்று',
  thisWeek: 'இந்த வாரம்',
  thisMonth: 'இந்த மாதம்',
  thisYear: 'இந்த ஆண்டு',
  nextAmount: (a) => `அடுத்த ${a}`,
  lastAmount: (a) => `கடந்த ${a}`,
  clearDate: 'தேதியை அழி',
  clearDates: 'தேதிகளை அழி',
  clearTime: 'நேரத்தை அழி',
  showTimes: 'நேரங்களைக் காட்டு',
  times: 'நேரங்கள்',
  commandPalette: 'கமாண்ட் பேலட்',
  commandPlaceholder: 'கட்டளையை உள்ளிடவும் அல்லது தேடவும்…',
  commands: 'கட்டளைகள்',
  searchCommands: 'கட்டளைகளைத் தேடு',
  preview: 'முன்னோட்டம்',
  dropFiles: (m) => (m ? 'கோப்புகளை இங்கே விடு அல்லது' : 'கோப்பை இங்கே விடு அல்லது'),
  browse: 'தேர்ந்தெடு',
  files: 'கோப்புகள்',
  uploaded: 'பதிவேற்றப்பட்டது',
  uploading: (name) => `${name} பதிவேற்றப்படுகிறது`,
  uploadFailed: 'பதிவேற்றம் தோல்வியடைந்தது',
  remove: (name) => `${name} ஐ நீக்கு`,
  fileTypeRejected: (name) => `${name}: இந்த வகைக் கோப்பு ஏற்கப்படாது.`,
  fileTooLarge: (name, max) => `${name}: ${max} ஐ விடப் பெரியது.`,
  tooManyFiles: (name, max) => `${name}: அதிகபட்சம் ${max} கோப்புகளைச் சேர்க்கலாம்.`,
  upTo: (s) => `${s} வரை`,
  maxFiles: (n) => `அதிகபட்சம் ${n} கோப்புகள்`,
  dataTable: 'தரவு அட்டவணை',
  expandRow: 'வரிசையை விரிவாக்கு',
  collapseRow: 'வரிசையைச் சுருக்கு',
  resizeColumn: (name) => `${name} நெடுவரிசையின் அளவை மாற்று`,
  selectedCount: (n) => `${n} தேர்ந்தெடுக்கப்பட்டன`,
  clearSelection: 'தேர்வை நீக்கு',
  rangeOf: (f, t, total) => `மொத்தம் ${total} இல் ${f}–${t}`,
  perPage: (n) => `${n} / பக்கம்`,
  series: 'தொடர்',
  chart: 'விளக்கப்படம்',
  total: 'மொத்தம்',
};

const bn: SparkMessages = {
  close: 'বন্ধ করুন',
  dismiss: 'বাতিল করুন',
  clear: 'পরিষ্কার করুন',
  loading: 'লোড হচ্ছে',
  noResults: 'কোনো ফলাফল নেই',
  selectAll: 'সব নির্বাচন করুন',
  selectRow: 'নির্বাচন করুন',
  showSuggestions: 'পরামর্শ দেখান',
  numberField: 'সংখ্যা ক্ষেত্র',
  increase: (label) => (label ? `${label} বাড়ান` : 'বাড়ান'),
  decrease: (label) => (label ? `${label} কমান` : 'কমান'),
  calendar: 'ক্যালেন্ডার',
  previous: 'আগের',
  next: 'পরের',
  selected: 'নির্বাচিত',
  sortBy: 'ক্রম অনুযায়ী সাজান',
  notSorted: 'ক্রমে সাজানো হয়নি',
  ascending: 'আরোহী ক্রমে',
  descending: 'অবরোহী ক্রমে',
  noOptions: 'কোনো বিকল্প নেই',
  selectPlaceholder: 'একটি বিকল্প নির্বাচন করুন',
  search: 'খুঁজুন…',
  searchNamed: (name) => `${name} খুঁজুন`,
  notifications: 'বিজ্ঞপ্তি',
  dismissNotification: 'বিজ্ঞপ্তি বাতিল করুন',
  breadcrumb: 'ব্রেডক্রাম্ব',
  moreItems: (n) => `আরও ${n}`,
  pagination: 'পৃষ্ঠা নেভিগেশন',
  previousPage: 'আগের পৃষ্ঠা',
  nextPage: 'পরের পৃষ্ঠা',
  page: (n) => `পৃষ্ঠা ${n}`,
  pageOf: (p, c) => `পৃষ্ঠা ${p} / ${c}`,
  rowsPerPage: 'প্রতি পৃষ্ঠায় সারি',
  mainNavigation: 'প্রধান',
  expandSidebar: 'সাইডবার প্রসারিত করুন',
  collapseSidebar: 'সাইডবার সংকুচিত করুন',
  progress: 'অগ্রগতি',
  stepOf: (n, t) => `ধাপ ${n} / ${t}`,
  stepStatus: { complete: 'সম্পন্ন', current: 'বর্তমান', upcoming: 'শুরু হয়নি', error: 'ত্রুটি আছে' },
  today: 'আজ',
  thisWeek: 'এই সপ্তাহে',
  thisMonth: 'এই মাসে',
  thisYear: 'এই বছরে',
  nextAmount: (a) => `পরবর্তী ${a}`,
  lastAmount: (a) => `গত ${a}`,
  clearDate: 'তারিখ পরিষ্কার করুন',
  clearDates: 'তারিখগুলি পরিষ্কার করুন',
  clearTime: 'সময় পরিষ্কার করুন',
  showTimes: 'সময় দেখান',
  times: 'সময়সমূহ',
  commandPalette: 'কমান্ড প্যালেট',
  commandPlaceholder: 'একটি কমান্ড লিখুন বা খুঁজুন…',
  commands: 'কমান্ড',
  searchCommands: 'কমান্ড খুঁজুন',
  preview: 'পূর্বরূপ',
  dropFiles: (m) => (m ? 'ফাইলগুলি এখানে ছাড়ুন বা' : 'ফাইলটি এখানে ছাড়ুন বা'),
  browse: 'নির্বাচন করুন',
  files: 'ফাইলগুলি',
  uploaded: 'আপলোড করা হয়েছে',
  uploading: (name) => `${name} আপলোড হচ্ছে`,
  uploadFailed: 'আপলোড ব্যর্থ হয়েছে',
  remove: (name) => `${name} সরান`,
  fileTypeRejected: (name) => `${name}: এই ধরনের ফাইল গৃহীত হয় না।`,
  fileTooLarge: (name, max) => `${name}: ${max}-এর চেয়ে বড়।`,
  tooManyFiles: (name, max) => `${name}: আপনি সর্বোচ্চ ${max}টি ফাইল যোগ করতে পারেন।`,
  upTo: (s) => `${s} পর্যন্ত`,
  maxFiles: (n) => `সর্বোচ্চ ${n}টি ফাইল`,
  dataTable: 'ডেটা টেবিল',
  expandRow: 'সারি প্রসারিত করুন',
  collapseRow: 'সারি সংকুচিত করুন',
  resizeColumn: (name) => `${name} কলামের আকার পরিবর্তন করুন`,
  selectedCount: (n) => `${n}টি নির্বাচিত হয়েছে`,
  clearSelection: 'নির্বাচন পরিষ্কার করুন',
  rangeOf: (f, t, total) => `${total}-এর মধ্যে ${f}–${t}`,
  perPage: (n) => `${n} / পৃষ্ঠা`,
  series: 'সিরিজ',
  chart: 'চার্ট',
  total: 'মোট',
};

const mr: SparkMessages = {
  close: 'बंद करा',
  dismiss: 'रद्द करा',
  clear: 'साफ करा',
  loading: 'लोड होत आहे',
  noResults: 'कोणतेही निकाल नाहीत',
  selectAll: 'सर्व निवडा',
  selectRow: 'निवडा',
  showSuggestions: 'सूचना दाखवा',
  numberField: 'संख्या फील्ड',
  increase: (label) => (label ? `${label} वाढवा` : 'वाढवा'),
  decrease: (label) => (label ? `${label} कमी करा` : 'कमी करा'),
  calendar: 'कॅलेंडर',
  previous: 'मागील',
  next: 'पुढील',
  selected: 'निवडलेले',
  sortBy: 'क्रमवारी लावा',
  notSorted: 'क्रमवारी लावलेली नाही',
  ascending: 'चढत्या क्रमाने',
  descending: 'उतरत्या क्रमाने',
  noOptions: 'कोणतेही पर्याय नाहीत',
  selectPlaceholder: 'एक पर्याय निवडा',
  search: 'शोधा…',
  searchNamed: (name) => `${name} शोधा`,
  notifications: 'सूचना',
  dismissNotification: 'सूचना रद्द करा',
  breadcrumb: 'ब्रेडक्रंब',
  moreItems: (n) => `आणखी ${n}`,
  pagination: 'पृष्ठ नेव्हिगेशन',
  previousPage: 'मागील पृष्ठ',
  nextPage: 'पुढील पृष्ठ',
  page: (n) => `पृष्ठ ${n}`,
  pageOf: (p, c) => `पृष्ठ ${p} / ${c}`,
  rowsPerPage: 'प्रति पृष्ठ ओळी',
  mainNavigation: 'मुख्य',
  expandSidebar: 'साइडबार विस्तृत करा',
  collapseSidebar: 'साइडबार संकुचित करा',
  progress: 'प्रगती',
  stepOf: (n, t) => `पायरी ${n} / ${t}`,
  stepStatus: { complete: 'पूर्ण', current: 'सध्याची', upcoming: 'बाकी', error: 'त्रुटी' },
  today: 'आज',
  thisWeek: 'या आठवड्यात',
  thisMonth: 'या महिन्यात',
  thisYear: 'या वर्षी',
  nextAmount: (a) => `पुढील ${a}`,
  lastAmount: (a) => `मागील ${a}`,
  clearDate: 'तारीख साफ करा',
  clearDates: 'तारखा साफ करा',
  clearTime: 'वेळ साफ करा',
  showTimes: 'वेळा दाखवा',
  times: 'वेळा',
  commandPalette: 'कमांड पॅलेट',
  commandPlaceholder: 'कमांड टाइप करा किंवा शोधा…',
  commands: 'कमांड',
  searchCommands: 'कमांड शोधा',
  preview: 'पूर्वावलोकन',
  dropFiles: (m) => (m ? 'फाइल्स येथे सोडा किंवा' : 'फाइल येथे सोडा किंवा'),
  browse: 'निवडा',
  files: 'फाइल्स',
  uploaded: 'अपलोड झाली',
  uploading: (name) => `${name} अपलोड होत आहे`,
  uploadFailed: 'अपलोड अयशस्वी',
  remove: (name) => `${name} काढा`,
  fileTypeRejected: (name) => `${name}: हा फाइल प्रकार स्वीकारला जात नाही.`,
  fileTooLarge: (name, max) => `${name}: ${max} पेक्षा मोठी आहे.`,
  tooManyFiles: (name, max) => `${name}: तुम्ही जास्तीत जास्त ${max} फाइल्स जोडू शकता.`,
  upTo: (s) => `${s} पर्यंत`,
  maxFiles: (n) => `जास्तीत जास्त ${n} फाइल्स`,
  dataTable: 'डेटा टेबल',
  expandRow: 'ओळ विस्तृत करा',
  collapseRow: 'ओळ संकुचित करा',
  resizeColumn: (name) => `${name} स्तंभाचा आकार बदला`,
  selectedCount: (n) => `${n} निवडले`,
  clearSelection: 'निवड साफ करा',
  rangeOf: (f, t, total) => `${total} पैकी ${f}–${t}`,
  perPage: (n) => `${n} / पृष्ठ`,
  series: 'मालिका',
  chart: 'चार्ट',
  total: 'एकूण',
};

/** Built-in tables by language. Add your own with `SparkProvider messages`. */
export const builtInMessages: Record<string, SparkMessages> = { en, hi, gu, ta, bn, mr };

/** Partial override: plain keys, plus a partial `stepStatus`. */
export type SparkMessagesOverride = Partial<Omit<SparkMessages, 'stepStatus'>> & { stepStatus?: Partial<SparkMessages['stepStatus']> };

export const MessagesContext = createContext<SparkMessagesOverride | null>(null);

/** Text for the current locale, with any SparkProvider overrides applied. */
export function useMessages(): SparkMessages & { locale: string; num: (n: number) => string } {
  const { locale } = useLocale();
  const override = useContext(MessagesContext);
  return useMemo(() => {
    const base = builtInMessages[locale.split('-')[0].toLowerCase()] ?? en;
    const fmt = new Intl.NumberFormat(locale);
    return {
      ...base,
      ...override,
      stepStatus: { ...base.stepStatus, ...override?.stepStatus },
      locale,
      num: (n: number) => fmt.format(n),
    } as SparkMessages & { locale: string; num: (n: number) => string };
  }, [locale, override]);
}

/** Wraps children with message overrides (used by SparkProvider). */
export function MessagesProvider({ value, children }: { value: SparkMessagesOverride; children: React.ReactNode }) {
  const parent = useContext(MessagesContext);
  const merged = useMemo(() => ({ ...parent, ...value, stepStatus: { ...parent?.stepStatus, ...value.stepStatus } }), [parent, value]);
  return <MessagesContext.Provider value={merged}>{children}</MessagesContext.Provider>;
}
