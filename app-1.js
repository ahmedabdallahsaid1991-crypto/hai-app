
/* ============================================================
   DATA MODEL
   ============================================================ */
const DEPT_KIND = { daily:'daily', weight:'weight' };

// الأقسام اللي أحمد بيسجل عليها فعلاً في نموذج الترصد المعملي (10 أقسام)
function defaultDepartments(){
  return [
    { id:'icu',   name:'العناية المركزة (ICU)',        kind:'daily',  patientDaysOverride:null, icu:true },
    { id:'ccu',   name:'الرعاية المركزة القلبية (CCU)', kind:'daily',  patientDaysOverride:null, icu:true },
    { id:'sicu',  name:'الرعاية المركزة الجراحية',      kind:'daily',  patientDaysOverride:null, icu:true },
    { id:'bicu',  name:'عناية الحروق',                  kind:'daily',  patientDaysOverride:null, icu:true },
    { id:'nicu',  name:'الحضانة (NICU)',               kind:'weight', patientDaysOverride:null, icu:false },
    { id:'picu',  name:'PICU',                          kind:'daily',  patientDaysOverride:null, icu:true },
    { id:'intmed',name:'داخلي باطنة',                   kind:'daily',  patientDaysOverride:null, icu:false },
    { id:'ortho', name:'داخلي عظام',                    kind:'daily',  patientDaysOverride:null, icu:false },
    { id:'surg',  name:'داخلي جراحة',                   kind:'daily',  patientDaysOverride:null, icu:false },
    { id:'ped',   name:'داخلي أطفال',                   kind:'daily',  patientDaysOverride:null, icu:false },
  ];
}
function newDeptId(){ return 'dp'+Date.now().toString(36)+Math.random().toString(36).slice(2,5); }
function deptById(id){ return (state.departments||[]).find(function(d){ return d.id===id; }) || null; }
function deptName(id){ var d=deptById(id); return d? d.name : id; }

/* أرقام النسخة القديمة اللي كانت مكتوبة بالإيد — بتتعرض، ومش بتتحسب في أي معدل */
var LEGACY_FIELD_LABEL = { bsi:'BSI', clabsi:'CLABSI', uti:'UTI', cauti:'CAUTI', hap:'HAP', vap:'VAP' };
function legacyTotals(){
  var L = state.legacy || {};
  var depts = L.depts || {}, ssi = L.ssi || {};
  var out = { deptCount:0, deptRows:[], ssiCount:0, ssiRows:[] };
  Object.keys(depts).forEach(function(id){
    var o = depts[id] || {};
    Object.keys(o).forEach(function(f){
      var n = num(o[f]); if(n <= 0) return;
      out.deptCount += n;
      out.deptRows.push({ id:id, field:f, n:n });
    });
  });
  Object.keys(ssi).forEach(function(id){
    var n = num(ssi[id]); if(n <= 0) return;
    out.ssiCount += n;
    out.ssiRows.push({ id:id, n:n });
  });
  return out;
}
function legacyTypeLabel(id){
  var t = (OP_TYPES||[]).filter(function(x){ return x.id===id; })[0];
  return t ? t.label : id;
}
function legacyBanner(kind){
  var L = legacyTotals();
  var box = 'background:#fffaf0; border-color:#e8b64a;';
  if(kind === 'dept' && L.deptCount > 0){
    var detail = L.deptRows.map(function(r){
      return (deptById(r.id) ? deptName(r.id) : r.id) + ' — ' + (LEGACY_FIELD_LABEL[r.field]||r.field) + ': ' + r.n;
    }).join(' · ');
    return '<div class="alert-list" style="margin-bottom:12px;"><div class="alert-item" style="' + box + '">' +
      '<b>⚠ أرقام قديمة مكتوبة يدويًا — مجموع ' + L.deptCount + '</b><br>' +
      'دي أرقام من النسخة القديمة للتطبيق، كانت مكتوبة بالإيد لكل قسم. اتحفظت زي ما هي وبتظهر هنا وفي التصدير، لكنها <b>مش مربوطة بسجلات ومش داخلة في أي معدل</b>. عشان تدخل في المعدلات، سجّل الحالات في «سرد حالات العدوى».' +
      '<div style="margin-top:6px; font-weight:700;">' + detail + '</div></div></div>';
  }
  if(kind === 'ssi' && L.ssiCount > 0){
    var d2 = L.ssiRows.map(function(r){ return legacyTypeLabel(r.id) + ': ' + r.n; }).join(' · ');
    return '<div class="alert-list" style="margin-bottom:12px;"><div class="alert-item" style="' + box + '">' +
      '<b>⚠ أرقام SSI قديمة مكتوبة يدويًا — العدد ' + L.ssiCount + '</b><br>' +
      'كانت مكتوبة بالإيد لكل نوع عملية في النسخة القديمة. محفوظة وظاهرة هنا وفي التصدير، لكنها <b>مش داخلة في معدل SSI</b> لأن المعدل بقى بيتحسب من سرد حالات SSI ÷ العمليات التي تمت متابعتها. عشان تتحسب، سجّل الحالات في السرد تحت.' +
      '<div style="margin-top:6px; font-weight:700;">' + d2 + '</div></div></div>';
  }
  return '';
}

const WEIGHT_CATS = [
  {id:'w1', label:'≤ 750 جم'},
  {id:'w2', label:'751 – 1000 جم'},
  {id:'w3', label:'1001 – 1500 جم'},
  {id:'w4', label:'1501 – 2500 جم'},
  {id:'w5', label:'> 2500 جم'},
];

const OP_TYPES = [
  {id:'hyst',     label:'استئصال الرحم'},
  {id:'appx',     label:'استئصال الزائدة الدودية'},
  {id:'chole',    label:'استئصال المرارة'},
  {id:'hipknee',  label:'مفاصل الفخذ والركبة الصناعية'},
  {id:'cabg',     label:'عمليات القلب المفتوح (CABG)'},
  {id:'fracture', label:'تثبيت الكسور (عظام)'},
  {id:'cataract', label:'عدسة العين (الماء الأبيض)'},
  {id:'cs',       label:'العملية القيصرية'},
];

function emptyDept(meta){
  return { id: meta.id, name: meta.name||'', kind: meta.kind||'daily', patientDaysOverride:null };
}

function defaultCensusDays(){
  return { days: Array.from({length:31}, (_,i)=>({day:i+1, patients:null, uc:null, tempCVC:null, permCVC:null, vent:null})) };
}

function defaultNicuCensus(){
  const obj = {};
  WEIGHT_CATS.forEach(w=>{
    obj[w.id] = Array.from({length:31}, (_,i)=>({day:i+1, pts:null, uc:null, cl:null, mv:null}));
  });
  return obj;
}

function defaultSurgeryCensus(){
  var obj = {};
  OP_TYPES.forEach(function(t){ obj[t.id] = { days: Array.from({length:31}, function(){ return null; }), followedUp:null }; });
  return obj;
}

const ABX_DEPTS = [
  {id:'nicu', label:'الحضانة'},
  {id:'internal', label:'الداخلي'},
  {id:'icu', label:'العناية المركزة'},
  {id:'intermediate', label:'الرعاية الوسطية'},
  {id:'picu', label:'PICU'},
];

function emptyAbxDay(day){
  return { day, patients:null, prescriptions:null, group1:null, group2:null, group3:null };
}

function defaultAbxCensus(){
  const obj = {};
  ABX_DEPTS.forEach(d=>{
    obj[d.id] = Array.from({length:31}, (_,i)=>emptyAbxDay(i+1));
  });
  return obj;
}

const ORGANISMS = ['Staphylococcus aureus','MRSA','Coagulase-negative Staphylococci','Enterococcus spp.','VRE',
  'E. coli','Klebsiella spp.','Pseudomonas aeruginosa','Acinetobacter spp.','Candida spp.','أخرى','غير معروف'];
const RESISTANCE = ['لا يوجد','MDR','XDR','PDR','ESBL','CRE','VRSA','VRE','غير معروف'];
const GRAM_TYPES = ['gram+ve','gram-ve','Fungi'];
const SAMPLE_TYPES = ['blood','urine','sputum','pus discharge','CSF','wound swab','أخرى'];
const INFECTION_TYPES = ['CLABSI','CAUTI','VAP','VAE','HAP','Non-device BSI','Non-CAUTI UTI','NV-HAP','أخرى'];
const DEVICE_TYPES = ['قسطرة مركزية (CVC)','قسطرة بولية (Foley)','جهاز تنفس صناعي (MV)','لا يوجد'];
const OUTCOMES = ['تحسّن','تحويل','توفي','مازال بالمستشفى'];
const SSI_CLASS = ['سطحية (Superficial)','عميقة (Deep)','عضو/تجويف (Organ/Space)'];
const MECHANISMS = ['ESBL','CRE','MRSA','VRSA','VRE'];
const HAI_CLASS = ['عدوى منشآت صحية (HAI)','عدوى عند الدخول (POA)'];
const DEVICE_KEYS = [
  {id:'CVC',   label:'CVC'},
  {id:'FOLEY', label:'قسطرة بولية'},
  {id:'VENT',  label:'جهاز تنفس'}
];
// قائمة المضادات زي ما بتتكتب في السرد (الاسم + الاختصار)
const ABX_LIST = [
  {code:'AMK', name:'Amikacin'}, {code:'AMC', name:'Amoxicillin/Clavulanic'},
  {code:'AMP', name:'Ampicillin'}, {code:'SAM', name:'Ampicillin/Sulbactam'},
  {code:'ATM', name:'Aztreonam'}, {code:'CZO', name:'Cefazolin'},
  {code:'FOX', name:'Cefoxitin'}, {code:'FEP', name:'Cefepime'},
  {code:'CFP', name:'Cefoperazone'}, {code:'CAZ', name:'Ceftazidime'},
  {code:'CRO', name:'Ceftriaxone'}, {code:'CXM', name:'Cefuroxime'},
  {code:'CHL', name:'Chloramphenicol'}, {code:'CIP', name:'Ciprofloxacin'},
  {code:'CLI', name:'Clindamycin'}, {code:'COL', name:'Colistin'},
  {code:'DOX', name:'Doxycycline'}, {code:'ERY', name:'Erythromycin'},
  {code:'FOS', name:'Fosfomycin'}, {code:'GEN', name:'Gentamycin'},
  {code:'IPM', name:'Imipenem'}, {code:'LVX', name:'Levofloxacin'},
  {code:'LNZ', name:'Linezolid'}, {code:'MEM', name:'Meropenem'},
  {code:'NIT', name:'Nitrofurantoin'}, {code:'OFX', name:'Ofloxacin'},
  {code:'PEN', name:'Penicillin G'}, {code:'RIF', name:'Rifampin'},
  {code:'SMX', name:'Sulfamethoxazole'}, {code:'TEC', name:'Teicoplanin'},
  {code:'TCY', name:'Tetracycline'}, {code:'TGC', name:'Tigecycline'},
  {code:'TOB', name:'Tobramycin'}, {code:'VAN', name:'Vancomycin'}
];
function abxName(code){ var a = ABX_LIST.find(function(x){ return x.code===code; }); return a ? (a.name + ' (' + a.code + ')') : code; }

function emptyInfectionCase(dept){
  return { id: 'c'+Date.now()+Math.random().toString(36).slice(2,6), dept: dept,
    hospital:'', patientName:'', medicalRecord:'', patientAge:'', gender:'',
    admissionDate:'', dischargeDate:'', diagnosis:'', symptoms:'',
    devicesList:[], device:'', deviceInsertDate:'', onsetDate:'', infectionType:'', secondaryBSI:'',
    cultureDate:'', cultureResultDate:'', isolationDate:'', labResults:'', xrayResult:'', xrayDate:'',
    organism:'', resistance:'', mechanisms:[], sampleType:'', outcome:'', notes:'',
    birthDate:'', birthPlace:'', birthWeight:'', haiClass:'', antibiotic:'',
    linkedLabCaseId:null, createdBy:'', createdAt:'', source:'real', sourceFile:'', importedAt:'' };
}
function emptySsiCase(){
  return { id: 's'+Date.now()+Math.random().toString(36).slice(2,6),
    hospital:'', patientName:'', fileNumber:'', age:'', gender:'',
    admissionDate:'', surgeryDate:'', onsetDate:'', cultureDate:'', dischargeDate:'',
    diagnosis:'', opType:'', surgeon:'', surgeonAssistant:'', orRoom:'',
    symptoms:'', riskFactors:'', prophylaxis:'', postopAbx:'',
    organism:'', resistance:'', mechanisms:[], classification:'', outcome:'', notes:'',
    linkedLabCaseId:null, createdBy:'', createdAt:'', source:'real', sourceFile:'', importedAt:'' };
}

function emptyLabCase(){
  return { id: 'l'+Date.now()+Math.random().toString(36).slice(2,6),
    hospital:'', patientName:'', medicalRecord:'', patientAge:'', gender:'', dept:'',
    admissionDate:'', dischargeDate:'', diagnosis:'', symptoms:'', deviceInsertDate:'',
    cultureDate:'', lab:'', gram:'', genus:'', species:'', resistance:'', mechanisms:[], sampleType:'',
    abxS:[], abxI:[], abxR:[], priorCulture14d:'', priorCultureDate:'', devices:'', riskFactors:'',
    outcome:'', continuePrev:false, notes:'', linkedInfectionCaseId:null, linkedSsiCaseId:null,
    createdBy:'', createdAt:'', source:'real', sourceFile:'', importedAt:'' };
}

function deptIdByName(name){
  var d = (state.departments||[]).find(function(x){ return x.name === name; });
  return d ? d.id : null;
}
function deptOptionsHtml(current){
  var names = (state.departments||[]).map(function(d){ return d.name; }).filter(Boolean);
  names.push('العمليات الجراحية');
  if(current && names.indexOf(current) === -1) names.push(current);
  return '<option value="">—</option>' + names.map(function(n){
    return '<option value="'+n+'" '+(n===current?'selected':'')+'>'+n+'</option>';
  }).join('');
}
function mechanismChips(current){
  var sel = current || [];
  return MECHANISMS.map(function(m){
    return '<button type="button" class="chip-toggle '+(sel.indexOf(m)>-1?'on':'')+'" data-mech="'+m+'">'+m+'</button>';
  }).join('');
}
function deviceChips(current){
  var sel = current || [];
  return DEVICE_KEYS.map(function(d){
    return '<button type="button" class="chip-toggle '+(sel.indexOf(d.id)>-1?'on':'')+'" data-dev="'+d.id+'">'+d.label+'</button>';
  }).join('');
}
function readChips(attr){
  var out = [];
  document.querySelectorAll('#view [data-'+attr+']').forEach(function(b){
    if(b.classList.contains('on')) out.push(b.dataset[attr]);
  });
  return out;
}
let draftAbx = {};
function abxGridHtml(){
  return '<div class="abx-grid">' + ABX_LIST.map(function(a){
    var st = draftAbx[a.code] || '';
    return '<button type="button" class="abx-chip'+(st?(' st-'+st):'')+'" data-abx="'+a.code+'" title="'+a.name+'">'+a.name+' <span class="abx-code">'+a.code+'</span>'+(st?('<b>'+st+'</b>'):'')+'</button>';
  }).join('') + '</div>';
}
function wireAbxGrid(){
  document.querySelectorAll('#view [data-abx]').forEach(function(b){
    b.addEventListener('click', function(){
      var code = b.dataset.abx, cur = draftAbx[code] || '';
      var next = cur==='' ? 'S' : (cur==='S' ? 'I' : (cur==='I' ? 'R' : ''));
      if(next) draftAbx[code] = next; else delete draftAbx[code];
      var grid = document.querySelector('#view .abx-grid');
      if(grid){ grid.outerHTML = abxGridHtml(); wireAbxGrid(); }
    });
  });
}
function abxFromDraft(){
  var s=[], i=[], r=[];
  Object.keys(draftAbx).forEach(function(k){
    if(draftAbx[k]==='S') s.push(k); else if(draftAbx[k]==='I') i.push(k); else if(draftAbx[k]==='R') r.push(k);
  });
  return { s:s, i:i, r:r };
}
function draftFromCase(c){
  draftAbx = {};
  (c.abxS||[]).forEach(function(k){ draftAbx[k]='S'; });
  (c.abxI||[]).forEach(function(k){ draftAbx[k]='I'; });
  (c.abxR||[]).forEach(function(k){ draftAbx[k]='R'; });
}

function defaultState(){
  var s = {
    facility:{ name:'', governorate:'', directorate:'', reporting:'إلكتروني', dept:'', period:'2026', preparedBy:'', reviewedBy:'', approvalDate:'' },
    departments: defaultDepartments(),
    census: {},
    nicuCensus: defaultNicuCensus(),
    surgeryCensus: defaultSurgeryCensus(),
    abxCensus: defaultAbxCensus(),
    infectionCases: [],
    ssiCases: [],
    labCases: [],
    labReport: { totalCultures:'', resistant:'', klebsiellaResistant:'' },
    previous:{ cauti:'', clabsi:'', vap:'' },
    lastSaved:null
  };
  (s.departments||[]).forEach(function(d){
    if(d.kind!=='weight') s.census[d.id] = defaultCensusDays();
    s.abxCensus[d.id] = Array.from({length:31}, function(_,i){ return emptyAbxDay(i+1); });
  });
  return s;
}

// Bring any older saved shape up to the current model without losing entries.
function migrateState(loaded){
  var out = Object.assign(defaultState(), loaded || {});
  if(!out.legacy || typeof out.legacy !== 'object' || Array.isArray(out.legacy)) out.legacy = { depts:{}, ssi:{}, previous:null };
  if(!out.legacy.depts) out.legacy.depts = {};
  if(!out.legacy.ssi) out.legacy.ssi = {};
  if(Array.isArray(loaded && loaded.depts) && !Array.isArray(loaded && loaded.departments)){
    var old = loaded.depts;
    var deps = [];
    deps.push({ id:'icu',  name:(old[0] && old[0].name) || 'العناية المركزة', kind:'daily',  patientDaysOverride:null });
    deps.push({ id:'nicu', name:(old[1] && old[1].name) || 'الحضانة',        kind:'weight', patientDaysOverride:null });
    if(old[2] && old[2].name) deps.push({ id:'d3', name:old[2].name, kind:'daily', patientDaysOverride:(old[2].patientDays||null) });
    if(old[3] && old[3].name) deps.push({ id:'d4', name:old[3].name, kind:'daily', patientDaysOverride:(old[3].patientDays||null) });
    deps.push({ id:'picu', name:'PICU', kind:'daily', patientDaysOverride:null });
    out.departments = deps;
    // الأرقام اليدوية القديمة: تتحفظ على جنب وتتعرض كتنبيه، مش بتتحسب في أي معدل
    var OLD_DEPT_IDS = ['icu','nicu','d3','d4'];
    var LEGACY_FIELDS = ['bsi','clabsi','uti','cauti','hap','vap'];
    (old || []).forEach(function(d, i){
      var id = OLD_DEPT_IDS[i];
      if(!d || !id) return;
      var keep = {};
      LEGACY_FIELDS.forEach(function(f){ var n = num(d[f]); if(n > 0) keep[f] = n; });
      if(Object.keys(keep).length) out.legacy.depts[id] = keep;
    });
    var oldSc = loaded.surgeryCensus || {};
    OP_TYPES.forEach(function(t){
      var n = num(oldSc[t.id] && oldSc[t.id].ssiCases);
      if(n > 0) out.legacy.ssi[t.id] = n;
    });
    if(loaded.previous) out.legacy.previous = { cauti: loaded.previous.cauti||'', clabsi: loaded.previous.clabsi||'', vap: loaded.previous.vap||'' };
  }
  if(out.census && Array.isArray(out.census.days)){
    var oldIcu = out.census, oldPicu = loaded.picuCensus;
    out.census = { icu: oldIcu };
    if(oldPicu && Array.isArray(oldPicu.days)) out.census.picu = oldPicu;
  }
  if(!out.census || typeof out.census!=='object' || Array.isArray(out.census)) out.census = {};
  out.departments.forEach(function(d){
    if(d.kind!=='weight' && !out.census[d.id]) out.census[d.id] = defaultCensusDays();
  });
  if(!out.nicuCensus) out.nicuCensus = defaultNicuCensus();
  if(!out.surgeryCensus) out.surgeryCensus = defaultSurgeryCensus();
  OP_TYPES.forEach(function(t){
    if(!out.surgeryCensus[t.id]) out.surgeryCensus[t.id] = { days: Array.from({length:31}, function(){ return null; }), followedUp:null };
    if(!Array.isArray(out.surgeryCensus[t.id].days)) out.surgeryCensus[t.id].days = Array.from({length:31}, function(){ return null; });
    if(out.surgeryCensus[t.id].followedUp === undefined) out.surgeryCensus[t.id].followedUp = null;
    if(out.surgeryCensus[t.id].opsOverride === undefined) out.surgeryCensus[t.id].opsOverride = null;
  });
  if(!out.abxCensus) out.abxCensus = {};
  out.departments.forEach(function(d){ if(!out.abxCensus[d.id]) out.abxCensus[d.id] = Array.from({length:31}, function(_,i){ return emptyAbxDay(i+1); }); });
  if(!Array.isArray(out.infectionCases)) out.infectionCases = [];
  if(!Array.isArray(out.ssiCases)) out.ssiCases = [];
  if(!Array.isArray(out.labCases)) out.labCases = [];
  if(!out.labReport) out.labReport = { totalCultures:'', resistant:'', klebsiellaResistant:'' };
  if(!out.facility) out.facility = defaultState().facility;
  if(out.facility.directorate === undefined) out.facility.directorate = '';
  if(out.facility.governorate === undefined) out.facility.governorate = '';
  if(!out.facility.reporting) out.facility.reporting = 'إلكتروني';
  out.departments.forEach(function(d){
    if(typeof d.icu !== 'boolean') d.icu = /ICU|CCU|SICU|BICU|PICU|NICU|عناية|رعاية مركزة|حضانة/i.test(d.name || '');
    // الحضانة (سجل بفئات الوزن) منفصلة عن الرعايات المركزة: مش بتدخل ICU Incidence
    // ولا شيت «أقسام الرعايات المركزة»، وليها شيت ومؤشر لوحدها.
    if(d.kind === 'weight') d.icu = false;
    if(d.cvcDaysOverride === undefined) d.cvcDaysOverride = null;
    if(d.ucDaysOverride === undefined) d.ucDaysOverride = null;
    if(d.ventDaysOverride === undefined) d.ventDaysOverride = null;
  });
  // old cases stored device as a single string; keep it, new multi list is additive
  out.infectionCases.forEach(function(c){
    if(c.devicesList && !Array.isArray(c.devicesList)) c.devicesList = [c.devicesList];
    if(!Array.isArray(c.mechanisms)) c.mechanisms = [];
  });
  out.labCases.forEach(function(c){
    if(!Array.isArray(c.mechanisms)) c.mechanisms = [];
    if(!Array.isArray(c.abxS)) c.abxS = [];
    if(!Array.isArray(c.abxI)) c.abxI = [];
    if(!Array.isArray(c.abxR)) c.abxR = [];
  });
  return out;
}

let state = defaultState();

/* ============================================================
   PERSISTENCE (Firebase Firestore — shared, real-time,
   works for multiple people at the same time)
   ============================================================ */
let saveTimer=null;
let db = null;
let suppressNextSnapshot = false;
let unsubscribeSnapshot = null;
let unsubscribeCases = null;

/* سجلات المرضى بالاسم: بتتحمّل من المجموعة الفرعية hospitals/{facilityId}/cases.
   المستند الأساسي فيه الأرقام المجمّعة بس — مفيش اسم مريض فيه. */
let casesLoaded = false;
let casesPersisted = {};        // caseId -> بصمة آخر نسخة محفوظة
let migrationPending = false;
let casesSyncing = false;
let casesFromCache = true;   // آخر snapshot للسجلات: جاي من الكاش المحلي (أوفلاين) ولا من السيرفر
let loadedCases = { infection:[], ssi:[], lab:[] };

/* هوية الحساب الحالي */
let myFacilityId = null;        // معرف منشأتي (من مستند العضوية)
let myGovId = '';               // معرف المحافظة (govId)
let myGovName = '';
let isGovUser = false;
let readOnlyView = false;       // مديرية بتعرض مستشفى — قراءة فقط

function ensureDb(){
  if(!db && window.__firestoreDb) db = window.__firestoreDb;
  return db;
}

function canWrite(){
  if(readOnlyView) return false;
  if(!currentUser) return false;
  if(isAdminUser) return true;
  if(!myProfile) return false;
  // 'user' هو الدور القديم قبل ما نوحّد الشكل — بيُعامَل زي 'member'
  var r = myProfile.role;
  return (r === 'member' || r === 'user' || r === undefined || r === null) && !!myFacilityId && targetUid === myFacilityId;
}

function currentGovId(){
  return (myProfile && myProfile.govId) || state.govId || '';
}

/* المحافظة اللي بتتكتب في المستند: العضو بيكتب محافظة حسابه،
   والمشرف بيكتب محافظة المستشفى نفسها (مش محافظته هو). */
function writeGovId(){
  if(isAdminUser) return state.govId || currentGovId();
  return currentGovId();
}

/* ملخص المحافظة: بيتحسب من نفس دوال لوحة المتابعة (مفيش حساب تاني)،
   وبيتحفظ في المستند الأساسي عشان تاب «مستشفيات المحافظة» يقراه
   من غير ما يفتح سجلات المرضى. */
function directorateSummary(){
  var t = computeTotals();
  var s = ssiRate();
  var nicu = nicuCensusTotals();
  return {
    period: (state.facility && state.facility.period) || '',
    patientDays: t.patientDays, ucDays: t.ucDays, cvcDays: t.cvcDays, ventDays: t.ventDays,
    bsi: t.bsi, clabsi: t.clabsi, uti: t.uti, cauti: t.cauti, hap: t.hap, vap: t.vap,
    clabsiRate: t.clabsiRate, cautiRate: t.cautiRate, vapRate: t.vapRate,
    ssiCases: s.cases, operations: s.operations, followedUp: s.followedUp, ssiRate: s.rate,
    nicuPatientDays: nicu.pts,
    infectionCases: (state.infectionCases||[]).length,
    ssiCasesLogged: (state.ssiCases||[]).length,
    labCultures: (state.labCases||[]).length,
    calcVersion: CALC_VERSION,
    computedAt: new Date().toISOString()
  };
}

function stripCaseArrays(obj){
  var out = {};
  Object.keys(obj).forEach(function(k){
    if(k==='infectionCases' || k==='ssiCases' || k==='labCases') return;
    out[k] = obj[k];
  });
  return out;
}

function applyLoadedCases(){
  state.infectionCases = loadedCases.infection.slice();
  state.ssiCases = loadedCases.ssi.slice();
  state.labCases = loadedCases.lab.slice();
}

function initFirebase(){
  if(!ensureDb()) return;
  if(!targetUid) return;
  if(unsubscribeSnapshot){ unsubscribeSnapshot(); unsubscribeSnapshot=null; }
  if(unsubscribeCases){ unsubscribeCases(); unsubscribeCases=null; }
  casesLoaded = false; casesPersisted = {};
  loadedCases = { infection:[], ssi:[], lab:[] };

  const { doc, onSnapshot, collection, query, where } = window.__firestoreFns;

  // 1) المستند الأساسي: بيانات المنشأة والأقسام والأرقام المجمّعة (بدون سجلات المرضى)
  unsubscribeSnapshot = onSnapshot(doc(db,'hospitals',targetUid), (snap)=>{
    if(suppressNextSnapshot){ suppressNextSnapshot=false; return; }
    if(snap.exists()){
      const loaded = snap.data();
      state = migrateState(loaded);
      if(!state.facility.name && loaded.facilityName) state.facility.name = loaded.facilityName;
      if(loaded.casesMigrated !== true) startCasesMigration(loaded);
    } else {
      state = defaultState();
      if(myProfile && myProfile.facilityName) state.facility.name = myProfile.facilityName;
      if(myProfile && myProfile.govName) state.facility.governorate = myProfile.govName;
    }
    applyLoadedCases();
    renderAll();
    const status = document.getElementById('saveStatus');
    if(status) status.textContent = 'متصل ومتزامن';
  }, (err)=>{
    const status = document.getElementById('saveStatus');
    if(status) status.textContent = 'تعذّر الاتصال بقاعدة البيانات';
  });

  // 2) المجموعة الفرعية: سجلات المرضى بالاسم
  const casesCol = collection(db,'hospitals',targetUid,'cases');
  const src = isGovUser ? query(casesCol, where('govId','==', myGovId || '__none__')) : casesCol;
  unsubscribeCases = onSnapshot(src, (snap)=>{
    const inf=[], ssi=[], lab=[];
    const seen = {};
    snap.forEach(function(d){
      const v = d.data();
      const rec = {};
      Object.keys(v).forEach(function(k){
        if(k==='kind' || k==='facilityId' || k==='govId' || k==='savedAt') return;
        rec[k] = v[k];
      });
      if(!rec.id) rec.id = d.id;
      seen[d.id] = JSON.stringify(rec);
      if(v.kind==='ssi') ssi.push(rec);
      else if(v.kind==='lab') lab.push(rec);
      else inf.push(rec);
    });
    casesPersisted = seen;
    casesFromCache = !!(snap.metadata && snap.metadata.fromCache);
    if(migrationPending || casesSyncing) return;   // إحنا اللي بنكتب — الذاكرة هي الأصل
    loadedCases = { infection:inf, ssi:ssi, lab:lab };
    applyLoadedCases();
    casesLoaded = true;
    renderAll();
  }, (err)=>{
    casesLoaded = true;
    const status = document.getElementById('saveStatus');
    if(status) status.textContent = 'تعذّر تحميل سجلات المرضى';
  });

  // 3) مسار العرض التجريبي (منفصل تمامًا عن السجلات الرسمية)
  if(!isGovUser) initDemo();
}

/* ترحيل مرة واحدة: السجلات اللي كانت جوه المستند الأساسي بتتنقل للمجموعة الفرعية */
function startCasesMigration(loaded){
  const inf = Array.isArray(loaded.infectionCases) ? loaded.infectionCases : [];
  const ssi = Array.isArray(loaded.ssiCases) ? loaded.ssiCases : [];
  const lab = Array.isArray(loaded.labCases) ? loaded.labCases : [];
  if(!inf.length && !ssi.length && !lab.length){
    if(canWrite()) saveState();   // مفيش سجلات قديمة — بنعلّم المستند إنه متوافق مع الشكل الجديد
    return;
  }
  migrationPending = true;
  loadedCases = { infection:inf, ssi:ssi, lab:lab };
  applyLoadedCases();
  casesLoaded = true;
  if(!canWrite()){ migrationPending = false; return; }
  // نسخة احتياطية من المستند القديم بشكله قبل الترحيل (تتحفظ في الأرشيف، ومش بتتعدل)
  const { doc, setDoc } = window.__firestoreFns;
  const backupId = 'pre-migration-' + new Date().toISOString().replace(/[:.]/g,'-');
  setDoc(doc(db,'hospitals',targetUid,'archive',backupId), {
    kind: 'pre-migration-backup',
    facilityId: targetUid,
    govId: writeGovId(),
    closedAt: new Date().toISOString(),
    period: (loaded.facility && loaded.facility.period) || '',
    facilityName: (loaded.facility && loaded.facility.name) || '',
    summary: {},
    snapshot: loaded
  }).catch(function(){ /* لو فشلت النسخة، الترحيل بيكمل */ });
  saveState().then(function(){
    migrationPending = false;
    showToast('تم نقل سجلات المرضى للمجموعة الفرعية المحمية');
  });
}

// Admin uses this to switch which hospital's data is being viewed/edited
function switchTargetHospital(fid, readOnly){
  targetUid = fid;
  readOnlyView = !!readOnly;
  if(unsubscribeDemo){ unsubscribeDemo(); unsubscribeDemo=null; }
  demoCases = []; demoPersisted = {}; demoLoaded = false;
  initFirebase();
}

async function loadState(){
  // initial state comes from the first Firestore snapshot (see initFirebase);
  // nothing to do here synchronously — renderAll() runs again once it arrives.
}

function queueSave(){
  if(readOnlyView){ showToast('عرض مديرية — قراءة فقط'); return; }
  const status = document.getElementById('saveStatus');
  if(status) status.textContent = 'جارِ الحفظ...';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveState, 500);
}

/* مزامنة سجلات المرضى: بيقارن اللي في الذاكرة باللي محفوظ وبيكتب الفرق بس */
async function syncCases(){
  if(!ensureDb() || !targetUid || !casesLoaded || !canWrite()) return;
  const { doc, setDoc, deleteDoc } = window.__firestoreFns;
  const govId = writeGovId();
  const keep = {};
  const jobs = [];
  const wanted = [];
  (state.infectionCases||[]).forEach(function(c){ wanted.push({kind:'infection', rec:c}); });
  (state.ssiCases||[]).forEach(function(c){ wanted.push({kind:'ssi', rec:c}); });
  (state.labCases||[]).forEach(function(c){ wanted.push({kind:'lab', rec:c}); });
  wanted.forEach(function(item){
    const id = item.rec && item.rec.id;
    if(!id) return;
    const sig = JSON.stringify(item.rec);
    keep[id] = sig;
    if(casesPersisted[id] === sig) return;
    const payload = Object.assign({}, item.rec, {
      kind: item.kind, facilityId: targetUid, govId: govId, savedAt: new Date().toISOString()
    });
    jobs.push(setDoc(doc(db,'hospitals',targetUid,'cases',id), payload));
  });
  /* الحذف بيتم بس لما القايمة تكون جاية من السيرفر. لو جايه من الكاش (أوفلاين)
     منحذفش — ممكن تكون نسخة قديمة وفيها شغل حد تاني اتسجل بعدها. */
  if(!casesFromCache){
    Object.keys(casesPersisted).forEach(function(id){
      if(!(id in keep)) jobs.push(deleteDoc(doc(db,'hospitals',targetUid,'cases',id)));
    });
  }
  if(!jobs.length) return;
  casesSyncing = true;
  try{
    await Promise.all(jobs);
    casesPersisted = keep;
  }catch(e){
    showToast('تعذّر حفظ سجلات المرضى');
  }
  casesSyncing = false;
}

async function saveState(){
  const status = document.getElementById('saveStatus');
  if(!ensureDb() || !targetUid){ if(status) status.textContent = 'غير متصل'; return; }
  if(!canWrite()){ if(status) status.textContent = 'قراءة فقط'; return; }
  try{
    state.lastSaved = new Date().toISOString();
    const { doc, setDoc } = window.__firestoreFns;
    const payload = stripCaseArrays(state);
    payload.facilityId = targetUid;
    payload.facilityName = (state.facility && state.facility.name) || '';
    payload.govId = writeGovId();
    payload.govName = (myProfile && myProfile.govName) || state.govName || '';
    payload.summary = directorateSummary();
    payload.casesMigrated = true;
    payload.updatedAt = new Date().toISOString();
    suppressNextSnapshot = true;   // avoid re-rendering from our own write
    await setDoc(doc(db,'hospitals',targetUid), payload);
    await syncCases();
    if(status) status.textContent = 'تم الحفظ · ' + new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
  }catch(e){
    if(status) status.textContent = 'تعذّر الحفظ';
  }
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2200);
}

/* ============================================================
   CALCULATIONS  (mirrors the Excel workbook's logic exactly)
   ============================================================ */
/* نسخة معادلات الحساب — بتتحفظ مع كل ملخص على السيرفر ومع أرقام الشهر،
   عشان يبان الرقم ده اتحسب بأنهي نسخة. بتتغير مع أي تعديل في المعادلات. */
const CALC_VERSION = '2026-12-27';

function num(v){ const n = parseFloat(v); return isNaN(n) ? 0 : n; }
function rate(n,d,mult){ return d>0 ? (n/d*mult) : null; }
function fmt(v, digits=1){ return (v===null || v===undefined) ? '—' : v.toFixed(digits); }

function dailyTotals(deptId){
  var c = (state.census||{})[deptId] || {days:[]};
  var t = {patients:0, uc:0, cvc:0, vent:0, tempCVC:0, permCVC:0};
  (c.days||[]).forEach(function(d){
    t.patients += num(d.patients); t.uc += num(d.uc);
    t.tempCVC += num(d.tempCVC); t.permCVC += num(d.permCVC); t.vent += num(d.vent);
  });
  t.cvc = t.tempCVC + t.permCVC;
  return t;
}

function nicuCensusTotals(){
  const t = {pts:0, uc:0, cl:0, mv:0};
  WEIGHT_CATS.forEach(w=>{
    (state.nicuCensus[w.id]||[]).forEach(d=>{
      t.pts += num(d.pts); t.uc += num(d.uc); t.cl += num(d.cl); t.mv += num(d.mv);
    });
  });
  return t;
}

function nicuCensusTotalsByWeight(wid){
  const t = {pts:0, uc:0, cl:0, mv:0};
  (state.nicuCensus[wid]||[]).forEach(d=>{
    t.pts += num(d.pts); t.uc += num(d.uc); t.cl += num(d.cl); t.mv += num(d.mv);
  });
  return t;
}

function deptInfectionCounts(deptId){
  const counts = {bsi:0, clabsi:0, uti:0, cauti:0, hap:0, vap:0};
  state.infectionCases.filter(c=>c.dept===deptId).forEach(c=>{
    const day = calendarDay(c.admissionDate, c.onsetDate);
    if(!classifyHAI(day, 3).qualifies) return; // only qualifying HAI cases count toward official rates
    switch(c.infectionType){
      case 'CLABSI': counts.clabsi++; counts.bsi++; break;
      case 'Non-device BSI': counts.bsi++; break;
      case 'CAUTI': counts.cauti++; counts.uti++; break;
      case 'Non-CAUTI UTI': counts.uti++; break;
      case 'VAP': counts.vap++; counts.hap++; break;
      case 'NV-HAP': counts.hap++; break;
      case 'HAP': counts.hap++; break;
      default: break; // VAE / Other are logged but don't feed these device-rate counts
    }
  });
  return counts;
}

function effectiveDept(d){
  var ic = deptInfectionCounts(d.id);
  var patientDays, cvcDays, ucDays, ventDays, fromDaily = false;
  if(d.kind === 'weight'){
    // الحضانة بتتسجل مرة واحدة (خمس فئات وزن) ومجموعها بيتحسب مرة واحدة بس.
    // لو فيه أكتر من قسم من نوع «حضانة بفئات الوزن»، الأول بس بياخد الأيام —
    // وإلا الأيام هتتعدّ مرتين في نفس الشهر.
    var firstWeight = (state.departments||[]).filter(function(x){ return x.kind === 'weight'; })[0];
    if(firstWeight && firstWeight.id !== d.id){
      patientDays = 0; cvcDays = 0; ucDays = 0; ventDays = 0;
    } else {
      var c = nicuCensusTotals();
      patientDays = c.pts; cvcDays = c.cl; ucDays = c.uc; ventDays = c.mv;
    }
  } else {
    var t = dailyTotals(d.id);
    patientDays = t.patients > 0 ? t.patients : num(d.patientDaysOverride);
    fromDaily = t.patients > 0;
    cvcDays = t.cvc > 0 ? t.cvc : num(d.cvcDaysOverride);
    ucDays  = t.uc  > 0 ? t.uc  : num(d.ucDaysOverride);
    ventDays= t.vent> 0 ? t.vent: num(d.ventDaysOverride);
  }
  return Object.assign({
    id: d.id, name: d.name, kind: d.kind,
    patientDays: patientDays, cvcDays: cvcDays, ucDays: ucDays, ventDays: ventDays,
    patientDaysFromDaily: fromDaily
  }, ic);
}

function computeDept(d){
  var e = effectiveDept(d);
  var nonDeviceBSI = Math.max(0, e.bsi - e.clabsi);
  var nonCautiUTI  = Math.max(0, e.uti - e.cauti);
  var nvHAP        = Math.max(0, e.hap - e.vap);
  return Object.assign({}, e, {
    bsiRate: rate(e.bsi, e.patientDays, 1000),
    clabsiRate: rate(e.clabsi, e.cvcDays, 1000),
    durCVC: rate(e.cvcDays, e.patientDays, 100),
    nonDeviceBSI: nonDeviceBSI, nonDeviceBSIRate: rate(nonDeviceBSI, e.patientDays, 1000),
    utiRate: rate(e.uti, e.patientDays, 1000),
    cautiRate: rate(e.cauti, e.ucDays, 1000),
    durUC: rate(e.ucDays, e.patientDays, 100),
    nonCautiUTI: nonCautiUTI, nonCautiUTIRate: rate(nonCautiUTI, e.patientDays, 1000),
    hapRate: rate(e.hap, e.patientDays, 1000),
    vapRate: rate(e.vap, e.ventDays, 1000),
    durVent: rate(e.ventDays, e.patientDays, 100),
    nvHAP: nvHAP, nvHAPRate: rate(nvHAP, e.patientDays, 1000),
    alertCVC: e.cvcDays > e.patientDays && e.patientDays > 0,
    alertUC:  e.ucDays  > e.patientDays && e.patientDays > 0,
    alertVent:e.ventDays> e.patientDays && e.patientDays > 0
  });
}

function computeTotals(){
  var all = (state.departments||[]).map(computeDept);
  var sum = function(k){ return all.reduce(function(a,d){ return a + num(d[k]); }, 0); };
  var patientDays = sum('patientDays'), cvcDays = sum('cvcDays'), ucDays = sum('ucDays'), ventDays = sum('ventDays');
  var bsi = sum('bsi'), clabsi = sum('clabsi'), uti = sum('uti'), cauti = sum('cauti'), hap = sum('hap'), vap = sum('vap');
  var nonDeviceBSI = Math.max(0, bsi-clabsi), nonCautiUTI = Math.max(0, uti-cauti), nvHAP = Math.max(0, hap-vap);
  return {
    all: all, patientDays: patientDays, cvcDays: cvcDays, ucDays: ucDays, ventDays: ventDays,
    bsi: bsi, clabsi: clabsi, uti: uti, cauti: cauti, hap: hap, vap: vap,
    bsiRate: rate(bsi, patientDays, 1000), clabsiRate: rate(clabsi, cvcDays, 1000), durCVC: rate(cvcDays, patientDays, 100),
    nonDeviceBSI: nonDeviceBSI, nonDeviceBSIRate: rate(nonDeviceBSI, patientDays, 1000),
    utiRate: rate(uti, patientDays, 1000), cautiRate: rate(cauti, ucDays, 1000), durUC: rate(ucDays, patientDays, 100),
    nonCautiUTI: nonCautiUTI, nonCautiUTIRate: rate(nonCautiUTI, patientDays, 1000),
    hapRate: rate(hap, patientDays, 1000), vapRate: rate(vap, ventDays, 1000), durVent: rate(ventDays, patientDays, 100),
    nvHAP: nvHAP, nvHAPRate: rate(nvHAP, patientDays, 1000)
  };
}

function surgeryTypeTotals(id){
  var t = OP_TYPES.find(function(x){ return x.id===id; }) || { id:id, label:id };
  var entry = (state.surgeryCensus||{})[id] || { days:[], followedUp:null };
  var operationsDaily = (entry.days||[]).reduce(function(a,v){ return a + num(v); }, 0);
  var opsOv = (entry.opsOverride==='' || entry.opsOverride===null || entry.opsOverride===undefined) ? null : num(entry.opsOverride);
  var operations = operationsDaily > 0 ? operationsDaily : (opsOv || 0);
  var followedUp = (entry.followedUp==='' || entry.followedUp===null || entry.followedUp===undefined) ? null : num(entry.followedUp);
  var ssiCases = (state.ssiCases||[]).filter(function(c){ return c.opType === t.label; }).length;
  return { id:id, label:t.label, operations: operations, operationsDaily: operationsDaily, operationsOverride: opsOv, followedUp: followedUp, ssiCases: ssiCases,
           rateFollowed: (followedUp !== null && followedUp > 0) ? rate(ssiCases, followedUp, 100) : null,
           ratePerformed: rate(ssiCases, operations, 100) };
}

function ssiRate(){
  var cases = 0, operations = 0, followed = 0, hasFollowed = false;
  OP_TYPES.forEach(function(t){
    var tt = surgeryTypeTotals(t.id);
    cases += tt.ssiCases; operations += tt.operations;
    if(tt.followedUp !== null){ followed += tt.followedUp; hasFollowed = true; }
  });
  return { cases: cases, operations: operations, followedUp: hasFollowed ? followed : null,
           rate: (hasFollowed && followed > 0) ? rate(cases, followed, 100) : null,
           ratePerformed: rate(cases, operations, 100) };
}

function ssiByClass(){
  var out = { superficial:0, deep:0, organ:0, unspecified:0 };
  (state.ssiCases||[]).forEach(function(c){
    if(c.classification === SSI_CLASS[0]) out.superficial++;
    else if(c.classification === SSI_CLASS[1]) out.deep++;
    else if(c.classification === SSI_CLASS[2]) out.organ++;
    else out.unspecified++;
  });
  return out;
}

function abxTotals(deptId){
  const t = {patients:0, prescriptions:0, group1:0, group2:0, group3:0};
  (state.abxCensus[deptId]||[]).forEach(d=>{
    t.patients += num(d.patients); t.prescriptions += num(d.prescriptions);
    t.group1 += num(d.group1); t.group2 += num(d.group2); t.group3 += num(d.group3);
  });
  return t;
}

function abxHospitalWide(){
  const totals = (state.departments||[]).reduce((acc,d)=>{
    const t = abxTotals(d.id);
    acc.prescriptions += t.prescriptions; acc.group1 += t.group1;
    acc.group2 += t.group2; acc.group3 += t.group3;
    return acc;
  }, {prescriptions:0, group1:0, group2:0, group3:0});
  return { ...totals, accessRate: rate(totals.group1, totals.prescriptions, 100) };
}

function labSurvSummary(){
  var cases = state.labCases || [];
  var total = cases.length;
  var isResistant = function(c){ return c.resistance && c.resistance !== 'لا يوجد' && c.resistance !== 'غير معروف'; };
  var totalResistant = cases.filter(isResistant).length;
  var countBy = function(tag){ return cases.filter(function(c){ return c.resistance === tag; }).length; };
  var mdr = countBy('MDR'), xdr = countBy('XDR'), pdr = countBy('PDR');
  var mech = function(tag){ return cases.filter(function(c){ return (c.mechanisms||[]).indexOf(tag) > -1; }).length; };
  var cre = mech('CRE'), esbl = mech('ESBL'), mrsa = mech('MRSA'), vre = mech('VRE'), vrsa = mech('VRSA');
  var klebsiellaResistant = cases.filter(function(c){
    return isResistant(c) && (String(c.genus||'').toLowerCase().indexOf('klebsiella') > -1 || String(c.genus||'').toLowerCase().indexOf('كليبسيلا') > -1);
  }).length;
  var patientDays = computeTotals().patientDays;
  var rep = state.labReport || {};
  var reported = {
    totalCultures: (rep.totalCultures===''||rep.totalCultures===null||rep.totalCultures===undefined) ? null : num(rep.totalCultures),
    resistant: (rep.resistant===''||rep.resistant===null||rep.resistant===undefined) ? null : num(rep.resistant),
    klebsiellaResistant: (rep.klebsiellaResistant===''||rep.klebsiellaResistant===null||rep.klebsiellaResistant===undefined) ? null : num(rep.klebsiellaResistant)
  };
  return {
    total: total, totalResistant: totalResistant,
    mdr: mdr, xdr: xdr, pdr: pdr, cre: cre, esbl: esbl, mrsa: mrsa, vre: vre, vrsa: vrsa,
    klebsiellaResistant: klebsiellaResistant, patientDays: patientDays,
    resistantRate: rate(totalResistant, patientDays, 1000),
    klebsiellaRate: rate(klebsiellaResistant, patientDays, 1000),
    mdrPct: rate(mdr, totalResistant, 100),
    xdrPct: rate(xdr, totalResistant, 100),
    pdrPct: rate(pdr, totalResistant, 100),
    reported: reported
  };
}

// Calendar day of illness onset (admission day = day 1), and HAI eligibility classifier.
// Regular surveillance (ICU/NICU cases): eligible from day 3. Lab surveillance: eligible from day 4.
/* ---- قراءة التواريخ ----
   الملفات الجاية من الوزارة بتكتب التواريخ بصيغ مختلفة: 2026-11-14 أو 14/11/2026
   أو 14-11-2026 أو رقم تاريخ إكسل (مثال 46320) أو بأرقام عربية. كلها بتتحوّل
   لرقم يوم واحد، والتاريخ اللي مش مقروء بيرجع null وبيتنبّه عليه في التنبيهات
   — مش بيتشال من الأعداد في صمت. */
function arToLatinDigits(v){
  return String(v)
    .replace(/[\u0660-\u0669]/g, function(d){ return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[\u06F0-\u06F9]/g, function(d){ return String(d.charCodeAt(0) - 0x06F0); });
}
function utcDay(y, mo, d){
  if(!(mo >= 1 && mo <= 12) || !(d >= 1 && d <= 31) || !(y >= 1900 && y <= 2200)) return null;
  var t = Date.UTC(y, mo-1, d);
  var chk = new Date(t);
  if(chk.getUTCFullYear() !== y || chk.getUTCMonth() !== mo-1 || chk.getUTCDate() !== d) return null;
  return Math.floor(t / 86400000);
}
function dayNumber(v){
  if(v === null || v === undefined || v === '') return null;
  if(v instanceof Date) return isNaN(v.getTime()) ? null : Math.floor(Date.UTC(v.getFullYear(), v.getMonth(), v.getDate()) / 86400000);
  if(typeof v === 'number'){
    if(!isFinite(v)) return null;
    return (v > 20000 && v < 80000) ? Math.floor(v) - 25569 : null;   /* رقم تاريخ إكسل */
  }
  var s = arToLatinDigits(v).trim();
  if(!s) return null;
  if(/^\d{5}$/.test(s) && +s > 20000 && +s < 80000) return (+s) - 25569;  /* رقم إكسل كنص */
  var m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
  if(m) return utcDay(+m[1], +m[2], +m[3]);            /* سنة-شهر-يوم */
  m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/);
  if(m){
    var y = +m[3]; if(y < 100) y += (y > 70 ? 1900 : 2000);
    return utcDay(y, +m[2], +m[1]);                    /* يوم/شهر/سنة */
  }
  return null;
}
/* تاريخ يوم/شهر/سنة فيه احتمال لبس (يوم وشهر الاتنين 12 أو أقل) */
function isDmyAmbiguous(v){
  if(typeof v !== 'string') return false;
  var m = arToLatinDigits(v).trim().match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/);
  return !!m && +m[1] <= 12 && +m[2] <= 12 && +m[1] !== +m[2];
}
function calendarDay(admitDate, eventDate){
  var a = dayNumber(admitDate), e = dayNumber(eventDate);
  if(a === null || e === null) return null;
  return Math.round(e - a) + 1;
}
/* حالات تواريخها ناقصة أو مش مقروءة — بتظهر في التنبيهات بدل ما تختفي من الأعداد */
function caseDateIssues(){
  var out = { missing: [], unreadable: [], ambiguous: [] };
  (state.infectionCases||[]).forEach(function(c){
    var label = (c.patientName || 'بدون اسم') + ' — ' + deptName(c.dept);
    var miss = [];
    if(!c.admissionDate) miss.push('تاريخ الدخول');
    if(!c.onsetDate) miss.push('تاريخ ظهور العدوى');
    if(miss.length){ out.missing.push({ label: label, fields: miss }); return; }
    var bad = [];
    if(dayNumber(c.admissionDate) === null) bad.push('تاريخ الدخول «' + c.admissionDate + '»');
    if(dayNumber(c.onsetDate) === null) bad.push('تاريخ ظهور العدوى «' + c.onsetDate + '»');
    if(bad.length){ out.unreadable.push({ label: label, fields: bad }); return; }
    if(isDmyAmbiguous(c.admissionDate) || isDmyAmbiguous(c.onsetDate)) out.ambiguous.push({ label: label });
  });
  return out;
}
function classifyHAI(day, threshold){
  if(day===null || day===undefined) return { text:'—', qualifies:null };
  return day >= threshold
    ? { text:'✓ عدوى مستشفيات (مؤهلة)', qualifies:true }
    : { text:'✗ غير مؤهلة', qualifies:false };
}

function allAlerts(){
  var list = [];
  (state.departments||[]).forEach(function(d){
    var c = computeDept(d);
    var label = c.name || d.id;
    if(c.alertCVC)  list.push({ kind:'device', text: label + ': أيام القسطرة المركزية (' + c.cvcDays + ') أكبر من أيام الإقامة (' + c.patientDays + ')' });
    if(c.alertUC)   list.push({ kind:'device', text: label + ': أيام القسطرة البولية (' + c.ucDays + ') أكبر من أيام الإقامة (' + c.patientDays + ')' });
    if(c.alertVent) list.push({ kind:'device', text: label + ': أيام جهاز التنفس (' + c.ventDays + ') أكبر من أيام الإقامة (' + c.patientDays + ')' });
    if(d.kind === 'daily' && dailyTotals(d.id).patients === 0 && num(d.patientDaysOverride) > 0)
      list.push({ kind:'info', text: label + ': أيام الإقامة جاية من رقم شهري مُدخل يدوياً، مش من السجل اليومي' });
  });
  var weightDeps = (state.departments||[]).filter(function(d){ return d.kind === 'weight'; });
  if(weightDeps.length > 1){
    weightDeps.slice(1).forEach(function(d){
      list.push({ kind:'info', text: (d.name || d.id) + ': قسم «حضانة بفئات الوزن» تاني — أيام الحضانة بتتسجل مرة واحدة وبتتحسب مرة واحدة، فالقسم ده مش داخل في أيام الإقامة عشان مايتعدّش مرتين' });
    });
  }
  var di = caseDateIssues();
  var sample = function(arr){
    var names = arr.slice(0,3).map(function(x){ return x.label; });
    return names.join(' · ') + (arr.length > 3 ? ' · و' + (arr.length-3) + ' غيرهم' : '');
  };
  if(di.unreadable.length){
    list.push({ kind:'date', text: di.unreadable.length + ' حالة تاريخها مش مقروء فمش داخلة في الأعداد: ' + sample(di.unreadable) +
      '. اكتب التاريخ بالصيغة 2026-11-14.' });
  }
  if(di.missing.length){
    list.push({ kind:'date', text: di.missing.length + ' حالة ناقصة تاريخ الدخول أو تاريخ ظهور العدوى فمش داخلة في الأعداد: ' + sample(di.missing) + '.' });
  }
  if(di.ambiguous.length){
    list.push({ kind:'info', text: di.ambiguous.length + ' حالة بتاريخ على صيغة يوم/شهر/سنة (زي 05/11/2026): التطبيق قراها يوم 5 شهر 11. لو المقصود شهر 5 يوم 11، اكتبها بالصيغة 2026-05-11.' });
  }
  var lg = legacyTotals();
  if(lg.deptCount > 0) list.push({ kind:'legacy', text:'أرقام قديمة مكتوبة يدويًا في الأقسام (مجموع ' + lg.deptCount + ') — محفوظة ومش داخلة في أي معدل، راجعها في «بيانات الأقسام اليومية»' });
  if(lg.ssiCount > 0) list.push({ kind:'legacy', text:'أرقام SSI قديمة مكتوبة يدويًا (' + lg.ssiCount + ' حالة) — محفوظة ومش داخلة في معدل SSI، راجعها في «العمليات الجراحية (SSI)»' });
  (state.infectionCases||[]).forEach(function(c){
    if(c.dept && !deptById(c.dept)) list.push({ kind:'info', text:'حالة مسجّلة على قسم مش في قائمة الأقسام: ' + (c.patientName||'—') });
  });
  (state.labCases||[]).forEach(function(c){
    if(c.dept && c.dept !== 'العمليات الجراحية' && !deptIdByName(c.dept)) list.push({ kind:'info', text:'نتيجة معمل مسجّلة على قسم مش في قائمة الأقسام: ' + (c.patientName||'—') });
  });
  (state.labCases||[]).forEach(function(c){
    var day = calendarDay(c.admissionDate, c.cultureDate);
    if(day !== null && day < 1) list.push({ kind:'date', text: 'مزرعة قبل الدخول: ' + (c.patientName||'—') + ' (تاريخ المزرعة قبل تاريخ الدخول)' });
    if(c.resistance === 'لا يوجد' && (c.abxR||[]).length) list.push({ kind:'lab', text: 'تعارض في المقاومة: ' + (c.patientName||'—') + ' مسجّل «لا يوجد» وفيه مضادات مقاومة' });
    if(!c.genus) list.push({ kind:'lab', text: 'نوع الميكروب ناقص في سجل المعمل: ' + (c.patientName||'—') });
  });
  (state.ssiCases||[]).forEach(function(c){
    if(c.surgeryDate && c.onsetDate && c.onsetDate < c.surgeryDate) list.push({ kind:'date', text: 'عدوى قبل العملية: ' + (c.patientName||'—') });
    if(c.admissionDate && c.dischargeDate && c.dischargeDate < c.admissionDate) list.push({ kind:'date', text: 'تاريخ خروج قبل الدخول: ' + (c.patientName||'—') });
  });
  (state.infectionCases||[]).forEach(function(c){
    if(c.admissionDate && c.dischargeDate && c.dischargeDate < c.admissionDate) list.push({ kind:'date', text: 'تاريخ خروج قبل الدخول: ' + (c.patientName||'—') });
  });
  // outbreak: two or more events with the same organism and the same resistance in the same month
  var groups = {};
  var pool = (state.labCases||[]).map(function(c){ return { name:c.patientName, org:c.genus, res:c.resistance, date:c.cultureDate, where:c.dept }; })
    .concat((state.infectionCases||[]).map(function(c){ return { name:c.patientName, org:c.organism, res:c.resistance, date:c.onsetDate, where:deptName(c.dept) }; }));
  pool.forEach(function(x){
    if(!x.org || !x.date) return;
    var key = String(x.org).trim().toLowerCase() + '|' + String(x.res||'').trim().toLowerCase();
    (groups[key] = groups[key] || []).push(x);
  });
  Object.keys(groups).forEach(function(k){
    var g = groups[k];
    if(g.length < 2) return;
    var names = g.map(function(x){ return x.name || '—'; }).join('، ');
    list.push({ kind:'outbreak', text: 'تنبيه تفشي: ' + g.length + ' حالات بنفس الميكروب ونفس نمط المقاومة (' + g[0].org + ' / ' + (g[0].res||'—') + '): ' + names });
  });
  return list;
}

/* ============================================================
   NAVIGATION
   ============================================================ */
const PAGES = [
  {id:'dashboard', icon:'📊', label:'لوحة المتابعة', desc:'نظرة عامة على مؤشرات العدوى المكتسبة من الرعاية الصحية'},
  {id:'directorate', icon:'🏛️', label:'مستشفيات المحافظة', desc:'أرقام كل مستشفيات المحافظة في مكان واحد — من سجلات كل مستشفى', govOnly:true},
  {id:'census',    icon:'📅', label:'بيانات الأقسام اليومية', desc:'سجل أيام المرضى والأجهزة لكل قسم — هو المصدر الوحيد لأيام الإقامة وأيام الأجهزة'},
  {id:'bsi',       icon:'🩸', label:'BSI & CLABSI', desc:'عدوى مجرى الدم والقسطرة الوريدية المركزية'},
  {id:'uti',       icon:'💧', label:'UTI & CAUTI', desc:'عدوى المسالك البولية والقسطرة البولية'},
  {id:'hap',       icon:'🫁', label:'HAP & VAP', desc:'الالتهاب الرئوي وجهاز التنفس الصناعي'},
  {id:'surgery',   icon:'🔪', label:'العمليات الجراحية (SSI)', desc:'سجل العمليات اليومي + سرد حالات SSI ومعدلاتها'},
  {id:'caseLog',   icon:'🧫', label:'سرد حالات العدوى', desc:'بيانات كل حالة عدوى بالاسم، بحقول نموذج القسم (رعاية / حضانة)'},
  {id:'labSurv',   icon:'🧪', label:'الترصد المعملي', desc:'سرد نتائج المزارع والحساسية للمضادات + استمارة 8 و9'},
  {id:'abx',       icon:'💊', label:'متابعة المضادات الحيوية', desc:'سجل يومي لاستخدام المضادات الحيوية حسب القسم'},
  {id:'demo',      icon:'🧪', label:'عرض تجريبي (محاكاة)', desc:'بيانات تجريبية في مسار منفصل — مش بتدخل أي رقم رسمي ولا تصدير للوزارة'},
  {id:'archive',   icon:'🗄️', label:'الأرشيف الشهري', desc:'سجل ثابت لكل الشهور المقفولة — للاطلاع والتنزيل فقط'},
  {id:'admin',     icon:'🛡️', label:'لوحة المشرف', desc:'الموافقة على الحسابات وضبط المحافظة والاطلاع على بيانات أي منشأة', adminOnly:true},
  {id:'settings',  icon:'⚙️', label:'بيانات المنشأة والتعريفات', desc:'بيانات الغلاف، الأقسام، التعريفات، ودليل المعادلات'},
];
let currentPage = 'dashboard';


function renderNav(){
  const nav = document.getElementById('nav');
  const visible = PAGES.filter(function(p){
    if(p.adminOnly && !isAdminUser) return false;
    if(p.govOnly && !isGovUser) return false;
    if(isGovUser && !targetUid && p.id !== 'directorate') return false;
    if(isGovUser && p.id === 'demo') return false;
    return true;
  });
  nav.innerHTML = visible.map(p=>`
    <button data-page="${p.id}" class="${p.id===currentPage?'active':''}">
      <span class="ic">${p.icon}</span><span>${p.label}</span>
    </button>`).join('');
  nav.querySelectorAll('button').forEach(b=>{
    b.addEventListener('click', ()=>{ currentPage=b.dataset.page; renderAll(); });
  });
}

function renderHead(){
  const p = PAGES.find(x=>x.id===currentPage) || PAGES[0];
  document.getElementById('pageTitle').textContent = p.label;
  document.getElementById('pageDesc').textContent = p.desc;
  let badge = '';
  if(readOnlyView) badge = '👁 عرض مديرية (قراءة فقط) — ';
  else if(isAdminUser) badge = '🛡️ عرض كمشرف — ';
  const chip = document.getElementById('chipFacility');
  if(isGovUser && !targetUid){
    chip.textContent = '🏛️ ' + (myGovName || 'محافظة غير محددة');
  } else {
    chip.textContent = badge + (state.facility.name || 'اسم المنشأة غير مُدخل');
  }
  document.getElementById('chipPeriod').textContent = (state.facility.dept? state.facility.dept+' · ':'') + (state.facility.period||'—');
  const b1 = document.getElementById('btnLogoutTop');
  const b2 = document.getElementById('btnLogoutSidebar');
  if(b1) b1.onclick = doLogout;
  if(b2) b2.onclick = doLogout;
}

/* ============================================================
   VIEW: DASHBOARD
   ============================================================ */
function trendBlock(current, prevKey, label){
  const prev = state.previous[prevKey];
  if(prev==='' || prev===null || prev===undefined || isNaN(parseFloat(prev))){
    return `<div class="trend flat">— لا توجد بيانات شهر سابق</div>`;
  }
  const p = parseFloat(prev);
  if(current > p) return `<div class="trend up">▲ ارتفاع عن الشهر السابق (${p})</div>`;
  if(current < p) return `<div class="trend down">▼ انخفاض عن الشهر السابق (${p})</div>`;
  return `<div class="trend flat">→ ثابت عن الشهر السابق (${p})</div>`;
}

function kpiCard(label, value, unit, stateClass, trendHtml, traceHtml){
  stateClass = stateClass || ''; trendHtml = trendHtml || ''; traceHtml = traceHtml || '';
  return `<div class="card kpi-card ${stateClass}">
    <div class="label">${label}</div>
    <div class="value">${value}</div>
    <div class="unit">${unit}</div>
    ${traceHtml}
    ${trendHtml}
  </div>`;
}

function traceLine(nText, dText, mult, result){
  if(!dText || num(dText) === 0) return '<div class="trace">مفيش مقام لسه (المقام صفر)</div>';
  return '<div class="trace">' + nText + ' ÷ ' + dText + ' × ' + mult + ' = ' + (result===null||result===undefined?'—':fmt(result)) + '</div>';
}
function tracePct(nText, dText, result){
  if(!dText || num(dText) === 0) return '<div class="trace">مفيش مقام لسه (المقام صفر)</div>';
  if(result===null||result===undefined) return '<div class="trace">' + nText + ' ÷ ' + dText + ' × 100 = —</div>';
  return '<div class="trace">' + nText + ' ÷ ' + dText + ' × 100 = ' + fmt(result) + '% · النسبة ' + fmt(result/100, 2) + '</div>';
}

function viewDashboard(){
  const t = computeTotals(); const ssi = ssiRate(); const alerts = allAlerts();
  const cls = ssiByClass();
  let html = '';

  html += `<div class="card section">
    <h2>🚨 تنبيهات جودة البيانات <span class="tag">${alerts.length} تنبيه</span></h2>`;
  if(alerts.length===0){
    html += `<div class="ok-banner">✓ لا توجد تنبيهات: أيام الأجهزة لا تتجاوز أيام الإقامة، ولا تواريخ متناقضة</div>`;
  } else {
    html += `<div class="alert-list">` + alerts.slice(0,12).map(function(a){
      var mark = a.kind==='outbreak' ? '🦠' : (a.kind==='info' ? 'ℹ️' : '⚠');
      return `<div class="alert-item">${mark} ${a.text}</div>`;
    }).join('') + (alerts.length>12 ? `<div class="note">و${alerts.length-12} تنبيه آخر، تظهر كاملة في شاشة السجلات</div>` : '') + `</div>`;
  }
  html += `</div>`;

  html += `<div class="card section">
    <h2>أولاً: المؤشرات المرتبطة بالأجهزة <span class="tag">Device-Associated</span></h2>
    <div class="grid kpi">
      ${kpiCard('إجمالي حالات CAUTI', t.cauti, 'حالة', '', trendBlock(t.cauti,'cauti'), '')}
      ${kpiCard('معدل CAUTI', fmt(t.cautiRate), 'لكل 1000 يوم قسطرة بولية', '', '', traceLine(t.cauti, t.ucDays, 1000, t.cautiRate))}
      ${kpiCard('نسبة استخدام القسطرة البولية', fmt(t.durUC)+'%', 'DUR', '', '', tracePct(t.ucDays, t.patientDays, t.durUC))}
      ${kpiCard('إجمالي حالات CLABSI', t.clabsi, 'حالة', '', trendBlock(t.clabsi,'clabsi'), '')}
      ${kpiCard('معدل CLABSI', fmt(t.clabsiRate), 'لكل 1000 يوم قسطرة مركزية', '', '', traceLine(t.clabsi, t.cvcDays, 1000, t.clabsiRate))}
      ${kpiCard('نسبة استخدام القسطرة المركزية', fmt(t.durCVC)+'%', 'DUR', '', '', tracePct(t.cvcDays, t.patientDays, t.durCVC))}
      ${kpiCard('إجمالي حالات VAP', t.vap, 'حالة', '', trendBlock(t.vap,'vap'), '')}
      ${kpiCard('معدل VAP', fmt(t.vapRate), 'لكل 1000 يوم جهاز تنفس', '', '', traceLine(t.vap, t.ventDays, 1000, t.vapRate))}
      ${kpiCard('نسبة استخدام جهاز التنفس', fmt(t.durVent)+'%', 'DUR', '', '', tracePct(t.ventDays, t.patientDays, t.durVent))}
    </div>
  </div>`;

  html += `<div class="card section">
    <h2>ثانياً: المؤشرات غير المرتبطة بالأجهزة <span class="tag">Non-Device</span></h2>
    <div class="grid kpi">
      ${kpiCard('BSI غير مرتبطة بقسطرة مركزية', t.nonDeviceBSI, 'حالة', '', '', traceLine(t.nonDeviceBSI, t.patientDays, 1000, t.nonDeviceBSIRate))}
      ${kpiCard('UTI غير مرتبطة بقسطرة', t.nonCautiUTI, 'حالة', '', '', traceLine(t.nonCautiUTI, t.patientDays, 1000, t.nonCautiUTIRate))}
      ${kpiCard('HAP غير مرتبط بجهاز تنفس (NV-HAP)', t.nvHAP, 'حالة', '', '', traceLine(t.nvHAP, t.patientDays, 1000, t.nvHAPRate))}
      ${kpiCard('SSI (عدوى موقع الجراحة)', ssi.cases, 'حالة', '', '', traceLine(ssi.cases, ssi.operations, 100, ssi.rate))}
    </div>
    <div class="note">"غير المرتبطة بالجهاز" = إجمالي الحالات ناقص الحالات المرتبطة بالجهاز (مثال: BSI غير المرتبطة = إجمالي BSI − CLABSI). كل رقم هنا ماشي من سجل الحالات، ومفيش رقم مكتوب مرتين.</div>
  </div>`;

  const hw = abxHospitalWide();
  const accessStateClass = hw.accessRate===null ? '' : (hw.accessRate>=60 ? 'state-good' : 'state-alert');
  html += `<div class="card section">
    <h2>ثالثاً: متابعة استخدام المضادات الحيوية <span class="tag">المستشفى ككل</span></h2>
    <div class="grid kpi">
      ${kpiCard('إجمالي وصفات المضادات', hw.prescriptions, 'وصفة (كل الأقسام)')}
      ${kpiCard('وصفات فئة الإتاحة (Access)', hw.group1, 'وصفة')}
      ${kpiCard('نسبة استخدام فئة الإتاحة (Access)', fmt(hw.accessRate)+'%', 'الهدف الموصى به من WHO: 60% أو أكثر', accessStateClass, '', tracePct(hw.group1, hw.prescriptions, hw.accessRate))}
    </div>
  </div>`;

  html += `<div class="card section">
    <h2>رابعاً: تحديث بيانات الشهر السابق (لحساب الاتجاه) <span class="tag">اختياري</span></h2>
    <div class="row3">
      <div class="field"><label>حالات CAUTI — الشهر السابق</label><input type="number" min="0" id="prevCauti" value="${state.previous.cauti}"></div>
      <div class="field"><label>حالات CLABSI — الشهر السابق</label><input type="number" min="0" id="prevClabsi" value="${state.previous.clabsi}"></div>
      <div class="field"><label>حالات VAP — الشهر السابق</label><input type="number" min="0" id="prevVap" value="${state.previous.vap}"></div>
    </div>
    <button class="btn ghost small" id="btnSavePrev">حفظ قيم الشهر السابق</button>
  </div>`;

  html += `<div class="credit">
    <div>تطوير وإنشاء</div>
    <b>د. أحمد عبدالله سعيد</b>
    <div>أخصائي مكافحة العدوى وإدارة المستشفيات</div>
  </div>`;

  document.getElementById('view').innerHTML = html;
  document.getElementById('btnSavePrev').addEventListener('click', ()=>{
    state.previous.cauti = document.getElementById('prevCauti').value;
    state.previous.clabsi = document.getElementById('prevClabsi').value;
    state.previous.vap = document.getElementById('prevVap').value;
    queueSave(); showToast('تم حفظ قيم الشهر السابق'); renderAll();
  });
}

/* ============================================================
   VIEW: CENSUS (تجميع بيانات)
   ============================================================ */
let currentCensusDept = null;

function viewCensus(){
  const deps = state.departments || [];
  if(!deps.length){ document.getElementById('view').innerHTML = '<div class="card section"><h2>مفيش أقسام</h2><div class="note">أضف الأقسام من «بيانات المنشأة والتعريفات».</div></div>'; return; }
  if(!currentCensusDept || !deptById(currentCensusDept)) currentCensusDept = deps[0].id;
  const d = deptById(currentCensusDept);

  const tabs = deps.map(function(x){
    return `<button class="btn ${x.id===currentCensusDept?'':'ghost'} small" data-dept="${x.id}" style="margin-left:6px; margin-bottom:6px;">${x.name||'بدون اسم'}</button>`;
  }).join('');

  if(d.kind === 'weight'){ viewNicuCensus(d); return; }

  const c = (state.census||{})[d.id] || defaultCensusDays();
  const t = dailyTotals(d.id);
  const rows = (c.days||[]).map(function(x,i){
    return `<tr>
      <td>${x.day}</td>
      <td><input type="number" min="0" data-i="${i}" data-f="patients" value="${x.patients??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="uc" value="${x.uc??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="tempCVC" value="${x.tempCVC??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="permCVC" value="${x.permCVC??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="vent" value="${x.vent??''}"></td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    ${legacyBanner('dept')}
    <div class="card section">
      <h2>القسم</h2>
      <div style="margin-bottom:6px;">${tabs}</div>
      <div class="note">ده المصدر الوحيد لأيام الإقامة وأيام الأجهزة في كل الحسابات. املأه كل يوم، أو املأ آخر الشهر بالأرقام اليومية.</div>
    </div>
    <div class="card section">
      <h2>سجل أيام ${d.name||'القسم'} اليومي <span class="tag">31 يوم</span></h2>
      <div style="max-height:480px; overflow:auto; border:1px solid var(--border); border-radius:14px;">
      <table class="wide">
        <thead><tr>
          <th>اليوم</th><th>عدد المرضى</th><th>مرضى بقسطرة بولية</th>
          <th>قسطرة مركزية مؤقتة</th><th>قسطرة مركزية دائمة</th><th>مرضى على جهاز تنفس</th>
        </tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr style="font-weight:800; background:var(--teal-light);">
          <td>الإجمالي</td><td>${t.patients}</td><td>${t.uc}</td><td>${t.tempCVC}</td><td>${t.permCVC}</td><td>${t.vent}</td>
        </tr></tfoot>
      </table>
      </div>
      <div class="row2" style="margin-top:12px;">
        <div class="field"><label>أيام إقامة إجمالية مُدخلة يدوياً (تُستخدم فقط لو السجل اليومي فاضي)</label>
          <input type="number" min="0" id="pdOverride" value="${d.patientDaysOverride??''}"></div>
        <div class="field"><label>&nbsp;</label>
          <div class="note" style="margin:0;">لو عندك الشهر كله بأرقامه الإجمالية بس، اكتب أيام الإقامة هنا، وهيظهر تنبيه إن الرقم مش من السجل اليومي.</div></div>
      </div>
      <div class="row2" style="margin-top:8px;">
        <div class="field"><label>أيام القسطرة المركزية (شهري)</label>
          <input type="number" min="0" id="cvcOverride" value="${d.cvcDaysOverride??''}"></div>
        <div class="field"><label>أيام القسطرة البولية (شهري)</label>
          <input type="number" min="0" id="ucOverride" value="${d.ucDaysOverride??''}"></div>
        <div class="field"><label>أيام جهاز التنفس (شهري)</label>
          <input type="number" min="0" id="ventOverride" value="${d.ventDaysOverride??''}"></div>
      </div>
      <div class="note">الأرقام الشهرية دي بتُستخدم بس لو السجل اليومي للأجهزة فاضي. لو السجل اليومي فيه أرقام، هو اللي بيتحسب.</div>
    </div>`;

  document.getElementById('view').querySelectorAll('button[data-dept]').forEach(function(b){
    b.addEventListener('click', function(){ currentCensusDept = b.dataset.dept; viewCensus(); });
  });
  document.getElementById('view').querySelectorAll('input[data-i]').forEach(function(inp){
    inp.addEventListener('input', function(){
      const i = +inp.dataset.i, f = inp.dataset.f;
      state.census[d.id].days[i][f] = inp.value===''? null : inp.value;
      queueSave();
      const tt = dailyTotals(d.id);
      const totalsRow = document.querySelector('#view tfoot tr');
      totalsRow.children[1].textContent = tt.patients;
      totalsRow.children[2].textContent = tt.uc;
      totalsRow.children[3].textContent = tt.tempCVC;
      totalsRow.children[4].textContent = tt.permCVC;
      totalsRow.children[5].textContent = tt.vent;
    });
  });
  const ov = document.getElementById('pdOverride');
  if(ov) ov.addEventListener('change', function(){ d.patientDaysOverride = ov.value===''? null : ov.value; queueSave(); showToast('تم الحفظ'); });
  [['cvcOverride','cvcDaysOverride'],['ucOverride','ucDaysOverride'],['ventOverride','ventDaysOverride']].forEach(function(pair){
    var el = document.getElementById(pair[0]);
    if(!el) return;
    el.addEventListener('change', function(){ d[pair[1]] = el.value===''? null : el.value; queueSave(); showToast('تم الحفظ'); });
  });
}

/* ============================================================
   VIEW: NICU CENSUS (weight-stratified, matches the NICU form)
   ============================================================ */
let currentNicuWeight = 'w1';

function viewNicuCensus(dept){
  const d = dept || (state.departments||[]).find(function(x){ return x.kind==='weight'; });
  const deps = state.departments || [];
  const tabs = deps.map(function(x){
    return `<button class="btn ${d && x.id===d.id?'':'ghost'} small" data-dept="${x.id}" style="margin-left:6px; margin-bottom:6px;">${x.name||'بدون اسم'}</button>`;
  }).join('');
  const combined = nicuCensusTotals();
  const perWeight = WEIGHT_CATS.map(function(w){ return Object.assign({}, w, { t: nicuCensusTotalsByWeight(w.id) }); });
  const summaryRows = perWeight.map(function(w){
    return `<tr><td>${w.label}</td><td>${w.t.pts}</td><td>${w.t.uc}</td><td>${w.t.cl}</td><td>${w.t.mv}</td></tr>`;
  }).join('');
  const days = state.nicuCensus[currentNicuWeight];
  const rows = days.map(function(x,i){
    return `<tr>
      <td>${x.day}</td>
      <td><input type="number" min="0" data-i="${i}" data-f="pts" value="${x.pts??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="uc" value="${x.uc??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="cl" value="${x.cl??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="mv" value="${x.mv??''}"></td>
    </tr>`;
  }).join('');
  const wt = nicuCensusTotalsByWeight(currentNicuWeight);
  const tabsW = WEIGHT_CATS.map(function(w){
    return `<button class="btn ${w.id===currentNicuWeight?'':'ghost'} small" data-weight="${w.id}" style="margin-left:6px; margin-bottom:6px;">${w.label}</button>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="card section">
      <h2>القسم</h2>
      <div style="margin-bottom:6px;">${tabs}</div>
      <div class="note">الحضانة بتتجمع من فئات الوزن الخمسة، ومجموعها هو أيام الإقامة وأيام الأجهزة في كل الحسابات.</div>
    </div>
    <div class="grid kpi" style="margin-bottom:12px;">
      ${kpiCard('إجمالي أيام المرضى (كل الفئات)', combined.pts, 'يوم مريض')}
      ${kpiCard('إجمالي أيام القسطرة المركزية', combined.cl, 'يوم')}
      ${kpiCard('إجمالي أيام القسطرة البولية', combined.uc, 'يوم')}
      ${kpiCard('إجمالي أيام جهاز التنفس', combined.mv, 'يوم')}
    </div>
    <div class="card section">
      <h2>ملخص فئات الوزن <span class="tag">تلقائي</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>فئة الوزن</th><th>أيام مرضى</th><th>أيام قسطرة بولية</th><th>أيام قسطرة مركزية</th><th>أيام جهاز تنفس</th></tr></thead>
        <tbody id="nicuSummaryBody">${summaryRows}</tbody>
      </table>
      </div>
    </div>
    <div class="card section">
      <h2>📅 السجل اليومي حسب فئة الوزن</h2>
      <div style="margin-bottom:10px;">${tabsW}</div>
      <div style="max-height:440px; overflow:auto; border:1px solid var(--border); border-radius:14px;">
      <table>
        <thead><tr><th>اليوم</th><th>أيام مرضى</th><th>قسطرة بولية</th><th>قسطرة مركزية</th><th>جهاز تنفس</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr style="font-weight:800; background:var(--teal-light);">
          <td>الإجمالي</td><td>${wt.pts}</td><td>${wt.uc}</td><td>${wt.cl}</td><td>${wt.mv}</td>
        </tr></tfoot>
      </table>
      </div>
    </div>`;

  document.getElementById('view').querySelectorAll('button[data-dept]').forEach(function(b){
    b.addEventListener('click', function(){ currentCensusDept = b.dataset.dept; viewCensus(); });
  });
  document.getElementById('view').querySelectorAll('button[data-weight]').forEach(function(b){
    b.addEventListener('click', function(){ currentNicuWeight = b.dataset.weight; viewNicuCensus(d); });
  });
  document.getElementById('view').querySelectorAll('input').forEach(function(inp){
    inp.addEventListener('input', function(){
      const i = +inp.dataset.i, f = inp.dataset.f;
      state.nicuCensus[currentNicuWeight][i][f] = inp.value===''? null : inp.value;
      queueSave();
      const tt = nicuCensusTotalsByWeight(currentNicuWeight);
      const totalsRow = document.querySelector('#view tfoot tr');
      totalsRow.children[1].textContent = tt.pts;
      totalsRow.children[2].textContent = tt.uc;
      totalsRow.children[3].textContent = tt.cl;
      totalsRow.children[4].textContent = tt.mv;
      const rowIndex = WEIGHT_CATS.findIndex(function(w){ return w.id===currentNicuWeight; });
      const summaryRow = document.querySelectorAll('#nicuSummaryBody tr')[rowIndex];
      if(summaryRow){ summaryRow.children[1].textContent = tt.pts; summaryRow.children[2].textContent = tt.uc; summaryRow.children[3].textContent = tt.cl; summaryRow.children[4].textContent = tt.mv; }
    });
  });
}

/* ============================================================
   VIEW: DEVICE SHEETS (BSI & CLABSI / UTI & CAUTI / HAP & VAP)
   ============================================================ */
const DEVICE_CONFIG = {
  bsi: {
    title:'BSI & CLABSI', dayLabel:'أيام القسطرة المركزية', dayKey:'cvcDays',
    caseLabel:'حالات BSI (إجمالي)', caseKey:'bsi',
    devCaseLabel:'حالات CLABSI', devCaseKey:'clabsi',
    rateKey:'bsiRate', devRateKey:'clabsiRate', durKey:'durCVC',
    ndLabel:'BSI غير مرتبطة', ndKey:'nonDeviceBSI', ndRateKey:'nonDeviceBSIRate',
    alertKey:'alertCVC', unit:'يوم قسطرة مركزية'
  },
  uti: {
    title:'UTI & CAUTI', dayLabel:'أيام القسطرة البولية', dayKey:'ucDays',
    caseLabel:'حالات UTI (إجمالي)', caseKey:'uti',
    devCaseLabel:'حالات CAUTI', devCaseKey:'cauti',
    rateKey:'utiRate', devRateKey:'cautiRate', durKey:'durUC',
    ndLabel:'UTI غير مرتبطة', ndKey:'nonCautiUTI', ndRateKey:'nonCautiUTIRate',
    alertKey:'alertUC', unit:'يوم قسطرة بولية'
  },
  hap: {
    title:'HAP & VAP', dayLabel:'أيام جهاز التنفس', dayKey:'ventDays',
    caseLabel:'حالات HAP (إجمالي)', caseKey:'hap',
    devCaseLabel:'حالات VAP', devCaseKey:'vap',
    rateKey:'hapRate', devRateKey:'vapRate', durKey:'durVent',
    ndLabel:'NV-HAP (غير مرتبط بجهاز)', ndKey:'nvHAP', ndRateKey:'nvHAPRate',
    alertKey:'alertVent', unit:'يوم جهاز تنفس'
  }
};

function viewDevice(kind){
  const cfg = DEVICE_CONFIG[kind];
  const computed = (state.departments||[]).map(computeDept);
  const totals = computeTotals();

  const rows = computed.map(function(d){
    const alertBadge = d[cfg.alertKey] ? '<span class="badge review">⚠ تنبيه</span>' : '<span class="badge ok">✓ سليم</span>';
    const pdNote = (d.kind!=='weight' && !d.patientDaysFromDaily && d.patientDays>0) ? ' <span style="color:var(--amber); font-size:10.5px;">(يدوي)</span>' : '';
    return `<tr>
      <td><b>${d.name||'بدون اسم'}</b></td>
      <td>${d.patientDays}${pdNote}</td>
      <td>${d[cfg.caseKey]}</td>
      <td>${d[cfg.dayKey]}</td>
      <td>${d[cfg.devCaseKey]}</td>
      <td>${fmt(d[cfg.devRateKey])}</td>
      <td>${fmt(d[cfg.durKey])}%</td>
      <td>${d[cfg.ndKey]} <span style="color:var(--muted); font-size:11px;">(${fmt(d[cfg.ndRateKey])})</span></td>
      <td>${alertBadge}</td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="grid kpi" style="margin-bottom:12px;">
      ${kpiCard('إجمالي '+cfg.devCaseLabel, totals[cfg.devCaseKey], 'حالة')}
      ${kpiCard('معدل '+cfg.devCaseLabel, fmt(totals[cfg.devRateKey]), 'لكل 1000 '+cfg.unit, '', '', traceLine(totals[cfg.devCaseKey], totals[cfg.dayKey], 1000, totals[cfg.devRateKey]))}
      ${kpiCard('نسبة الاستخدام (DUR)', fmt(totals[cfg.durKey])+'%', 'أيام الجهاز ÷ أيام الإقامة', '', '', tracePct(totals[cfg.dayKey], totals.patientDays, totals[cfg.durKey]))}
      ${kpiCard(cfg.ndLabel, totals[cfg.ndKey], 'حالة', '', '', traceLine(totals[cfg.ndKey], totals.patientDays, 1000, totals[cfg.ndRateKey]))}
    </div>
    <div class="card section">
      <h2>${cfg.title} — بيانات الأقسام</h2>
      <div class="note">كل الأعداد هنا محسوبة من «بيانات الأقسام اليومية» و«سرد حالات العدوى». مفيش خانة تتكتب مرتين، وأي رقم تقدر ترجع لأصله من الشاشتين دول.</div>
      <div style="overflow:auto;">
      <table>
        <thead><tr>
          <th>القسم</th><th>أيام الإقامة</th><th>${cfg.caseLabel}</th><th>${cfg.dayLabel}</th>
          <th>${cfg.devCaseLabel}</th><th>معدل</th><th>DUR</th><th>${cfg.ndLabel}</th><th>الحالة</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      </div>
    </div>`;
}

/* ============================================================
   VIEW: SURGERY / SSI
   ============================================================ */
function viewSurgery(){
  const s = ssiRate();
  const cls = ssiByClass();
  const typeRows = OP_TYPES.map(function(t){
    const tt = surgeryTypeTotals(t.id);
    return `<tr>
      <td>${t.label}</td>
      <td><input type="number" min="0" data-ops="${t.id}" value="${tt.operationsOverride===null?'':tt.operationsOverride}" placeholder="${tt.operationsDaily}" style="max-width:90px;"></td>
      <td><input type="number" min="0" data-fu="${t.id}" value="${tt.followedUp===null?'':tt.followedUp}" placeholder="—" style="max-width:90px;"></td>
      <td><b>${tt.ssiCases}</b></td>
      <td>${tt.rateFollowed===null?'—':fmt(tt.rateFollowed)}</td>
      <td>${fmt(tt.ratePerformed)}</td>
    </tr>`;
  }).join('');

  const listRows = (state.ssiCases||[]).map(function(c){
    return `<tr>
      <td>${c.patientName||'—'}</td><td>${c.fileNumber||'—'}</td><td>${c.age||'—'}</td>
      <td>${c.admissionDate||'—'}</td><td>${c.surgeryDate||'—'}</td><td>${c.onsetDate||'—'}</td>
      <td>${c.opType||'—'}</td><td>${c.surgeon||'—'}</td><td>${c.classification||'—'}</td>
      <td>${c.organism||'—'}</td><td>${c.resistance||'—'}</td>
      <td style="max-width:150px; white-space:normal;">${c.notes||'—'}</td>
      <td><button class="btn danger small" data-delssi="${c.id}">حذف</button></td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    ${legacyBanner('ssi')}
    <div class="grid kpi" style="margin-bottom:12px;">
      ${kpiCard('إجمالي حالات SSI', s.cases, 'حالة (من سرد الحالات)')}
      ${kpiCard('عمليات تمت متابعتها', s.followedUp===null?'—':s.followedUp, 'مقام المعدل الرسمي')}
      ${kpiCard('معدل SSI', s.rate===null?'—':fmt(s.rate), 'لكل 100 عملية تمت متابعتها', '', '', s.rate===null?'<div class="trace">املا عدد العمليات التي تمت متابعتها في الجدول تحت</div>':traceLine(s.cases, s.followedUp, 100, s.rate))}
      ${kpiCard('عمليات مُجراة (للمقارنة)', s.operations, 'مش مقام المعدل', '', '', s.ratePerformed===null?'':'<div class="trace">لو قسمنا عليها: ' + fmt(s.ratePerformed) + ' /100</div>')}
    </div>

    <div class="card section">
      <h2>📋 السجل اليومي لعدد العمليات — كل الأنواع الخاضعة للترصد</h2>
      <div style="max-height:480px; overflow:auto; border:1px solid var(--border); border-radius:14px;">
      <table class="wide">
        <thead><tr><th>اليوم</th>${OP_TYPES.map(function(t){ return `<th>${t.label}</th>`; }).join('')}</tr></thead>
        <tbody>
          ${Array.from({length:31},function(_,i){
            return `<tr><td>${i+1}</td>` + OP_TYPES.map(function(t){
              return `<td><input type="number" min="0" data-day="${i}" data-type="${t.id}" value="${state.surgeryCensus[t.id].days[i]??''}"></td>`;
            }).join('') + `</tr>`;
          }).join('')}
        </tbody>
        <tfoot><tr style="font-weight:800; background:var(--teal-light);">
          <td>الإجمالي</td>
          ${OP_TYPES.map(function(t){ return `<td data-total="${t.id}">${surgeryTypeTotals(t.id).operations}</td>`; }).join('')}
        </tfoot>
      </table>
      </div>
    </div>

    <div class="card section">
      <h2>🔬 حالات SSI والمعدلات حسب نوع العملية</h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>نوع العملية</th><th>عمليات مُجراة</th><th>عمليات تمت متابعتها</th><th>حالات SSI</th><th>المعدل /100 متابَعة</th><th>لو قسمنا على المُجراة</th></tr></thead>
        <tbody>${typeRows}</tbody>
      </table>
      </div>
      <div class="note">عدد العمليات المُجراة بيتحسب من السجل اليومي. عدد حالات SSI بيتحسب من سرد الحالات تحت. خانة «تمت متابعتها» اختيارية، وبتستخدمها لو التقرير بيقسم على العمليات اللي تمت متابعتها زي مثال الدليل.</div>
      <div class="note">تصنيف حالات SSI: سطحي ${cls.superficial} · عميق ${cls.deep} · عضو/فراغ ${cls.organ}${cls.unspecified?(' · غير مصنّف '+cls.unspecified):''}</div>
    </div>

    <div class="card section">
      <h2>📇 سرد حالات SSI بالاسم</h2>
      <div style="overflow:auto; border:1px solid var(--border); border-radius:14px; margin-bottom:16px;">
      <table class="wide">
        <thead><tr>
          <th>اسم المريض</th><th>رقم الملف</th><th>السن</th><th>تاريخ الدخول</th><th>تاريخ العملية</th><th>تاريخ ظهور العدوى</th>
          <th>نوع العملية</th><th>الجراح</th><th>تصنيف SSI</th><th>الميكروب</th><th>المقاومة</th><th>ملاحظات</th><th></th>
        </tr></thead>
        <tbody>${listRows || '<tr><td colspan="13" style="color:var(--muted);">لا توجد حالات SSI مسجّلة بعد</td></tr>'}</tbody>
      </table>
      </div>

      <h2 style="font-size:14px;">➕ إضافة حالة SSI</h2>
      <div class="row3">
        <div class="field"><label>اسم المريض</label><input type="text" id="sPatient"></div>
        <div class="field"><label>رقم الملف</label><input type="text" id="sFile"></div>
        <div class="field"><label>السن</label><input type="number" min="0" id="sAge"></div>
        <div class="field"><label>تاريخ الدخول</label><input type="date" id="sAdmit"></div>
        <div class="field"><label>تاريخ العملية</label><input type="date" id="sDate"></div>
        <div class="field"><label>تاريخ ظهور العدوى</label><input type="date" id="sOnset"></div>
        <div class="field"><label>تاريخ سحب المزرعة</label><input type="date" id="sCulture"></div>
        <div class="field"><label>نوع العملية</label><select id="sOpType">${selectOptions(OP_TYPES.map(function(t){ return t.label; }), '')}</select></div>
        <div class="field"><label>تصنيف SSI</label><select id="sClass">${selectOptions(SSI_CLASS, '')}</select></div>
        <div class="field"><label>الطبيب الجراح</label><input type="text" id="sSurgeon"></div>
        <div class="field"><label>الجراح المساعد</label><input type="text" id="sAssistant"></div>
        <div class="field"><label>رقم غرفة العمليات</label><input type="text" id="sRoom"></div>
        <div class="field"><label>الميكروب</label><select id="sOrganism">${selectOptions(ORGANISMS, '')}</select></div>
        <div class="field"><label>نمط المقاومة</label><select id="sResist">${selectOptions(RESISTANCE, '')}</select></div>
        <div class="field"><label>المضاد الوقائي</label><input type="text" id="sProph"></div>
        <div class="field"><label>المضاد بعد العملية</label><input type="text" id="sPost"></div>
        <div class="field"><label>تاريخ الخروج</label><input type="date" id="sDischarge"></div>
        <div class="field"><label>الحالة عند الخروج</label><select id="sOutcome">${selectOptions(OUTCOMES, '')}</select></div>
      </div>
      <div class="row2">
        <div class="field"><label>الأعراض</label><textarea id="sSymptoms" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;"></textarea></div>
        <div class="field"><label>عوامل الخطورة (سكري، ضغط، مناعة ...)</label><textarea id="sRisk" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;"></textarea></div>
      </div>
      <div class="field"><label>ملاحظات</label><textarea id="sNotes" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;"></textarea></div>
      <label style="display:flex; align-items:center; gap:6px; font-size:13px; margin-bottom:12px; cursor:pointer;">
        <input type="checkbox" id="sLinkLab">
        سجّل نفس الميكروب/المقاومة كنتيجة مزرعة في الترصد المعملي أيضاً
      </label>
      <button class="btn" id="btnAddSsi">➕ إضافة الحالة</button>
    </div>`;

  document.getElementById('view').querySelectorAll('button[data-delssi]').forEach(function(btn){
    btn.addEventListener('click', function(){
      if(!confirm('هل تريد حذف هذه الحالة؟')) return;
      const c = state.ssiCases.find(function(x){ return x.id===btn.dataset.delssi; });
      if(c && c.linkedLabCaseId){ state.labCases = state.labCases.filter(function(l){ return l.id!==c.linkedLabCaseId; }); }
      state.ssiCases = state.ssiCases.filter(function(x){ return x.id!==btn.dataset.delssi; });
      queueSave(); viewSurgery();
    });
  });
  document.getElementById('btnAddSsi').addEventListener('click', function(){
    const c = emptySsiCase();
    c.hospital = state.facility.name || '';
    c.patientName = document.getElementById('sPatient').value;
    c.fileNumber = document.getElementById('sFile').value;
    c.age = document.getElementById('sAge').value;
    c.admissionDate = document.getElementById('sAdmit').value;
    c.surgeryDate = document.getElementById('sDate').value;
    c.onsetDate = document.getElementById('sOnset').value;
    c.cultureDate = document.getElementById('sCulture').value;
    c.opType = document.getElementById('sOpType').value;
    c.classification = document.getElementById('sClass').value;
    c.surgeon = document.getElementById('sSurgeon').value;
    c.surgeonAssistant = document.getElementById('sAssistant').value;
    c.orRoom = document.getElementById('sRoom').value;
    c.organism = document.getElementById('sOrganism').value;
    c.resistance = document.getElementById('sResist').value;
    c.prophylaxis = document.getElementById('sProph').value;
    c.postopAbx = document.getElementById('sPost').value;
    c.dischargeDate = document.getElementById('sDischarge').value;
    c.outcome = document.getElementById('sOutcome').value;
    c.symptoms = document.getElementById('sSymptoms').value;
    c.riskFactors = document.getElementById('sRisk').value;
    c.notes = document.getElementById('sNotes').value;
    if(!c.patientName){ showToast('من فضلك أدخل اسم المريض على الأقل'); return; }
    if(!c.opType){ showToast('من فضلك اختار نوع العملية'); return; }
    c.createdBy = currentUser && currentUser.email ? currentUser.email : 'غير معروف';
    c.createdAt = new Date().toISOString();

    if(document.getElementById('sLinkLab').checked){
      const lc = emptyLabCase();
      lc.hospital = c.hospital; lc.patientName = c.patientName; lc.medicalRecord = c.fileNumber;
      lc.patientAge = c.age; lc.admissionDate = c.admissionDate; lc.dischargeDate = c.dischargeDate;
      lc.dept = 'العمليات الجراحية'; lc.cultureDate = c.cultureDate || c.surgeryDate;
      lc.genus = c.organism; lc.resistance = c.resistance; lc.mechanisms = c.mechanisms || [];
      lc.linkedSsiCaseId = c.id; lc.createdBy = c.createdBy; lc.createdAt = c.createdAt;
      c.linkedLabCaseId = lc.id;
      state.labCases.push(lc);
    }
    state.ssiCases.push(c);
    queueSave(); showToast('تمت إضافة الحالة'); viewSurgery();
  });

  document.getElementById('view').querySelectorAll('input[data-day]').forEach(function(inp){
    inp.addEventListener('input', function(){
      const i = +inp.dataset.day, tid = inp.dataset.type;
      state.surgeryCensus[tid].days[i] = inp.value===''? null : inp.value;
      queueSave();
      document.querySelector('[data-total="'+tid+'"]').textContent = surgeryTypeTotals(tid).operations;
    });
  });
  document.getElementById('view').querySelectorAll('input[data-fu]').forEach(function(inp){
    inp.addEventListener('change', function(){
      state.surgeryCensus[inp.dataset.fu].followedUp = inp.value===''? null : inp.value;
      queueSave(); viewSurgery();
    });
  });
  document.getElementById('view').querySelectorAll('input[data-ops]').forEach(function(inp){
    inp.addEventListener('change', function(){
      state.surgeryCensus[inp.dataset.ops].opsOverride = inp.value===''? null : inp.value;
      queueSave(); viewSurgery();
    });
  });
}

/* ============================================================
   VIEW: CASE LOG (line-listing — patient-level infection cases)
   ============================================================ */

function selectOptions(list, current){
  return `<option value="">—</option>` + list.map(v=>`<option value="${v}" ${v===current?'selected':''}>${v}</option>`).join('');
}

let currentCaseDept = null;
let editingCaseId = null;

/* ============================================================
   البيان (Line listing) — طباعة A4 وتصدير Excel مستقل
   نفس أعمدة نموذج سرد الحالات، ومصدره نفس السجلات (مفيش حساب تاني).
   ============================================================ */
let listingDeptFilter = 'all';

function listingCols(){
  return [
    {k:'patientName',    h:'اسم المريض'},
    {k:'medicalRecord',  h:'الرقم الطبي'},
    {k:'patientAge',     h:'السن'},
    {k:'gender',         h:'الجنس'},
    {k:'deptName',       h:'القسم'},
    {k:'admissionDate',  h:'تاريخ الدخول'},
    {k:'dischargeDate',  h:'تاريخ الخروج'},
    {k:'diagnosis',      h:'التشخيص عند الدخول'},
    {k:'devices',        h:'الأجهزة الاختراقية'},
    {k:'deviceInsertDate', h:'تاريخ تركيب الجهاز'},
    {k:'onsetDate',      h:'تاريخ ظهور العدوى'},
    {k:'calDay',         h:'اليوم التقويمي'},
    {k:'haiClass',       h:'التصنيف'},
    {k:'infectionType',  h:'نوع العدوى'},
    {k:'organism',       h:'الميكروب'},
    {k:'resistance',     h:'المقاومة'},
    {k:'mechanisms',     h:'آلية المقاومة'},
    {k:'sampleType',     h:'نوع العينة'},
    {k:'cultureDate',    h:'تاريخ سحب المزرعة'},
    {k:'cultureResultDate', h:'تاريخ النتيجة'},
    {k:'isolationDate',  h:'تاريخ العزل'},
    {k:'outcome',        h:'الحالة عند الخروج'},
    {k:'notes',          h:'ملاحظات'}
  ];
}

function listingRowFor(c){
  const day = calendarDay(c.admissionDate, c.onsetDate);
  const cl = classifyHAI(day, 3);
  const dev = (c.devicesList && c.devicesList.length) ? c.devicesList.join('، ') : (c.device||'');
  return {
    patientName: c.patientName || '',
    medicalRecord: c.medicalRecord || '',
    patientAge: c.patientAge || '',
    gender: c.gender || '',
    deptName: (deptById(c.dept)||{}).name || '',
    admissionDate: c.admissionDate || '',
    dischargeDate: c.dischargeDate || '',
    diagnosis: c.diagnosis || '',
    devices: dev,
    deviceInsertDate: c.deviceInsertDate || '',
    onsetDate: c.onsetDate || '',
    calDay: (day===null ? '' : day),
    haiClass: cl.text || '',
    infectionType: c.infectionType || '',
    organism: c.organism || '',
    resistance: c.resistance || '',
    mechanisms: (c.mechanisms||[]).join('، '),
    sampleType: c.sampleType || '',
    cultureDate: c.cultureDate || '',
    cultureResultDate: c.cultureResultDate || '',
    isolationDate: c.isolationDate || '',
    outcome: c.outcome || '',
    notes: c.notes || ''
  };
}

/* سجلات البيان: نفس مصفوفة الحالات الرسمية — الديمو مش بيدخل هنا أبدًا */
function caseListingRows(deptFilter){
  const f = deptFilter || 'all';
  return (state.infectionCases||[])
    .filter(function(c){ return f==='all' || c.dept===f; })
    .map(listingRowFor);
}

function listingTitleParts(deptFilter){
  const f = deptFilter || 'all';
  const dep = f==='all' ? 'كل الأقسام' : ((deptById(f)||{}).name || f);
  return {
    facility: (state.facility && state.facility.name) || '',
    directorate: (state.facility && state.facility.directorate) || '',
    governorate: (state.facility && state.facility.governorate) || '',
    period: (state.facility && state.facility.period) || '',
    dept: dep
  };
}

function buildCaseListingHTML(opts){
  const o = opts || {};
  const rows = o.rows || [];
  const t = listingTitleParts(o.dept);
  const cols = listingCols();
  const perPage = o.perPage || 14;
  const pages = [];
  for(let i=0;i<rows.length;i+=perPage) pages.push(rows.slice(i, i+perPage));
  if(!pages.length) pages.push([]);
  const sim = !!o.sim;
  const stamp = new Date().toLocaleString('ar-EG', {hour:'2-digit',minute:'2-digit', day:'2-digit', month:'2-digit', year:'numeric'});

  const head = `
    <div class="mh">
      <div class="mh-l1">جمهورية مصر العربية — وزارة الصحة والسكان</div>
      <div class="mh-l2">الإدارة العامة لمكافحة العدوى</div>
      <div class="mh-l3">${t.directorate || '—'}</div>
      <div class="mh-l4">${t.facility || '—'}</div>
    </div>
    <div class="doc-title">بيان حالات العدوى المكتسبة من الرعاية الصحية (Line listing)</div>
    <div class="doc-meta">
      <span>الفترة: <b>${t.period || '—'}</b></span>
      <span>القسم: <b>${t.dept}</b></span>
      <span>عدد الحالات: <b>${rows.length}</b></span>
      <span>تاريخ الطباعة: <b>${stamp}</b></span>
    </div>
    ${sim ? '<div class="sim">محاكاة — بيانات غير حقيقية</div>' : ''}`;

  const tableHead = '<thead><tr>' + cols.map(function(c){ return '<th>'+c.h+'</th>'; }).join('') + '</tr></thead>';

  const body = pages.map(function(chunk, idx){
    const trs = chunk.map(function(r){
      return '<tr>' + cols.map(function(c){ return '<td>'+ (r[c.k] === '' || r[c.k] === null || r[c.k] === undefined ? '—' : String(r[c.k])) +'</td>'; }).join('') + '</tr>';
    }).join('');
    return `
    <div class="page">
      ${head}
      <table>${tableHead}<tbody>${trs || '<tr><td colspan="'+cols.length+'" class="empty">لا توجد حالات في هذا النطاق</td></tr>'}</tbody></table>
      <div class="pfoot">
        <span>${t.facility || ''} — ${t.period || ''}</span>
        <span>صفحة ${idx+1} من ${pages.length}</span>
      </div>
      ${sim ? '<div class="sim sim-foot">محاكاة — بيانات غير حقيقية</div>' : ''}
    </div>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>بيان حالات العدوى — ${t.facility || ''} — ${t.period || ''}</title>
<style>
  @page { size: A4 landscape; margin: 8mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Segoe UI", Tahoma, Arial, sans-serif; margin:0; color:#1b1b1b; }
  .page { page-break-after: always; padding: 0; display:flex; flex-direction:column; min-height:188mm; }
  .page:last-child { page-break-after: auto; }
  .mh { text-align:center; border-bottom:2px solid #1F4E5F; padding-bottom:4px; margin-bottom:6px; }
  .mh-l1 { font-size:11px; font-weight:700; }
  .mh-l2 { font-size:10px; }
  .mh-l3 { font-size:10px; }
  .mh-l4 { font-size:12px; font-weight:800; color:#1F4E5F; }
  .doc-title { text-align:center; font-size:12px; font-weight:800; margin:4px 0; }
  .doc-meta { display:flex; justify-content:space-between; font-size:9px; margin-bottom:4px; }
  table { width:100%; border-collapse:collapse; font-size:7.5px; }
  th, td { border:1px solid #999; padding:2px 3px; text-align:right; vertical-align:top; }
  th { background:#e8eef0; font-size:7.5px; }
  td.empty { text-align:center; padding:10px; color:#777; }
  .pfoot { display:flex; justify-content:space-between; font-size:8px; margin-top:auto; padding-top:3px; border-top:1px solid #ccc; }
  .sim { text-align:center; font-size:13px; font-weight:800; color:#b3261e; border:2px dashed #b3261e; padding:4px; margin:4px 0; }
  .sim-foot { font-size:9px; margin-top:4px; }
  @media screen { body { background:#f2f2f2; } .page { background:#fff; width:297mm; min-height:200mm; margin:8mm auto; padding:8mm; box-shadow:0 0 6px rgba(0,0,0,.2); } }
</style></head><body>${body}</body></html>`;
}

function printCaseListing(opts){
  const o = opts || {};
  const dept = o.dept || listingDeptFilter || 'all';
  const rows = o.rows || caseListingRows(dept);
  const html = buildCaseListingHTML({ rows: rows, dept: dept, sim: !!o.sim, perPage: 14 });
  const w = window.open('', '_blank');
  if(!w){ showToast('المتصفح منع فتح نافذة الطباعة — اسمح بالنوافذ المنبثقة'); return; }
  w.document.open(); w.document.write(html); w.document.close();
  w.focus();
  setTimeout(function(){ try{ w.print(); }catch(e){ /* المستخدم يقدر يطبع من النافذة */ } }, 500);
}

function exportCaseListing(opts){
  const o = opts || {};
  const dept = o.dept || listingDeptFilter || 'all';
  const rows = o.rows || caseListingRows(dept);
  const cols = listingCols();
  const t = listingTitleParts(dept);
  const aoa = (o.sim ? [['محاكاة — بيانات غير حقيقية (مش بيانات المنشأة)']] : []).concat([cols.map(function(c){ return c.h; })]).concat(rows.map(function(r){
    return cols.map(function(c){ return (r[c.k] === undefined || r[c.k] === null) ? '' : r[c.k]; });
  }));
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!cols'] = cols.map(function(c){ return { wch: Math.max(10, c.h.length + 2) }; });
  XLSX.utils.book_append_sheet(wb, ws, o.sim ? 'البيان (محاكاة)' : 'البيان');
  const name = 'بيان_حالات_العدوى_' + ((t.facility||'المنشأة').replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_')) + '_' + (t.period||'').replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_') + '.xlsx';
  XLSX.writeFile(wb, name);
  showToast('تم تنزيل البيان');
}

function viewCaseLog(){
  const deps = state.departments || [];
  if(!deps.length){ document.getElementById('view').innerHTML = '<div class="card section"><h2>مفيش أقسام</h2><div class="note">أضف الأقسام من «بيانات المنشأة والتعريفات».</div></div>'; return; }
  if(!currentCaseDept || !deptById(currentCaseDept)) currentCaseDept = deps[0].id;
  const d = deptById(currentCaseDept);
  const isNicu = d.kind === 'weight';
  const deptCases = (state.infectionCases||[]).filter(function(c){ return c.dept===currentCaseDept; });
  const editingCase = editingCaseId ? state.infectionCases.find(function(c){ return c.id===editingCaseId; }) : null;
  const e = editingCase || {};
  const ncOrgCustom = !!(e.organism && ORGANISMS.indexOf(e.organism) === -1);

  const tabs = deps.map(function(x){
    return `<button class="btn ${x.id===currentCaseDept?'':'ghost'} small" data-dept="${x.id}" style="margin-left:6px; margin-bottom:6px;">${x.name||'بدون اسم'}</button>`;
  }).join('');

  const rows = deptCases.map(function(c){
    const day = calendarDay(c.admissionDate, c.onsetDate);
    const cl = classifyHAI(day, 3);
    return `<tr>
      <td>${c.source==='import' ? '<span class="tag" title="من ملف: '+(c.sourceFile||'')+'">مستورد</span> ' : ''}${c.patientName||'—'}</td>
      <td>${c.medicalRecord||'—'}</td>
      <td>${c.admissionDate||'—'}</td>
      <td>${c.onsetDate||'—'}</td>
      <td>${day===null?'<span style="color:var(--alert);font-weight:700;">⚠ مش مقروء</span>':day}</td>
      <td style="${cl.qualifies===true?'color:var(--good);font-weight:700;':cl.qualifies===false?'color:var(--alert);font-weight:700;':''}">${cl.text}</td>
      <td>${c.infectionType||'—'}</td>
      <td>${c.organism||'—'}</td>
      <td>${c.resistance||'—'}</td>
      <td>${c.outcome||'—'}</td>
      <td>
        <button class="btn ghost small" data-edit="${c.id}">تعديل</button>
        <button class="btn danger small" data-del="${c.id}">حذف</button>
      </td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="card section">
      <h2>القسم</h2>
      <div style="margin-bottom:6px;">${tabs}</div>
      <div class="row2" style="margin-top:8px; align-items:end;">
        <div class="field"><label>نطاق البيان (للطباعة والتصدير)</label>
          <select id="lstDept">
            <option value="all" ${listingDeptFilter==='all'?'selected':''}>كل الأقسام</option>
            ${deps.map(function(x){ return `<option value="${x.id}" ${listingDeptFilter===x.id?'selected':''}>${x.name||'بدون اسم'}</option>`; }).join('')}
          </select>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" id="btnPrintListing">🖨️ طباعة البيان</button>
          <button class="btn ghost" id="btnExportListing">⬇️ البيان Excel</button>
        </div>
      </div>
      <div class="note">سرد حالات العدوى بالاسم. الأعداد في شاشات BSI/UTI/HAP بتتحسب من هنا: يوم الدخول = يوم 1، والعدوى تُحتسب مكتسبة من المستشفى من اليوم الثالث فأكثر.</div>
    </div>
    <div class="card section">
      <h2>📇 ${d.name||'القسم'} — الحالات المسجّلة <span class="tag">${deptCases.length}</span></h2>
      <div style="overflow:auto; border:1px solid var(--border); border-radius:14px; margin-bottom:16px;">
      <table class="wide">
        <thead><tr><th>اسم المريض</th><th>الرقم الطبي</th><th>تاريخ الدخول</th><th>تاريخ ظهور العدوى</th><th>اليوم التقويمي</th><th>التصنيف</th><th>نوع العدوى</th><th>الميكروب</th><th>المقاومة</th><th>الحالة عند الخروج</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="11" style="color:var(--muted);">لا توجد حالات مسجّلة بعد في '+(d.name||'القسم')+'</td></tr>'}</tbody>
      </table>
      </div>

      <h2 style="font-size:14px;">${editingCase? '✏️ تعديل الحالة' : '➕ إضافة حالة جديدة'}</h2>
      <div class="row3">
        <div class="field"><label>اسم المريض</label><input type="text" id="ncPatient" value="${e.patientName||''}"></div>
        <div class="field"><label>الرقم الطبي</label><input type="text" id="ncRecord" value="${e.medicalRecord||''}"></div>
        <div class="field"><label>السن</label><input type="number" min="0" id="ncAge" value="${e.patientAge||''}"></div>
        <div class="field"><label>الجنس</label><select id="ncGender">${selectOptions(['ذكر','انثى'], e.gender)}</select></div>
        <div class="field"><label>تاريخ الدخول</label><input type="date" id="ncAdmit" value="${e.admissionDate||''}"></div>
        <div class="field"><label>تاريخ الخروج</label><input type="date" id="ncDischarge" value="${e.dischargeDate||''}"></div>
        <div class="field"><label>التشخيص عند الدخول</label><input type="text" id="ncDiagnosis" value="${e.diagnosis||''}"></div>
        ${isNicu ? `<div class="field"><label>تاريخ الولادة</label><input type="date" id="ncBirth" value="${e.birthDate||''}"></div>
        <div class="field"><label>مكان الولادة</label><input type="text" id="ncBirthPlace" value="${e.birthPlace||''}"></div>
        <div class="field"><label>الوزن عند الولادة (جم)</label><input type="number" min="0" id="ncBirthWeight" value="${e.birthWeight||''}"></div>` : ''}
        <div class="field"><label>الأجهزة الاختراقية</label><div class="chip-row" id="ncDevices">${deviceChips(e.devicesList||[])}</div></div>
        <div class="field"><label>تاريخ تركيب الجهاز</label><input type="date" id="ncDeviceDate" value="${e.deviceInsertDate||''}"></div>
        <div class="field"><label>نوع العدوى</label><select id="ncType">${selectOptions(INFECTION_TYPES, e.infectionType)}</select></div>
        <div class="field"><label>تاريخ ظهور العدوى</label><input type="date" id="ncOnset" value="${e.onsetDate||''}"></div>
        ${isNicu ? `<div class="field"><label>تصنيف العدوى</label><select id="ncHaiClass">${selectOptions(HAI_CLASS, e.haiClass)}</select></div>` : ''}
        <div class="field"><label>تاريخ سحب المزرعة</label><input type="date" id="ncCulture" value="${e.cultureDate||''}"></div>
        <div class="field"><label>تاريخ ظهور نتيجة المزرعة</label><input type="date" id="ncCultureRes" value="${e.cultureResultDate||''}"></div>
        <div class="field"><label>الميكروب</label>
          <select id="ncOrganism">${selectOptions(ORGANISMS, ncOrgCustom ? 'أخرى' : e.organism)}</select>
          <input type="text" id="ncOrganismOther" placeholder="اكتب اسم الميكروب" value="${ncOrgCustom ? e.organism : ''}" style="margin-top:6px; ${ncOrgCustom||e.organism==='أخرى'?'':'display:none;'}">
        </div>
        <div class="field"><label>نمط المقاومة</label><select id="ncResist">${selectOptions(RESISTANCE, e.resistance)}</select></div>
        <div class="field"><label>آلية المقاومة</label><div class="chip-row" id="ncMech">${mechanismChips(e.mechanisms||[])}</div></div>
        <div class="field"><label>نوع العينة</label><select id="ncSample">${selectOptions(SAMPLE_TYPES, e.sampleType)}</select></div>
        <div class="field"><label>تاريخ تطبيق احتياطات العزل</label><input type="date" id="ncIsolation" value="${e.isolationDate||''}"></div>
        <div class="field"><label>تاريخ الأشعة</label><input type="date" id="ncXrayDate" value="${e.xrayDate||''}"></div>
        ${isNicu ? `<div class="field"><label>المضاد الحيوي</label><input type="text" id="ncAntibiotic" value="${e.antibiotic||''}"></div>` : ''}
        <div class="field"><label>الحالة عند الخروج</label><select id="ncOutcome">${selectOptions(OUTCOMES, e.outcome)}</select></div>
      </div>
      <div class="row2">
        <div class="field"><label>الأعراض</label><textarea id="ncSymptoms" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.symptoms||''}</textarea></div>
        <div class="field"><label>نتائج التحاليل</label><textarea id="ncLabs" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.labResults||''}</textarea></div>
      </div>
      <div class="row2">
        <div class="field"><label>نتيجة الأشعة</label><textarea id="ncXray" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.xrayResult||''}</textarea></div>
        <div class="field"><label>ملاحظات</label><textarea id="ncNotes" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.notes||''}</textarea></div>
      </div>
      <label style="display:flex; align-items:center; gap:6px; font-size:13px; margin-bottom:12px; cursor:pointer;">
        <input type="checkbox" id="ncLinkLab" ${e.linkedLabCaseId?'checked':''}>
        سجّل نفس الميكروب/المقاومة كنتيجة مزرعة في الترصد المعملي أيضاً
      </label>
      <button class="btn" id="btnAddCase">${editingCase? '💾 حفظ التعديل' : '➕ إضافة الحالة'}</button>
      ${editingCase? '<button class="btn ghost" id="btnCancelEdit">إلغاء</button>' : ''}
    </div>`;

  document.getElementById('view').querySelectorAll('button[data-dept]').forEach(function(b){
    b.addEventListener('click', function(){ currentCaseDept = b.dataset.dept; editingCaseId = null; viewCaseLog(); });
  });
  var lstSel = document.getElementById('lstDept');
  if(lstSel) lstSel.addEventListener('change', function(){ listingDeptFilter = lstSel.value; });
  var bpl = document.getElementById('btnPrintListing');
  if(bpl) bpl.addEventListener('click', function(){ printCaseListing({ dept: listingDeptFilter }); });
  var bel = document.getElementById('btnExportListing');
  if(bel) bel.addEventListener('click', function(){ exportCaseListing({ dept: listingDeptFilter }); });
  document.getElementById('view').querySelectorAll('button[data-edit]').forEach(function(b){
    b.addEventListener('click', function(){ editingCaseId = b.dataset.edit; viewCaseLog(); });
  });
  document.getElementById('view').querySelectorAll('button[data-del]').forEach(function(b){
    b.addEventListener('click', function(){
      if(!confirm('هل تريد حذف هذه الحالة؟')) return;
      var c = state.infectionCases.find(function(x){ return x.id===b.dataset.del; });
      if(c && c.linkedLabCaseId){ state.labCases = state.labCases.filter(function(l){ return l.id!==c.linkedLabCaseId; }); }
      state.infectionCases = state.infectionCases.filter(function(x){ return x.id!==b.dataset.del; });
      if(editingCaseId===b.dataset.del) editingCaseId=null;
      queueSave(); viewCaseLog();
    });
  });
  document.getElementById('view').querySelectorAll('[data-mech],[data-dev]').forEach(function(b){
    b.addEventListener('click', function(){ b.classList.toggle('on'); });
  });
  var cancelBtn = document.getElementById('btnCancelEdit');
  if(cancelBtn) cancelBtn.addEventListener('click', function(){ editingCaseId=null; viewCaseLog(); });
  var orgSel = document.getElementById('ncOrganism');
  orgSel.addEventListener('change', function(){
    document.getElementById('ncOrganismOther').style.display = (orgSel.value==='أخرى') ? '' : 'none';
  });

  document.getElementById('btnAddCase').addEventListener('click', function(){
    var target = editingCase || emptyInfectionCase(currentCaseDept);
    var g = function(id){ var el=document.getElementById(id); return el? el.value : ''; };
    target.hospital = state.facility.name || '';
    target.patientName = g('ncPatient');
    target.medicalRecord = g('ncRecord');
    target.patientAge = g('ncAge');
    target.gender = g('ncGender');
    target.admissionDate = g('ncAdmit');
    target.dischargeDate = g('ncDischarge');
    target.diagnosis = g('ncDiagnosis');
    target.symptoms = g('ncSymptoms');
    target.labResults = g('ncLabs');
    target.xrayResult = g('ncXray');
    target.xrayDate = g('ncXrayDate');
    target.devicesList = readChips('dev');
    target.device = target.devicesList.map(function(k){ var dd=DEVICE_KEYS.find(function(x){return x.id===k;}); return dd?dd.label:k; }).join(' / ');
    target.deviceInsertDate = g('ncDeviceDate');
    target.infectionType = g('ncType');
    target.onsetDate = g('ncOnset');
    target.cultureDate = g('ncCulture');
    target.cultureResultDate = g('ncCultureRes');
    target.isolationDate = g('ncIsolation');
    var os = g('ncOrganism'), oo = (g('ncOrganismOther')||'').trim();
    target.organism = (os==='أخرى' && oo) ? oo : os;
    target.resistance = g('ncResist');
    target.mechanisms = readChips('mech');
    target.sampleType = g('ncSample');
    target.outcome = g('ncOutcome');
    target.notes = g('ncNotes');
    if(isNicu){
      target.birthDate = g('ncBirth');
      target.birthPlace = g('ncBirthPlace');
      target.birthWeight = g('ncBirthWeight');
      target.haiClass = g('ncHaiClass');
      target.antibiotic = g('ncAntibiotic');
    }
    if(!target.patientName){ showToast('من فضلك أدخل اسم المريض على الأقل'); return; }
    if(!target.onsetDate){ showToast('من فضلك أدخل تاريخ ظهور العدوى'); return; }

    var wantLink = document.getElementById('ncLinkLab').checked;
    if(wantLink){
      var labCase = target.linkedLabCaseId ? state.labCases.find(function(l){ return l.id===target.linkedLabCaseId; }) : null;
      if(!labCase){
        labCase = emptyLabCase(); target.linkedLabCaseId = labCase.id; labCase.linkedInfectionCaseId = target.id; state.labCases.push(labCase);
      }
      labCase.hospital = target.hospital; labCase.patientName = target.patientName; labCase.medicalRecord = target.medicalRecord;
      labCase.patientAge = target.patientAge; labCase.gender = target.gender; labCase.dept = d.name;
      labCase.admissionDate = target.admissionDate; labCase.dischargeDate = target.dischargeDate;
      labCase.diagnosis = target.diagnosis; labCase.symptoms = target.symptoms; labCase.deviceInsertDate = target.deviceInsertDate;
      labCase.cultureDate = target.cultureDate || target.onsetDate;
      labCase.resistance = target.resistance; labCase.mechanisms = target.mechanisms.slice();
      labCase.sampleType = target.sampleType; labCase.genus = target.organism;
      labCase.outcome = target.outcome;
      labCase.createdBy = target.createdBy || (currentUser && currentUser.email ? currentUser.email : 'غير معروف');
      labCase.createdAt = labCase.createdAt || new Date().toISOString();
    } else if(target.linkedLabCaseId){
      state.labCases = state.labCases.filter(function(l){ return l.id!==target.linkedLabCaseId; });
      target.linkedLabCaseId = null;
    }

    if(!editingCase){
      target.createdBy = currentUser && currentUser.email ? currentUser.email : 'غير معروف';
      target.createdAt = new Date().toISOString();
      state.infectionCases.push(target);
    }
    queueSave(); showToast(editingCase? 'تم حفظ التعديل' : 'تمت إضافة الحالة');
    editingCaseId = null; viewCaseLog();
  });
}

/* ============================================================
   VIEW: ANTIBIOTIC STEWARDSHIP MONITORING (by department)
   ============================================================ */
let currentAbxDept = 'nicu';

function viewAbx(){
  const deps = state.departments || [];
  if(!deps.length){ document.getElementById('view').innerHTML = '<div class="card section"><h2>مفيش أقسام</h2></div>'; return; }
  if(!currentAbxDept || !deptById(currentAbxDept)) currentAbxDept = deps[0].id;
  const allTotals = deps.map(d=>({id:d.id, label:d.name, t: abxTotals(d.id)}));
  const summaryRows = allTotals.map(d=>`
    <tr>
      <td>${d.label}</td><td>${d.t.patients}</td><td>${d.t.prescriptions}</td>
      <td>${d.t.group1}</td><td>${d.t.group2}</td><td>${d.t.group3}</td>
    </tr>`).join('');

  const tabs = deps.map(function(d){
    return `<button class="btn ${d.id===currentAbxDept?'':'ghost'} small" data-dept="${d.id}" style="margin-left:6px; margin-bottom:6px;">${d.name}</button>`;
  }).join('');

  const days = state.abxCensus[currentAbxDept];
  const rows = days.map((d,i)=>`
    <tr>
      <td>${d.day}</td>
      <td><input type="number" min="0" data-i="${i}" data-f="patients" value="${d.patients??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="prescriptions" value="${d.prescriptions??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="group1" value="${d.group1??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="group2" value="${d.group2??''}"></td>
      <td><input type="number" min="0" data-i="${i}" data-f="group3" value="${d.group3??''}"></td>
    </tr>`).join('');
  const t = abxTotals(currentAbxDept);
  const hw = abxHospitalWide();
  const accessStateClass = hw.accessRate===null ? '' : (hw.accessRate>=60 ? 'state-good' : 'state-alert');

  document.getElementById('view').innerHTML = `
    <div class="grid kpi" style="margin-bottom:18px;">
      ${kpiCard('إجمالي وصفات المضادات (المستشفى ككل)', hw.prescriptions, 'وصفة').replace('<div class="value">', `<div class="value" id="kpiAbxTotal">`)}
      ${kpiCard('وصفات فئة الإتاحة (Access)', hw.group1, 'وصفة').replace('<div class="value">', `<div class="value" id="kpiAbxAccess">`)}
      <div class="card kpi-card ${accessStateClass}" id="kpiAbxRateCard">
        <div class="label">نسبة استخدام فئة الإتاحة (Access) للمستشفى ككل</div>
        <div class="value" id="kpiAbxRate">${fmt(hw.accessRate)}%</div>
        <div class="unit">الهدف الموصى به من WHO: 60% أو أكثر</div>
      </div>
    </div>

    <div class="card section">
      <h2>ملخص الأقسام <span class="tag">تلقائي</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>القسم</th><th>إجمالي المرضى</th><th>إجمالي الوصفات</th><th>فئة الإتاحة (Access)</th><th>فئة الحرص (Watch)</th><th>فئة التقييد (Reserve)</th></tr></thead>
        <tbody id="abxSummaryBody">${summaryRows}</tbody>
      </table>
      </div>
      <div class="note">التصنيف حسب معايير منظمة الصحة العالمية (WHO AWaRe): فئة الإتاحة (Access) — خط أول آمن وموصى به، فئة الحرص (Watch) — احتمال مقاومة أعلى، فئة التقييد (Reserve) — يُستخدم للحالات المقاومة فقط.</div>
    </div>

    <div class="card section">
      <h2>💊 السجل اليومي حسب القسم <span class="tag">31 يوم</span></h2>
      <div style="margin-bottom:10px;">${tabs}</div>
      <div style="max-height:460px; overflow:auto; border:1px solid var(--border); border-radius:8px;">
      <table class="wide">
        <thead><tr><th>اليوم</th><th>عدد المرضى</th><th>عدد وصفات المضادات</th><th>فئة الإتاحة (Access)</th><th>فئة الحرص (Watch)</th><th>فئة التقييد (Reserve)</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr style="font-weight:800; background:var(--teal-light);">
          <td>الإجمالي</td><td>${t.patients}</td><td>${t.prescriptions}</td><td>${t.group1}</td><td>${t.group2}</td><td>${t.group3}</td>
        </tr></tfoot>
      </table>
      </div>
    </div>`;

  document.getElementById('view').querySelectorAll('button[data-dept]').forEach(btn=>{
    btn.addEventListener('click', ()=>{ currentAbxDept = btn.dataset.dept; viewAbx(); });
  });
  document.getElementById('view').querySelectorAll('input').forEach(inp=>{
    inp.addEventListener('input', ()=>{
      const i = +inp.dataset.i, f = inp.dataset.f;
      state.abxCensus[currentAbxDept][i][f] = inp.value===''? null : inp.value;
      queueSave();

      // live-update: daily-table footer for the active department
      const tt = abxTotals(currentAbxDept);
      const totalsRow = document.querySelector('#view tfoot tr');
      totalsRow.children[1].textContent = tt.patients;
      totalsRow.children[2].textContent = tt.prescriptions;
      totalsRow.children[3].textContent = tt.group1;
      totalsRow.children[4].textContent = tt.group2;
      totalsRow.children[5].textContent = tt.group3;

      // live-update: the matching row in "ملخص الأقسام"
      const rowIndex = (state.departments||[]).findIndex(function(d){ return d.id===currentAbxDept; });
      const summaryRow = document.querySelectorAll('#abxSummaryBody tr')[rowIndex];
      if(summaryRow){
        summaryRow.children[1].textContent = tt.patients;
        summaryRow.children[2].textContent = tt.prescriptions;
        summaryRow.children[3].textContent = tt.group1;
        summaryRow.children[4].textContent = tt.group2;
        summaryRow.children[5].textContent = tt.group3;
      }

      // live-update: hospital-wide KPI cards, including the Access-rate color state
      const nhw = abxHospitalWide();
      document.getElementById('kpiAbxTotal').textContent = nhw.prescriptions;
      document.getElementById('kpiAbxAccess').textContent = nhw.group1;
      document.getElementById('kpiAbxRate').textContent = fmt(nhw.accessRate) + '%';
      const rateCard = document.getElementById('kpiAbxRateCard');
      rateCard.classList.remove('state-good','state-alert');
      if(nhw.accessRate!==null) rateCard.classList.add(nhw.accessRate>=60 ? 'state-good' : 'state-alert');
    });
  });
}

/* ============================================================
   VIEW: LAB SURVEILLANCE (culture + resistance line-listing)
   ============================================================ */
let editingLabCaseId = null;

function diffCell(manual, computed){
  if(manual==='' || manual===null || manual===undefined) return '—';
  var d = num(manual) - computed;
  if(d === 0) return '✓ مطابق';
  return '<span style="color:var(--alert); font-weight:700;">' + (d>0?'+':'') + d + '</span>';
}
function mismatchList(rep, s){
  var out = [];
  if(rep.totalCultures!=='' && rep.totalCultures!==null && rep.totalCultures!==undefined && num(rep.totalCultures)!==s.total) out.push('إجمالي المزارع ' + rep.totalCultures + ' مقابل ' + s.total);
  if(rep.resistant!=='' && rep.resistant!==null && rep.resistant!==undefined && num(rep.resistant)!==s.totalResistant) out.push('المقاومة ' + rep.resistant + ' مقابل ' + s.totalResistant);
  if(rep.klebsiellaResistant!=='' && rep.klebsiellaResistant!==null && rep.klebsiellaResistant!==undefined && num(rep.klebsiellaResistant)!==s.klebsiellaResistant) out.push('الكليبسيلا ' + rep.klebsiellaResistant + ' مقابل ' + s.klebsiellaResistant);
  return out.join(' · ');
}
function labUsedNumbers(){
  const s = labSurvSummary();
  const rep = s.reported;
  const used = { total: s.total, resistant: s.totalResistant, klebsiella: s.klebsiellaResistant, fromLab: false };
  used.rate = rate(used.resistant, s.patientDays, 1000);
  used.klebsiellaRate = rate(used.klebsiella, s.patientDays, 1000);
  return { s: s, used: used };
}

function viewLabSurv(){
  const pack = labUsedNumbers();
  const s = pack.s, used = pack.used;
  const editingLab = editingLabCaseId ? state.labCases.find(function(c){ return c.id===editingLabCaseId; }) : null;
  const e = editingLab || {};
  if(editingLab) draftFromCase(editingLab); else if(!editingLabCaseId) draftAbx = {};

  const rows = (state.labCases||[]).map(function(c){
    const day = calendarDay(c.admissionDate, c.cultureDate);
    const cl = classifyHAI(day, 4);
    return `<tr>
      <td>${c.patientName||'—'}</td><td>${c.medicalRecord||'—'}</td><td>${c.patientAge||'—'}</td><td>${c.gender||'—'}</td>
      <td>${c.dept||'—'}</td><td>${c.admissionDate||'—'}</td><td>${c.cultureDate||'—'}</td>
      <td>${day===null?'—':day}</td>
      <td style="${cl.qualifies===true?'color:var(--good);font-weight:700;':cl.qualifies===false?'color:var(--alert);font-weight:700;':''}">${cl.text}</td>
      <td>${c.genus||'—'}</td><td>${c.resistance||'—'}</td><td>${(c.mechanisms||[]).join('، ')||'—'}</td>
      <td>${c.sampleType||'—'}</td><td>${c.outcome||'—'}</td>
      <td>
        <button class="btn ghost small" data-editlab="${c.id}">تعديل</button>
        <button class="btn danger small" data-dellab="${c.id}">حذف</button>
      </td>
    </tr>`;
  }).join('');

  const mismatch = ['totalCultures','resistant','klebsiellaResistant'].some(function(k){
    var v = state.labReport[k];
    if(v==='' || v===null || v===undefined) return false;
    var cmp = k==='totalCultures' ? s.total : (k==='resistant' ? s.totalResistant : s.klebsiellaResistant);
    return num(v) !== cmp;
  });

  document.getElementById('view').innerHTML = `
    <div class="grid kpi" style="margin-bottom:12px;">
      ${kpiCard('عدد نتائج المزارع المسجّلة', s.total, 'نتيجة في السرد')}
      ${kpiCard('عدد العينات المقاومة', s.totalResistant, 'أي نمط مقاومة')}
      ${kpiCard('معدل الميكروبات المقاومة', fmt(used.rate), 'لكل 1000 يوم إقامة', '', '', traceLine(used.resistant, s.patientDays, 1000, used.rate))}
    </div>

    <div class="card section">
      <h2>📋 استمارة 8 — معدل حدوث الميكروبات المقاومة</h2>
      <div class="note">المصدر الوحيد لأرقام الاستمارة هو سرد الترصد المعملي تحت. أي رقم يدوي متسجل من قبل بيظهر هنا للمراجعة بس، ومش بيدخل في المعدل.</div>
      <div style="overflow:auto; margin-top:8px;">
      <table>
        <thead><tr><th>البند</th><th>المحسوب من سرد الترصد المعملي</th><th>رقم يدوي مسجّل (للمراجعة)</th><th>الفرق</th></tr></thead>
        <tbody>
          <tr><td>إجمالي المزارع الإيجابية</td><td><b>${s.total}</b></td>
            <td><input type="number" min="0" id="repTotal" value="${state.labReport.totalCultures}" style="max-width:110px;"></td>
            <td>${diffCell(state.labReport.totalCultures, s.total)}</td></tr>
          <tr><td>عدد عينات الميكروبات المقاومة (1)</td><td><b>${s.totalResistant}</b></td>
            <td><input type="number" min="0" id="repRes" value="${state.labReport.resistant}" style="max-width:110px;"></td>
            <td>${diffCell(state.labReport.resistant, s.totalResistant)}</td></tr>
          <tr><td>عدد عينات الكليبسيلا المقاومة (2)</td><td><b>${s.klebsiellaResistant}</b></td>
            <td><input type="number" min="0" id="repKleb" value="${state.labReport.klebsiellaResistant}" style="max-width:110px;"></td>
            <td>${diffCell(state.labReport.klebsiellaResistant, s.klebsiellaResistant)}</td></tr>
          <tr><td>أيام إقامة المرضى (3)</td><td><b>${s.patientDays}</b> (من بيانات الأقسام اليومية)</td><td>—</td><td>—</td></tr>
          <tr><td>معدل الميكروبات المقاومة</td><td><b>${fmt(used.rate)}</b> ${traceLine(used.resistant, s.patientDays, 1000, used.rate)}</td><td colspan="2">—</td></tr>
          <tr><td>معدل الكليبسيلا المقاومة</td><td><b>${fmt(used.klebsiellaRate)}</b> ${traceLine(used.klebsiella, s.patientDays, 1000, used.klebsiellaRate)}</td><td colspan="2">—</td></tr>
        </tbody>
      </table>
      </div>
      ${mismatch ? `<div class="alert-item" style="margin-top:8px;">⚠ في رقم يدوي مختلف عن السرد: ${mismatchList(state.labReport, s)}. المعدل محسوب من السرد، فراجع الفرق قبل ما تبعت الاستمارة.</div>` : ''}
    </div>

    <div class="card section">
      <h2>📋 استمارة 9 — نسب أنماط المقاومة</h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>عدد عينات المقاومة (1)</th><th>MDR (2)</th><th>XDR (3)</th><th>PDR (4)</th><th>MDR%</th><th>XDR%</th><th>PDR%</th></tr></thead>
        <tbody><tr>
          <td>${used.resistant}</td><td>${s.mdr}</td><td>${s.xdr}</td><td>${s.pdr}</td>
          <td>${fmt(s.mdrPct)}%</td><td>${fmt(s.xdrPct)}%</td><td>${fmt(s.pdrPct)}%</td>
        </tr></tbody>
      </table>
      </div>
      <div class="note">MDR وXDR وPDR تُحسب من خانة «نمط المقاومة». آليات المقاومة (ESBL وCRE وMRSA وVRE وVRSA) بتتسجل لوحدها في السرد تحت، فالحالة الواحدة تقدر تكون CRE وMDR في نفس الوقت.</div>
    </div>

    <div class="card section">
      <h2>🧪 سرد نتائج المزارع بالاسم <span class="tag">${(state.labCases||[]).length}</span></h2>
      <div class="note">تصنيف «عدوى مستشفيات (ترصد معملي)» من اليوم الرابع فأكثر (مختلف عن الترصد العادي اللي من اليوم الثالث).</div>
      <div style="overflow:auto; border:1px solid var(--border); border-radius:14px; margin-bottom:16px;">
      <table class="wide">
        <thead><tr><th>اسم المريض</th><th>الرقم الطبي</th><th>السن</th><th>الجنس</th><th>القسم</th><th>تاريخ الدخول</th><th>تاريخ المزرعة</th><th>اليوم التقويمي</th><th>التصنيف</th><th>الميكروب</th><th>المقاومة</th><th>الآلية</th><th>العينة</th><th>الحالة عند الخروج</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="15" style="color:var(--muted);">لا توجد نتائج مسجّلة بعد</td></tr>'}</tbody>
      </table>
      </div>

      <h2 style="font-size:14px;">${editingLab? '✏️ تعديل النتيجة' : '➕ إضافة نتيجة مزرعة'}</h2>
      <div class="row3">
        <div class="field"><label>اسم المريض</label><input type="text" id="lPatient" value="${e.patientName||''}"></div>
        <div class="field"><label>الرقم الطبي</label><input type="text" id="lRecord" value="${e.medicalRecord||''}"></div>
        <div class="field"><label>السن</label><input type="number" min="0" id="lAge" value="${e.patientAge||''}"></div>
        <div class="field"><label>الجنس</label><select id="lGender">${selectOptions(['ذكر','انثى'], e.gender)}</select></div>
        <div class="field"><label>القسم</label><select id="lDept">${deptOptionsHtml(e.dept)}</select></div>
        <div class="field"><label>تاريخ الدخول</label><input type="date" id="lAdmit" value="${e.admissionDate||''}"></div>
        <div class="field"><label>تاريخ الخروج</label><input type="date" id="lDischarge" value="${e.dischargeDate||''}"></div>
        <div class="field"><label>التشخيص عند الدخول</label><input type="text" id="lDiagnosis" value="${e.diagnosis||''}"></div>
        <div class="field"><label>تاريخ سحب المزرعة</label><input type="date" id="lCulture" value="${e.cultureDate||''}"></div>
        <div class="field"><label>المعمل</label><select id="lLab">${selectOptions(['معمل المستشفى','المعمل المشترك','معمل خاص'], e.lab)}</select></div>
        <div class="field"><label>نوع الميكروب (Gram)</label><select id="lGram">${selectOptions(GRAM_TYPES, e.gram)}</select></div>
        <div class="field"><label>الجنس البكتيري (Genus)</label><input type="text" id="lGenus" placeholder="Klebsiella" value="${e.genus||''}"></div>
        <div class="field"><label>النوع (Species)</label><input type="text" id="lSpecies" value="${e.species||''}"></div>
        <div class="field"><label>نمط المقاومة</label><select id="lResist">${selectOptions(RESISTANCE, e.resistance)}</select></div>
        <div class="field"><label>آلية المقاومة</label><div class="chip-row">${mechanismChips(e.mechanisms||[])}</div></div>
        <div class="field"><label>نوع العينة</label><select id="lSample">${selectOptions(SAMPLE_TYPES, e.sampleType)}</select></div>
        <div class="field"><label>مزرعة دم سابقة بنفس الميكروب خلال 14 يوم؟</label><select id="lPrior">${selectOptions(['نعم','لا'], e.priorCulture14d)}</select></div>
        <div class="field"><label>تاريخ مزرعة الدم السابقة</label><input type="date" id="lPriorDate" value="${e.priorCultureDate||''}"></div>
        <div class="field"><label>الأجهزة الغازية</label><div class="chip-row">${deviceChips((e.devices||'').split('/').map(function(x){return x.trim();}).filter(Boolean).map(function(x){
          if(x.toLowerCase()==='cvc') return 'CVC';
          if(x.toLowerCase().indexOf('foley')>-1 || x.indexOf('بول')>-1) return 'FOLEY';
          if(x.toLowerCase()==='mv' || x.indexOf('تنفس')>-1) return 'VENT';
          return '';
        }).filter(Boolean))}</div></div>
        <div class="field"><label>تاريخ تركيب الجهاز</label><input type="date" id="lDeviceDate" value="${e.deviceInsertDate||''}"></div>
        <div class="field"><label>عوامل الخطورة</label><input type="text" id="lRisk" placeholder="سكري، كلى ..." value="${e.riskFactors||''}"></div>
        <div class="field"><label>الحالة عند الخروج</label><select id="lOutcome">${selectOptions(OUTCOMES, e.outcome)}</select></div>
      </div>
      <div class="field"><label>الأعراض</label><textarea id="lSymptoms" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.symptoms||''}</textarea></div>

      <div class="field"><label>الحساسية للمضادات: اضغط المضاد مرة = حساس (S)، تاني = متوسط (I)، تالت = مقاوم (R)، رابع = مسح</label>
        ${abxGridHtml()}
        <div class="note">اللي هتختاره هنا هو نفس اللي بيطلع في أعمدة الحساس/المتوسط/المقاوم في سرد الترصد المعملي.</div>
      </div>

      <label style="display:flex; align-items:center; gap:6px; font-size:13px; margin-bottom:6px; cursor:pointer;">
        <input type="checkbox" id="lContinue" ${e.continuePrev?'checked':''}> استمرار عدوى من الشهر السابق
      </label>
      <div class="field"><label>ملاحظات</label><textarea id="lNotes" rows="2" style="width:100%; padding:8px 10px; border:1px solid var(--border); border-radius:12px; font-family:inherit; font-size:13px; text-align:right; resize:vertical;">${e.notes||''}</textarea></div>
      <label style="display:flex; align-items:center; gap:6px; font-size:13px; margin-bottom:8px; cursor:pointer;">
        <input type="checkbox" id="lLinkCase" ${e.linkedInfectionCaseId?'checked':''}>
        سجّل نفس الحالة في سرد حالات العدوى كمان
      </label>
      <div class="field"><label>نوع العدوى (لو الربط متفعل)</label><select id="lInfType">${selectOptions(INFECTION_TYPES, '')}</select></div>
      <button class="btn" id="btnAddLab">${editingLab? '💾 حفظ التعديل' : '➕ إضافة النتيجة'}</button>
      ${editingLab? '<button class="btn ghost" id="btnCancelEditLab">إلغاء</button>' : ''}
    </div>

    <div class="card section">
      <h2>📤 تصدير مستقل — تقرير الترصد المعملي</h2>
      <div class="note">بينزّل ملف فيه سرد النتائج + استمارة 8 و9، من غير باقي بيانات المستشفى.</div>
      <button class="btn" id="btnExportLab">⬇️ تنزيل تقرير الترصد المعملي (Excel مستقل)</button>
    </div>`;

  ['repTotal','repRes','repKleb'].forEach(function(id){
    var el = document.getElementById(id);
    if(!el) return;
    el.addEventListener('change', function(){
      var map = { repTotal:'totalCultures', repRes:'resistant', repKleb:'klebsiellaResistant' };
      state.labReport[map[id]] = el.value;
      queueSave(); viewLabSurv();
    });
  });
  document.getElementById('view').querySelectorAll('[data-mech],[data-dev]').forEach(function(b){
    b.addEventListener('click', function(){ b.classList.toggle('on'); });
  });
  wireAbxGrid();
  document.getElementById('view').querySelectorAll('button[data-editlab]').forEach(function(b){
    b.addEventListener('click', function(){ editingLabCaseId = b.dataset.editlab; viewLabSurv(); });
  });
  var cancelLabBtn = document.getElementById('btnCancelEditLab');
  if(cancelLabBtn) cancelLabBtn.addEventListener('click', function(){ editingLabCaseId=null; viewLabSurv(); });
  document.getElementById('btnExportLab').addEventListener('click', function(){ exportLabSurvOnly(); });
  document.getElementById('view').querySelectorAll('button[data-dellab]').forEach(function(b){
    b.addEventListener('click', function(){
      if(!confirm('هل تريد حذف هذه النتيجة؟')) return;
      var c = state.labCases.find(function(x){ return x.id===b.dataset.dellab; });
      if(c && c.linkedInfectionCaseId){ state.infectionCases = state.infectionCases.filter(function(ic){ return ic.id!==c.linkedInfectionCaseId; }); }
      if(c && c.linkedSsiCaseId){ state.ssiCases = state.ssiCases.filter(function(sc){ return sc.id!==c.linkedSsiCaseId; }); }
      state.labCases = state.labCases.filter(function(x){ return x.id!==b.dataset.dellab; });
      if(editingLabCaseId===b.dataset.dellab) editingLabCaseId=null;
      queueSave(); viewLabSurv();
    });
  });

  document.getElementById('btnAddLab').addEventListener('click', function(){
    var c = editingLab || emptyLabCase();
    var g = function(id){ var el=document.getElementById(id); return el? el.value : ''; };
    c.hospital = state.facility.name || '';
    c.patientName = g('lPatient');
    c.medicalRecord = g('lRecord');
    c.patientAge = g('lAge');
    c.gender = g('lGender');
    c.dept = g('lDept');
    c.admissionDate = g('lAdmit');
    c.dischargeDate = g('lDischarge');
    c.diagnosis = g('lDiagnosis');
    c.symptoms = g('lSymptoms');
    c.cultureDate = g('lCulture');
    c.lab = g('lLab');
    c.gram = g('lGram');
    c.genus = g('lGenus');
    c.species = g('lSpecies');
    c.resistance = g('lResist');
    c.mechanisms = readChips('mech');
    c.sampleType = g('lSample');
    c.priorCulture14d = g('lPrior');
    c.priorCultureDate = g('lPriorDate');
    c.deviceInsertDate = g('lDeviceDate');
    c.devices = readChips('dev').join('/');
    c.riskFactors = g('lRisk');
    c.outcome = g('lOutcome');
    c.notes = g('lNotes');
    c.continuePrev = document.getElementById('lContinue').checked;
    var ab = abxFromDraft();
    c.abxS = ab.s; c.abxI = ab.i; c.abxR = ab.r;
    if(!c.patientName){ showToast('من فضلك أدخل اسم المريض على الأقل'); return; }

    var wantLink = document.getElementById('lLinkCase').checked;
    var mapped = deptIdByName(c.dept);
    if(wantLink && mapped){
      var ic = c.linkedInfectionCaseId ? state.infectionCases.find(function(x){ return x.id===c.linkedInfectionCaseId; }) : null;
      var infType = g('lInfType');
      if(!ic){ ic = emptyInfectionCase(mapped); c.linkedInfectionCaseId = ic.id; ic.linkedLabCaseId = c.id; state.infectionCases.push(ic); }
      ic.patientName = c.patientName; ic.medicalRecord = c.medicalRecord; ic.patientAge = c.patientAge;
      ic.gender = c.gender; ic.admissionDate = c.admissionDate; ic.dischargeDate = c.dischargeDate;
      ic.diagnosis = c.diagnosis; ic.symptoms = c.symptoms; ic.deviceInsertDate = c.deviceInsertDate;
      ic.onsetDate = c.cultureDate; ic.cultureDate = c.cultureDate; ic.infectionType = infType;
      ic.organism = c.genus; ic.resistance = c.resistance; ic.mechanisms = c.mechanisms.slice();
      ic.sampleType = c.sampleType; ic.outcome = c.outcome;
      ic.createdBy = ic.createdBy || (currentUser && currentUser.email ? currentUser.email : 'غير معروف');
      ic.createdAt = ic.createdAt || new Date().toISOString();
    } else if(wantLink && !mapped){
      showToast('تم الحفظ، لكن الربط محتاج القسم يكون من أقسام المنشأة');
    } else if(!wantLink && c.linkedInfectionCaseId){
      state.infectionCases = state.infectionCases.filter(function(ic){ return ic.id!==c.linkedInfectionCaseId; });
      c.linkedInfectionCaseId = null;
    }

    if(!editingLab){
      c.createdBy = currentUser && currentUser.email ? currentUser.email : 'غير معروف';
      c.createdAt = new Date().toISOString();
      state.labCases.push(c);
    }
    queueSave(); showToast(editingLab? 'تم حفظ التعديل' : 'تمت إضافة النتيجة');
    editingLabCaseId = null; viewLabSurv();
  });
}

/* ============================================================
   EXPORT: Lab surveillance only (bi-weekly report — independent
   of the monthly full-workbook export)
   ============================================================ */
function labRowsForExport(){
  return (state.labCases||[]).map(function(c){
    var day = calendarDay(c.admissionDate, c.cultureDate);
    var cl = classifyHAI(day, 4);
    return [state.facility.directorate||'', c.hospital||state.facility.name||'', c.patientName, c.medicalRecord, c.patientAge, c.gender,
      c.diagnosis, c.dept, c.admissionDate, c.cultureDate, c.lab, c.gram, c.genus, c.species, c.resistance,
      (c.abxS||[]).map(abxName).join(' • '), (c.abxI||[]).map(abxName).join(' • '), (c.abxR||[]).map(abxName).join(' • '),
      c.sampleType, c.priorCulture14d, c.priorCultureDate, c.devices, c.riskFactors, (c.mechanisms||[]).join('، '),
      c.outcome||'', c.continuePrev?'استمرار من الشهر السابق':'', day===null?'':day, cl.text, c.notes||''];
  });
}
const LAB_HEAD = ['الجهة التابعة','اسم المستشفى','اسم المريض','رقم الملف الطبي','السن','الجنس','التشخيص عند الدخول','اسم القسم',
  'تاريخ الدخول','تاريخ سحب المزرعة','المعمل','نوع الميكروب','الجنس البكتيري','النوع','نمط المقاومة',
  'Sensitive','Intermediate','Resistant','نوع العينة','مزرعة دم سابقة خلال 14 يوم','تاريخ مزرعة الدم السابقة',
  'الأجهزة','عوامل الخطورة','آلية المقاومة','الحالة عند الخروج','ملاحظة','اليوم التقويمي','التصنيف','ملاحظات'];

function form8Rows(){
  var pack = labUsedNumbers(); var s = pack.s, used = pack.used;
  return [
    ['استمارة (8) — معدل حدوث الميكروبات المقاومة للمضادات الحيوية'],
    ['المنشأة', state.facility.name||'', 'الجهة التابعة', state.facility.directorate||'', 'الفترة', state.facility.period||''],
    [],
    ['م','المستشفى','إجمالي عدد المزارع الإيجابية','عدد عينات الميكروبات المقاومة (1)','عدد عينات الكليبسيلا المقاومة (2)','أيام إقامة المرضى (3)','معدل الميكروبات المقاومة 1000×(1/3)','معدل الكليبسيلا المقاومة 1000×(2/3)'],
    [1, state.facility.name||'', used.total, used.resistant, used.klebsiella, s.patientDays, fmt(used.rate), fmt(used.klebsiellaRate)],
    [],
    ['المصدر: سرد الترصد المعملي (المصدر الوحيد للأرقام).'],
    ['مسئول الترصد', '', 'رئيس فريق مكافحة العدوى', '', 'مدير المستشفى', '']
  ];
}
function form9Rows(){
  var pack = labUsedNumbers(); var s = pack.s, used = pack.used;
  return [
    ['استمارة (9) — نسب أنماط المقاومة'],
    ['المنشأة', state.facility.name||'', 'الفترة', state.facility.period||''],
    [],
    ['م','المستشفى','عدد عينات الميكروبات المقاومة (1)','MDR (2)','XDR (3)','PDR (4)','MDR%','XDR%','PDR%'],
    [1, state.facility.name||'', used.resistant, s.mdr, s.xdr, s.pdr, fmt(s.mdrPct), fmt(s.xdrPct), fmt(s.pdrPct)],
    [],
    ['مسئول الترصد', '', 'رئيس فريق مكافحة العدوى', '', 'مدير المستشفى', '']
  ];
}

function exportLabSurvOnly(){
  const wb2 = XLSX.utils.book_new();
  const period = state.facility.period || new Date().toISOString().slice(0,7);
  XLSX.utils.book_append_sheet(wb2, XLSX.utils.aoa_to_sheet([LAB_HEAD].concat(labRowsForExport())), 'الترصد المعملي');
  XLSX.utils.book_append_sheet(wb2, XLSX.utils.aoa_to_sheet(form8Rows()), 'استمارة 8');
  XLSX.utils.book_append_sheet(wb2, XLSX.utils.aoa_to_sheet(form9Rows()), 'استمارة 9');
  const fname = 'الترصد_المعملي_' + ((state.facility.name||'المنشأة').replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_')) + '_' + period + '.xlsx';
  XLSX.writeFile(wb2, fname);
  showToast('تم تنزيل تقرير الترصد المعملي');
}

/* ============================================================
   VIEW: SETTINGS (الغلاف + التعريفات + دليل المعادلات)
   ============================================================ */
function viewSettings(){
  const f = state.facility;
  const deps = state.departments || [];
  const deptRows = deps.map(function(d){
    const cases = (state.infectionCases||[]).filter(function(c){ return c.dept===d.id; }).length;
    return `<tr>
      <td><input type="text" data-dname="${d.id}" value="${d.name||''}" placeholder="اسم القسم"></td>
      <td><select data-dkind="${d.id}">
        <option value="daily" ${d.kind==='daily'?'selected':''}>سجل يومي عادي</option>
        <option value="weight" ${d.kind==='weight'?'selected':''}>حضانة بفئات الوزن</option>
      </select></td>
      <td style="text-align:center;"><input type="checkbox" data-dicu="${d.id}" ${isIcuDept(d)?'checked':''} ${d.kind==='weight'?'disabled title="الحضانة بتتحسب لوحدها — مش جوه الرعايات المركزة"':''}></td>
      <td>${cases}</td>
      <td><button class="btn danger small" data-ddel="${d.id}">حذف</button></td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="card section">
      <h2>بيانات المنشأة والتقرير</h2>
      <div class="row2">
        <div class="field"><label>اسم المنشأة الصحية</label><input type="text" id="fName" value="${f.name||''}"></div>
        <div class="field"><label>معرف المنشأة (facilityId) — ثابت</label><input type="text" value="${targetUid||''}" readonly style="font-family:monospace; font-size:12px; background:#f2efe8;"></div>
        <div class="field"><label>معرف المحافظة (govId) — من حساب العضوية</label><input type="text" value="${currentGovId()||''}" readonly style="font-family:monospace; font-size:12px; background:#f2efe8;"></div>
        <div class="field"><label>المحافظة</label><input type="text" id="fGov" placeholder="مثال: مطروح" value="${f.governorate||''}"></div>
        <div class="field"><label>الجهة التابعة</label><input type="text" id="fDirectorate" placeholder="مثال: مديرية الشئون الصحية بمطروح" value="${f.directorate||''}"></div>
        <div class="field"><label>نوع الترصد</label><select id="fReporting">
          <option value="إلكتروني" ${(f.reporting||'إلكتروني')==='إلكتروني'?'selected':''}>إلكتروني</option>
          <option value="ورقي" ${f.reporting==='ورقي'?'selected':''}>ورقي</option>
        </select></div>
        <div class="field"><label>القسم / الجناح</label><input type="text" id="fDept" value="${f.dept||''}"></div>
        <div class="field"><label>فترة الترصد (السنة/الشهر)</label><input type="text" id="fPeriod" value="${f.period||''}"></div>
        <div class="field"><label>أُعدت بواسطة</label><input type="text" id="fPrep" value="${f.preparedBy||''}"></div>
        <div class="field"><label>راجعها (لجنة مكافحة العدوى)</label><input type="text" id="fRev" value="${f.reviewedBy||''}"></div>
        <div class="field"><label>تاريخ الاعتماد</label><input type="date" id="fDate" value="${f.approvalDate||''}"></div>
      </div>
    </div>

    <div class="card section">
      <h2>أقسام المنشأة <span class="tag">${deps.length}</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>اسم القسم</th><th>نوع السجل</th><th>رعاية مركزة</th><th>حالات مسجّلة</th><th></th></tr></thead>
        <tbody>${deptRows || '<tr><td colspan="5" style="color:var(--muted);">مفيش أقسام، أضف واحد</td></tr>'}</tbody>
      </table>
      </div>
      <button class="btn" id="btnAddDept" style="margin-top:10px;">➕ إضافة قسم</button>
      <div class="note">«سجل يومي عادي» = 31 يوم بعدد المرضى وأيام الأجهزة. «حضانة بفئات الوزن» = خمس فئات وزن × 31 يوم. «رعاية مركزة» = القسم بيتحسب في شيت ICU Incidence في حزمة الوزارة. الحضانة منفصلة دايمًا: مش بتدخل شيت ICU Incidence ولا شيت الرعايات المركزة، وليها شيت «الرعاية المركزة لحديثى الولادة» ومؤشر لوحدها — عشان كده علامة «رعاية مركزة» مقفولة عليها. الحذف ممنوع لو القسم فيه حالات مسجّلة.</div>
    </div>

    <div class="card section">
      <h2>التعريفات — VAP مقابل VAE</h2>
      <div class="def-block"><h3>VAP — Ventilator-Associated Pneumonia</h3>
        <p>الالتهاب الرئوي المرتبط بجهاز التنفس الصناعي: عدوى رئوية إكلينيكية تُشخَّص وفق معايير NHSN لدى مريض موصول بجهاز تنفس لأكثر من 48 ساعة. تُحتسب ضمن مؤشر VAP الرسمي.</p></div>
      <div class="def-block"><h3>VAE — Ventilator-Associated Event</h3>
        <p>مفهوم ترصد أوسع من VAP وليس مرادفاً له: يعتمد على معايير موضوعية (تدهور الأكسجة) وفق خوارزمية NHSN المتدرجة. لا يُحتسب تلقائياً كحالة VAP.</p></div>
    </div>

    <div class="card section">
      <h2>دليل المعادلات</h2>
      <div style="overflow:auto;">
      <table class="formula-guide">
        <thead><tr><th>المؤشر</th><th>المعادلة</th></tr></thead>
        <tbody>
          <tr><td>معدل CLABSI / CAUTI / VAP</td><td><code>الحالات ÷ أيام الجهاز × 1000</code></td></tr>
          <tr><td>نسبة استخدام الجهاز (DUR)</td><td><code>أيام الجهاز ÷ أيام الإقامة × 100</code></td></tr>
          <tr><td>الحالات غير المرتبطة بالجهاز</td><td><code>الإجمالي − الحالات المرتبطة بالجهاز</code></td></tr>
          <tr><td>معدل SSI (مُجراة)</td><td><code>حالات SSI ÷ العمليات المُجراة × 100</code></td></tr>
          <tr><td>معدل SSI (متابَعة)</td><td><code>حالات SSI ÷ العمليات التي تمت متابعتها × 100</code></td></tr>
          <tr><td>معدل الميكروبات المقاومة</td><td><code>العينات المقاومة ÷ أيام إقامة المرضى × 1000</code></td></tr>
          <tr><td>نسب MDR / XDR / PDR</td><td><code>عدد النمط ÷ عدد العينات المقاومة × 100</code></td></tr>
          <tr><td>تنبيه جودة البيانات</td><td><code>أيام الجهاز &gt; أيام الإقامة ⇒ تنبيه</code></td></tr>
        </tbody>
      </table>
      </div>
    </div>

    <div class="card section">
      <h2>📱 تثبيت التطبيق على الموبايل</h2>
      <p style="font-size:13px; margin:0 0 8px 0;">لإضافته كأيقونة على الشاشة الرئيسية زي أي تطبيق عادي:</p>
      <div id="installBox"></div>
      <div class="note">بعد التثبيت هيفتح بدون شريط المتصفح، بشكل تطبيق مستقل. البيانات المحفوظة تفضل مرتبطة بنفس المتصفح اللي اتفتح بيه أول مرة.</div>
    </div>

    <div class="card section">
      <h2>📊 نسخة العمل الداخلية (Excel) — مش للنشر</h2>
      <p style="font-size:13px; margin:0 0 10px 0;">نسخة عمل داخلية بكل البيانات المُدخلة، بشكلنا وبأسمائنا — <b>مش الفورم الرسمي</b>. اللي بيتبعت للوزارة هو «حزمة الوزارة» تحت.</p>
      <div class="row2">
        <button class="btn ghost" id="btnExport">📄 تنزيل نسخة العمل الداخلية (مش للنشر)</button>
        <button class="btn" id="btnExportMin">🏛️ تصدير حزمة الوزارة (Excel)</button>
        <button class="btn ghost" id="btnExportIndicators">📤 أرقام الشهر للمؤشرات (JSON + نسخة مقروءة)</button>
        <button class="btn ghost" id="btnCloseMonth">📁 إغلاق الشهر وبدء شهر جديد</button>
      </div>
      <div class="note">في حزمة الوزارة: أي قسم عليه علامة «رعاية مركزة» بيدخل شيت ICU Incidence. الحضانة (سجل بفئات الوزن) منفصلة دايمًا — مش داخلة في ICU Incidence ولا في شيت «أقسام الرعايات المركزة»، وليها شيت «الرعاية المركزة لحديثى الولادة» ومؤشر «العدوى المكتسبة في الحضانة» لوحدها.</div>
      <div class="note">«إغلاق الشهر» بينزّل نسخة العمل الداخلية أولاً، ويحفظ نسخة في الأرشيف، ويصفّر خانات الإدخال (بيانات المنشأة والأقسام بتفضل زي ما هي).</div>
    </div>

    <div class="card section">
      <h2>📥 استيراد بيانات شهر من ملف الوزارة</h2>
      <p style="font-size:13px; margin:0 0 10px 0;">بيانات نوفمبر 2026 لمستشفى الحمام المركزي زي ما هي في ملف الوزارة. الاستيراد بيضيف السجلات والأرقام الشهرية، ومش بيمسح أي بيانات موجودة.</p>
      <button class="btn" id="btnImportNov">⬇️ استيراد بيانات نوفمبر 2026</button>
      <div class="note">الاستيراد مرة واحدة. لو دوست تاني مش هيكرر الحالة (بيتأكد من الرقم الطبي وتاريخ ظهور العدوى).</div>
    </div>

    <div class="card section">
      <h2>إدارة البيانات</h2>
      <button class="btn danger" id="btnReset">مسح كل البيانات والبدء من جديد</button>
      <div class="note">هذا الزر يمسح كل الأرقام المُدخلة نهائياً. لا يمكن التراجع بعده.</div>
    </div>

    <div class="card section">
      <h2>عن التطبيق والخصوصية</h2>
      <div class="row2" style="gap:10px;">
        <div style="font-size:13px;"><b>الإصدار:</b> 2026.12.25 · build 202612252105</div>
        <div style="font-size:13px;"><b>آخر تحديث:</b> 25 ديسمبر 2026</div>
      </div>
      <div class="note" style="margin-top:10px;">
        البيانات بتتخزن في قاعدة Firebase الخاصة بالتطبيق، وكل منشأة ليها بياناتها لوحدها: حساب المنشأة بيشوف بيانات منشأته بس، وحساب المديرية بيشوف بيانات محافظته (قراءة فقط).
        الدخول بيتطلب موافقة المشرف، ومفيش بيانات مرضى بتظهر لغير الحسابات المفعّلة.
        التطبيق بيشتغل من غير نت: أي إدخال وانت أوفلاين بيتحفظ على الجهاز وبيروح لوحده لما النت يرجع.
      </div>
    </div>

    <div class="card section" style="text-align:center;">
      <div class="credit" style="margin:0;">
        <div>تطوير وإنشاء</div>
        <b>د. أحمد عبدالله سعيد</b>
        <div>أخصائي مكافحة العدوى وإدارة المستشفيات</div>
      </div>
    </div>`;

  ['fGov','fReporting'].forEach(function(id){
    var el = document.getElementById(id);
    if(!el) return;
    el.addEventListener(id==='fReporting'?'change':'input', function(){
      state.facility[id==='fGov'?'governorate':'reporting'] = el.value; queueSave(); renderHead();
    });
  });
  [['fName','name'],['fDirectorate','directorate'],['fDept','dept'],['fPeriod','period'],['fPrep','preparedBy'],['fRev','reviewedBy'],['fDate','approvalDate']].forEach(function(pair){
    var el = document.getElementById(pair[0]);
    if(!el) return;
    el.addEventListener('input', function(){ state.facility[pair[1]] = el.value; queueSave(); renderHead(); });
  });

  document.getElementById('view').querySelectorAll('[data-dname]').forEach(function(inp){
    inp.addEventListener('change', function(){
      var d = deptById(inp.dataset.dname);
      if(d){ d.name = inp.value; queueSave(); showToast('تم حفظ اسم القسم'); }
    });
  });
  document.getElementById('view').querySelectorAll('[data-dkind]').forEach(function(sel){
    sel.addEventListener('change', function(){
      var d = deptById(sel.dataset.dkind);
      if(!d) return;
      d.kind = sel.value;
      if(d.kind==='daily' && !state.census[d.id]) state.census[d.id] = defaultCensusDays();
      queueSave(); showToast('تم تغيير نوع السجل'); viewSettings();
    });
  });
  document.getElementById('view').querySelectorAll('[data-dicu]').forEach(function(cb){
    cb.addEventListener('change', function(){
      var d = deptById(cb.dataset.dicu);
      if(!d) return;
      d.icu = cb.checked; queueSave(); showToast(d.icu ? 'القسم بيتحسب رعاية مركزة' : 'القسم مش رعاية مركزة');
    });
  });
  document.getElementById('view').querySelectorAll('[data-ddel]').forEach(function(b){
    b.addEventListener('click', function(){
      var id = b.dataset.ddel;
      var n = (state.infectionCases||[]).filter(function(c){ return c.dept===id; }).length;
      if(n>0){ showToast('مش هينفع تحذف قسم فيه '+n+' حالة مسجّلة'); return; }
      if(!confirm('حذف القسم ده؟')) return;
      state.departments = state.departments.filter(function(x){ return x.id!==id; });
      if(state.census) delete state.census[id];
      queueSave(); viewSettings();
    });
  });
  document.getElementById('btnAddDept').addEventListener('click', function(){
    var id = newDeptId();
    state.departments.push({ id:id, name:'قسم جديد', kind:'daily', patientDaysOverride:null, icu:false });
    state.census[id] = defaultCensusDays();
    queueSave(); viewSettings();
  });

  document.getElementById('btnExport').addEventListener('click', function(){ exportToExcel(); });
  document.getElementById('btnExportMin').addEventListener('click', function(){ exportMinistryPack(); });
  var bi = document.getElementById('btnExportIndicators');
  if(bi) bi.addEventListener('click', function(){ exportMonthlyIndicators(); });
  var bn = document.getElementById('btnImportNov');
  if(bn) bn.addEventListener('click', function(){ importNovember(); });
  document.getElementById('btnCloseMonth').addEventListener('click', async function(){
    if(!confirm('هيتم تنزيل نسخة Excel من الشهر الحالي، وحفظ نسخة في الأرشيف، وبعدها تصفير كل الأرقام (غير بيانات المنشأة والأقسام). متأكد؟')) return;
    exportToExcel();
    await archiveCurrentMonth();
    var t = computeTotals();
    state.previous.cauti = String(t.cauti);
    state.previous.clabsi = String(t.clabsi);
    state.previous.vap = String(t.vap);
    var keepFacility = state.facility, keepPrevious = state.previous, keepDeps = state.departments;
    state = defaultState();
    state.facility = keepFacility;
    state.previous = keepPrevious;
    state.departments = keepDeps;
    state.census = {};
    keepDeps.forEach(function(d){ if(d.kind!=='weight') state.census[d.id] = defaultCensusDays(); });
    await saveState();
    showToast('تم إغلاق الشهر، وحُفظت نسخة في الأرشيف');
    currentPage='dashboard'; renderAll();
  });
  document.getElementById('btnReset').addEventListener('click', async function(){
    if(confirm('هل أنت متأكد؟ سيتم مسح كل البيانات نهائياً.')){
      var keepDeps = state.departments;
      state = defaultState();
      state.departments = keepDeps;
      state.census = {};
      keepDeps.forEach(function(d){ if(d.kind!=='weight') state.census[d.id] = defaultCensusDays(); });
      await saveState();
      showToast('تم مسح البيانات');
      currentPage='dashboard'; renderAll();
    }
  });
  syncInstallUI();
}
