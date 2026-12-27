/* ============================================================
   EXCEL EXPORT (matches the original workbook's sheet layout)
   ============================================================ */
function sheetNameFor(base, used){
  var n = String(base||'ورقة').replace(/[\\\/\?\*\[\]:]/g,' ').trim();
  n = n.slice(0,28).replace(/[\s(\[]+$/,'');
  var name = n, i = 2;
  while(used[name]){ name = n.slice(0,25) + ' ' + i; i++; }
  used[name] = true;
  return name;
}

const MINISTRY_LAYOUT = {"ICU Incidence": {"cells": [[1, 1, "Incidence of ICUs Infections by Hospital"], [2, 3, "نوفمبر"], [2, 4, "Month: "], [2, 21, "Year: 2026"], [3, 1, "اسم المستشفى"], [3, 2, "المحافظة"], [3, 3, "الجهة التابعة"], [3, 4, "الترصد (ورقي /إلكتروني)"], [3, 5, " Incidence of ICU-acquired infections per 1000 patient days, by hospital"], [3, 13, "Incidence of ICU-acquired Infections per 1000 patient days, by Hospital"], [3, 25, "Incidence of Surgical Site Infections by Hospital"], [4, 5, "No. of reporting  ICUs"], [4, 6, "Total ICU-acquired infections"], [4, 9, "Total BSIs (Device+Non device)"], [4, 11, "Total Pneumonia (device+non device)"], [4, 13, "CLABSI"], [4, 17, "VAP"], [4, 21, "CAUTI"], [4, 25, "Type of Surgical Site Infections"], [5, 13, "No. of"], [5, 14, "CL"], [5, 15, "Incidence"], [5, 16, "CL"], [5, 17, "No. of "], [5, 18, "MV"], [5, 19, "Incidence"], [5, 20, "MV"], [5, 21, "No. of "], [5, 22, "UC"], [5, 23, "Incidence"], [5, 24, "UC"], [5, 25, "Superficial SSIs"], [5, 27, "Deep SSIs"], [5, 29, "Organ/Space SSIs"], [6, 6, "No."], [6, 7, "Patient"], [6, 8, "Incidence"], [6, 9, "No."], [6, 10, "Incidence"], [6, 11, "No."], [6, 12, "Incidence"], [6, 13, "Infections"], [6, 14, "Days"], [6, 16, "Utilization"], [6, 17, "Infections"], [6, 18, "Days"], [6, 20, "Utilization"], [6, 21, "Infections"], [6, 22, "Days"], [6, 24, "Utilization"], [6, 25, "No."], [6, 26, "Inc."], [6, 27, "No."], [6, 28, "Inc."], [6, 29, "No."], [6, 30, "Inc."], [10, 1, "مسئول ترصد مكافحة العدوى"], [10, 9, "رئيس فريق مكافحة العدوى"], [10, 19, "يعتمد ؛"], [11, 19, "مدير المستشفى"]], "merges": [[21, 24, 2, 2], [5, 12, 3, 3], [4, 4, 3, 7], [8, 8, 6, 7], [1, 5, 11, 11], [10, 10, 6, 7], [6, 8, 4, 5], [18, 18, 6, 7], [19, 19, 5, 7], [25, 26, 5, 5], [22, 22, 6, 7], [27, 28, 5, 5], [5, 5, 4, 7], [13, 16, 4, 4], [9, 10, 4, 5], [11, 12, 4, 5], [19, 23, 11, 11], [21, 24, 4, 4], [13, 13, 6, 7], [3, 3, 3, 7], [13, 24, 3, 3], [17, 17, 6, 7], [1, 5, 12, 12], [19, 23, 10, 10], [12, 12, 6, 7], [2, 2, 3, 7], [14, 14, 6, 7], [29, 30, 5, 5], [23, 23, 5, 7], [15, 15, 5, 7], [17, 20, 4, 4], [1, 5, 10, 10], [25, 30, 3, 3], [9, 13, 10, 10], [9, 9, 6, 7], [1, 1, 3, 7], [11, 11, 6, 7], [1, 24, 1, 1], [21, 21, 6, 7], [25, 30, 4, 4], [6, 6, 6, 7]], "widths": {"1": 16.82, "5": 14.18, "6": 7.54, "7": 11.54, "8": 15.45, "9": 7.54, "10": 16.18, "11": 7.54, "12": 14.82, "13": 15.18, "14": 10.45, "15": 16.54, "16": 15.54, "18": 10.45, "19": 14.45, "20": 16.18, "21": 15.54, "22": 10.45, "23": 15.45, "24": 15.54, "31": 9.0}, "heights": {"1": 69.0, "2": 69.0, "3": 66.0, "4": 47.25, "5": 47.25, "6": 47.25, "7": 47.25, "8": 202.5, "9": 24.65, "10": 36.0, "11": 36.0, "12": 36.0, "13": 36.0, "14": 24.65, "15": 24.65, "16": 24.65, "17": 24.65, "18": 24.65, "19": 24.65, "20": 24.65, "21": 24.65}, "maxRow": 114, "maxCol": 30, "dataStart": 8, "footer": null}, "SSI incidence": {"cells": [[1, 1, "Incidence of Surgical Site Infections by Hospital"], [2, 3, "نوفمبر"], [2, 4, "Month: "], [2, 29, "Year: 2026"], [3, 1, "المستشفى"], [3, 2, "المحافظة"], [3, 3, "الجهة التابعة"], [3, 4, "الترصد (ورقي /إلكتروني)"], [3, 5, "Abdominal hysterectomy"], [3, 8, "Appendectomy"], [3, 11, "Cholecystectomy"], [3, 14, "Hip & Knee prosthesis"], [3, 17, "CABG"], [3, 20, "Open reduction of fracture"], [3, 23, "Cataract"], [3, 26, "Cesarean Section"], [3, 29, "Total Operations"], [3, 32, "Type of Surgical Site Infections"], [4, 5, "No. of Operations"], [4, 6, "No. of SSIs"], [4, 7, "SSI Incidence"], [4, 8, "No. of Operations"], [4, 9, "No. of SSIs"], [4, 10, "SSI Incidence"], [4, 11, "No. of Operations"], [4, 12, "No. of SSIs"], [4, 13, "SSI Incidence"], [4, 14, "No. of Operations"], [4, 15, "No. of SSIs"], [4, 16, "SSI Incidence"], [4, 17, "No. of Operations"], [4, 18, "No. of SSIs"], [4, 19, "SSI Incidence"], [4, 20, "No. of Operations"], [4, 21, "No. of SSIs"], [4, 22, "SSI Incidence"], [4, 23, "No. of Operations"], [4, 24, "No. of SSIs"], [4, 25, "SSI Incidence"], [4, 26, "No. of Operations"], [4, 27, "No. of SSIs"], [4, 28, "SSI Incidence"], [4, 29, "No. of Operations"], [4, 30, "No. of SSIs"], [4, 31, "SSI Incidence"], [4, 32, "Superficial SSIs"], [4, 34, "Deep\n SSIs"], [4, 36, "Organ/Space SSIs"], [5, 32, "No."], [5, 33, "Inc."], [5, 34, "No."], [5, 35, "Inc."], [5, 36, "No."], [5, 37, "Inc."], [8, 1, "مسئول ترصد مكافحة العدوى"], [8, 16, "رئيس فريق مكافحة العدوى"], [8, 31, "يعتمد ؛"], [9, 31, "مدير المستشفى"]], "merges": [[18, 18, 4, 5], [20, 20, 4, 5], [22, 22, 4, 5], [5, 5, 4, 5], [28, 28, 4, 5], [15, 15, 4, 5], [32, 33, 4, 4], [34, 35, 4, 4], [17, 17, 4, 5], [3, 3, 3, 5], [10, 10, 4, 5], [27, 27, 4, 5], [12, 12, 4, 5], [29, 29, 4, 5], [16, 20, 8, 8], [2, 2, 3, 5], [31, 35, 8, 8], [29, 34, 2, 2], [7, 7, 4, 5], [24, 24, 4, 5], [9, 9, 4, 5], [26, 26, 4, 5], [11, 11, 4, 5], [30, 30, 4, 5], [19, 19, 4, 5], [1, 5, 8, 8], [1, 37, 1, 1], [21, 21, 4, 5], [31, 35, 9, 9], [36, 37, 4, 4], [13, 13, 4, 5], [6, 6, 4, 5], [23, 23, 4, 5], [1, 5, 10, 10], [8, 8, 4, 5], [14, 14, 4, 5], [1, 1, 3, 5], [31, 31, 4, 5], [16, 16, 4, 5], [25, 25, 4, 5], [4, 4, 3, 5], [1, 5, 9, 9]], "widths": {"1": 16.45, "2": 16.45, "3": 15.27, "5": 7.0, "29": 9.18, "31": 12.18, "32": 7.82, "34": 7.54, "36": 8.82, "38": 9.0}, "heights": {"1": 63.75, "2": 51.0, "3": 89.25, "4": 102.0, "5": 69.0, "6": 138.0, "8": 36.0, "9": 36.0, "10": 36.0, "11": 23.25, "12": 23.25, "13": 21.75, "14": 35.25, "15": 24.0, "17": 24.0, "18": 13.5, "19": 24.0, "20": 14.25}, "maxRow": 145, "maxCol": 37, "dataStart": 6, "footer": null}, "أقسام الرعايات المركزة": {"cells": [[1, 1, "السرد الخطى لحالات العدوى بأقسام الرعاية المركزة "], [2, 2, "المحافظة:"], [2, 3, "مطروح"], [3, 2, "الشهر:"], [3, 3, "نوفمبر"], [3, 9, "الأجهزة الاختراقية"], [4, 1, "م"], [4, 2, " المستشفى"], [4, 3, "الجهة التابعة"], [4, 4, "القسم"], [4, 5, "اسم المريض"], [4, 6, "الرقم الطبي"], [4, 7, "تاريخ الدخول"], [4, 8, "التشخيص عند الدخول"], [4, 9, "VENT /FOLEY/CVC"], [4, 10, "تاريخ تركيب الأجهزة الاختراقية"], [4, 11, "تاريخ ظهور العدوى"], [4, 12, "نوع العدوى"], [4, 13, " الأعراض"], [4, 14, "تاريخ سحب المزرعة"], [4, 15, "تاريخ ظهور نتيجة المزرعة"], [4, 16, "نوع الميكروب"], [4, 17, "نمط المقاومة"], [4, 18, "تاريخ تطبيق احتياطات العزل"], [4, 19, "نتائج التحاليل"], [4, 20, "نتيجة الأشعة"], [4, 21, "تاريخ الأشعة"], [4, 22, "تاريخ الخروج"], [4, 23, "الحالة عند الخروج"], [25, 1, "معدل حدوث عدوى..........بمستشفى ............ =...................لكل 1000 يوم إقامة وعدد حالات العدوى =   (     )  ايام الاقامة  (       ) "], [27, 1, "معدل حدوث عدوى..........بمستشفى ............ =...................لكل 1000 يوم تركيب جهاز أختراقى وعدد حالات العدوى =   (     )  ايام تركيب الجهاز  (       ) "], [29, 1, "هام : يتم الإبلاغ الفوري لإدارة مكافحة العدوى بالوزارة عن حالات تفشي العدوى (حالتين أو أكثر عدوى مكتسبة من الرعاية الصحية  بنفس الميكروب ونفس نمط المقاومة)"], [30, 3, "يتم   إرفاق صور المزارع معتمدة  لحالات العدوى و تقرير بالإجراءات التى تم إتخاذها لخفض معدلات العدوى المرتفعة و لتنشيط الترصد في حال صفرية المعدلات"], [32, 2, "مسئول الترصد"], [32, 9, "رئيس فريق مكافحة العدوى"], [32, 18, "مدير المستشفى"]], "merges": [[9, 11, 32, 32], [1, 23, 1, 1], [2, 3, 32, 32], [3, 15, 30, 30], [18, 21, 32, 32]], "widths": {"1": 2.09, "2": 18.0, "3": 24.63, "4": 8.09, "5": 21.0, "6": 7.36, "7": 11.36, "8": 25.09, "9": 15.27, "10": 11.36, "12": 6.45, "13": 27.0, "14": 11.36, "16": 24.45, "17": 7.73, "18": 11.36, "19": 8.54, "20": 11.82, "21": 13.27, "22": 11.36, "23": 5.27, "24": 8.54, "32": 8.54, "33": 13.0, "34": 8.54}, "heights": {"1": 37.5, "2": 15.0, "3": 15.55, "4": 113.15, "5": 46.75, "6": 16.55, "7": 39.75, "8": 39.75, "9": 39.75, "10": 39.75, "11": 39.75, "12": 39.75, "13": 39.75, "14": 39.75, "15": 39.75, "16": 39.75, "17": 39.75, "18": 39.75, "19": 39.75, "20": 39.75, "21": 39.75, "22": 39.75, "23": 39.75, "25": 21.0, "26": 21.0, "27": 21.0, "28": 21.0, "29": 23.5, "30": 39.0, "32": 23.5}, "maxRow": 32, "maxCol": 34, "dataStart": 5, "footer": 25}, "الرعاية المركزة لحديثى الولادة": {"cells": [[1, 1, "السرد الخطى لحالات العدوى بأقسام الرعاية المركزة للأطفال حديثى الولادة"], [2, 2, "المحافظة:"], [2, 3, "مطروح"], [3, 2, "الشهر:"], [3, 3, "نوفمبر"], [5, 1, "م"], [5, 2, "اسم المستشفي"], [5, 3, "الجهة التابعة"], [5, 4, "اسم المريض"], [5, 5, "الرقم الطبي"], [5, 6, "تاريخ الدخول"], [5, 7, "تاريخ الولادة"], [5, 8, "مكان الولادة"], [5, 9, "الوزن عند الولادة"], [5, 10, "التشخيص عند الدخول"], [5, 11, "الأجهزة الاختراقية"], [5, 12, "تاريخ تركيب الاجهزة الاختراقية"], [5, 13, "تاريخ ظهور العدوى"], [5, 14, "نوع العدوى"], [5, 15, "تشخيص العدوى (عدوى منشآت صحية / عدوى عند الدخول)"], [5, 16, " الأعراض"], [5, 17, "تاريخ سحب المزرعة"], [5, 18, "نوع الميكروب"], [5, 19, "نمط المقاومة"], [5, 20, "تاريخ عمل الأشعة"], [5, 21, "نتيجة الأشعة"], [5, 22, "تاريخ تطبيق احتياطات العزل"], [5, 23, "نتائج التحاليل"], [5, 24, "المضاد الحيوى"], [5, 25, "تاريخ الخروج"], [5, 26, "الحالة عند الخروج"], [24, 1, "معدل حدوث عدوى..........بمستشفى ............ =...................لكل 1000 يوم تركيب جهاز أختراقى وعدد حالات العدوى =   (     )  ايام تركيب الجهاز  (       ) "], [26, 1, "هام : يتم الإبلاغ الفوري لإدارة مكافحة العدوى بالوزارة عن حالات تفشي العدوى (حالتين أو أكثر عدوى مكتسبة من الرعاية الصحية  بنفس الميكروب ونفس نمط المقاومة)"], [27, 3, "يتم   إرفاق صور المزارع معتمدة  لحالات العدوى و تقرير بالإجراءات التى تم إتخاذها لخفض معدلات العدوى المرتفعة و لتنشيط الترصد في حال صفرية المعدلات"], [29, 2, "مسئول الترصد"], [29, 11, "رئيس فريق مكافحة العدوى"], [29, 22, "مدير المستشفى"]], "merges": [[2, 3, 29, 29], [1, 26, 1, 1], [11, 14, 29, 29], [13, 15, 31, 31], [22, 25, 29, 29]], "widths": {"1": 4.82, "2": 11.27, "3": 12.0, "4": 14.45, "5": 11.45, "6": 12.0, "8": 11.45, "9": 10.45, "10": 13.18, "11": 14.54, "12": 18.73, "13": 14.0, "14": 10.54, "15": 8.54, "16": 16.45, "17": 12.18, "18": 11.82, "19": 12.18, "20": 15.73, "21": 14.27, "22": 16.0, "23": 12.45, "24": 16.0, "25": 13.27, "26": 12.73, "27": 8.54}, "heights": {"1": 32.25, "2": 38.15, "3": 18.95, "4": 4.5, "5": 158.25, "6": 66.0, "7": 66.0, "8": 66.0, "9": 66.0, "10": 66.0, "11": 66.0, "12": 66.0, "13": 66.0, "14": 66.0, "15": 66.0, "16": 66.0, "17": 66.0, "18": 66.0, "19": 66.0, "20": 66.0, "21": 16.5, "22": 21.0, "23": 21.0, "24": 21.0, "25": 10.5, "26": 21.0, "27": 21.0, "29": 23.5, "31": 24.75}, "maxRow": 33, "maxCol": 26, "dataStart": 6, "footer": 24}, "العمليات الجراحية": {"cells": [[1, 1, "السرد الخطى لحالات عدوى موضع القطع الجراحى"], [2, 4, "المحافظة:"], [2, 5, "مطروح"], [3, 4, "الشهر:"], [3, 5, "نوفمبر"], [5, 1, "م"], [5, 2, "اسم المستشفى"], [5, 3, "الجهة التابعة"], [5, 4, "اسم المريض"], [5, 5, "الرقم الطبي"], [5, 6, "السن"], [5, 7, "تاريخ الدخول"], [5, 8, "التشخيص عند الدخول"], [5, 9, "نوع العملية"], [5, 10, "تاريخ إجراء العملية"], [5, 11, "تاريخ ظهور العدوى"], [5, 12, "تاريخ سحب المزرعة"], [5, 13, "الميكروب"], [5, 14, "نمط المقاومة"], [5, 15, "تصنيف عدوى موضع القطع الجراحي"], [5, 16, "الطبيب الجراح"], [5, 17, "الجراح المساعد"], [5, 18, "رقم غرفة العمليات"], [5, 19, " الأعراض"], [5, 20, "عوامل الخطورة للمريض"], [5, 21, "المضاد الحيوى الوقائي"], [5, 22, "المضاد الحيوى بعد العملية"], [5, 23, "تاريخ الخروج"], [5, 24, "الحالة عند الخروج"], [20, 3, "هام : يتم الإبلاغ الفوري لإدارة مكافحة العدوى بالوزارة عن حالات تفشي العدوى (حالتين أو أكثر عدوى مكتسبة من الرعاية الصحية  بنفس الميكروب ونفس نمط المقاومة)"], [21, 4, "يتم   إرفاق صور المزارع معتمدة  لحالات العدوى و تقرير بالإجراءات التى تم إتخاذها لخفض معدلات العدوى المرتفعة و لتنشيط الترصد في حال صفرية المعدلات"], [24, 2, "مسئول الترصد"], [24, 11, "رئيس فريق مكافحة العدوى"], [24, 19, "مدير المستشفى"]], "merges": [[3, 20, 20, 20], [2, 3, 24, 24], [3, 21, 31, 31], [3, 21, 28, 28], [4, 20, 21, 21], [11, 14, 24, 24], [1, 24, 1, 1], [1, 25, 17, 17], [23, 25, 26, 26], [9, 10, 26, 26], [19, 22, 24, 24], [3, 21, 30, 30]], "widths": {"1": 6.45, "2": 15.18, "3": 10.82, "4": 17.27, "5": 9.27, "6": 7.0, "7": 10.82, "12": 10.0, "13": 9.73, "15": 10.82, "19": 10.0, "20": 10.82, "25": 15.18, "26": 8.54}, "heights": {"1": 35.25, "2": 35.25, "3": 35.25, "4": 35.25, "5": 160.5, "6": 54.0, "7": 54.0, "8": 54.0, "9": 54.0, "10": 54.0, "11": 54.0, "12": 54.0, "13": 54.0, "14": 54.0, "15": 54.0, "16": 10.0, "17": 34.5, "19": 21.0, "20": 23.5, "21": 23.5, "22": 31.5, "24": 23.5, "25": 18.5, "28": 26.0, "30": 26.0, "31": 26.0}, "maxRow": 31, "maxCol": 33, "dataStart": 6, "footer": 20}, "مرجعيات": {"cells": [[4, 2, "INF"], [4, 4, "DEP"], [5, 2, "HAP"], [5, 4, "ICU"], [5, 6, "عمود1"], [5, 8, "عمود1"], [6, 2, "VAP"], [6, 4, "CCU"], [6, 6, "عدوى منشآت صحية"], [6, 8, "Superficial SSIs"], [7, 2, "BSI"], [7, 4, "NICU"], [7, 6, "عدوى عند الدخول"], [7, 8, "Deep SSIs"], [8, 2, "Clinical BSI"], [8, 4, "PICU"], [8, 8, "Organ/Space SSIs"], [9, 2, "CLABSI"], [9, 4, "SICU"], [10, 2, "Clinical CLABSI"], [11, 2, "UTI"], [12, 2, "CAUTI"]], "merges": [], "widths": {"8": 12.45}, "heights": {}, "maxRow": 12, "maxCol": 8, "dataStart": null, "footer": null}};

/* ============================================================
   MINISTRY PACK EXPORT — نفس شيتات نماذج الوزارة المعتمدة
   ============================================================ */
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function ministryPeriod(){
  var p = (state.facility && state.facility.period) ? String(state.facility.period) : '';
  var month = '', year = '';
  for(var i=0;i<AR_MONTHS.length;i++){ if(p.indexOf(AR_MONTHS[i]) >= 0) month = AR_MONTHS[i]; }
  var ym = p.match(/(20\d{2})/); if(ym) year = ym[1];
  if(!month) month = AR_MONTHS[new Date().getMonth()];
  if(!year) year = String(new Date().getFullYear());
  return { month: month, year: year, prevYear: String(parseInt(year,10)-1) };
}
function ministryGovernorate(){
  var g = (state.facility && state.facility.governorate) ? String(state.facility.governorate) : '';
  if(g) return g;
  var d = (state.facility && state.facility.directorate) ? String(state.facility.directorate) : '';
  var m = d.match(/ب([\u0600-\u06FF ]+)$/);
  return m ? m[1].trim() : '';
}
function ministryReportingType(){
  var r = (state.facility && state.facility.reporting) ? String(state.facility.reporting) : '';
  return r || 'إلكتروني';
}
function isIcuDept(d){
  // الحضانة (سجل بفئات الوزن) منفصلة عن الرعايات المركزة بحكم القرار،
  // حتى لو العلامة القديمة متسجّلة عليها في بيانات محفوظة.
  if(d.kind === 'weight') return false;
  if(typeof d.icu === 'boolean') return d.icu;
  return /ICU|CCU|SICU|BICU|PICU|NICU|عناية|رعاية مركزة|حضانة/i.test(d.name || '');
}
function isNicuDept(d){ return d.kind === 'weight'; }
function mRate(n, d, mult){ return (num(d) > 0) ? (num(n) / num(d) * mult) : ''; }
/* نسخة الحساب جاية من app-1.js. لو المتصفح لسه محمّل نسخة قديمة منه، منكسرش الصفحة. */
function calcVersion(){ return (typeof CALC_VERSION === 'undefined') ? '' : CALC_VERSION; }

function ministryIcuNumbers(){
  var deps = (state.departments||[]).filter(isIcuDept);
  var ids = deps.map(function(d){ return d.id; });
  var pd=0, cl=0, mv=0, uc=0;
  var perDept = {};
  deps.forEach(function(d){
    var c = computeDept(d);
    perDept[d.id] = c;
    pd += num(c.patientDays); cl += num(c.cvcDays); mv += num(c.ventDays); uc += num(c.ucDays);
  });
  // نفس شرط التطبيق: الحالة لازم تكون عدوى مكتسبة (مش عدوى عند الدخول)
  var cases = (state.infectionCases||[]).filter(function(c){
    if(ids.indexOf(c.dept) < 0) return false;
    var day = calendarDay(c.admissionDate, c.onsetDate);
    return classifyHAI(day, 3).qualifies;
  });
  function cnt(list){ return cases.filter(function(c){ return list.indexOf(c.infectionType) >= 0; }).length; }
  // «عدد الرعايات المُبلِّغة» = الأقسام اللي عندها بيانات فعلية في الفترة:
  // أيام إقامة مسجّلة (سجل يومي أو رقم شهري) أو حالات مسجّلة. القسم الفاضي مش مبلّغ.
  var reportedIds = [], notReportingIds = [];
  deps.forEach(function(d){
    var hasDays = num(perDept[d.id].patientDays) > 0;
    var hasCases = cases.some(function(c){ return c.dept === d.id; });
    if(hasDays || hasCases) reportedIds.push(d.id); else notReportingIds.push(d.id);
  });
  // الحضانة منفصلة عن أرقام الرعايات المركزة: مش داخلة في أي رقم فوق،
  // وأرقامها بترجع في بلوك لوحده (nicu) عشان تتعرض وتتصدّر من غير ما تتعدّ مرتين.
  // الحضانة بتتقرا من كل الأقسام (مش من deps اللي هي الرعايات بس)
  var nicuDeps = (state.departments||[]).filter(isNicuDept);
  var nicuPd = 0, nicuDev = 0, nicuCases = 0;
  nicuDeps.forEach(function(d){
    var c = computeDept(d);
    nicuPd += num(c.patientDays); nicuDev += num(c.cvcDays) + num(c.ventDays) + num(c.ucDays);
  });
  if(nicuDeps.length){
    nicuCases = (state.infectionCases||[]).filter(function(c){
      if(!nicuDeps.some(function(d){ return d.id === c.dept; })) return false;
      return classifyHAI(calendarDay(c.admissionDate, c.onsetDate), 3).qualifies;
    }).length;
  }
  return { reporting: reportedIds.length, icusTotal: deps.length, reportingIds: reportedIds, notReportingIds: notReportingIds,
    nicuSeparate: true, nicuDeptIds: nicuDeps.map(function(d){ return d.id; }),
    nicuPatientDays: nicuPd, nicuDeviceDays: nicuDev, nicuCases: nicuCases,
    ids: ids, patientDays: pd, clDays: cl, mvDays: mv, ucDays: uc,
    total: cases.length,
    bsi: cnt(['CLABSI','Non-device BSI']),
    pneumonia: cnt(['VAP','VAE','HAP','NV-HAP']),
    clabsi: cnt(['CLABSI']),
    vap: cnt(['VAP','VAE']),
    cauti: cnt(['CAUTI']) };
}
function ministrySsiNumbers(){
  var rows = OP_TYPES.map(function(t){
    var tt = surgeryTypeTotals(t.id);
    return { label: t.label, ops: tt.operations, ssi: tt.ssiCases, rate: mRate(tt.ssiCases, tt.operations, 100) };
  });
  var ops = 0, ssi = 0;
  rows.forEach(function(r){ ops += num(r.ops); ssi += num(r.ssi); });
  var cls = { sup:0, deep:0, org:0 };
  (state.ssiCases||[]).forEach(function(c){
    if(c.classification === SSI_CLASS[0]) cls.sup++;
    else if(c.classification === SSI_CLASS[1]) cls.deep++;
    else if(c.classification === SSI_CLASS[2]) cls.org++;
  });
  return { rows: rows, ops: ops, ssi: ssi, rate: mRate(ssi, ops, 100), cls: cls };
}
function ministryBuildSheet(name, opts){
  opts = opts || {};
  var L = MINISTRY_LAYOUT[name];
  var shift = opts.shift || 0;
  var maxRow = L.maxRow + shift, maxCol = L.maxCol;
  var grid = [];
  for(var r=0;r<maxRow;r++){ grid.push(new Array(maxCol).fill(null)); }
  L.cells.forEach(function(c){
    var row = c[0]-1;
    if(shift && L.footer && c[0] >= L.footer) row += shift;
    grid[row][c[1]-1] = c[2];
  });
  (opts.overrides||[]).forEach(function(o){ grid[o[0]-1][o[1]-1] = o[2]; });
  (opts.data||[]).forEach(function(row, i){
    var rr = L.dataStart - 1 + i;
    for(var j=0;j<row.length;j++){
      var v = row[j];
      if(v === null || v === undefined || v === '') continue;
      grid[rr][j] = v;
    }
  });
  var ws = XLSX.utils.aoa_to_sheet(grid);
  ws['!ref'] = XLSX.utils.encode_range({ s:{r:0,c:0}, e:{r:maxRow-1,c:maxCol-1} });
  ws['!merges'] = L.merges.map(function(m){
    var rg = { s:{ r:m[2]-1, c:m[0]-1 }, e:{ r:m[3]-1, c:m[1]-1 } };
    if(shift && L.footer && (rg.s.r + 1) >= L.footer){ rg.s.r += shift; rg.e.r += shift; }
    return rg;
  });
  var cols = new Array(maxCol);
  Object.keys(L.widths).forEach(function(k){ cols[parseInt(k,10)-1] = { wch: L.widths[k] }; });
  ws['!cols'] = cols;
  var rowsArr = new Array(maxRow);
  Object.keys(L.heights).forEach(function(k){
    var idx = parseInt(k,10) - 1;
    if(shift && L.footer && (idx+1) >= L.footer) idx += shift;
    rowsArr[idx] = { hpt: L.heights[k] };
  });
  ws['!rows'] = rowsArr;
  (opts.formats||[]).forEach(function(f){
    if(ws[f[0]]) ws[f[0]].z = f[1];
  });
  return ws;
}
function ministrySheetICUIncidence(){
  var p = ministryPeriod(), icu = ministryIcuNumbers();
  var fac = (state.facility && state.facility.name) ? state.facility.name : '';
  var dir = (state.facility && state.facility.directorate) ? state.facility.directorate : '';
  var row = [];
  row[0] = fac; row[1] = ministryGovernorate(); row[2] = dir; row[3] = ministryReportingType();
  // «No. of reporting ICUs» = الأقسام اللي بلّغت فعلًا في الفترة (مش كل الأقسام المعرّفة)
  row[4] = icu.reporting; row[5] = icu.total; row[6] = icu.patientDays;
  row[7] = mRate(icu.total, icu.patientDays, 1000);
  row[8] = icu.bsi; row[9] = mRate(icu.bsi, icu.patientDays, 1000);
  row[10] = icu.pneumonia; row[11] = mRate(icu.pneumonia, icu.patientDays, 1000);
  row[12] = icu.clabsi; row[13] = icu.clDays;
  row[14] = mRate(icu.clabsi, icu.clDays, 1000); row[15] = mRate(icu.clDays, icu.patientDays, 100);
  row[16] = icu.vap; row[17] = icu.mvDays;
  row[18] = mRate(icu.vap, icu.mvDays, 1000); row[19] = mRate(icu.mvDays, icu.patientDays, 100);
  row[20] = icu.cauti; row[21] = icu.ucDays;
  row[22] = mRate(icu.cauti, icu.ucDays, 1000); row[23] = mRate(icu.ucDays, icu.patientDays, 100);
  // أنواع SSI (سطحي/عميق/عضو) — المقام = إجمالي العمليات، لأن بلوك الـ5 مجموعات اتشال
  var ssix = ministrySsiNumbers();
  row[24] = ssix.cls.sup; row[25] = mRate(ssix.cls.sup, ssix.ops, 100);
  row[26] = ssix.cls.deep; row[27] = mRate(ssix.cls.deep, ssix.ops, 100);
  row[28] = ssix.cls.org; row[29] = mRate(ssix.cls.org, ssix.ops, 100);
  return ministryBuildSheet('ICU Incidence', {
    data: [row],
    overrides: [[2,3,p.month],[2,21,'Year: '+p.year]],
    formats: [['H8','0.00'],['J8','0.00'],['L8','0.00'],['O8','0.00'],['P8','0.00'],['S8','0.00'],['T8','0.00'],['W8','0.00'],['X8','0.00'],['Y8','0.00'],['Z8','0.00'],['AA8','0.00'],['AB8','0.00'],['AC8','0.00'],['AD8','0.00']]
  });
}
function ministrySheetSSIIncidence(){
  var p = ministryPeriod(), ssi = ministrySsiNumbers();
  var fac = (state.facility && state.facility.name) ? state.facility.name : '';
  var dir = (state.facility && state.facility.directorate) ? state.facility.directorate : '';
  var row = [];
  row[0] = fac; row[1] = ministryGovernorate(); row[2] = dir; row[3] = ministryReportingType();
  ssi.rows.forEach(function(r, i){
    row[4 + i*3] = r.ops; row[5 + i*3] = r.ssi; row[6 + i*3] = r.rate;
  });
  row[28] = ssi.ops; row[29] = ssi.ssi; row[30] = ssi.rate;
  row[31] = ssi.cls.sup; row[32] = mRate(ssi.cls.sup, ssi.ops, 100);
  row[33] = ssi.cls.deep; row[34] = mRate(ssi.cls.deep, ssi.ops, 100);
  row[35] = ssi.cls.org; row[36] = mRate(ssi.cls.org, ssi.ops, 100);
  return ministryBuildSheet('SSI incidence', {
    data: [row],
    overrides: [[2,3,p.month],[2,29,'Year: '+p.year]],
    formats: [['G6','0.00'],['J6','0.00'],['M6','0.00'],['P6','0.00'],['S6','0.00'],['V6','0.00'],['Y6','0.00'],['AB6','0.00'],['AE6','0.00'],['AG6','0.00'],['AI6','0.00'],['AK6','0.00']]
  });
}
function ministrySheetIcuList(){
  var p = ministryPeriod();
  var fac = (state.facility && state.facility.name) ? state.facility.name : '';
  var dir = (state.facility && state.facility.directorate) ? state.facility.directorate : '';
  var ids = (state.departments||[]).filter(function(d){ return isIcuDept(d) && !isNicuDept(d); }).map(function(d){ return d.id; });
  var cases = (state.infectionCases||[]).filter(function(c){ return ids.indexOf(c.dept) >= 0; });
  var rows = cases.map(function(c, i){
    return [ i+1, fac, dir, deptName(c.dept), c.patientName||'', c.medicalRecord||'', c.admissionDate||'', c.diagnosis||'',
      (c.devicesList && c.devicesList.length ? c.devicesList.join(' + ') : (c.device||'')),
      c.deviceInsertDate||'', c.onsetDate||'', c.infectionType||'', c.symptoms||'',
      c.cultureDate||'', c.cultureResultDate||'', c.organism||'', c.resistance||'', c.isolationDate||'',
      c.labResults||'', c.xrayResult||'', c.xrayDate||'', c.dischargeDate||'', c.outcome||'' ];
  });
  var shift = Math.max(0, rows.length - 20);
  var icu = ministryIcuNumbers();
  var devCases = icu.clabsi + icu.vap + icu.cauti;
  var devDays = icu.clDays + icu.mvDays + icu.ucDays;
  var s1 = 'معدل حدوث عدوى بمستشفى ' + (fac||'') + ' = ' + (mRate(icu.total, icu.patientDays, 1000)===''?'—':fmt(mRate(icu.total, icu.patientDays, 1000))) +
    ' لكل 1000 يوم إقامة وعدد حالات العدوى =   ( ' + icu.total + ' )  ايام الاقامة  ( ' + icu.patientDays + ' ) ';
  var s2 = 'معدل حدوث عدوى مرتبطة بجهاز أختراقى بمستشفى ' + (fac||'') + ' = ' + (mRate(devCases, devDays, 1000)===''?'—':fmt(mRate(devCases, devDays, 1000))) +
    ' لكل 1000 يوم تركيب جهاز أختراقى وعدد حالات العدوى =   ( ' + devCases + ' )  ايام تركيب الجهاز  ( ' + devDays + ' ) ';
  return ministryBuildSheet('أقسام الرعايات المركزة', {
    data: rows, shift: shift,
    overrides: [[2,3,ministryGovernorate()],[3,3,p.month],[25+shift,1,s1],[27+shift,1,s2]]
  });
}
function ministrySheetNicuList(){
  var p = ministryPeriod();
  var fac = (state.facility && state.facility.name) ? state.facility.name : '';
  var dir = (state.facility && state.facility.directorate) ? state.facility.directorate : '';
  var ids = (state.departments||[]).filter(isNicuDept).map(function(d){ return d.id; });
  var cases = (state.infectionCases||[]).filter(function(c){ return ids.indexOf(c.dept) >= 0; });
  var rows = cases.map(function(c, i){
    return [ i+1, fac, dir, c.patientName||'', c.medicalRecord||'', c.admissionDate||'', c.birthDate||'', c.birthPlace||'', c.birthWeight||'',
      c.diagnosis||'', (c.devicesList && c.devicesList.length ? c.devicesList.join(' + ') : (c.device||'')),
      c.deviceInsertDate||'', c.onsetDate||'', c.infectionType||'', c.haiClass||'', c.symptoms||'',
      c.cultureDate||'', c.organism||'', c.resistance||'', c.xrayDate||'', c.xrayResult||'', c.isolationDate||'',
      c.labResults||'', c.antibiotic||'', c.dischargeDate||'', c.outcome||'' ];
  });
  var shift = Math.max(0, rows.length - 18);
  var c2 = nicuCensusTotals();
  var devDays = num(c2.cl) + num(c2.mv) + num(c2.uc);
  var devCases = 0;
  cases.forEach(function(c){ if(['CLABSI','VAP','VAE','CAUTI'].indexOf(c.infectionType) >= 0) devCases++; });
  var s1 = 'معدل حدوث عدوى مرتبطة بجهاز أختراقى بمستشفى ' + (fac||'') + ' = ' + (mRate(devCases, devDays, 1000)===''?'—':fmt(mRate(devCases, devDays, 1000))) +
    ' لكل 1000 يوم تركيب جهاز أختراقى وعدد حالات العدوى =   ( ' + devCases + ' )  ايام تركيب الجهاز  ( ' + devDays + ' ) ';
  return ministryBuildSheet('الرعاية المركزة لحديثى الولادة', {
    data: rows, shift: shift,
    overrides: [[2,3,ministryGovernorate()],[3,3,p.month],[24+shift,1,s1]]
  });
}
function ministrySheetSurgeryList(){
  var p = ministryPeriod();
  var fac = (state.facility && state.facility.name) ? state.facility.name : '';
  var dir = (state.facility && state.facility.directorate) ? state.facility.directorate : '';
  var rows = (state.ssiCases||[]).map(function(c, i){
    return [ i+1, fac, dir, c.patientName||'', c.fileNumber||'', c.age||'', c.admissionDate||'', c.diagnosis||'',
      c.opType||'', c.surgeryDate||'', c.onsetDate||'', c.cultureDate||'', c.organism||'', c.resistance||'',
      c.classification||'', c.surgeon||'', c.surgeonAssistant||'', c.orRoom||'', c.symptoms||'', c.riskFactors||'',
      c.prophylaxis||'', c.postopAbx||'', c.dischargeDate||'', c.outcome||'' ];
  });
  var shift = Math.max(0, rows.length - 14);
  return ministryBuildSheet('العمليات الجراحية', {
    data: rows, shift: shift,
    overrides: [[2,5,ministryGovernorate()],[3,5,p.month]]
  });
}
function exportMinistryPack(){
  if(typeof XLSX === 'undefined'){ showToast('مكتبة Excel مش محمّلة'); return; }
  try{
    var p = ministryPeriod();
    var wb = XLSX.utils.book_new();
    wb.Workbook = { Views: [ { RTL: true } ] };
    XLSX.utils.book_append_sheet(wb, ministrySheetICUIncidence(), 'ICU Incidence');
    XLSX.utils.book_append_sheet(wb, ministrySheetSSIIncidence(), 'SSI incidence');
    XLSX.utils.book_append_sheet(wb, ministrySheetIcuList(), 'أقسام الرعايات المركزة');
    XLSX.utils.book_append_sheet(wb, ministrySheetNicuList(), 'الرعاية المركزة لحديثى الولادة');
    XLSX.utils.book_append_sheet(wb, ministrySheetSurgeryList(), 'العمليات الجراحية');
    XLSX.utils.book_append_sheet(wb, ministryBuildSheet('مرجعيات', {}), 'مرجعيات');
    var fac = (state.facility && state.facility.name) ? state.facility.name : 'المنشأة';
    var fname = 'حزمة_الوزارة_' + fac.replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_') + '_' + p.month + '_' + p.year + '.xlsx';
    XLSX.writeFile(wb, fname);
    showToast('تم تنزيل حزمة الوزارة');
  }catch(e){
    showToast('تعذّر إنشاء الملف: ' + e.message);
    throw e;
  }
}



/* ============================================================
   NOVEMBER 2026 IMPORT — بيانات ملف الوزارة لمستشفى الحمام المركزي
   (كل قيمة هنا مأخوذة من الملف كما هي، من غير أي تحويل أو تخمين)
   ============================================================ */
const NOV_IMPORT = {
  period: 'نوفمبر 2026',
  facility: { name:'الحمام المركزي', governorate:'مطروح', directorate:'مديرية الشئون الصحية بمطروح', reporting:'ورقي' },
  icuDepts: ['icu','ccu','sicu'],
  icuMonthly: { patientDays: 368, cvcDays: 127, ventDays: 68, ucDays: 231 },
  surgeryMonthly: { appx: 2, chole: 4, fracture: 3, cs: 7 },
  cases: [
    { dept:'icu', patientName:'شريفة عبدالهادى موسى', medicalRecord:'2272', admissionDate:'2026-06-11',
      diagnosis:'اشتباه جلطه بالمخ', devicesList:['VENT','FOLEY','CVC'], deviceInsertDate:'2026-10-11',
      onsetDate:'2026-09-11', infectionType:'HAP',
      symptoms:'ضيق بالتنفس وارتفاع فى درجة الحرارة وزيادة افرازات الجهاز التنفسى والحاجة الى التشفيط',
      cultureDate:'2026-10-11', cultureResultDate:'14/11/2026', organism:'klebseilla+acinetobacter',
      resistance:'MDR', isolationDate:'14/11/2026', xrayDate:'2026-10-11', dischargeDate:'22/11/2026', outcome:'وفاة' }
  ],
  ssiCases: []
};
function importNovember(){
  var msg = 'هيتم تحميل بيانات نوفمبر 2026 كسجلات:' + String.fromCharCode(10) +
    '- قسم العناية المركزة: 368 يوم إقامة، 127 يوم قسطرة مركزية، 231 يوم قسطرة بولية، 68 يوم جهاز تنفس (أرقام شهرية من الملف)' + String.fromCharCode(10) +
    '- العمليات: 16 عملية (زائدة 2، مرارة 4، كسور 3، قيصرية 7)' + String.fromCharCode(10) +
    '- سرد الرعايات: حالة واحدة' + String.fromCharCode(10) +
    '- سرد الحضانة: صفر' + String.fromCharCode(10) +
    '- سرد العمليات: صفر' + String.fromCharCode(10) +
    'بيانات المنشأة هتتغير لفترة «نوفمبر 2026». متأكد؟';
  if(!confirm(msg)) return;
  var importStamp = new Date().toISOString();
  var importFile = 'معدلات_العدوى_شهر_نوفمبر_مستشفى_الحمام_المركزى.xlsx';
  var f = NOV_IMPORT.facility;
  state.facility.name = f.name;
  state.facility.governorate = f.governorate;
  state.facility.directorate = f.directorate;
  state.facility.reporting = f.reporting;
  state.facility.period = NOV_IMPORT.period;
  (state.departments||[]).forEach(function(d){
    d.icu = (d.kind === 'weight') ? false : (NOV_IMPORT.icuDepts.indexOf(d.id) >= 0);
    if(d.id === 'icu'){
      d.patientDaysOverride = NOV_IMPORT.icuMonthly.patientDays;
      d.cvcDaysOverride = NOV_IMPORT.icuMonthly.cvcDays;
      d.ucDaysOverride = NOV_IMPORT.icuMonthly.ucDays;
      d.ventDaysOverride = NOV_IMPORT.icuMonthly.ventDays;
      d.src = 'import'; d.srcFile = importFile; d.srcAt = importStamp;
    }
  });
  Object.keys(NOV_IMPORT.surgeryMonthly).forEach(function(k){
    if(!state.surgeryCensus[k]) state.surgeryCensus[k] = { days:[], followedUp:null, opsOverride:null };
    state.surgeryCensus[k].opsOverride = NOV_IMPORT.surgeryMonthly[k];
    state.surgeryCensus[k].src = 'import'; state.surgeryCensus[k].srcFile = importFile; state.surgeryCensus[k].srcAt = importStamp;
  });
  var added = 0;
  NOV_IMPORT.cases.forEach(function(c){
    var dup = (state.infectionCases||[]).some(function(x){ return x.medicalRecord === c.medicalRecord && x.onsetDate === c.onsetDate; });
    if(dup) return;
    var rec = emptyInfectionCase(c.dept);
    Object.keys(c).forEach(function(k){ rec[k] = c[k]; });
    rec.createdBy = 'استيراد ملف الوزارة';
    rec.source = 'import'; rec.sourceFile = importFile; rec.importedAt = importStamp;
    state.infectionCases.push(rec);
    added++;
  });
  NOV_IMPORT.ssiCases.forEach(function(c){
    var rec = emptySsiCase();
    Object.keys(c).forEach(function(k){ rec[k] = c[k]; });
    rec.source = 'import'; rec.sourceFile = importFile; rec.importedAt = importStamp;
    state.ssiCases.push(rec);
  });
  queueSave();
  showToast('تم استيراد نوفمبر: ' + added + ' حالة + الأرقام الشهرية');
  renderAll();
}


/* ============================================================
   MONTHLY INDICATORS FILE — أرقام الشهر للمؤشرات (JSON + نسخة مقروءة)
   كل رقم هنا مأخوذ من نفس دوال حزمة الوزارة، فمفيش رقم محسوب بطريقة تانية.
   ============================================================ */
function fnv1a(str){
  var h = 0x811c9dc5;
  for(var i=0;i<str.length;i++){
    h ^= str.charCodeAt(i);
    h = (h + ((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24))) >>> 0;
  }
  return ('00000000'+h.toString(16)).slice(-8);
}
function monthlyIndicatorsData(){
  var p = ministryPeriod();
  var icu = ministryIcuNumbers();
  var ssi = ministrySsiNumbers();
  var abx = abxHospitalWide();
  var fac = state.facility || {};
  var deps = (state.departments||[]).map(function(d){
    var c = computeDept(d);
    return {
      id: d.id,
      name: d.name || '',
      is_icu: isIcuDept(d),
      kind: d.kind,
      patient_days: c.patientDays,
      patient_days_source: (d.kind==='daily' && dailyTotals(d.id).patients > 0) ? 'daily_log' : (num(d.patientDaysOverride) > 0 ? 'monthly_manual' : 'none'),
      device_days: { central_line: c.cvcDays, urinary_catheter: c.ucDays, ventilator: c.ventDays },
      device_days_source: (d.kind==='daily' && (dailyTotals(d.id).cvc > 0 || dailyTotals(d.id).uc > 0 || dailyTotals(d.id).vent > 0)) ? 'daily_log' : 'monthly_manual',
      cases: { total: c.bsi + c.uti + c.hap, bsi: c.bsi, clabsi: c.clabsi, uti: c.uti, cauti: c.cauti, pneumonia: c.hap, vap: c.vap, hap: Math.max(0, c.hap - c.vap) },
      admissions: null,
      discharges: null
    };
  });
  var nicuDeps = (state.departments||[]).filter(isNicuDept);
  var nicuIds = nicuDeps.map(function(d){ return d.id; });
  var nicuCases = (state.infectionCases||[]).filter(function(c){ return nicuIds.indexOf(c.dept) >= 0; });
  var nicuDays = 0;
  nicuDeps.forEach(function(d){ nicuDays += num(computeDept(d).patientDays); });
  var indicators = [
    { code:'BSI', label_ar:'عدوى مجرى الدم (جهاز + غير جهاز)', numerator: icu.bsi, denominator: icu.patientDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(icu.bsi, icu.patientDays, 1000), scope:'icu' },
    { code:'CLABSI', label_ar:'عدوى مجرى الدم المرتبطة بالقسطرة المركزية', numerator: icu.clabsi, denominator: icu.clDays, denominator_unit:'central_line_days', unit:'per_1000_device_days', value: mRate(icu.clabsi, icu.clDays, 1000), scope:'icu' },
    { code:'HAP', label_ar:'الالتهاب الرئوي (إجمالي)', numerator: icu.pneumonia, denominator: icu.patientDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(icu.pneumonia, icu.patientDays, 1000), scope:'icu' },
    { code:'VAP', label_ar:'الالتهاب الرئوي المرتبط بجهاز التنفس', numerator: icu.vap, denominator: icu.mvDays, denominator_unit:'ventilator_days', unit:'per_1000_device_days', value: mRate(icu.vap, icu.mvDays, 1000), scope:'icu' },
    { code:'UTI', label_ar:'عدوى المسالك البولية (إجمالي)', numerator: icu.cauti, denominator: icu.patientDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(icu.cauti, icu.patientDays, 1000), scope:'icu' },
    { code:'CAUTI', label_ar:'عدوى المسالك البولية المرتبطة بالقسطرة', numerator: icu.cauti, denominator: icu.ucDays, denominator_unit:'urinary_catheter_days', unit:'per_1000_device_days', value: mRate(icu.cauti, icu.ucDays, 1000), scope:'icu' },
    { code:'SSI', label_ar:'عدوى موضع القطع الجراحي', numerator: ssi.ssi, denominator: ssi.ops, denominator_unit:'operations', unit:'per_100_operations', value: mRate(ssi.ssi, ssi.ops, 100), scope:'hospital' },
    { code:'PRIMARY_BSI', label_ar:'عدوى مجرى الدم الأولية (كل حالات BSI)', numerator: icu.bsi, denominator: icu.patientDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(icu.bsi, icu.patientDays, 1000), scope:'icu', definition_note:'معرّفة هنا كإجمالي BSI (جهاز + غير جهاز) زي خانة Total BSIs في شيت ICU Incidence — في انتظار تأكيد الوزارة' },
    { code:'PNEUMONIA_TOTAL', label_ar:'الالتهاب الرئوي (إجمالي)', numerator: icu.pneumonia, denominator: icu.patientDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(icu.pneumonia, icu.patientDays, 1000), scope:'icu' },
    { code:'NICU_HAI', label_ar:'العدوى المكتسبة في الحضانة', numerator: nicuCases.length, denominator: nicuDays, denominator_unit:'patient_days', unit:'per_1000_patient_days', value: mRate(nicuCases.length, nicuDays, 1000), scope:'nicu' },
    { code:'AMR_ACCESS_PCT', label_ar:'وصفات المضادات فئة الإتاحة', numerator: abx.group1, denominator: abx.prescriptions, denominator_unit:'prescriptions', unit:'percent', value: mRate(abx.group1, abx.prescriptions, 100), scope:'hospital' },
    { code:'AMR_RESTRICTED_PCT', label_ar:'وصفات المضادات فئة التقييد', numerator: abx.group3, denominator: abx.prescriptions, denominator_unit:'prescriptions', unit:'percent', value: mRate(abx.group3, abx.prescriptions, 100), scope:'hospital' }
  ];
  var warnings = [];
  var di = caseDateIssues();
  if(di.unreadable.length){
    warnings.push({ code:'UNREADABLE_DATES', count: di.unreadable.length,
      items: di.unreadable.map(function(x){ return x.label + ': ' + x.fields.join(' و '); }),
      note: 'تواريخ مش مقروءة فالحالات دي مش داخلة في الأعداد' });
  }
  if(di.missing.length){
    warnings.push({ code:'MISSING_DATES', count: di.missing.length,
      items: di.missing.map(function(x){ return x.label + ': ' + x.fields.join(' و '); }),
      note: 'تواريخ ناقصة فالحالات دي مش داخلة في الأعداد' });
  }
  if(di.ambiguous.length){
    warnings.push({ code:'AMBIGUOUS_DATES', count: di.ambiguous.length,
      note: 'تواريخ بصيغة يوم/شهر/سنة والتطبيق قراها يوم/شهر — راجعها لو فيه يوم أكبر من 12' });
  }
  if(icu.notReportingIds && icu.notReportingIds.length){
    warnings.push({ code:'ICUS_NOT_REPORTING', count: icu.notReportingIds.length,
      items: icu.notReportingIds.map(deptName),
      note: 'أقسام رعاية معرّفة بس مفيش لها بيانات في الفترة، فمش محسوبة في عدد الرعايات المُبلِّغة' });
  }
  if(icu.nicuDeptIds && icu.nicuDeptIds.length && num(icu.nicuPatientDays) === 0 && !icu.nicuCases){
    warnings.push({ code:'NICU_NO_DATA',
      note: 'الحضانة معرّفة بس مفيش لها أيام إقامة ولا حالات في الفترة، فمؤشرها مش محسوب' });
  }
  var payload = {
    schema: 'hai-monthly-indicators',
    schema_version: 1,
    calc_version: calcVersion(),
    file_id: 'hai-' + p.year + '-' + ('0'+ (AR_MONTHS.indexOf(p.month)+1)).slice(-2) + '-' + Date.now().toString(36),
    generated_at: new Date().toISOString(),
    source: { app: 'HAI Surveillance', app_version: '2026.12' },
    facility: { name: fac.name || '', governorate: ministryGovernorate(), directorate: fac.directorate || '', reporting: ministryReportingType() },
    period: { year: parseInt(p.year,10), month: AR_MONTHS.indexOf(p.month)+1, month_name: p.month, label: p.month + ' ' + p.year, closed_at: null },
    data_version: { revision: 1, fingerprint: '', generated_at: new Date().toISOString() },
    indicators: indicators,
    nicu: { separate: true,
            departments: (icu.nicuDeptIds||[]).map(deptName),
            patient_days: icu.nicuPatientDays, device_days: icu.nicuDeviceDays, cases: icu.nicuCases,
            note: 'الحضانة منفصلة عن الرعايات المركزة: أرقامها مش داخلة في أي مؤشر scope=icu' },
    icu_reporting: { icus_defined: icu.icusTotal, reporting: icu.reporting,
                     reporting_names: icu.reportingIds.map(deptName), not_reporting_names: icu.notReportingIds.map(deptName) },
    warnings: warnings,
    departments: deps,
    ssi: { by_type: ssi.rows.map(function(r, i){ return { code: OP_TYPES[i].id, label: r.label, operations: r.ops, ssi: r.ssi, value: r.rate }; }),
           total: { operations: ssi.ops, ssi: ssi.ssi, value: ssi.rate },
           by_class: { superficial: ssi.cls.sup, deep: ssi.cls.deep, organ: ssi.cls.org } },
    antimicrobials: { prescriptions: abx.prescriptions, access: abx.group1, watch: abx.group2, reserve: abx.group3,
                      access_pct: mRate(abx.group1, abx.prescriptions, 100), restricted_pct: mRate(abx.group3, abx.prescriptions, 100) },
    missing: [{ field:'departments[].admissions', reason:'التطبيق مش بيسجل حركة دخول/خروج' },
              { field:'departments[].discharges', reason:'التطبيق مش بيسجل حركة دخول/خروج' },
              { field:'period.closed_at', reason:'التطبيق مش بيسجل وقت إغلاق الشهر' }]
  };
  var prev = (state.monthlyExport && state.monthlyExport.period === payload.period.label) ? state.monthlyExport : null;
  payload.data_version.revision = prev ? (num(prev.revision) + 1) : 1;
  payload.data_version.fingerprint = 'fnv1a:' + fnv1a(JSON.stringify({ i: payload.indicators, d: payload.departments, s: payload.ssi, a: payload.antimicrobials }));
  state.monthlyExport = { period: payload.period.label, revision: payload.data_version.revision, generated_at: payload.data_version.generated_at, fingerprint: payload.data_version.fingerprint };
  return payload;
}
function monthlyIndicatorsReadable(p){
  var L = [];
  L.push('أرقام الشهر للمؤشرات — ' + p.facility.name);
  L.push('المحافظة: ' + p.facility.governorate + ' | الجهة التابعة: ' + p.facility.directorate + ' | الترصد: ' + p.facility.reporting);
  L.push('الفترة: ' + p.period.label);
  L.push('الإصدار: ' + p.data_version.revision + ' | البصمة: ' + p.data_version.fingerprint + ' | نسخة الحساب: ' + p.calc_version);
  if(p.nicu){
    L.push('الحضانة (منفصلة): أيام إقامة ' + p.nicu.patient_days + ' | أيام أجهزة ' + p.nicu.device_days + ' | حالات ' + p.nicu.cases);
  }
  L.push('الرعايات: ' + p.icu_reporting.reporting + ' بلّغت من ' + p.icu_reporting.icus_defined +
         (p.icu_reporting.not_reporting_names.length ? ' (ما بلّغتش: ' + p.icu_reporting.not_reporting_names.join(' · ') + ')' : ''));
  L.push('');
  L.push('المؤشرات:');
  p.indicators.forEach(function(x){
    L.push('  ' + x.code + ' — ' + x.label_ar + ': ' + (x.value === '' || x.value === null ? 'مفيش مقام' : (Math.round(x.value*100)/100)) +
           ' (' + x.numerator + ' ÷ ' + x.denominator + ' ' + x.denominator_unit + ') [' + x.unit + ']');
  });
  L.push('');
  L.push('الأقسام:');
  p.departments.forEach(function(d){
    L.push('  ' + d.name + (d.is_icu ? ' (رعاية مركزة)' : '') + ': أيام إقامة ' + d.patient_days +
           ' | قسطرة مركزية ' + d.device_days.central_line + ' | بولية ' + d.device_days.urinary_catheter + ' | تنفس ' + d.device_days.ventilator +
           ' | حالات ' + d.cases.total);
  });
  L.push('');
  L.push('SSI: ' + p.ssi.total.ssi + ' ÷ ' + p.ssi.total.operations + ' عملية = ' + (p.ssi.total.value === '' ? '—' : Math.round(p.ssi.total.value*100)/100) + '%');
  p.ssi.by_type.forEach(function(t){ if(t.operations) L.push('  ' + t.label + ': ' + t.ssi + ' ÷ ' + t.operations); });
  L.push('');
  L.push('المضادات: وصفات ' + p.antimicrobials.prescriptions + ' | إتاحة ' + p.antimicrobials.access + ' | تقييد ' + p.antimicrobials.reserve);
  if(p.warnings && p.warnings.length){
    L.push('');
    L.push('تحذيرات:');
    p.warnings.forEach(function(w){
      L.push('  - ' + (w.note || w.code) + (w.count ? ' (' + w.count + ')' : ''));
      (w.items || []).forEach(function(it){ L.push('      · ' + it); });
    });
  }
  return L.join('\n');
}
function downloadTextFile(name, text){
  var blob = new Blob([text], {type:'text/plain;charset=utf-8'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function exportMonthlyIndicators(){
  try{
    var p = monthlyIndicatorsData();
    var base = 'أرقام_المؤشرات_' + (p.facility.name||'المنشأة').replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_') + '_' + p.period.month_name + '_' + p.period.year;
    downloadTextFile(base + '.json', JSON.stringify(p, null, 2));
    setTimeout(function(){ downloadTextFile(base + '.txt', monthlyIndicatorsReadable(p)); }, 400);
    queueSave();
    showToast('تم تنزيل ملف المؤشرات (JSON + نسخة مقروءة)');
  }catch(e){
    showToast('تعذّر إنشاء الملف: ' + e.message);
    throw e;
  }
}

function exportToExcel(customState){
  const original = state;
  if(customState) state = migrateState(customState);
  try{
  const wb = XLSX.utils.book_new();
  const t = computeTotals();
  const ssi = ssiRate();
  const cls = ssiByClass();
  const period = state.facility.period || new Date().toISOString().slice(0,7);
  const fac = state.facility.name || '';
  const dir = state.facility.directorate || '';
  const usedNames = { 'الغلاف':1, 'BSI & CLABSI':1, 'UTI & CAUTI':1, 'HAP & VAP':1, 'سرد الرعايات المركزة':1, 'سرد الحضانة':1, 'سرد العمليات':1, 'SSI incidence':1, 'الترصد المعملي':1, 'مرفق 8':1, 'مرفق 9':1, 'متابعة المضادات الحيوية':1 };

  // الغلاف
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ['نظام ترصد عدوى المنشآت الصحية (HAI Surveillance System)'],
    [],
    ['اسم المنشأة الصحية', fac],
    ['الجهة التابعة', dir],
    ['القسم / الجناح', state.facility.dept||''],
    ['فترة الترصد', state.facility.period||''],
    ['أُعدت بواسطة', state.facility.preparedBy||''],
    ['راجعها', state.facility.reviewedBy||''],
    ['تاريخ الاعتماد', state.facility.approvalDate||''],
    ['تاريخ التصدير', new Date().toLocaleString('ar-EG')]
  ]), 'الغلاف');

  // تجميع بيانات: شيت لكل قسم
  (state.departments||[]).forEach(function(d){
    const head = ['اليوم','عدد المرضى','عدد المرضى بقسطرة بولية','قسطرة مركزية مؤقتة','قسطرة مركزية دائمة','مرضى على جهاز تنفس'];
    let rows;
    if(d.kind==='weight'){
      const h = ['اليوم'];
      WEIGHT_CATS.forEach(function(w){ h.push(w.label+' - أيام مرضى', w.label+' - قسطرة بولية', w.label+' - قسطرة مركزية', w.label+' - جهاز تنفس'); });
      rows = Array.from({length:31}, function(_,i){
        const r = [i+1];
        WEIGHT_CATS.forEach(function(w){ const x = state.nicuCensus[w.id][i]; r.push(x.pts??'', x.uc??'', x.cl??'', x.mv??''); });
        return r;
      });
      const tot = ['الإجمالي'];
      WEIGHT_CATS.forEach(function(w){ const x = nicuCensusTotalsByWeight(w.id); tot.push(x.pts, x.uc, x.cl, x.mv); });
      rows.push(tot);
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([h].concat(rows)), sheetNameFor('تجميع ' + (d.name||d.id), usedNames));
      return;
    }
    rows = ((state.census[d.id]||{}).days||[]).map(function(x){ return [x.day, x.patients??'', x.uc??'', x.tempCVC??'', x.permCVC??'', x.vent??'']; });
    const tt = dailyTotals(d.id);
    rows.push(['الإجمالي', tt.patients, tt.uc, tt.tempCVC, tt.permCVC, tt.vent]);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([head].concat(rows)), sheetNameFor('تجميع ' + (d.name||d.id), usedNames));
  });

  // BSI / UTI / HAP
  const deviceSheet = function(cfg, name){
    const head = ['القسم','أيام الإقامة',cfg.caseLabel,cfg.dayLabel,cfg.devCaseLabel,'معدل '+cfg.devCaseLabel,'DUR %',cfg.ndLabel,'معدل غير المرتبط'];
    const rows = (state.departments||[]).map(function(d){
      const x = computeDept(d);
      return [x.name, x.patientDays, x[cfg.caseKey], x[cfg.dayKey], x[cfg.devCaseKey], fmt(x[cfg.devRateKey]), fmt(x[cfg.durKey]), x[cfg.ndKey], fmt(x[cfg.ndRateKey])];
    });
    rows.push(['الإجمالي', t.patientDays, t[cfg.caseKey], t[cfg.dayKey], t[cfg.devCaseKey], fmt(t[cfg.devRateKey]), fmt(t[cfg.durKey]), t[cfg.ndKey], fmt(t[cfg.ndRateKey])]);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([head].concat(rows)), name);
  };
  deviceSheet(DEVICE_CONFIG.bsi, 'BSI & CLABSI');
  deviceSheet(DEVICE_CONFIG.uti, 'UTI & CAUTI');
  deviceSheet(DEVICE_CONFIG.hap, 'HAP & VAP');

  // سرد الرعايات المركزة (23 عمود)
  const wardHead = ['م','اسم المستشفى','الجهة التابعة','القسم','اسم المريض','الرقم الطبي','تاريخ الدخول','التشخيص عند الدخول',
    'الأجهزة الاختراقية','تاريخ تركيب الأجهزة','تاريخ ظهور العدوى','نوع العدوى','الأعراض','تاريخ سحب المزرعة','تاريخ ظهور نتيجة المزرعة',
    'نوع الميكروب','نمط المقاومة','تاريخ تطبيق احتياطات العزل','نتائج التحاليل','نتيجة الأشعة','تاريخ الأشعة','تاريخ الخروج','الحالة عند الخروج'];
  const wardRows = [];
  (state.departments||[]).filter(function(d){ return d.kind!=='weight'; }).forEach(function(d){
    (state.infectionCases||[]).filter(function(c){ return c.dept===d.id; }).forEach(function(c){
      wardRows.push([wardRows.length+1, c.hospital||fac, dir, d.name, c.patientName, c.medicalRecord, c.admissionDate, c.diagnosis,
        c.device, c.deviceInsertDate, c.onsetDate, c.infectionType, c.symptoms, c.cultureDate, c.cultureResultDate,
        c.organism, c.resistance, c.isolationDate, c.labResults, c.xrayResult, c.xrayDate, c.dischargeDate, c.outcome]);
    });
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([wardHead].concat(wardRows)), 'سرد الرعايات المركزة');

  // سرد الحضانة (26 عمود)
  const nicuHead = ['م','اسم المستشفى','الجهة التابعة','اسم المريض','الرقم الطبي','تاريخ الدخول','تاريخ الولادة','مكان الولادة','الوزن عند الولادة',
    'التشخيص عند الدخول','الأجهزة الاختراقية','تاريخ تركيب الأجهزة','تاريخ ظهور العدوى','نوع العدوى','تصنيف العدوى','الأعراض','تاريخ سحب المزرعة',
    'نوع الميكروب','نمط المقاومة','تاريخ عمل الأشعة','نتيجة الأشعة','تاريخ تطبيق احتياطات العزل','نتائج التحاليل','المضاد الحيوى','تاريخ الخروج','الحالة عند الخروج'];
  const nicuRows = [];
  (state.departments||[]).filter(function(d){ return d.kind==='weight'; }).forEach(function(d){
    (state.infectionCases||[]).filter(function(c){ return c.dept===d.id; }).forEach(function(c){
      nicuRows.push([nicuRows.length+1, c.hospital||fac, dir, c.patientName, c.medicalRecord, c.admissionDate, c.birthDate, c.birthPlace, c.birthWeight,
        c.diagnosis, c.device, c.deviceInsertDate, c.onsetDate, c.infectionType, c.haiClass, c.symptoms, c.cultureDate,
        c.organism, c.resistance, c.xrayDate, c.xrayResult, c.isolationDate, c.labResults, c.antibiotic, c.dischargeDate, c.outcome]);
    });
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([nicuHead].concat(nicuRows)), 'سرد الحضانة');

  // سرد العمليات (24 عمود)
  const ssiHead = ['م','اسم المستشفى','الجهة التابعة','اسم المريض','الرقم الطبي','السن','تاريخ الدخول','التشخيص عند الدخول','نوع العملية',
    'تاريخ إجراء العملية','تاريخ ظهور العدوى','تاريخ سحب المزرعة','الميكروب','نمط المقاومة','تصنيف عدوى موضع القطع الجراحي','الطبيب الجراح',
    'الجراح المساعد','رقم غرفة العمليات','الأعراض','عوامل الخطورة للمريض','المضاد الحيوى الوقائي','المضاد الحيوى بعد العملية','تاريخ الخروج','الحالة عند الخروج'];
  const ssiRows = (state.ssiCases||[]).map(function(c,i){
    return [i+1, c.hospital||fac, dir, c.patientName, c.fileNumber, c.age, c.admissionDate, c.diagnosis, c.opType,
      c.surgeryDate, c.onsetDate, c.cultureDate, c.organism, c.resistance, c.classification, c.surgeon,
      c.surgeonAssistant, c.orRoom, c.symptoms, c.riskFactors, c.prophylaxis, c.postopAbx, c.dischargeDate, c.outcome];
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([ssiHead].concat(ssiRows)), 'سرد العمليات');

  // SSI incidence
  const ssiIncHead = ['نوع العملية','عدد العمليات التي تمت متابعتها','عدد العمليات المُجراة (للمقارنة)','عدد حالات SSI','المعدل لكل 100 متابَعة','لو قسمنا على المُجراة'];
  const ssiIncRows = OP_TYPES.map(function(x){
    const tt = surgeryTypeTotals(x.id);
    return [x.label, tt.followedUp===null?'':tt.followedUp, tt.operations, tt.ssiCases, tt.rateFollowed===null?'':fmt(tt.rateFollowed), fmt(tt.ratePerformed)];
  });
  ssiIncRows.push(['الإجمالي', ssi.followedUp===null?'':ssi.followedUp, ssi.operations, ssi.cases, ssi.rate===null?'':fmt(ssi.rate), fmt(ssi.ratePerformed)]);
  ssiIncRows.push([]);
  ssiIncRows.push(['نوع SSI: سطحي', cls.superficial, 'عميق', cls.deep, 'عضو/فراغ', cls.organ]);
  ssiIncRows.push([]);
  ssiIncRows.push(['مسئول الترصد','','رئيس فريق مكافحة العدوى','','مدير المستشفى','']);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([ssiIncHead].concat(ssiIncRows)), 'SSI incidence');

  // الترصد المعملي + استمارة 8 و9
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([LAB_HEAD].concat(labRowsForExport())), 'الترصد المعملي');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(form8Rows()), 'مرفق 8');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(form9Rows()), 'مرفق 9');

  // متابعة المضادات الحيوية
  const abxHead = ['اليوم'];
  (state.departments||[]).forEach(function(d){ abxHead.push(d.name+' - المرضى', d.name+' - الوصفات', d.name+' - Access', d.name+' - Watch', d.name+' - Reserve'); });
  const abxRows = Array.from({length:31}, function(_,i){
    const row = [i+1];
    (state.departments||[]).forEach(function(d){ const day = (state.abxCensus[d.id]||[])[i] || {}; row.push(day.patients??'', day.prescriptions??'', day.group1??'', day.group2??'', day.group3??''); });
    return row;
  });
  const abxTot = ['الإجمالي'];
  (state.departments||[]).forEach(function(d){ const x = abxTotals(d.id); abxTot.push(x.patients, x.prescriptions, x.group1, x.group2, x.group3); });
  abxRows.push(abxTot);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([abxHead].concat(abxRows)), 'متابعة المضادات الحيوية');

  // أرقام قديمة مكتوبة يدويًا — تطلع في التصدير عشان مفيش رقم يضيع
  const lgx = legacyTotals();
  if(lgx.deptCount > 0 || lgx.ssiCount > 0){
    const lgHead = ['النوع','البند','العدد','ملاحظة'];
    const lgRows = [];
    lgx.deptRows.forEach(function(r){
      lgRows.push(['قسم', (deptById(r.id)? deptName(r.id) : r.id) + ' — ' + (LEGACY_FIELD_LABEL[r.field]||r.field), r.n, 'مكتوب يدويًا في النسخة القديمة، مش داخل في أي معدل']);
    });
    lgx.ssiRows.forEach(function(r){
      lgRows.push(['SSI', legacyTypeLabel(r.id), r.n, 'مكتوب يدويًا في النسخة القديمة، مش داخل في معدل SSI']);
    });
    lgRows.push([]);
    lgRows.push(['ملاحظة', 'الأرقام دي محفوظة زي ما هي ولم تُحذف. المعدلات الحالية بتتحسب من السجلات (سرد حالات العدوى وسرد حالات SSI) ÷ المقام، ومش من الأرقام اليدوية دي.']);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([lgHead].concat(lgRows)), 'أرقام قديمة (يدوية)');
  }

  const fname = 'نسخة_عمل_داخلية_HAI_' + ((fac||'المنشأة').replace(/[^\u0600-\u06FFa-zA-Z0-9]/g,'_')) + '_' + period + '.xlsx';
  XLSX.writeFile(wb, fname);
  showToast('تم تنزيل ملف Excel');
  } finally {
    state = original;
  }
}

/* ============================================================
   وضع العرض التجريبي (محاكاة)
   البيانات دي في مسار منفصل تمامًا: hospitals/{facilityId}/demo
   مفيش أي حساب رسمي ولا تصدير للوزارة ولا أرشيف بيقرا من هنا.
   ============================================================ */
let demoCases = [];
let unsubscribeDemo = null;
let demoLoaded = false;
let demoPersisted = {};

function initDemo(){
  if(!ensureDb() || !targetUid) return;
  if(unsubscribeDemo){ unsubscribeDemo(); unsubscribeDemo=null; }
  demoCases = []; demoPersisted = {}; demoLoaded = false;
  const { collection, onSnapshot } = window.__firestoreFns;
  unsubscribeDemo = onSnapshot(collection(db,'hospitals',targetUid,'demo'), function(snap){
    const out = []; const seen = {};
    snap.forEach(function(d){
      const v = d.data();
      const rec = {};
      Object.keys(v).forEach(function(k){ if(k==='facilityId'||k==='govId'||k==='savedAt') return; rec[k]=v[k]; });
      if(!rec.id) rec.id = d.id;
      seen[d.id] = JSON.stringify(rec);
      out.push(rec);
    });
    demoCases = out; demoPersisted = seen; demoLoaded = true;
    if(currentPage==='demo') renderAll();
  }, function(){ demoLoaded = true; });
}

async function syncDemoCases(){
  if(!ensureDb() || !targetUid || !demoLoaded || !canWrite()) return;
  const { doc, setDoc, deleteDoc } = window.__firestoreFns;
  const keep = {}; const jobs = [];
  demoCases.forEach(function(rec){
    const id = rec && rec.id; if(!id) return;
    const sig = JSON.stringify(rec); keep[id] = sig;
    if(demoPersisted[id] === sig) return;
    const payload = Object.assign({}, rec, { facilityId: targetUid, govId: writeGovId(), savedAt: new Date().toISOString() });
    jobs.push(setDoc(doc(db,'hospitals',targetUid,'demo',id), payload));
  });
  Object.keys(demoPersisted).forEach(function(id){ if(!(id in keep)) jobs.push(deleteDoc(doc(db,'hospitals',targetUid,'demo',id))); });
  if(!jobs.length) return;
  try{ await Promise.all(jobs); demoPersisted = keep; }catch(e){ showToast('تعذّر حفظ بيانات العرض التجريبي'); }
}

function viewDemo(){
  if(isGovUser){ currentPage = 'directorate'; renderAll(); return; }
  if(!unsubscribeDemo) initDemo();
  const deps = state.departments || [];
  const rows = demoCases.map(function(c){
    return `<tr>
      <td>${c.patientName||'—'}</td>
      <td>${(deptById(c.dept)||{}).name||'—'}</td>
      <td>${c.onsetDate||'—'}</td>
      <td>${c.infectionType||'—'}</td>
      <td>${c.organism||'—'}</td>
      <td><button class="btn danger small" data-demodel="${c.id}">حذف</button></td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="card section" style="border-color:#b3261e;">
      <h2 style="color:#b3261e;">🧪 عرض تجريبي (محاكاة) — بيانات غير حقيقية</h2>
      <div class="note">البيانات هنا متخزنة في مسار منفصل (demo) ومفيش أي حساب رسمي بيقراها: لوحة المتابعة، المعدلات، حزمة الوزارة، ملف المؤشرات، والأرشيف — كلهم بيقروا السجلات الحقيقية بس. القواعد على السيرفر بترفض أي سجل ديمو على المسار الحقيقي.</div>
      <div class="row3" style="margin-top:10px;">
        <div class="field"><label>القسم</label><select id="dmDept">${deps.map(function(x){ return `<option value="${x.id}">${x.name||'بدون اسم'}</option>`; }).join('')}</select></div>
        <div class="field"><label>اسم تجريبي</label><input type="text" id="dmName" placeholder="مريض تجريبي"></div>
        <div class="field"><label>تاريخ ظهور العدوى</label><input type="date" id="dmOnset"></div>
        <div class="field"><label>نوع العدوى</label><select id="dmType">${selectOptions(INFECTION_TYPES,'')}</select></div>
        <div class="field"><label>الميكروب</label><select id="dmOrg">${selectOptions(ORGANISMS,'')}</select></div>
      </div>
      <button class="btn" id="btnDemoAdd">➕ إضافة حالة تجريبية</button>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="btn ghost" id="btnDemoPrint">🖨️ طباعة البيان (محاكاة)</button>
        <button class="btn ghost" id="btnDemoExport">⬇️ البيان Excel (محاكاة)</button>
      </div>
    </div>
    <div class="card section">
      <h2>حالات العرض التجريبي <span class="tag">${demoCases.length}</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>الاسم (تجريبي)</th><th>القسم</th><th>تاريخ الظهور</th><th>نوع العدوى</th><th>الميكروب</th><th></th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" style="color:var(--muted);">مفيش حالات تجريبية</td></tr>'}</tbody>
      </table>
      </div>
    </div>`;

  const add = document.getElementById('btnDemoAdd');
  if(add) add.addEventListener('click', function(){
    const g = function(id){ const el = document.getElementById(id); return el ? el.value : ''; };
    const rec = emptyInfectionCase(g('dmDept'));
    rec.patientName = g('dmName') || 'مريض تجريبي';
    rec.onsetDate = g('dmOnset');
    rec.infectionType = g('dmType');
    rec.organism = g('dmOrg');
    rec.source = 'demo';
    demoCases.push(rec);
    syncDemoCases().then(function(){ viewDemo(); });
  });
  document.getElementById('view').querySelectorAll('button[data-demodel]').forEach(function(b){
    b.addEventListener('click', function(){
      demoCases = demoCases.filter(function(c){ return c.id !== b.dataset.demodel; });
      syncDemoCases().then(function(){ viewDemo(); });
    });
  });
  const bp = document.getElementById('btnDemoPrint');
  if(bp) bp.addEventListener('click', function(){
    printCaseListing({ rows: demoCases.map(listingRowFor), dept: 'all', sim: true });
  });
  const be = document.getElementById('btnDemoExport');
  if(be) be.addEventListener('click', function(){
    exportCaseListing({ rows: demoCases.map(listingRowFor), dept: 'all', sim: true });
  });
}

/* ============================================================
   ARCHIVE (immutable — write-once, never editable or deletable)
   ============================================================ */
async function archiveCurrentMonth(){
  if(!canWrite()){ showToast('قراءة فقط — الأرشيف مش هيتحفظ'); return; }
  if(!ensureDb() || !targetUid){ showToast('غير متصل بقاعدة البيانات — لم يُحفظ في الأرشيف'); return; }
  try{
    const { doc, setDoc } = window.__firestoreFns;
    const closedAt = new Date();
    const id = closedAt.toISOString().replace(/[:.]/g,'-');
    const t = computeTotals(); const ssi = ssiRate(); const nicu = nicuCensusTotals(); const hw = abxHospitalWide(); const lab = labSurvSummary();
    const record = {
      kind: 'month-close',
      facilityId: targetUid,
      govId: writeGovId(),
      closedAt: closedAt.toISOString(),
      calcVersion: calcVersion(),
      period: state.facility.period || '',
      facilityName: state.facility.name || '',
      summary: {
        calcVersion: calcVersion(),
        period: state.facility.period || '',
        patientDays:t.patientDays, ucDays:t.ucDays, cvcDays:t.cvcDays, ventDays:t.ventDays,
        bsi:t.bsi, uti:t.uti, hap:t.hap, infectionCases:(state.infectionCases||[]).length,
        clabsiRate:t.clabsiRate, cautiRate:t.cautiRate, vapRate:t.vapRate,
        followedUp: ssi.followedUp,
        cauti:t.cauti, clabsi:t.clabsi, vap:t.vap, ssi:ssi.cases, operations:ssi.operations,
        nicuPatientDays: nicu.pts,
        abxPrescriptions: hw.prescriptions, abxAccessRate: hw.accessRate,
        casesLogged: state.infectionCases.length, ssiCasesLogged: state.ssiCases.length,
        labCultures: lab.total, labResistant: lab.totalResistant, labResistantRate: lab.resistantRate,
        labMdr: lab.mdr, labXdr: lab.xdr, labPdr: lab.pdr
      },
      snapshot: JSON.parse(JSON.stringify(state))
    };
    await setDoc(doc(db,'hospitals',targetUid,'archive', id), record);
  }catch(e){
    showToast('تعذّر الحفظ في الأرشيف');
  }
}

/* ============================================================
   VIEW: ADMIN PANEL (admin-only — approve accounts, view any hospital)
   ============================================================ */
async function deletePendingRequest(uidToReject, facilityId){
  const { doc, deleteDoc, collection, getDocs } = window.__firestoreFns;
  if(!ensureDb()) throw new Error('no-db');
  const fid = facilityId || uidToReject;
  // 1) أي مستندات تابعة (سجلات المرضى، الأرشيف) — للتأمين، الطلب المعلّق مش المفروض يكون فيه
  const subs = ['cases','archive'];
  for(let s=0; s<subs.length; s++){
    try{
      const snap = await getDocs(collection(db,'hospitals',fid,subs[s]));
      const dels = [];
      snap.forEach(function(d){ dels.push(deleteDoc(doc(db,'hospitals',fid,subs[s],d.id))); });
      if(dels.length) await Promise.all(dels);
    }catch(e){ /* مفيش */ }
  }
  try{ await deleteDoc(doc(db,'hospitals',fid)); }catch(e){ /* مش موجود */ }
  if(fid !== uidToReject){ try{ await deleteDoc(doc(db,'hospitals',uidToReject)); }catch(e){ /* مش موجود */ } }
  // 2) مستند العضوية نفسه
  await deleteDoc(doc(db,'users',uidToReject));
  // 3) لو كان معروض حاليًا، ارجع لبياناتك
  if(targetUid === fid) switchTargetHospital(myFacilityId || (currentUser? currentUser.uid : null));
}

async function viewAdmin(){
  await loadAdminUsersList();
  await loadAdminHospitals();
  const pending = adminUsersList.filter(function(u){ return profileStatus(u)==='pending'; });
  const active  = adminAccountsFor(adminUsersList, adminGovFilter);
  const stopped = adminUsersList.filter(function(u){ return profileStatus(u)==='stopped'; });
  const roll = adminPeriodMap(adminHospitals, adminPeriod);
  const eff = roll.eff;
  const curPeriod = roll.period;
  const govSummary = adminGovSummary(adminUsersList, adminHospitals, eff);
  const roleLabel = function(r){ return r==='gov' ? 'مديرية' : (r==='admin' ? 'مشرف' : 'منشأة'); };
  const nameOf = function(u){ return u.facilityName || u.hospitalName || '—'; };
  const govOptionsHtml = function(cur){
    return '<option value="">— غير محددة —</option>' + GOV_LIST.map(function(g){
      return '<option value="'+g.id+'"'+(g.id===cur?' selected':'')+'>'+g.name+'</option>';
    }).join('');
  };

  const pendingRows = pending.map(function(u){
    return `<tr>
      <td>${nameOf(u)}</td>
      <td><span class="tag">${roleLabel(u.role)}</span></td>
      <td>${u.govName||'—'}</td>
      <td>${u.email||'—'}</td>
      <td>${u.createdAt? new Date(u.createdAt).toLocaleDateString('ar-EG') : '—'}</td>
      <td style="white-space:nowrap;">
        <button class="btn small" data-approve="${u.uid}">✓ موافقة</button>
        <button class="btn danger small" data-reject="${u.uid}">🗑 رفض ومسح الطلب</button>
      </td>
    </tr>`;
  }).join('');

  let tAccounts = 0, tFacilities = 0, tReporting = 0, tPatientDays = 0, tCases = 0;
  const activeRows = active.map(function(u){
    const fid = u.facilityId || u.uid;
    const h = u.role === 'gov' ? null : adminHospitals[fid];
    const ef = u.role === 'gov' ? null : eff[fid];
    const sm = ef ? ef.s : null;
    let numbersCell = '<span style="color:var(--muted);">—</span>';
    if(u.role !== 'gov'){
      tAccounts++; tFacilities++;
      if(sm){
        tReporting++;
        tPatientDays += num(sm.patientDays);
        tCases += num(sm.infectionCases);
        const tag = ef.from === 'archive' ? 'مقفول' : 'آخر حفظ';
        numbersCell = `<b>${sm.period || curPeriod || '—'}</b> <span class="tag" style="font-size:10px;">${tag}</span><div style="font-size:11px;color:var(--muted);">أيام إقامة ${num(sm.patientDays)} · حالات ${num(sm.infectionCases)}</div>`;
      } else {
        numbersCell = `<span style="color:#b3261e;">لسه ما أرسلش ${curPeriod || 'الشهر ده'}</span>`;
      }
    }
    return `<tr>
      <td>${nameOf(u)}</td>
      <td><span class="tag">${roleLabel(u.role)}</span></td>
      <td><select data-govset="${u.uid}" style="min-width:120px;" title="تغيير محافظة المنشأة — ده بيفيّر مين يشوف البيانات">${govOptionsHtml(u.govId||'')}</select></td>
      <td>${numbersCell}</td>
      <td>${u.email||'—'}</td>
      <td style="font-family:monospace; font-size:11px;">${fid}</td>
      <td style="white-space:nowrap;">
        ${u.role==='gov' ? '' : `<button class="btn ghost small" data-view="${fid}">👁 عرض البيانات</button>`}
        ${(currentUser && u.uid===currentUser.uid) ? '<span style="font-size:11px;color:var(--muted);">حسابك</span>' : `<button class="btn danger small" data-stop="${u.uid}">⏸ إيقاف الحساب</button>`}
      </td>
    </tr>`;
  }).join('');

  const filterLabel = adminGovFilter ? (govNameOf(adminGovFilter) || adminGovFilter) : 'كل المحافظات';
  const totalRow = adminGovFilter ? `<tr style="background:var(--cream); font-weight:700;">
      <td colspan="2">إجمالي ${filterLabel}${curPeriod ? ' — '+curPeriod : ''}</td>
      <td>${tFacilities} منشأة</td>
      <td>${tReporting} أرسلت أرقام<div style="font-size:11px;font-weight:400;">أيام إقامة ${tPatientDays} · حالات ${tCases}</div></td>
      <td colspan="3"></td>
    </tr>` : '';

  const periodOptions = roll.periods.length
    ? roll.periods.map(function(p){ return '<option value="'+p+'"'+(p===curPeriod?' selected':'')+'>'+p+'</option>'; }).join('')
    : '<option value="">— مفيش فترات محفوظة —</option>';

  const govFilterOptions = '<option value="">كل المحافظات</option>' + GOV_LIST.map(function(g){
    return '<option value="'+g.id+'"'+(g.id===adminGovFilter?' selected':'')+'>'+g.name+'</option>';
  }).join('');

  const summaryRows = govSummary.map(function(g){
    const when = g.lastSave ? new Date(g.lastSave).toLocaleDateString('ar-EG') : '—';
    const sel = (g.govId === adminGovFilter);
    return `<tr style="${sel?'background:#eef3f4;':''}">
      <td><button class="btn ghost small" data-govfilter="${g.govId}">${g.govName}</button></td>
      <td>${g.accounts}</td>
      <td>${g.facilities}</td>
      <td>${g.reporting}</td>
      <td>${g.missing ? '<span style="color:#b3261e;">'+g.missing+'</span>' : '0'}</td>
      <td>${g.patientDays}</td>
      <td>${g.infectionCases}</td>
      <td>${when}</td>
    </tr>`;
  }).join('');

  const stoppedRows = stopped.map(function(u){
    return `<tr>
      <td>${nameOf(u)}</td>
      <td><span class="tag">${roleLabel(u.role)}</span></td>
      <td>${u.govName||'—'}</td>
      <td>${u.email||'—'}</td>
      <td style="white-space:nowrap;">
        <button class="btn small" data-restart="${u.uid}">▶️ إعادة تفعيل</button>
        <button class="btn danger small" data-reject="${u.uid}">🗑 رفض ومسح الطلب</button>
      </td>
    </tr>`;
  }).join('');

  document.getElementById('view').innerHTML = `
    <div class="card section">
      <h2>⏳ طلبات بانتظار الموافقة <span class="tag">${pending.length}</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>المنشأة / المديرية</th><th>النوع</th><th>المحافظة</th><th>البريد الإلكتروني</th><th>تاريخ الطلب</th><th></th></tr></thead>
        <tbody>${pending.length? pendingRows : `<tr><td colspan="6" style="color:var(--muted);">لا توجد طلبات معلّقة</td></tr>`}</tbody>
      </table>
      </div>
      <div class="note">الموافقة بتخلي الحالة <b>active</b> والدور زي ما اختاره صاحب الطلب. الرفض بيمسح الطلب نهائيًا (المستند والسجلات والأرشيف لو اتعملوا).</div>
    </div>

    <div class="card section">
      <h2>🗺️ ملخص المحافظات <span class="tag">${govSummary.length}</span></h2>
      <div class="row3" style="margin-top:10px;">
        <div class="field"><label>الفترة</label><select id="admPeriod">${periodOptions}</select></div>
        <div class="field" style="grid-column:span 2; align-self:end;">
          <div class="note" style="margin:0;">كل الأرقام تحت للفترة المختارة بس — مفيش جمع بين شهور مختلفة. المنشأة اللي ما أرسلتش الفترة دي بتظهر في عمود «ما أرسلتش» وبتتستبعد من المجموع (مش بتتحسب صفر).</div>
        </div>
      </div>
      <div class="note">صف لكل محافظة فيها حسابات: كام منشأة، وكام واحدة أرسلت أرقام الفترة، ومجموع أيام الإقامة والحالات وآخر حفظ. دوس على اسم المحافظة عشان تفلتر الجدول اللي تحت. <b>ده عرض بس — مش بيغيّر محافظة أي مستشفى.</b></div>
      <div style="overflow:auto; margin-top:10px;">
      <table>
        <thead><tr><th>المحافظة</th><th>حسابات</th><th>منشآت</th><th>أرسلت أرقام</th><th>ما أرسلتش</th><th>أيام إقامة</th><th>حالات</th><th>آخر حفظ</th></tr></thead>
        <tbody>${govSummary.length? summaryRows : `<tr><td colspan="8" style="color:var(--muted);">مفيش حسابات مفعّلة بعد</td></tr>`}</tbody>
      </table>
      </div>
    </div>

    <div class="card section">
      <h2>🏥 الحسابات المفعّلة <span class="tag">${active.length}</span></h2>
      <div class="row3" style="margin-top:10px;">
        <div class="field"><label>فلتر العرض — محافظة</label><select id="admGovFilter">${govFilterOptions}</select></div>
        <div class="field" style="grid-column:span 2; align-self:end;">
          <div class="note" style="margin:0; border-color:#1F4E5F;">
            <b>الفلتر ده للعرض بس.</b> عشان تغيّر محافظة مستشفى، استخدم القائمة اللي في عمود «المحافظة (govId)» جوه سطر المستشفى — التغيير هناك بيتحفظ على حساب المنشأة وعلى مستندها، وهو اللي بيحدّد أي مديرية تشوف بياناتها.
          </div>
        </div>
      </div>
      <div style="overflow:auto; margin-top:10px;">
      <table>
        <thead><tr><th>المنشأة / المديرية</th><th>النوع</th><th>المحافظة (govId) — تغيير</th><th>آخر أرقام</th><th>البريد الإلكتروني</th><th>معرف المنشأة</th><th></th></tr></thead>
        <tbody>${active.length? activeRows : `<tr><td colspan="7" style="color:var(--muted);">مفيش حسابات في الفلتر ده</td></tr>`}${totalRow}</tbody>
      </table>
      </div>
      <div class="note">«إيقاف الحساب» بيمنع الدخول ويسيب البيانات زي ما هي.</div>
    </div>

    <div class="card section">
      <h2>⏸ حسابات موقوفة <span class="tag">${stopped.length}</span></h2>
      <div style="overflow:auto;">
      <table>
        <thead><tr><th>المنشأة / المديرية</th><th>النوع</th><th>المحافظة</th><th>البريد الإلكتروني</th><th></th></tr></thead>
        <tbody>${stopped.length? stoppedRows : `<tr><td colspan="5" style="color:var(--muted);">مفيش حسابات موقوفة</td></tr>`}</tbody>
      </table>
      </div>
    </div>`;

  const view = document.getElementById('view');
  view.querySelectorAll('button[data-approve]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const { doc, updateDoc } = window.__firestoreFns;
      const rec = adminUsersList.find(function(u){ return u.uid === btn.dataset.approve; });
      const patch = { status:'active', approved:true, approvedAt: new Date().toISOString() };
      if(rec && rec.role !== 'gov' && !rec.facilityId) patch.facilityId = rec.uid;
      try{
        await updateDoc(doc(db,'users',btn.dataset.approve), patch);
        showToast('تمت الموافقة على الحساب'); viewAdmin();
      }catch(e){ showToast('تعذّر التفعيل: ' + (e && e.code ? e.code : 'خطأ')); }
    });
  });
  view.querySelectorAll('button[data-stop]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      if(!confirm('إيقاف الحساب بيمنع الدخول لكنه مش بيمسح البيانات. متأكد؟')) return;
      const { doc, updateDoc } = window.__firestoreFns;
      try{
        await updateDoc(doc(db,'users',btn.dataset.stop), { status:'stopped', approved:false });
        showToast('تم إيقاف الحساب — البيانات محفوظة'); viewAdmin();
      }catch(e){ showToast('تعذّر الإيقاف: ' + (e && e.code ? e.code : 'خطأ')); }
    });
  });
  view.querySelectorAll('button[data-restart]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const { doc, updateDoc } = window.__firestoreFns;
      try{
        await updateDoc(doc(db,'users',btn.dataset.restart), { status:'active', approved:true });
        showToast('تمت إعادة التفعيل'); viewAdmin();
      }catch(e){ showToast('تعذّرت إعادة التفعيل: ' + (e && e.code ? e.code : 'خطأ')); }
    });
  });
  view.querySelectorAll('button[data-reject]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const uidToReject = btn.dataset.reject;
      const rec = adminUsersList.find(function(u){ return u.uid === uidToReject; });
      if(rec && profileStatus(rec)==='active'){ showToast('الحساب ده معتمد — استخدم «إيقاف الحساب» مش الرفض'); return; }
      if(!confirm('رفض الطلب هيمسح الطلب نهائيًا (المستند وأي سجلات أو أرشيف اتعملوا). صاحب الطلب لو حاول يسجل تاني هيبدأ من الأول. متأكد؟')) return;
      btn.disabled = true;
      try{
        await deletePendingRequest(uidToReject, rec ? (rec.facilityId||uidToReject) : uidToReject);
        adminUsersList = adminUsersList.filter(function(u){ return u.uid !== uidToReject; });
        showToast('تم رفض الطلب ومسحه');
        viewAdmin();
      }catch(e){
        btn.disabled = false;
        showToast('تعذّر مسح الطلب: ' + (e && e.code ? e.code : 'خطأ'));
      }
    });
  });
  view.querySelectorAll('button[data-view]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      switchTargetHospital(btn.dataset.view, false);
      showToast('بتعرض بيانات: ' + (adminUsersList.find(u=>(u.facilityId||u.uid)===btn.dataset.view)?.facilityName||''));
      currentPage='dashboard'; renderAll();
    });
  });
  const gfilter = document.getElementById('admGovFilter');
  if(gfilter) gfilter.addEventListener('change', function(){ adminGovFilter = gfilter.value; viewAdmin(); });
  const pfilter = document.getElementById('admPeriod');
  if(pfilter) pfilter.addEventListener('change', function(){ adminPeriod = pfilter.value; viewAdmin(); });
  view.querySelectorAll('button[data-govfilter]').forEach(btn=>{
    btn.addEventListener('click', function(){ adminGovFilter = btn.dataset.govfilter; viewAdmin(); });
  });
  view.querySelectorAll('select[data-govset]').forEach(sel=>{
    sel.addEventListener('change', async ()=>{
      const uid = sel.dataset.govset;
      const rec = adminUsersList.find(function(u){ return u.uid === uid; });
      const fid = (rec && rec.role !== 'gov') ? (rec.facilityId || '') : '';
      try{
        const res = await setMemberGovernorate(uid, fid, sel.value);
        showToast(res.hospital ? 'تم ربط المنشأة بالمحافظة' : 'تم تحديث المحافظة على الحساب');
        await loadAdminUsersList();
        if(myProfile && currentUser && uid === currentUser.uid){ myProfile.govId = sel.value; myProfile.govName = govNameOf(sel.value); myGovId = sel.value; myGovName = govNameOf(sel.value); }
      }catch(e){ showToast('تعذّر تحديث المحافظة: ' + (e && e.code ? e.code : 'خطأ')); }
    });
  });
}

/* ============================================================
   VIEW: DIRECTORATE — مستشفيات المحافظة (قراءة فقط)
   بتقرا المستند الأساسي لكل مستشفى (govId == محافظتي) — بدون سجلات المرضى.
   الأرقام دي محسوبة أصلاً من سجلات المستشفى بنفس دوال لوحة المتابعة.
   ============================================================ */
/* ============================================================
   لوحة المشرف — فلتر المحافظة وملخص المحافظات
   ملاحظة مهمة: الفلتر ده للعرض بس. تغيير محافظة مستشفى بيتم من
   القائمة اللي في عمود «المحافظة (govId)» جوه سطر المستشفى نفسه.
   ============================================================ */
let adminGovFilter = '';     // '' = كل المحافظات (فلتر عرض)
let adminPeriod = '';        // '' = أحدث فترة موجودة
let adminHospitals = {};     // facilityId → { name, govId, summary, archive:[] }

async function loadAdminHospitals(){
  adminHospitals = {};
  try{
    const { collection, getDocs } = window.__firestoreFns;
    const snap = await getDocs(collection(window.__firestoreDb,'hospitals'));
    snap.forEach(function(d){
      const v = d.data();
      adminHospitals[d.id] = { id:d.id, name:v.facilityName||'', govId:v.govId||'', summary:v.summary||null, archive:[] };
    });
    // الشهور المقفولة لكل منشأة — عشان الفترة تتحسب من غير خلط شهور
    await Promise.all(Object.keys(adminHospitals).map(async function(fid){
      try{
        const asnap = await getDocs(collection(window.__firestoreDb,'hospitals',fid,'archive'));
        asnap.forEach(function(a){ adminHospitals[fid].archive.push(Object.assign({ id:a.id }, a.data())); });
      }catch(e){ /* أرشيف غير مقروء — المنشأة بتتحسب من آخر حفظ */ }
    }));
  }catch(e){ adminHospitals = {}; }
}

/* الفترة المختارة: بيرجّع خريطة facilityId → { s, from } لكل مستشفى،
   والفترات المتاحة. نفس منطق تاب المديرية بالحرف (govRollup). */
function adminPeriodMap(hospMap, period){
  const rows = Object.keys(hospMap||{}).map(function(fid){
    const h = hospMap[fid];
    return { id:fid, name:h.name, summary:h.summary, archive:h.archive||[] };
  });
  const R = govRollup(rows, period);
  const eff = {};
  R.lines.forEach(function(l){ eff[l.id] = { s: l.s, from: l.from }; });
  return { period:R.period, periods:R.periods, eff:eff, missing:R.missing };
}

/* صف إجمالي لكل محافظة — من حسابات المنشآت المفعّلة وأرقامها في الفترة المختارة.
   eff: خريطة facilityId → { s, from } (لو مش موجودة، بيستخدم آخر حفظ). */
function adminGovSummary(users, hospMap, eff){
  const map = {};
  const blank = function(gid){
    return { govId:gid, govName: gid ? (govNameOf(gid)||gid) : 'غير محددة',
             accounts:0, facilities:0, reporting:0, missing:0, patientDays:0, infectionCases:0, lastSave:'' };
  };
  (users||[]).forEach(function(u){
    if(profileStatus(u) !== 'active') return;
    const gid = u.govId || '';
    const g = map[gid] || (map[gid] = blank(gid));
    g.accounts++;
    if(u.role === 'gov') return;                 // حساب المديرية مش منشأة
    const fid = u.facilityId || u.uid;
    const h = (hospMap||{})[fid];
    if(h) g.facilities++;
    const sm = eff ? ((eff[fid] && eff[fid].s) || null) : (h && h.summary);
    if(sm){
      g.reporting++;
      g.patientDays += num(sm.patientDays);
      g.infectionCases += num(sm.infectionCases);
      const when = sm.computedAt || '';
      if(String(when) > String(g.lastSave)) g.lastSave = when;
    } else if(h){
      g.missing++;                               // منشأة موجودة بس ما أرسلتش الفترة دي
    }
  });
  return Object.keys(map).map(function(k){ return map[k]; })
    .sort(function(a,b){ return (b.facilities - a.facilities) || String(a.govName).localeCompare(String(b.govName)); });
}

/* الحسابات المفعّلة بعد فلتر المحافظة */
function adminAccountsFor(users, govFilter){
  return (users||[]).filter(function(u){
    if(profileStatus(u) !== 'active') return false;
    if(!govFilter) return true;
    return (u.govId || '') === govFilter;
  });
}

/* ربط المنشأة بمحافظتها: المشرف بيغيّر المحافظة من لوحة المشرف،
   فبتتكتب على مستند العضوية و على مستند المنشأة نفسه في نفس اللحظة —
   من غير ما نستنى المستشفى تحفظ، لأن تاب المديرية بيقرا govId من مستند المنشأة. */
async function setMemberGovernorate(uid, fid, govId){
  const { doc, updateDoc, getDoc } = window.__firestoreFns;
  const name = govNameOf(govId);
  await updateDoc(doc(db,'users',uid), { govId: govId, govName: name });
  const out = { user:true, hospital:false };
  if(fid){
    try{
      const hs = await getDoc(doc(db,'hospitals',fid));
      if(hs.exists()){
        await updateDoc(doc(db,'hospitals',fid), { govId: govId, govName: name, facilityId: fid });
        out.hospital = true;
      }
    }catch(e){ out.error = (e && e.code) ? e.code : 'error'; }
  }
  return out;
}

function hospName(r){
  return r.facilityName || (r.facility && r.facility.name) || r.id;
}
function rateCell(cases, days, mult){
  const c = num(cases);
  const r = rate(c, num(days), mult);
  return c + (r===null ? '' : ' (' + fmt(r,1) + ')');
}

/* ============================================================
   DIRECTORATE ROLL-UP (role: gov) — نسخة المحافظة
   قاعدة: مفيش جمع بين شهور مختلفة. المحافظة بتختار الفترة، وكل رقم
   جاي من نفس المستشفى لنفس الفترة (شهر مقفول من الأرشيف، أو آخر حفظ
   لو كان بنفس الفترة). أي مستشفى لسه ما أرسلش الفترة دي بيتكتب
   «لسه ما أرسلش» وبيتستبعد من الإجمالي — مش بيتحسب صفر.
   ============================================================ */
function periodSortKey(p){
  const s = String(p || '');
  let mi = -1;
  for(let i=0;i<AR_MONTHS.length;i++){ if(s.indexOf(AR_MONTHS[i]) >= 0) mi = i; }
  const ym = s.match(/(20\d{2})/);
  const y = ym ? parseInt(ym[1],10) : 0;
  return y * 12 + (mi < 0 ? 0 : mi + 1);
}

/* rows: [{id, name, summary, archive:[{period, summary, closedAt}]}]
   بيرجّع الفترات المتاحة، وسطور كل مستشفى للفترة المختارة، والإجمالي، والناقص. */
function govRollup(rows, period){
  const list = rows || [];
  const periods = [];
  const seen = {};
  const addP = function(p){
    const t = String(p || '').trim();
    if(!t || seen[t]) return;
    seen[t] = 1; periods.push(t);
  };
  list.forEach(function(r){
    if(r.summary && r.summary.period) addP(r.summary.period);
    (r.archive || []).forEach(function(a){ if(a && a.period) addP(a.period); });
  });
  periods.sort(function(a,b){ return periodSortKey(b) - periodSortKey(a); });
  const chosen = period && seen[period] ? period : (periods[0] || '');

  const lines = list.map(function(r){
    let src = null, from = '';
    const rec = (r.archive || []).filter(function(a){ return a && a.period === chosen; })
                  .sort(function(a,b){ return String(b.closedAt||'').localeCompare(String(a.closedAt||'')); })[0];
    if(rec && rec.summary){ src = rec.summary; from = 'archive'; }
    else if(r.summary && r.summary.period === chosen){ src = r.summary; from = 'live'; }
    return { id: r.id, name: r.name, period: chosen, from: from, s: src };
  });

  const T = { patientDays:0, cvcDays:0, ucDays:0, ventDays:0, clabsi:0, cauti:0, vap:0,
              ssiCases:0, operations:0, followedUp:0, infectionCases:0 };
  let reported = 0;
  const missing = [];
  lines.forEach(function(l){
    if(!l.s){ missing.push(l.name); return; }
    reported++;
    ['patientDays','cvcDays','ucDays','ventDays','clabsi','cauti','vap','ssiCases','operations','infectionCases'].forEach(function(k){
      T[k] += num(l.s[k]);
    });
    if(l.s.followedUp !== null && l.s.followedUp !== undefined) T.followedUp += num(l.s.followedUp);
  });

  return {
    period: chosen,
    periods: periods,
    lines: lines,
    reported: reported,
    missing: missing,
    totals: T,
    totalsRates: {
      clabsi: rate(T.clabsi, T.cvcDays, 1000),
      cauti: rate(T.cauti, T.ucDays, 1000),
      vap: rate(T.vap, T.ventDays, 1000)
    }
  };
}

async function viewDirectorate(){
  const view = document.getElementById('view');
  const gid = myGovId || '';
  if(!gid){
    view.innerHTML = `<div class="card section"><h2>🏛️ مستشفيات المحافظة</h2>
      <p style="font-size:13px;">مفيش محافظة محددة لحسابك، فمفيش مستشفيات تظهر هنا. المشرف بيحدد المحافظة من «لوحة المشرف».</p></div>`;
    return;
  }
  if(!ensureDb()){
    view.innerHTML = `<div class="card section"><h2>🏛️ مستشفيات المحافظة</h2><p style="font-size:13px;">غير متصل بقاعدة البيانات.</p></div>`;
    return;
  }
  view.innerHTML = `<div class="card section"><h2>🏛️ مستشفيات المحافظة</h2><p style="font-size:13px; color:var(--muted);">جارِ التحميل...</p></div>`;
  const { collection, query, where, getDocs } = window.__firestoreFns;
  let rows = [];
  try{
    const snap = await getDocs(query(collection(db,'hospitals'), where('govId','==', gid)));
    snap.forEach(function(d){ rows.push(Object.assign({ id:d.id }, d.data())); });
  }catch(e){
    view.innerHTML = `<div class="card section"><h2>🏛️ مستشفيات المحافظة</h2>
      <p style="font-size:13px;">تعذّر تحميل بيانات المحافظة: ${(e && e.code) ? e.code : 'خطأ في الاتصال'}</p>
      <div class="note">لو الخطأ <code>permission-denied</code>: ملف القواعد لسه مش منشور، أو المحافظة مش متظبطة على حسابك.</div></div>`;
    return;
  }
  rows.sort(function(a,b){ return String(hospName(a)).localeCompare(String(hospName(b))); });

  if(!rows.length){
    view.innerHTML = `<div class="card section"><h2>🏛️ مستشفيات المحافظة</h2>
      <p style="font-size:13px;">مفيش مستشفيات مسجّلة على محافظة «${myGovName || gid}» لحد دلوقتي.</p>
      <div class="note">المستشفى بيظهر هنا بعد أول حفظ لبياناته، وبشرط إن محافظته متظبطة على حسابه.</div></div>`;
    return;
  }

  // الأرشيف (الشهور المقفولة) لكل مستشفى — استعلام مفلتر بـgovId زي ما القواعد بتشترط
  for(let i=0;i<rows.length;i++){
    rows[i].archive = [];
    try{
      const aq = query(collection(db,'hospitals',rows[i].id,'archive'), where('govId','==', gid));
      const asnap = await getDocs(aq);
      asnap.forEach(function(d){ rows[i].archive.push(Object.assign({ id:d.id }, d.data())); });
    }catch(e){ rows[i].archiveError = (e && e.code) ? e.code : 'error'; }
  }

  const render = function(period){
    const R = govRollup(rows.map(function(r){
      return { id:r.id, name:hospName(r), summary:r.summary, archive:r.archive };
    }), period);

    const periodOptions = R.periods.length
      ? R.periods.map(function(p){ return `<option value="${p}" ${p===R.period?'selected':''}>${p}</option>`; }).join('')
      : `<option value="">— مفيش فترات محفوظة —</option>`;

    const body = R.lines.map(function(l){
      if(!l.s){
        return `<tr>
          <td><b>${l.name}</b></td>
          <td colspan="6" style="color:var(--muted);">لسه ما أرسلش ${R.period || 'الشهر'} — مش داخل في الإجمالي</td>
          <td style="white-space:nowrap;"><button class="btn small" data-open="${l.id}">فتح</button></td>
        </tr>`;
      }
      const tag = l.from === 'archive'
        ? '<span class="tag" title="شهر مقفول في الأرشيف">مقفول</span>'
        : '<span class="tag" title="آخر حفظ من المستشفى">آخر حفظ</span>';
      const oldCalc = (l.s.calcVersion || '') !== calcVersion()
        ? '<span class="tag" style="border-color:#b3261e;color:#b3261e;" title="الرقم ده اتحسب بمعادلات نسخة أقدم — بيتحدّث لوحده أول حفظ جديد من المستشفى">حساب قديم</span>'
        : '';
      return `<tr>
        <td><b>${l.name}</b><div style="font-size:11px; color:var(--muted);">${l.s.period || R.period || '—'} ${tag}${oldCalc}</div></td>
        <td>${num(l.s.patientDays)}</td>
        <td>${rateCell(l.s.clabsi, l.s.cvcDays, 1000)}</td>
        <td>${rateCell(l.s.cauti, l.s.ucDays, 1000)}</td>
        <td>${rateCell(l.s.vap, l.s.ventDays, 1000)}</td>
        <td>${num(l.s.ssiCases)} / ${num(l.s.operations)}${l.s.followedUp!=null ? ' <span style="font-size:11px;color:var(--muted);">(متابَعة '+num(l.s.followedUp)+')</span>' : ''}</td>
        <td>${num(l.s.infectionCases)}</td>
        <td style="white-space:nowrap;"><button class="btn small" data-open="${l.id}">فتح</button></td>
      </tr>`;
    }).join('');

    const totalRow = `<tr style="background:var(--cream); font-weight:700;">
        <td>إجمالي المحافظة — ${R.reported} من ${R.lines.length} مستشفى</td>
        <td>${R.totals.patientDays}</td>
        <td>${rateCell(R.totals.clabsi, R.totals.cvcDays, 1000)}</td>
        <td>${rateCell(R.totals.cauti, R.totals.ucDays, 1000)}</td>
        <td>${rateCell(R.totals.vap, R.totals.ventDays, 1000)}</td>
        <td>${R.totals.ssiCases} / ${R.totals.operations}${R.totals.followedUp ? ' <span style="font-size:11px;font-weight:400;">(متابَعة '+R.totals.followedUp+')</span>' : ''}</td>
        <td>${R.totals.infectionCases}</td>
        <td>—</td>
      </tr>`;

    const missingBox = R.missing.length
      ? `<div class="note" style="border-color:#b3261e;">
           <b>مستشفيات لسه ما أرسلتش ${R.period || 'الشهر المختار'} (${R.missing.length}):</b> ${R.missing.join(' · ')}
           <div style="margin-top:4px;">دول مش داخلين في صف الإجمالي. الإجمالي بيغطي ${R.reported} مستشفى بس.</div>
         </div>`
      : '';

    const archiveErr = rows.filter(function(r){ return r.archiveError; }).length
      ? `<div class="note">الشهور المقفولة مش مقروءة لحسابك دلوقتي (${rows.filter(function(r){ return r.archiveError; })[0].archiveError}) — الأرقام اللي فوق جاية من آخر حفظ للمستشفيات بس.</div>`
      : '';

    view.innerHTML = `
      <div class="card section">
        <h2>🏛️ مستشفيات المحافظة — ${myGovName || gid} <span class="tag">${rows.length}</span></h2>
        <div class="row3" style="margin-top:10px;">
          <div class="field"><label>الفترة</label><select id="govPeriod">${periodOptions}</select></div>
          <div class="field" style="grid-column:span 2; align-self:end;">
            <div class="note" style="margin:0;">مفيش جمع بين شهور مختلفة: كل مستشفى بيدخل بأرقام الفترة المختارة بس. المعدلات في صف الإجمالي محسوبة من مجموع الحالات ÷ مجموع أيام الأجهزة (معدل مجمّع)، مش متوسط للمعدلات.</div>
          </div>
        </div>
        ${missingBox}
        ${archiveErr}
        <div style="overflow:auto; margin-top:12px;">
        <table>
          <thead><tr>
            <th>المستشفى / الفترة</th>
            <th>أيام الإقامة</th>
            <th>CLABSI /1000 يوم قسطرة</th>
            <th>CAUTI /1000 يوم قسطرة بولية</th>
            <th>VAP /1000 يوم تنفس</th>
            <th>SSI / عمليات مُجراة</th>
            <th>حالات بالاسم</th>
            <th>فتح</th>
          </tr></thead>
          <tbody>${body}${totalRow}</tbody>
        </table>
        </div>
        <div class="note">كل رقم جاي من سجلات المستشفى نفسه بنفس معادلات لوحة المتابعة. «فتح» بيعرض شاشة المستشفى للاطلاع — قراءة فقط، وأسماء المرضى ظاهرة للمديرية زي ما اتقرر.</div>
      </div>`;

    const sel = document.getElementById('govPeriod');
    if(sel) sel.addEventListener('change', function(){ render(sel.value); });
    view.querySelectorAll('button[data-open]').forEach(function(btn){
      btn.addEventListener('click', function(){
        switchTargetHospital(btn.dataset.open, true);
        currentPage = 'dashboard';
        renderAll();
      });
    });
  };

  render('');
}

async function viewArchive(){
  document.getElementById('view').innerHTML = `<div class="card section"><h2>الأرشيف الشهري</h2><p style="font-size:13px; color:var(--muted);">جارِ التحميل...</p></div>`;
  if(!db || !targetUid){ document.getElementById('view').innerHTML = `<div class="card section"><h2>الأرشيف الشهري</h2><p>غير متصل بقاعدة البيانات.</p></div>`; return; }
  try{
    const { collection, getDocs, query, where } = window.__firestoreFns;
    const archiveCol = collection(db,'hospitals',targetUid,'archive');
    const snap = await getDocs(isGovUser ? query(archiveCol, where('govId','==', myGovId || '__none__')) : archiveCol);
    const records = [];
    snap.forEach(d=> records.push({id:d.id, ...d.data()}));
    records.sort((a,b)=> (b.closedAt||'').localeCompare(a.closedAt||''));

    if(records.length===0){
      document.getElementById('view').innerHTML = `<div class="card section"><h2>الأرشيف الشهري</h2>
        <p style="font-size:13px; color:var(--muted);">لسه مفيش أي شهر متقفل. لما حد يدوس "إغلاق الشهر" من صفحة الإعدادات، هيظهر هنا تلقائياً.</p></div>`;
      return;
    }

    let rows = records.map(r=>`
      <tr>
        <td>${r.period || '—'}</td>
        <td>${r.facilityName || '—'}</td>
        <td>${new Date(r.closedAt).toLocaleDateString('ar-EG')}</td>
        <td>${r.summary?.cauti ?? '—'}</td>
        <td>${r.summary?.clabsi ?? '—'}</td>
        <td>${r.summary?.vap ?? '—'}</td>
        <td>${r.summary?.ssi ?? '—'}</td>
        <td>${r.summary?.nicuPatientDays ?? '—'}</td>
        <td>${r.summary?.abxPrescriptions ?? '—'}</td>
        <td>${r.summary?.abxAccessRate!=null ? fmt(r.summary.abxAccessRate)+'%' : '—'}</td>
        <td>${r.summary?.casesLogged ?? '—'}</td>
        <td>${r.summary?.labResistantRate!=null ? fmt(r.summary.labResistantRate) : '—'}</td>
        <td><button class="btn small" data-id="${r.id}">⬇️ Excel</button></td>
      </tr>`).join('');

    document.getElementById('view').innerHTML = `
      <div class="card section">
        <h2>🗄️ الأرشيف الشهري <span class="tag">${records.length} شهر مقفول</span></h2>
        <div class="note">كل شهر هنا سجل ثابت ونهائي — لا يمكن تعديله أو حذفه من أي مكان، حتى بعد إغلاقه. الأعمدة الفارغة (—) تعني إن الشهر ده اتقفل قبل إضافة هذا المؤشر.</div>
        <div style="overflow:auto; margin-top:12px;">
        <table>
          <thead><tr>
            <th>الفترة</th><th>المنشأة</th><th>تاريخ القفل</th><th>CAUTI</th><th>CLABSI</th><th>VAP</th><th>SSI</th>
            <th>أيام الحضانة</th><th>وصفات المضادات</th><th>نسبة الإتاحة</th><th>حالات مسجّلة بالاسم</th><th>معدل المقاومة</th><th></th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
        </div>
      </div>`;

    document.getElementById('view').querySelectorAll('button[data-id]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const rec = records.find(r=>r.id===btn.dataset.id);
        if(!rec || !rec.snapshot) return;
        const closedWith = rec.calcVersion || (rec.summary && rec.summary.calcVersion) || '';
        if(closedWith !== calcVersion()){
          const msg = 'الشهر ده اتقفل بنسخة حساب قديمة' + (closedWith ? ' (' + closedWith + ')' : '') + '.' +
            String.fromCharCode(10) + 'الملف اللي هيتنزّل بيتحسب بمعادلات النسخة الحالية (' + calcVersion() + ')، فممكن يختلف عن الملخص المحفوظ في الأرشيف.' +
            String.fromCharCode(10) + 'الأرقام المحفوظة في الأرشيف نفسها مش بتتغير. تكمّل؟';
          if(!confirm(msg)) return;
        }
        exportToExcel(rec.snapshot);
      });
    });
  }catch(e){
    document.getElementById('view').innerHTML = `<div class="card section"><h2>الأرشيف الشهري</h2><p>تعذّر تحميل الأرشيف. تأكد من ضبط صلاحيات القراءة لمجموعة hai_archive.</p></div>`;
  }
}
/* ============================================================
   INSTALL (PWA) — button only when the browser offers installation
   ============================================================ */
const INSTALL_LINE = 'التثبيت بيحط أيقونة التطبيق على شاشة الموبايل، وبيفتحه بحجم الشاشة من غير شريط المتصفح.';
const IOS_INSTALL_LINE = 'على آيفون: اضغط زر المشاركة ⬆️ في Safari، وبعدين «إضافة إلى الشاشة الرئيسية».';
const MANUAL_INSTALL_LINE = 'من قائمة المتصفح (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';

function isStandaloneMode(){
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIosDevice(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
async function doInstall(){
  const p = window.__bip;
  if(!p) return;
  try{ p.prompt(); await p.userChoice; }catch(e){}
  window.__bip = null;
  syncInstallUI();
}
function syncInstallUI(){
  const standalone = isStandaloneMode();
  const canPrompt = !!window.__bip && !standalone;
  const topBtn = document.getElementById('btnInstallTop');
  if(topBtn){
    topBtn.style.display = canPrompt ? '' : 'none';
    topBtn.onclick = doInstall;
  }
  const box = document.getElementById('installBox');
  if(!box) return;
  if(standalone){
    box.innerHTML = '<div class="ok-banner">✓ التطبيق متثبت على الجهاز ده وبيفتح كتطبيق مستقل.</div>';
  } else if(canPrompt){
    box.innerHTML = '<button class="btn" id="btnInstallBox">📲 تثبيت التطبيق</button>'
      + '<div class="note" style="margin-top:8px;">' + INSTALL_LINE + '</div>';
    document.getElementById('btnInstallBox').addEventListener('click', doInstall);
  } else if(isIosDevice()){
    box.innerHTML = '<div class="note">' + IOS_INSTALL_LINE + '</div>';
  } else {
    box.innerHTML = '<div class="note">' + MANUAL_INSTALL_LINE + '</div>';
  }
}
document.addEventListener('hai-install-ready', syncInstallUI);
document.addEventListener('hai-install-gone', syncInstallUI);

/* ============================================================
   RENDER ROUTER
   ============================================================ */
function renderAll(){
  if(isGovUser && !targetUid && currentPage!=='directorate') currentPage = 'directorate';
  renderNav(); renderHead();
  if(currentPage==='dashboard') viewDashboard();
  else if(currentPage==='directorate') viewDirectorate();
  else if(currentPage==='census') viewCensus();
  else if(currentPage==='bsi') viewDevice('bsi');
  else if(currentPage==='uti') viewDevice('uti');
  else if(currentPage==='hap') viewDevice('hap');
  else if(currentPage==='surgery') viewSurgery();
  else if(currentPage==='caseLog') viewCaseLog();
  else if(currentPage==='abx') viewAbx();
  else if(currentPage==='labSurv') viewLabSurv();
  else if(currentPage==='demo') viewDemo();
  else if(currentPage==='archive') viewArchive();
  else if(currentPage==='admin') viewAdmin();
  else if(currentPage==='settings') viewSettings();
  applyReadOnlyUI();
}

/* المديرية بتعرض بيانات مستشفى: الشاشة كلها قراءة فقط */
function applyReadOnlyUI(){
  if(!readOnlyView) return;
  const v = document.getElementById('view');
  if(!v) return;
  v.querySelectorAll('input, select, textarea, button').forEach(function(el){ el.disabled = true; });
  const b = document.createElement('div');
  b.className = 'card section';
  b.innerHTML = '<b>👁 عرض مديرية — قراءة فقط.</b><div class="note" style="margin-top:6px;">أرقام المستشفى ده بتظهرلك للاطلاع. الإدخال والتعديل من حساب المستشفى نفسه بس.</div>';
  v.insertBefore(b, v.firstChild);
}


/* ============================================================
   AUTH GATE — signup with admin approval, multi-tenant data
   ============================================================ */
const ADMIN_EMAIL = 'ahmed.abdallah.said1991@gmail.com';
let currentUser = null;   // Firebase Auth user object
let myProfile = null;     // this user's /users/{uid} doc
let isAdminUser = false;
let targetUid = null;     // facility doc id whose data is loaded
let adminUsersList = [];  // all /users docs, for the admin panel
let authMode = 'login';   // 'login' | 'signup'
let signupKind = 'member'; // 'member' | 'gov'

/* محافظات مصر — الـ id هو اللي بيتخزن في govId (ثابت، متغيروش) */
const GOV_LIST = [
  {id:'cairo', name:'القاهرة'}, {id:'giza', name:'الجيزة'}, {id:'alexandria', name:'الإسكندرية'},
  {id:'qalyubia', name:'القليوبية'}, {id:'sharqia', name:'الشرقية'}, {id:'dakahlia', name:'الدقهلية'},
  {id:'gharbia', name:'الغربية'}, {id:'menofia', name:'المنوفية'}, {id:'kafr-el-sheikh', name:'كفر الشيخ'},
  {id:'beheira', name:'البحيرة'}, {id:'ismailia', name:'الإسماعيلية'}, {id:'port-said', name:'بورسعيد'},
  {id:'suez', name:'السويس'}, {id:'damietta', name:'دمياط'}, {id:'matrouh', name:'مطروح'},
  {id:'north-sinai', name:'شمال سيناء'}, {id:'south-sinai', name:'جنوب سيناء'}, {id:'red-sea', name:'البحر الأحمر'},
  {id:'fayoum', name:'الفيوم'}, {id:'beni-suef', name:'بني سويف'}, {id:'minya', name:'المنيا'},
  {id:'assiut', name:'أسيوط'}, {id:'sohag', name:'سوهاج'}, {id:'qena', name:'قنا'},
  {id:'luxor', name:'الأقصر'}, {id:'aswan', name:'أسوان'}, {id:'new-valley', name:'الوادي الجديد'}
];

function govNameOf(id){
  var g = GOV_LIST.find(function(x){ return x.id === id; });
  return g ? g.name : '';
}

function profileStatus(u){
  if(!u) return '';
  if(u.status) return u.status;
  if(u.approved === true) return 'active';
  if(u.approved === false) return 'pending';
  return '';
}

function genFacilityId(){
  return 'fac-' + Math.random().toString(36).slice(2, 10);
}

/* مستند العضوية — نفس شكل الـtracker: status / role / facilityId / govId / govName */
function memberDocFor(opts){
  const isGov = opts.kind === 'gov';
  const out = {
    email: opts.email || '',
    status: 'pending',
    role: isGov ? 'gov' : 'member',
    govId: opts.govId || '',
    govName: govNameOf(opts.govId),
    directorate: opts.directorate || '',
    createdAt: new Date().toISOString()
  };
  if(isGov){
    out.facilityId = '';
    out.facilityName = opts.directorate || '';
  } else {
    out.facilityId = opts.facilityId || genFacilityId();
    out.facilityName = opts.facilityName || '';
    out.hospitalName = opts.facilityName || '';
  }
  return out;
}

function gateEl(){
  let gate = document.getElementById('authGate');
  if(!gate){
    gate = document.createElement('div');
    gate.id = 'authGate';
    document.body.appendChild(gate);
  }
  document.querySelector('.app').style.display = 'none';
  gate.style.cssText = 'min-height:100vh; display:flex; align-items:center; justify-content:center; background:var(--cream); padding:20px;';
  return gate;
}

function renderLogin(errorMsg){
  const gate = gateEl();
  const isSignup = authMode==='signup';
  const isGov = signupKind==='gov';
  const govOpts = '<option value="">— اختر المحافظة —</option>' + GOV_LIST.map(function(g){
    return '<option value="'+g.id+'">'+g.name+'</option>';
  }).join('');
  gate.innerHTML = `
    <div class="card" style="max-width:420px; width:100%;">
      <div style="text-align:center; margin-bottom:16px;">
        <img src="icon-192.png" alt="HAI Surveillance" width="64" height="64" style="border-radius:18px; display:inline-block; box-shadow:0 6px 16px -10px #143c4680;">
        <h1 style="font-size:17px; color:var(--navy-deep); margin:8px 0 2px 0;">HAI Surveillance</h1>
        <div style="font-size:12px; color:var(--muted);">${isSignup? 'طلب حساب جديد — بيتفعّل بعد موافقة المشرف' : 'سجّل الدخول للمتابعة'}</div>
      </div>
      ${isSignup? `
        <div class="field"><label>نوع الحساب</label>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn small ${isGov?'ghost':''}" id="kindMember" style="flex:1;">منشأة صحية</button>
            <button type="button" class="btn small ${isGov?'':'ghost'}" id="kindGov" style="flex:1;">مديرية صحية</button>
          </div>
        </div>
        <div class="field"><label for="suGov">المحافظة</label><select id="suGov" name="gov" aria-label="المحافظة">${govOpts}</select></div>
        ${isGov
          ? `<div class="field"><label for="suDirectorate">اسم المديرية / الإدارة الصحية</label><input type="text" id="suDirectorate" name="directorate" aria-label="اسم المديرية" placeholder="مثال: مديرية الشئون الصحية بمطروح"></div>`
          : `<div class="field"><label for="suHospital">اسم المنشأة / المستشفى</label><input type="text" id="suHospital" name="hospital" aria-label="اسم المنشأة" placeholder="مثال: مستشفى الحمام المركزي"></div>
             <div class="field"><label for="suDirectorate">الإدارة الصحية التابعة (اختياري)</label><input type="text" id="suDirectorate" name="directorate" aria-label="الإدارة الصحية التابعة"></div>`}
      ` : ''}
      <div class="field"><label for="loginEmail">البريد الإلكتروني</label><input type="email" id="loginEmail" name="email" dir="ltr" autocomplete="email" inputmode="email" required aria-label="البريد الإلكتروني" placeholder="name@example.com"></div>
      <div class="field"><label for="loginPass">كلمة المرور</label><input type="password" id="loginPass" name="password" dir="ltr" autocomplete="${isSignup?'new-password':'current-password'}" minlength="6" required aria-label="كلمة المرور" placeholder="6 حروف على الأقل"></div>
      ${errorMsg? `<div class="note" style="color:#b3261e; margin-bottom:8px;">${errorMsg}</div>` : ''}
      <button class="btn" id="btnLogin" style="width:100%;">${isSignup? 'إرسال طلب الحساب' : 'تسجيل الدخول'}</button>
      <div style="text-align:center; margin-top:10px; font-size:12px;">
        ${isSignup
          ? 'عندك حساب؟ <a href="#" id="toLogin" class="linkbtn">سجّل الدخول</a>'
          : 'ماعندكش حساب؟ <a href="#" id="toSignup" class="linkbtn">اطلب حساب</a>'}
      </div>
      <div style="text-align:center; margin-top:16px; padding-top:12px; border-top:1px solid var(--line); font-size:11px; color:var(--muted); line-height:1.9;">
        تطوير وإنشاء<br>
        <b style="color:var(--navy-deep);">د. أحمد عبدالله سعيد</b><br>
        أخصائي مكافحة العدوى وإدارة المستشفيات
      </div>
    </div>`;
  document.getElementById('btnLogin').addEventListener('click', isSignup? doSignup : doLogin);
  document.getElementById('loginPass').addEventListener('keydown', e=>{ if(e.key==='Enter'){ isSignup? doSignup() : doLogin(); } });
  const kM = document.getElementById('kindMember');
  if(kM) kM.addEventListener('click', ()=>{ signupKind='member'; renderLogin(); });
  const kG = document.getElementById('kindGov');
  if(kG) kG.addEventListener('click', ()=>{ signupKind='gov'; renderLogin(); });
  const toS = document.getElementById('toSignup'); if(toS) toS.addEventListener('click', (e)=>{ e.preventDefault(); authMode='signup'; renderLogin(); });
  const toL = document.getElementById('toLogin'); if(toL) toL.addEventListener('click', (e)=>{ e.preventDefault(); authMode='login'; renderLogin(); });
}

function renderPending(msg){
  const gate = gateEl();
  gate.innerHTML = `
    <div class="card" style="max-width:380px; width:100%; text-align:center;">
      <div style="font-size:32px;">⏳</div>
      <h1 style="font-size:16px; color:var(--navy-deep); margin:10px 0 6px 0;">بانتظار موافقة المشرف</h1>
      <p style="font-size:13px; color:var(--muted);">${msg || 'تم استلام طلب حسابك، هيتفعّل بعد ما المشرف يوافق عليه. جرب تسجّل الدخول تاني بعد شوية.'}</p>
      <button class="btn ghost small" id="btnPendingLogout" style="margin-top:10px;">تسجيل الخروج</button>
    </div>`;
  document.getElementById('btnPendingLogout').addEventListener('click', doLogout);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function doLogin(){
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  if(!email || !pass){ renderLogin('من فضلك أدخل البريد وكلمة المرور'); return; }
  if(!EMAIL_RE.test(email)){ renderLogin('اكتب بريد إلكتروني صحيح (مثال: name@hospital.gov.eg)'); return; }
  if(pass.length < 6){ renderLogin('كلمة المرور 6 حروف على الأقل'); return; }
  try{
    await window.__authFns.signInWithEmailAndPassword(window.__auth, email, pass);
  }catch(e){
    renderLogin('بيانات الدخول غير صحيحة');
  }
}

async function doSignup(){
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const govId = ((document.getElementById('suGov')||{}).value || '');
  const directorate = (((document.getElementById('suDirectorate')||{}).value) || '').trim();
  const hospital = (((document.getElementById('suHospital')||{}).value) || '').trim();
  const isGov = signupKind === 'gov';
  if(!govId){ renderLogin('اختر المحافظة'); return; }
  if(!email || !pass){ renderLogin('من فضلك املأ كل الخانات'); return; }
  if(!EMAIL_RE.test(email)){ renderLogin('اكتب بريد إلكتروني صحيح (مثال: name@hospital.gov.eg)'); return; }
  if(pass.length < 6){ renderLogin('كلمة المرور لازم تكون 6 حروف على الأقل'); return; }
  if(isGov && !directorate){ renderLogin('اكتب اسم المديرية'); return; }
  if(!isGov && !hospital){ renderLogin('اكتب اسم المنشأة'); return; }
  const payload = memberDocFor({ kind:signupKind, email:email, govId:govId, directorate:directorate, facilityName:hospital });
  try{
    const cred = await window.__authFns.createUserWithEmailAndPassword(window.__auth, email, pass);
    const { doc, setDoc } = window.__firestoreFns;
    await setDoc(doc(window.__firestoreDb, 'users', cred.user.uid), payload);
    renderPending('تم إرسال طلب حساب «' + (isGov? directorate : hospital) + '». بانتظار موافقة المشرف.');
  }catch(e){
    if(e.code === 'auth/email-already-in-use'){
      // ممكن يكون طلب اترفض واتمسح — بنحاول ندخل بنفس الباسورد ونعمل طلب جديد
      try{
        const cred2 = await window.__authFns.signInWithEmailAndPassword(window.__auth, email, pass);
        const { doc, getDoc, setDoc } = window.__firestoreFns;
        const prof = await getDoc(doc(window.__firestoreDb, 'users', cred2.user.uid));
        if(prof.exists()){
          await window.__authFns.signOut(window.__auth);
          renderLogin('البريد الإلكتروني ده عليه حساب بالفعل. لو نسيت كلمة المرور تواصل مع المشرف.');
          return;
        }
        await setDoc(doc(window.__firestoreDb, 'users', cred2.user.uid), payload);
        await window.__authFns.signOut(window.__auth);
        renderPending('تم إرسال الطلب من جديد. بانتظار موافقة المشرف.');
        return;
      }catch(e2){
        renderLogin('البريد الإلكتروني ده مستخدم بالفعل بكلمة مرور مختلفة.');
        return;
      }
    }
    renderLogin('تعذّر إنشاء الحساب');
  }
}

async function doLogout(){
  await window.__authFns.signOut(window.__auth);
}

function showApp(){
  const gate = document.getElementById('authGate');
  if(gate) gate.remove();
  document.querySelector('.app').style.display = 'flex';
}

async function fetchMyProfile(uid){
  try{
    const { doc, getDoc } = window.__firestoreFns;
    const snap = await getDoc(doc(window.__firestoreDb, 'users', uid));
    return snap.exists() ? snap.data() : null;
  }catch(e){ return null; }
}

async function loadAdminUsersList(){
  try{
    const { collection, getDocs } = window.__firestoreFns;
    const snap = await getDocs(collection(window.__firestoreDb, 'users'));
    adminUsersList = [];
    snap.forEach(d=> adminUsersList.push(Object.assign({uid:d.id}, d.data())));
    adminUsersList.sort(function(a,b){
      return String(a.facilityName||a.hospitalName||'').localeCompare(String(b.facilityName||b.hospitalName||''));
    });
  }catch(e){ adminUsersList = []; }
}

/* المشرف: البريد الإلكتروني احتياطي أول مرة، وبعدها الدور status/role من مستنده */
async function ensureAdminProfile(){
  const base = myProfile || {};
  const patch = {
    email: currentUser.email,
    role: 'admin',
    status: 'active',
    facilityId: base.facilityId || currentUser.uid,
    facilityName: base.facilityName || base.hospitalName || '',
    govId: base.govId || '',
    govName: base.govName || '',
    createdAt: base.createdAt || new Date().toISOString()
  };
  try{
    const { doc, setDoc } = window.__firestoreFns;
    await setDoc(doc(window.__firestoreDb,'users',currentUser.uid), patch, { merge:true });
    myProfile = Object.assign({}, base, patch);
  }catch(e){ /* لو فشل، البريد الإلكتروني لسه بيفتح لوحة المشرف */ }
}

window.addEventListener('auth-state-changed', async (e)=>{
  currentUser = e.detail.user;
  if(!currentUser){
    myProfile=null; isAdminUser=false; isGovUser=false; targetUid=null;
    myFacilityId=null; myGovId=''; myGovName=''; readOnlyView=false;
    renderLogin(); return;
  }

  myProfile = await fetchMyProfile(currentUser.uid);
  isAdminUser = currentUser.email === ADMIN_EMAIL || (myProfile && myProfile.role === 'admin');

  if(isAdminUser){
    if(!myProfile || myProfile.role !== 'admin' || profileStatus(myProfile) !== 'active') await ensureAdminProfile();
    isGovUser = false;
    myFacilityId = (myProfile && myProfile.facilityId) || currentUser.uid;
    myGovId = (myProfile && myProfile.govId) || '';
    myGovName = (myProfile && myProfile.govName) || '';
    targetUid = myFacilityId;
    readOnlyView = false;
    await loadAdminUsersList();
    showApp();
    if(window.__firestoreDb){ initFirebase(); } else { window.addEventListener('firebase-ready', initFirebase, {once:true}); }
    return;
  }

  if(!myProfile){ renderPending('لم يتم العثور على بيانات حسابك. تواصل مع المشرف.'); return; }
  const st = profileStatus(myProfile);
  if(st === 'stopped'){ renderPending('حسابك موقوف حاليًا. البيانات محفوظة — تواصل مع المشرف.'); return; }
  if(st !== 'active'){ renderPending(); return; }

  myFacilityId = myProfile.facilityId || currentUser.uid;
  myGovId = myProfile.govId || '';
  myGovName = myProfile.govName || '';

  if(myProfile.role === 'gov'){
    isGovUser = true;
    targetUid = null;
    currentPage = 'directorate';
    showApp();
    if(window.__firestoreDb){ db = window.__firestoreDb; renderAll(); }
    else window.addEventListener('firebase-ready', function(){ db = window.__firestoreDb; renderAll(); }, {once:true});
    return;
  }

  isGovUser = false;
  targetUid = myFacilityId;
  showApp();
  if(window.__firestoreDb){ initFirebase(); } else { window.addEventListener('firebase-ready', initFirebase, {once:true}); }
});

(function init(){
  renderAll(); // pre-render with defaults; auth gate controls visibility
  renderLogin();
  syncInstallUI();
})();
