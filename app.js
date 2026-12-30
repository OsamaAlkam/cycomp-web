// CyComp Pro — Web PWA (Blue Edition)
const DEFAULT_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxblnXvnJ0U4S7QOPX2aoGacLkbv6b6yGxL3nUgiDln8qtKV6j2PRY-9xI4G2egiMOT/exec';

const I18N = {
  en: {
    music: 'Music', avg: 'AVG', max: 'MAX', duration: 'DURATION', distance: 'DISTANCE',
    heartRate: 'HEART RATE', cadence: 'CADENCE', steps: 'STEPS', calories: 'CALORIES',
    elevation: 'ELEVATION / GRADE', start: 'START', pause: 'PAUSE', resume: 'RESUME', finish: 'FINISH',
    history: 'History', exportExcel: 'Export Excel (CSV)', help: 'Help', helpTitle: 'Help & User Guide',
    proUnlocked: 'CyComp Pro — Web Edition Unlocked', subtitle: '— Cycling Computer',
    creatorName: 'Dr. Osama Alkam', creatorSub: 'Creator & Owner • © 2026',
    language: 'Language', unitsWorkout: 'Units & Workout', selectWorkout: 'Select Workout',
    units: 'Units', weight: 'Weight', age: 'Age', autoPause: 'Auto-Pause (10s inactivity)',
    voice: 'Voice Announcements (EN / AR / TR)', hydration: 'Hydration Reminder (Outdoor)',
    hydrationEvery: 'Remind Every', bleSensors: 'Bluetooth Heart Rate Sensor',
    connectBle: 'Connect Bluetooth HR Band', googleSheets: 'Google Sheets Auto-Sync',
    autoSyncSheet: 'Auto-Add Workout to Sheet', shortcutTitle: 'Add Mobile Home Screen Shortcut',
    shortcutTip: 'In iPhone Safari, tap the Share button (⬆️) at the bottom, then tap "Add to Home Screen" to install CyComp Pro as a full-screen mobile app icon.',
    tabComputer: 'Computer', tabHistory: 'History', tabSettings: 'Settings', close: 'Close',
    hydrationToast: 'Time to drink water!', noHistory: 'No workouts recorded yet.',
    mode_outdoor: 'Outdoor Bike', mode_indoor: 'Indoor Bike',
    mode_outdoorWalk: 'Outdoor Walk', mode_indoorWalk: 'Indoor Walk',
    mode_outdoorRun: 'Outdoor Run', mode_indoorRun: 'Indoor Run'
  },
  ar: {
    music: 'الموسيقى', avg: 'المتوسط', max: 'الأقصى', duration: 'المدة', distance: 'المسافة',
    heartRate: 'نبض القلب', cadence: 'الدوران', steps: 'الخطوات', calories: 'السعرات',
    elevation: 'الارتفاع / الميل', start: 'ابدأ', pause: 'إيقاف مؤقت', resume: 'متابعة', finish: 'إنهاء',
    history: 'السجل', exportExcel: 'تصدير Excel (CSV)', help: 'المساعدة', helpTitle: 'المساعدة ودليل الاستخدام',
    proUnlocked: 'CyComp Pro — النسخة الاحترافية مفعلة', subtitle: '— كمبيوتر الدراجة',
    creatorName: 'د. أسامة خضر علقم', creatorSub: 'المالك والمصمم • © 2026',
    language: 'اللغة', unitsWorkout: 'الوحدات والتمرين', selectWorkout: 'إختر التمرين',
    units: 'الوحدات', weight: 'الوزن', age: 'العمر', autoPause: 'إيقاف تلقائي (10 ثوانٍ)',
    voice: 'الإعلان الصوتي (عربي / إنجليزي / تركي)', hydration: 'تذكير شرب الماء (خارجي)',
    hydrationEvery: 'التذكير كل', bleSensors: 'حساس نبض القلب عبر البلوتوث',
    connectBle: 'ربط سوار النبض عبر البلوتوث', googleSheets: 'مزامنة تلقائية مع جداول Google',
    autoSyncSheet: 'إضافة التمرين تلقائياً للجدول', shortcutTitle: 'إضافة اختصار على شاشة الهاتف',
    shortcutTip: 'في متصفح Safari على الآيفون، اضغط زر المشاركة (⬆️) بالأسفل، ثم اختر «إضافة إلى الشاشة الرئيسية» لتثبيت CyComp Pro كأيقونة تطبيق كاملة.',
    tabComputer: 'الكمبيوتر', tabHistory: 'السجل', tabSettings: 'الإعدادات', close: 'إغلاق',
    hydrationToast: 'تذكير: حان وقت شرب الماء!', noHistory: 'لا توجد تمارين مسجلة بعد.',
    mode_outdoor: 'دراجة متحركة', mode_indoor: 'دراجة ثابتة',
    mode_outdoorWalk: 'مشي في الهواء الطلق', mode_indoorWalk: 'مشي داخلي',
    mode_outdoorRun: 'ركض في الهواء الطلق', mode_indoorRun: 'ركض داخلي'
  },
  tr: {
    music: 'Müzik', avg: 'ORT', max: 'MAKS', duration: 'SÜRE', distance: 'MESAFE',
    heartRate: 'NABIZ', cadence: 'KADANS', steps: 'ADIM', calories: 'KALORİ',
    elevation: 'YÜKSEKLİK / EĞİM', start: 'BAŞLAT', pause: 'DURAKLAT', resume: 'DEVAM', finish: 'BİTİR',
    history: 'Geçmiş', exportExcel: 'Excel (CSV) Dışa Aktar', help: 'Yardım', helpTitle: 'Yardım ve Kullanım Kılavuzu',
    proUnlocked: 'CyComp Pro — Web Sürümü Açık', subtitle: '— Bisiklet Bilgisayarı',
    creatorName: 'Dr. Osama Alkam', creatorSub: 'Yapımcı ve Sahibi • © 2026',
    language: 'Dil', unitsWorkout: 'Birimler ve Antrenman', selectWorkout: 'Antrenman Seç',
    units: 'Birimler', weight: 'Ağırlık', age: 'Yaş', autoPause: 'Otomatik Duraklatma (10 sn)',
    voice: 'Sesli Bildirimler (EN / AR / TR)', hydration: 'Su İçme Hatırlatıcısı (Açık Hava)',
    hydrationEvery: 'Hatırlatma Aralığı', bleSensors: 'Bluetooth Nabız Sensörü',
    connectBle: 'Bluetooth Nabız Bilekliği Bağla', googleSheets: 'Google E-Tablolar Otomatik Eşitleme',
    autoSyncSheet: 'Antrenmanı Otomatik Ekle', shortcutTitle: 'Mobil Ana Ekran Kısayolu Ekle',
    shortcutTip: 'iPhone Safari\'de alttaki Paylaş düğmesine (⬆️) dokunun, ardından CyComp Pro\'yu tam ekran uygulama simgesi olarak eklemek için "Ana Ekrana Ekle"ye dokunun.',
    tabComputer: 'Bilgisayar', tabHistory: 'Geçmiş', tabSettings: 'Ayarlar', close: 'Kapat',
    hydrationToast: 'Su içme zamanı!', noHistory: 'Henüz kayıtlı antrenman yok.',
    mode_outdoor: 'Açık Hava Bisikleti', mode_indoor: 'İç Mekan Bisikleti',
    mode_outdoorWalk: 'Açık Hava Yürüyüşü', mode_indoorWalk: 'İç Mekan Yürüyüşü',
    mode_outdoorRun: 'Açık Hava Koşusu', mode_indoorRun: 'İç Mekan Koşusu'
  }
};

const EXPORT_NAMES = {
  outdoor: 'Outdoor Bike',
  indoor: 'Indoor Bike',
  outdoorWalk: 'Outdoor Walk',
  indoorWalk: 'Indoor Walk',
  outdoorRun: 'Outdoor Run',
  indoorRun: 'Indoor Run'
};

let settings = JSON.parse(localStorage.getItem('cycomp_settings') || 'null') || {
  lang: 'en',
  workout: 'outdoor',
  units: 'metric',
  weight: 75,
  age: 40,
  autoPause: true,
  voice: true,
  hydration: true,
  hydrationMin: 15,
  sheetsEnabled: true,
  sheetsUrl: DEFAULT_SHEETS_URL
};

let rides = JSON.parse(localStorage.getItem('cycomp_rides') || '[]');

// Live workout state
let state = 'idle'; // idle | active | paused
let timerInterval = null;
let watchId = null;
let startDate = null;
let elapsedSec = 0;
let distanceM = 0;
let currentSpeedMps = 0;
let maxSpeedMps = 0;
let calories = 0;
let currentHR = null;
let hrSamples = [];
let steps = 0;
let elevationM = 0;
let ascentM = 0;
let maxGrade = 0;
let lastCoord = null;
let route = [];
let lastMoveTs = Date.now();
let lastHydrationSec = 0;

// Map
let map = null;
let routeLine = null;
let userMarker = null;

function isOutdoor(mode = settings.workout) {
  return mode === 'outdoor' || mode === 'outdoorWalk' || mode === 'outdoorRun';
}
function isCycling(mode = settings.workout) {
  return mode === 'outdoor' || mode === 'indoor';
}

// Init
window.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  initMap();
  applySettingsToUI();
  setLanguage(settings.lang);
  renderHistory();
  updateWorkoutUI();
});

function initMap() {
  map = L.map('mapContainer', { zoomControl: false, attributionControl: false }).setView([31.9539, 35.9106], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
  routeLine = L.polyline([], { color: '#22d3ee', weight: 4 }).addTo(map);
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      map.setView([latitude, longitude], 16);
      updateMarker(latitude, longitude);
      fetchWeather(latitude, longitude);
    }, () => {});
  }
}

function updateMarker(lat, lon) {
  if (!userMarker) {
    userMarker = L.circleMarker([lat, lon], {
      radius: 8, fillColor: '#0a58ff', color: '#ffffff', weight: 2.5, fillOpacity: 1
    }).addTo(map);
  } else {
    userMarker.setLatLng([lat, lon]);
  }
}

async function fetchWeather(lat, lon) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,precipitation_probability`);
    const data = await res.json();
    const tempC = data?.current?.temperature_2m;
    const rain = data?.current?.precipitation_probability ?? 0;
    if (typeof tempC === 'number') {
      const displayTemp = settings.units === 'metric'
        ? `${Math.round(tempC)}°C`
        : `${Math.round(tempC * 9 / 5 + 32)}°F`;
      document.getElementById('weatherTemp').textContent = displayTemp;
      document.getElementById('weatherRain').textContent = `💧${rain}%`;
    }
  } catch {}
}

function switchTab(name) {
  document.querySelectorAll('.tab-view').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach((el) => el.classList.remove('active'));
  document.getElementById(`tab-${name}`).classList.add('active');
  document.querySelector(`.tab-btn[data-tab="${name}"]`).classList.add('active');
  if (name === 'computer' && map) setTimeout(() => map.invalidateSize(), 120);
}

function setLanguage(lang) {
  settings.lang = lang;
  saveSettings();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  ['en', 'ar', 'tr'].forEach((l) => {
    document.getElementById(`lang-${l}`).classList.toggle('active', l === lang);
  });
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  updateWorkoutUI();
  updateStartPauseLabel();
  renderHistory();
}

function t(key) {
  return (I18N[settings.lang] || I18N.en)[key] || key;
}

function applySettingsToUI() {
  document.getElementById('settingWorkout').value = settings.workout;
  document.getElementById('settingUnits').value = settings.units;
  document.getElementById('settingWeight').value = settings.weight;
  document.getElementById('weightLabel').textContent = settings.weight;
  document.getElementById('settingAge').value = settings.age;
  document.getElementById('ageLabel').textContent = settings.age;
  document.getElementById('maxHrLabel').textContent = 220 - settings.age;
  document.getElementById('settingAutoPause').checked = settings.autoPause;
  document.getElementById('settingVoice').checked = settings.voice;
  document.getElementById('settingHydration').checked = settings.hydration;
  document.getElementById('settingHydrationMin').value = settings.hydrationMin;
  document.getElementById('hydrationMinLabel').textContent = settings.hydrationMin;
  document.getElementById('settingSheetsEnabled').checked = settings.sheetsEnabled;
  document.getElementById('settingSheetsUrl').value = settings.sheetsUrl || DEFAULT_SHEETS_URL;
}

function saveSettings() {
  settings.autoPause = document.getElementById('settingAutoPause').checked;
  settings.voice = document.getElementById('settingVoice').checked;
  settings.hydration = document.getElementById('settingHydration').checked;
  settings.sheetsEnabled = document.getElementById('settingSheetsEnabled').checked;
  settings.sheetsUrl = document.getElementById('settingSheetsUrl').value.trim() || DEFAULT_SHEETS_URL;
  localStorage.setItem('cycomp_settings', JSON.stringify(settings));
}

function changeWorkout(mode) {
  settings.workout = mode;
  saveSettings();
  updateWorkoutUI();
}

function changeUnits(u) {
  settings.units = u;
  saveSettings();
  updateMetricsDisplay();
}

function updateWeight(v) {
  settings.weight = Number(v);
  document.getElementById('weightLabel').textContent = v;
  saveSettings();
}

function updateAge(v) {
  settings.age = Number(v);
  document.getElementById('ageLabel').textContent = v;
  document.getElementById('maxHrLabel').textContent = 220 - settings.age;
  saveSettings();
}

function updateHydrationMin(v) {
  settings.hydrationMin = Number(v);
  document.getElementById('hydrationMinLabel').textContent = v;
  saveSettings();
}

function updateWorkoutUI() {
  const mode = settings.workout;
  const label = t(`mode_${mode}`);
  document.getElementById('workoutPillText').textContent = label;
  document.getElementById('indoorLabel').textContent = label;
  document.getElementById('settingWorkout').value = mode;

  const outdoor = isOutdoor(mode);
  document.getElementById('mapContainer').classList.toggle('hidden', !outdoor);
  document.getElementById('weatherPill').classList.toggle('hidden', !outdoor);
  document.getElementById('expandMapBtn').classList.toggle('hidden', !outdoor);
  document.getElementById('indoorBanner').classList.toggle('hidden', outdoor);
  document.getElementById('bellBtn').classList.toggle('hidden', !isCycling(mode));

  const csLabel = document.getElementById('cadenceStepsLabel');
  const csUnit = document.getElementById('cadenceStepsUnit');
  if (isCycling(mode)) {
    csLabel.textContent = t('cadence');
    csUnit.textContent = 'RPM';
  } else {
    csLabel.textContent = t('steps');
    csUnit.textContent = 'SPH';
  }
  if (outdoor && map) setTimeout(() => map.invalidateSize(), 120);
}

function openWorkoutModal() { document.getElementById('workoutModal').classList.remove('hidden'); }
function closeWorkoutModal(e) { if (e.target.id === 'workoutModal') e.target.classList.add('hidden'); }
function selectWorkoutFromModal(mode) {
  changeWorkout(mode);
  document.getElementById('workoutModal').classList.add('hidden');
}

function toggleMusicDropdown(e) {
  e.stopPropagation();
  const menu = document.getElementById('musicDropdown');
  const btn = document.getElementById('musicBtn');
  if (!menu.classList.contains('hidden')) {
    menu.classList.add('hidden');
    return;
  }
  const rect = btn.getBoundingClientRect();
  menu.style.top = `${rect.bottom + 6}px`;
  if (document.documentElement.dir === 'rtl') {
    menu.style.left = 'auto';
    menu.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
  } else {
    menu.style.right = 'auto';
    menu.style.left = `${Math.max(8, rect.left)}px`;
  }
  menu.classList.remove('hidden');
}
function closeMusicDropdown() {
  document.getElementById('musicDropdown').classList.add('hidden');
}
document.addEventListener('click', (e) => {
  const menu = document.getElementById('musicDropdown');
  if (menu && !menu.classList.contains('hidden') && !menu.contains(e.target)) {
    menu.classList.add('hidden');
  }
});

function toggleExpandMap() {
  document.getElementById('headerSection').classList.toggle('expanded');
  setTimeout(() => map && map.invalidateSize(), 260);
}

// Start / Pause / Finish
function toggleStartPause() {
  if (state === 'idle') {
    startWorkout();
  } else if (state === 'active') {
    state = 'paused';
    speak(settings.lang === 'ar' ? 'تم إيقاف التمرين مؤقتاً' : settings.lang === 'tr' ? 'Antrenman duraklatıldı' : 'Workout paused');
    updateStartPauseLabel();
  } else {
    state = 'active';
    lastMoveTs = Date.now();
    speak(settings.lang === 'ar' ? 'تم استئناف التمرين' : settings.lang === 'tr' ? 'Antrenman devam ediyor' : 'Workout resumed');
    updateStartPauseLabel();
  }
}

function startWorkout() {
  state = 'active';
  startDate = new Date();
  elapsedSec = 0;
  distanceM = 0;
  currentSpeedMps = 0;
  maxSpeedMps = 0;
  calories = 0;
  hrSamples = [];
  steps = 0;
  ascentM = 0;
  maxGrade = 0;
  lastCoord = null;
  route = [];
  lastMoveTs = Date.now();
  lastHydrationSec = 0;
  if (routeLine) routeLine.setLatLngs([]);

  document.getElementById('finishBtn').classList.remove('hidden');
  updateStartPauseLabel();
  speak(settings.lang === 'ar' ? 'بدأ التمرين' : settings.lang === 'tr' ? 'Antrenman başladı' : 'Workout started');

  if (isOutdoor() && navigator.geolocation) {
    watchId = navigator.geolocation.watchPosition(onGPS, () => {}, {
      enableHighAccuracy: true, maximumAge: 1000, timeout: 10000
    });
  }

  timerInterval = setInterval(() => {
    if (state !== 'active') return;
    elapsedSec++;
    // Calorie estimate (MET-based)
    const met = isCycling() ? 7.5 : (settings.workout.includes('Run') ? 9.5 : 3.8);
    calories += (met * 3.5 * settings.weight / 200) / 60;

    // Auto-pause check (outdoor)
    if (isOutdoor() && settings.autoPause && (Date.now() - lastMoveTs) > 10000 && currentSpeedMps < 0.4) {
      currentSpeedMps = 0;
    }

    // Hydration reminder (outdoor)
    if (isOutdoor() && settings.hydration && (elapsedSec - lastHydrationSec) >= settings.hydrationMin * 60) {
      lastHydrationSec = elapsedSec;
      showHydration();
    }

    updateMetricsDisplay();
  }, 1000);
}

function onGPS(pos) {
  const { latitude, longitude, altitude, speed } = pos.coords;
  updateMarker(latitude, longitude);
  map.panTo([latitude, longitude]);

  if (state !== 'active') return;
  const now = Date.now();
  if (typeof speed === 'number' && speed >= 0) {
    currentSpeedMps = speed;
  }
  if (lastCoord) {
    const d = haversine(lastCoord.lat, lastCoord.lon, latitude, longitude);
    if (d > 1.5 && d < 120) {
      distanceM += d;
      lastMoveTs = now;
      if (typeof altitude === 'number' && typeof lastCoord.alt === 'number') {
        const diff = altitude - lastCoord.alt;
        if (diff > 0.5) ascentM += diff;
        const grade = (diff / d) * 100;
        if (Math.abs(grade) < 35) {
          maxGrade = Math.max(maxGrade, grade);
          document.getElementById('gradeVal').textContent = `${grade.toFixed(1)}%`;
        }
      }
      if (!isCycling()) steps += Math.round(d / 0.78);
    }
  }
  if (typeof altitude === 'number') elevationM = altitude;
  if (currentSpeedMps > maxSpeedMps) maxSpeedMps = currentSpeedMps;
  lastCoord = { lat: latitude, lon: longitude, alt: altitude };
  route.push({ lat: latitude, lon: longitude, alt: altitude || 0, t: now });
  routeLine.addLatLng([latitude, longitude]);
  updateMetricsDisplay();
}

async function finishWorkout() {
  clearInterval(timerInterval);
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  const endDate = new Date();
  const avgSpeedMps = elapsedSec > 0 ? distanceM / elapsedSec : 0;
  const avgHR = hrSamples.length ? Math.round(hrSamples.reduce((a, b) => a + b, 0) / hrSamples.length) : null;

  const record = {
    id: Date.now(),
    startDate: (startDate || endDate).toISOString(),
    endDate: endDate.toISOString(),
    workout: settings.workout,
    exportName: EXPORT_NAMES[settings.workout] || 'Outdoor Bike',
    durationSec: elapsedSec,
    distanceM,
    avgSpeedMps,
    maxSpeedMps,
    calories: Math.round(calories),
    ascentM: Math.round(ascentM),
    maxGrade: Number(maxGrade.toFixed(1)),
    avgHR,
    steps,
    routeCount: route.length
  };

  rides.unshift(record);
  localStorage.setItem('cycomp_rides', JSON.stringify(rides));
  renderHistory();

  state = 'idle';
  document.getElementById('finishBtn').classList.add('hidden');
  updateStartPauseLabel();
  speak(settings.lang === 'ar' ? 'تم حفظ التمرين' : settings.lang === 'tr' ? 'Antrenman kaydedildi' : 'Workout saved');

  // Auto-sync to Google Sheets
  if (settings.sheetsEnabled && settings.sheetsUrl) {
    syncToGoogleSheets(record);
  }
}

async function syncToGoogleSheets(r) {
  const statusEl = document.getElementById('sheetsStatus');
  const d = new Date(r.startDate);
  const e = new Date(r.endDate);
  const payload = {
    date: d.toISOString().slice(0, 10),
    startTime: d.toTimeString().slice(0, 8),
    endTime: e.toTimeString().slice(0, 8),
    workoutType: r.exportName,
    durationMin: (r.durationSec / 60).toFixed(1),
    distance: `${formatDistance(r.distanceM)} ${settings.units === 'metric' ? 'km' : 'mi'}`,
    avgSpeed: `${formatSpeed(r.avgSpeedMps)} ${settings.units === 'metric' ? 'km/h' : 'mph'}`,
    maxSpeed: `${formatSpeed(r.maxSpeedMps)} ${settings.units === 'metric' ? 'km/h' : 'mph'}`,
    calories: r.calories,
    ascent: `${r.ascentM} m`,
    maxInclination: `${r.maxGrade}%`,
    avgRPM: '',
    avgPulse: r.avgHR ? `${r.avgHR}` : '',
    steps: r.steps,
    gpsPoints: r.routeCount
  };
  try {
    await fetch(settings.sheetsUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    statusEl.textContent = `Synced ✓ (${new Date().toTimeString().slice(0, 8)})`;
  } catch {
    statusEl.textContent = 'Offline — could not reach Google Sheets';
  }
}

function updateStartPauseLabel() {
  const btn = document.getElementById('startPauseBtn');
  if (state === 'idle') btn.innerHTML = `▶ ${t('start')}`;
  else if (state === 'active') btn.innerHTML = `⏸ ${t('pause')}`;
  else btn.innerHTML = `▶ ${t('resume')}`;
}

function formatSpeed(mps) {
  return (settings.units === 'metric' ? mps * 3.6 : mps * 2.23694).toFixed(1);
}
function formatDistance(m) {
  return (settings.units === 'metric' ? m / 1000 : m / 1609.344).toFixed(2);
}
function formatDuration(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function getSpeedZone(kmh) {
  const thresholds = isCycling() ? [12, 20, 28, 36] : (settings.workout.includes('Run') ? [7, 10, 13, 16] : [3, 4.5, 6, 7.5]);
  if (kmh < thresholds[0]) return 1;
  if (kmh < thresholds[1]) return 2;
  if (kmh < thresholds[2]) return 3;
  if (kmh < thresholds[3]) return 4;
  return 5;
}

function updateMetricsDisplay() {
  const isMetric = settings.units === 'metric';
  document.getElementById('speedVal').textContent = formatSpeed(currentSpeedMps);
  document.getElementById('speedUnit').textContent = isMetric ? 'km/h' : 'mph';
  document.getElementById('avgSpeedVal').textContent = formatSpeed(elapsedSec > 0 ? distanceM / elapsedSec : 0);
  document.getElementById('maxSpeedVal').textContent = formatSpeed(maxSpeedMps);
  document.getElementById('durationVal').textContent = formatDuration(elapsedSec);
  document.getElementById('distanceVal').textContent = formatDistance(distanceM);
  document.getElementById('distanceUnit').textContent = isMetric ? 'km' : 'mi';
  document.getElementById('caloriesVal').textContent = Math.round(calories);
  document.getElementById('elevVal').textContent = isMetric ? Math.round(elevationM) : Math.round(elevationM * 3.28084);
  document.getElementById('elevUnit').textContent = isMetric ? 'm' : 'ft';
  document.getElementById('cadenceStepsVal').textContent = isCycling() ? 0 : (elapsedSec > 0 ? Math.round(steps / (elapsedSec / 3600)) : 0);

  const z = getSpeedZone(currentSpeedMps * 3.6);
  const speedCard = document.getElementById('speedCard');
  speedCard.className = `glass-card speed-card zone-${z}`;
  document.getElementById('speedZoneBadge').textContent = `Z${z}`;
}

// Bluetooth Heart Rate & Cycling Sensors (Web Bluetooth API)
async function connectBluetoothHR() {
  const statusEl = document.getElementById('bleStatus');
  if (!navigator.bluetooth) {
    statusEl.textContent = settings.lang === 'ar'
      ? 'متصفح Safari على الآيفون لا يدعم البلوتوث للمواقع (Web Bluetooth). استخدم تطبيق CyComp الأصلي على الآيفون أو متصفح Bluefy / Chrome.'
      : 'Apple Safari on iOS does not support Web Bluetooth. Use the native CyComp iPhone app, or open this link in Chrome (Android/Mac) or Bluefy (iOS).';
    return;
  }
  try {
    const device = await navigator.bluetooth.requestDevice({
      filters: [
        { services: ['heart_rate'] },
        { services: ['cycling_speed_and_cadence'] }
      ],
      optionalServices: ['heart_rate', 'cycling_speed_and_cadence', 'battery_service']
    });
    const server = await device.gatt.connect();
    try {
      const service = await server.getPrimaryService('heart_rate');
      const char = await service.getCharacteristic('heart_rate_measurement');
      await char.startNotifications();
      char.addEventListener('characteristicvaluechanged', (e) => {
        const val = e.target.value;
        const flags = val.getUint8(0);
        const hr = (flags & 1) ? val.getUint16(1, true) : val.getUint8(1);
        currentHR = hr;
        if (state === 'active') hrSamples.push(hr);
        document.getElementById('hrVal').textContent = hr;
        const pct = hr / (220 - settings.age);
        const hz = pct < 0.6 ? 1 : pct < 0.7 ? 2 : pct < 0.8 ? 3 : pct < 0.9 ? 4 : 5;
        document.getElementById('hrZoneBadge').textContent = `Z${hz}`;
      });
    } catch {}
    statusEl.textContent = `Connected: ${device.name || 'Bluetooth Sensor'} ✓`;
  } catch (err) {
    statusEl.textContent = `Bluetooth: ${err.message}`;
  }
}

// Bike Bell (Synthesized Web Audio)
function ringBikeBell() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [1760, 2637, 3520].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.25 / (i + 1), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.1);
    });
  } catch {}
}

function speak(text) {
  if (!settings.voice || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = settings.lang === 'ar' ? 'ar-SA' : settings.lang === 'tr' ? 'tr-TR' : 'en-US';
  speechSynthesis.speak(u);
}

function showHydration() {
  document.getElementById('hydrationBanner').classList.remove('hidden');
  speak(t('hydrationToast'));
  setTimeout(hideHydration, 8000);
}
function hideHydration() {
  document.getElementById('hydrationBanner').classList.add('hidden');
}

function shareLiveLocation() {
  if (!lastCoord) {
    alert('Waiting for GPS location...');
    return;
  }
  const url = `https://maps.google.com/?q=${lastCoord.lat},${lastCoord.lon}`;
  if (navigator.share) {
    navigator.share({ title: 'CyComp Live Location', text: 'Track my live CyComp workout:', url });
  } else {
    navigator.clipboard?.writeText(url);
    alert(`Location copied: ${url}`);
  }
}

// History & CSV Export
function renderHistory() {
  const list = document.getElementById('historyList');
  if (!rides.length) {
    list.innerHTML = `<div class="settings-card" style="text-align:center;color:var(--text-dim)">${t('noHistory')}</div>`;
    return;
  }
  list.innerHTML = rides.map((r) => `
    <div class="history-item">
      <div class="history-top">
        <strong>${t('mode_' + r.workout)}</strong>
        <small style="color:var(--text-dim)">${new Date(r.startDate).toLocaleString()}</small>
      </div>
      <div class="history-stats">
        <span>⏱ ${formatDuration(r.durationSec)}</span>
        <span>📏 ${formatDistance(r.distanceM)} ${settings.units === 'metric' ? 'km' : 'mi'}</span>
        <span>🔥 ${r.calories} kcal</span>
        ${r.avgHR ? `<span>❤️ ${r.avgHR} bpm</span>` : ''}
      </div>
    </div>
  `).join('');
}

function exportAllCSV() {
  if (!rides.length) return;
  const header = 'Date,Start Time,Workout Type,Duration (min),Distance,Avg Speed,Max Speed,Calories,Avg HR,Steps\n';
  const rows = rides.map((r) => {
    const d = new Date(r.startDate);
    return [
      d.toISOString().slice(0, 10),
      d.toTimeString().slice(0, 8),
      r.exportName,
      (r.durationSec / 60).toFixed(1),
      formatDistance(r.distanceM),
      formatSpeed(r.avgSpeedMps),
      formatSpeed(r.maxSpeedMps),
      r.calories,
      r.avgHR || '',
      r.steps
    ].join(',');
  }).join('\n');
  const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `CyComp_Workouts_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

function openHelpModal() {
  const content = document.getElementById('helpContent');
  if (settings.lang === 'ar') {
    content.innerHTML = `
      <h4>استخدام التطبيق</h4>
      <p>اضغط على اسم التمرين أعلى الشاشة للتبديل بين 6 تمارين (دراجة متحركة/ثابتة، مشي، ركض). اضغط «ابدأ» لتسجيل السرعة والمسافة والخريطة والسعرات.</p>
      <h4>الموسيقى والجرس والماء</h4>
      <p>استخدم زر «الموسيقى» للوصول إلى 7 تطبيقات موسيقى (Apple Music، Spotify، YouTube Music، أنغامي، Amazon Music، SoundCloud، TuneIn) وزر الجرس للتنبيه.</p>
      <h4>المزامنة والتصدير</h4>
      <p>يتم إرسال كل تمرين تلقائياً إلى جدول Google Sheets الخاص بك عند الضغط على «إنهاء»، كما يمكنك تصدير السجل كملف Excel (CSV).</p>
    `;
  } else if (settings.lang === 'tr') {
    content.innerHTML = `
      <h4>Kullanım</h4>
      <p>6 antrenman modu arasında geçiş yapmak için üstteki antrenman adına dokunun. Hız, mesafe, harita ve kalori kaydı için Başlat'a basın.</p>
      <h4>Müzik, Zil ve Su Hatırlatıcısı</h4>
      <p>7 müzik uygulamasına (Apple Music, Spotify, YouTube Music, Anghami, Amazon Music, SoundCloud, TuneIn) Müzik düğmesinden ulaşabilirsiniz.</p>
      <h4>Google E-Tablolar ve Dışa Aktarma</h4>
      <p>Bitir'e dokunduğunuzda her antrenman otomatik olarak Google E-Tablonuza eklenir.</p>
    `;
  } else {
    content.innerHTML = `
      <h4>Using CyComp Pro Web</h4>
      <p>Tap the workout pill at the top to switch between all 6 workouts (Outdoor/Indoor Bike, Walk, Run). Tap START to record live GPS speed, distance, elevation, calories, and route map.</p>
      <h4>Music, Bell & Hydration</h4>
      <p>Tap Music to launch Apple Music, Spotify, YouTube Music, Anghami, Amazon Music, SoundCloud, or TuneIn. Tap the bell icon to ring the bike bell.</p>
      <h4>Google Sheets Auto-Sync & Excel Export</h4>
      <p>Every finished workout automatically syncs to your Google Sheet, and you can export all history as an Excel CSV file.</p>
    `;
  }
  document.getElementById('helpModal').classList.remove('hidden');
}
function closeHelpModal(e) { if (e.target.id === 'helpModal') e.target.classList.add('hidden'); }

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (v) => v * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
