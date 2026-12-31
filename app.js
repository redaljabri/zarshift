"use strict";
// ======================= اللغة =======================
const I18N = {
  ar: {
    tNight: "المناوبة", tEmps: "الموظفون", tRep: "التقارير", tSet: "الإعدادات",
    present: "حاضر", absentLeave: "غائب / إجازة",
    st_p: "حاضر", st_l: "متأخر", st_v: "إجازة", st_a: "غائب", st_k: "مريض",
    w_vou: "الفوجرات", w_aud: "التدقيق", w_wgt: "الأوزان", post: "موقع العمل", paper: "ورقة العمل",
    nightNotes: "ملاحظات المناوبة", nightReport: "مشاركة كنص",
    noEmps: "أضِف موظفيك مرة واحدة، ثم سجّل حضورهم كل ليلة بلمسة.",
    employees: "الموظفون", empCount: (n, off) => `الفعّالون: ${n}${off ? `، غير الفعّالين: ${off}` : ""}`, search: "ابحث بالاسم أو الهاتف", noMatch: "لا يوجد موظف بهذا الاسم.", allRoles: "الكل",
    addEmp: "إضافة موظف", editEmp: "تعديل الموظف", name: "الاسم الكامل", role: "الوظيفة", phone: "رقم الهاتف",
    idno: "رقم البطاقة الوطنية", startDate: "تاريخ المباشرة", notes: "ملاحظات",
    takePhoto: "التقاط صورة", fromGallery: "اختيار من المعرض", save: "حفظ", cancel: "إلغاء", del: "حذف الموظف", close: "إغلاق", edit: "تعديل",
    inactive: "غير فعّال (منقول أو مستقيل)", confirmDel: "سيُحذف الموظف وملاحظاته ويختفي من جميع التقارير. إن كان منقولًا أو مستقيلًا، فاجعله «غير فعّال» لتحتفظ بسجله.",
    roles: { issue: "إصدار الفوجرات", audit: "حوضيات", wIn: "ميزان الدخول", wOut: "ميزان الخروج", other: "أخرى" },
    log: "السجل", addNote: "إضافة ملاحظة", nk_note: "ملاحظة", nk_warn: "إنذار", nk_err: "خطأ", nk_thx: "شكر", noteText: "نص الملاحظة",
    noNotes: "لا توجد ملاحظات بعد.", delNote: "هل تريد حذف هذه الملاحظة؟", info: "المعلومات", call: "اتصال", delete: "حذف",
    reports: "تقرير الشهر", emp: "الموظف", shareReport: "مشاركة كنص", noData: "لا توجد سجلات في هذا الشهر.", csv: "ملف Excel (CSV)",
    settings: "الإعدادات", language: "اللغة", cycleStart: "أول يوم في الشفت الحالي", cycleLen: "طول الشفت بالأيام",
    appearance: "المظهر", theme: "السمة", thDark: "ليلي", thLight: "نهاري", thAuto: "تلقائي", shiftSet: "المناوبة والشفت", shStart: "بداية المناوبة", shEnd: "نهاية المناوبة", onReports: "ما يظهر في التقارير", security: "الحماية",
    changePin: "تغيير رمز القفل", pinOld: "الرمز الحالي", pinNew: "الرمز الجديد (5 أرقام)", pinAgain: "أعد كتابة الرمز الجديد", pinShort: "يجب أن يتكوّن الرمز من 5 أرقام", pinDiff: "الرمزان غير متطابقين", pinDone: "تغيّر رمز القفل",
    pdfSave: "حفظ أو مشاركة", pdfZoom: "اضغط على الصفحة لتكبيرها",
    pdfNight: "تقرير PDF", pdfMonth: "تقرير PDF", pdfEmp: "تقرير هذا الشهر PDF", making: "جارٍ إعداد التقرير…",
    supName: "اسم المشرف", siteName: "اسم الجهة أو الموقع", defSite: "إدخال المعلومات",
    p_night: "تقرير المناوبة الليلية", p_month: "التقرير الشهري للموظفين", p_emp: "التقرير الشهري للموظف", p_sup: "المشرف", p_sign: "توقيع المشرف", p_date: "التاريخ",
    p_status: "الحالة", p_day: "اليوم", p_made: "أُعِدّ في", p_page: "صفحة", p_summary: "الملخّص", p_details: "التفاصيل اليومية", p_none: "لا توجد سجلات في هذا الشهر",
    p_hours: "وقت المناوبة", p_count: "عدد الموظفين",
    backup: "النسخ الاحتياطي", backupHint: "نسخة تحفظها بنفسك في «الملفات»، غير مشفرة. لا تُشاركها مع أحد.",
    export: "إنشاء نسخة", import: "استعادة نسخة", importOk: "تمت استعادة النسخة", importConfirm: "ستحلّ النسخة محلّ كل البيانات الحالية. هل تريد المتابعة؟", importBad: "تعذّرت قراءة الملف. اختر نسخة أنشأها ZAR Shift. بياناتك لم تتغيّر.",
    lastBk: (d) => `آخر نسخة: ${d}`, noBk: "لم تُنشأ أي نسخة بعد من هذا الإصدار.", nudgeBk: "مضى أكثر من أسبوع دون نسخة احتياطية.", nudgeGo: "إنشاء نسخة",
    saved: "تم الحفظ", saveErr: "تعذّر الحفظ. تحقّق من مساحة التخزين في الجهاز.", copied: "تم النسخ", enterPin: "أدخل رمز القفل", wrongPin: "الرمز غير صحيح، حاول مجددًا", erase: "مسح", face: "الفتح ببصمة الوجه أو الإصبع", on: "مفعّل", off: "متوقف", faceUse: "الفتح بالبصمة", faceOffer: "افتحه في المرة القادمة ببصمة الوجه", faceGo: "تفعيل", faceOn: "تم تفعيل الفتح بالبصمة", faceErr: "لم يكتمل تفعيل البصمة. رمز القفل ما زال يعمل.",
    cycOn: (d, n) => `اليوم ${d} من ${n} في شفتك`, cycEnd: (e) => `ينتهي ${e}`, cycOff: (n) => `أنت في الاستراحة، بقي ${n} من الأيام`, cycNext: (e) => `يبدأ شفتك ${e}`,
    cycNone: "حدّد أول يوم في شفتك لتتابع أيام العمل والاستراحة.", cycSet: "تحديد",
    nameReq: "اكتب اسم الموظف", rep_title: "تقرير المناوبة الليلية", rep_att: "الحضور", rep_work: "الإنجاز", rep_total: "المجموع",
    m_title: "تقرير شهر", col_p: "حضور", col_a: "غياب", col_v: "إجازة", col_l: "تأخير",
    prevDay: "اليوم السابق", nextDay: "اليوم التالي", pickDay: "اختيار التاريخ", prevMonth: "الشهر السابق", nextMonth: "الشهر التالي", backToday: "العودة إلى الليلة", tonight: "الليلة",
    ckLeft: (t) => `بقي ${t}`, ckGone: (t) => `مضى من المناوبة ${t}`, ckSoon: (t) => `تبدأ بعد ${t}`, ckDone: "انتهت المناوبة", ckPast: "مناوبة سابقة", ckFuture: "مناوبة قادمة",
    dur: (h, m) => [h && `${h} س`, (m || !h) && `${m} د`].filter(Boolean).join(" و"),
    markAll: (n) => `تسجيل الباقين حضورًا (${n})`, marked: (n) => `سُجّل حضور ${n}`, undo: "تراجع", unset: (n) => `لم يُسجَّل: ${n}`,
    coverage: "توزيع المواقع", nobody: "لا أحد", output: "إنجاز الليلة", events: "أحداث المناوبة", evPh: "ماذا حدث؟ مثل: توقف الميزان", evAdd: "إضافة الحدث", evTime: "وقت الحدث", evEmpty: "دوّن الأعطال والزيارات بوقتها لتظهر في التقرير.",
    next: "الموظف التالي", done: "تم", viewP: "عرض الورقة", replaceP: "استبدال", more: "زيادة", less: "إنقاص",
    rate: "نسبة الحضور", perNight: "الإنجاز كل ليلة", chartHint: "المس عمودًا لترى تفاصيل ليلته.", total: "المجموع", nightsN: "ليالٍ مسجّلة", moreW: "المزيد",
    puT: "الإشعارات والتطبيق مغلق", puOn: "تعمل", puOff: "تفعيل", puOffB: "إيقاف", puOffQ: "لن يصلك إشعار بالفروق والتطبيق مغلق. ستبقى تظهر داخل التطبيق.", puHome: "أضف التطبيق إلى الشاشة الرئيسية وافتحه منها أولًا", puDenied: "الإشعارات ممنوعة. اسمح بها من إعدادات الهاتف", puDone: "فُعّلت، وسيصلك إشعار تجربة", puOld: "الوسيط نسخة قديمة. حدّثه في Cloudflare", puFail: "لم تُفعَّل",
    docs: "المستندات", back: "رجوع", docsNew: (n) => `فروق بانتظار مراجعتك: ${n}`, docsOpen: (n) => n ? `دفاتر مفتوحة: ${n}` : "لا يوجد دفتر مفتوح", dcFindPh: "ابحث برقم المستند",
    nbOpen: "الدفاتر المفتوحة الآن", nbDone: "الدفاتر المغلقة", nbNone: "لا يوجد دفتر مفتوح الآن. يظهر الدفتر هنا عندما يختار الموظف اسمه.", nbNonePast: "لا يوجد دفتر مفتوح في هذه المناوبة.", nbSince: (a) => `مفتوح منذ ${a}`, nbFromTo: (a, b) => `من ${a} إلى ${b}`, nbLast: (n, t) => `آخر مستند ${n} في ${t}`, nbTitle: (n) => `دفتر ${n}`, nbCount: (n) => `عدد المستندات: ${n}`,
    nbName: "الاسم", nbDate: "التاريخ", nbIn: "وقت الدخول", nbOut: "وقت الخروج", nbPage: "صفحة", nbBad: "فرق أو خطأ", nbDup: "رقم مكرر", nbTap: "اضغط على أي رقم لعرض وقته أو تسجيل خطأ عليه.",
    erTitle: "الأخطاء المسجلة", erNone: "لا توجد أخطاء مسجلة في هذه المناوبة.", erMonth: (n) => `هذا الشهر: ${n}`, erDel: "حُذف الخطأ",
    ckPic: "تكبير صورة الورقة", ckStm: (n, w) => `عدد الأختام ${n} من 3. الناقص: ${w}`, ckStms: { L: "ختم المستلم", M: "ختم الطرف الثالث", R: "ختم المجهز" },
    lvClr: "حذف المستندات من Cloudflare", lvClrQ: (n, z) => `المخزّن الآن: ${n} دفتر، ${z}. ستُحذف من Cloudflare وتبقى كلها في هذا الهاتف.`, lvClrB: "حذف", lvClrDone: "حُذفت من Cloudflare", lvClrNone: "لا توجد مستندات مخزّنة في Cloudflare",
    bkT: "النسخ التلقائي", bkHint: "ينسخ التطبيق كل سجلاتك وصورك وحده، مشفرة بكلمة سر تختارها. إذا ضاع الهاتف تستعيدها على أي هاتف بكلمة السر.", bkOn: "تفعيل", bkRestore: "استعادة بكلمة السر", bkNow: "نسخ الآن", bkOff: "إيقاف النسخ التلقائي", bkOffQ: "لن تُنشأ نسخ جديدة. النسخ السابقة تبقى محفوظة.", bkOffB: "إيقاف",
    next2: "متابعة", bkPw: "كلمة السر", bkPwHint: "اكتبها في مكان آمن غير هذا الهاتف. إذا فقدتها فلا يمكن لأحد فتح النسخة.", bkSug: "اقتراح كلمة سر", bkShort: "اختر 10 أحرف أو أكثر، ولا تكتفِ بالأرقام", bkWait: "جارٍ النسخ…", bkDone: "حُفظت النسخة", bkFail: "تعذّر النسخ. ستُعاد المحاولة تلقائيًا", bkNet: "تعذّر الاتصال. حاول مرة أخرى", bkLast: (d) => `آخر نسخة: ${d}`, bkNever: "لم تكتمل أي نسخة بعد",
    bkHasQ: "توجد نسخ سابقة بهذه الكلمة. هل تريد إضافة نسخ هذا الهاتف إليها؟", bkHasEmpty: "توجد نسخ سابقة بهذه الكلمة. استعدها أولًا", bkNone: "لا توجد نسخة بهذه الكلمة. تأكد من كتابتها", bkPick: "اختر النسخة", bkLoad: "جارٍ الاستعادة…", bkSaved: "احفظ كلمة السر الآن",
    ckTitle: "فروق بانتظار مراجعتك", ckf: { d: "رقم المستند", l: "اللتر", b: "البرميل", k: "الكيلوغرام" }, ckDiff: (f, a, b) => `${f}: كُتب ${a} وفي الورقة ${b}`, ckPaper: (b) => `الورقة الممسوحة تعود إلى المستند ${b}`, ckNo: "ليس خطأ", ckNoDone: "أُزيل الفرق", ckNew: (d, n) => `فرق في المستند ${d}، ${n}`, ckNewN: (n) => `فروق جديدة: ${n}`, ckMore: (n) => `فروق أخرى: ${n}`, ckCount: (a, b) => `دُقّق مع الورقة ${a} من ${b}`,
    dcFind: "البحث عن مستند", dcPh: "رقم المستند", dcTitle: "المستند", dcErr: "تسجيل خطأ", dcNone: "لم يصل هذا الرقم من أي لابتوب. يمكنك تسجيل الخطأ على موظف تختاره.", dcMore: (n) => `نتائج أخرى: ${n}. اكتب الرقم كاملًا.`,
    dcType: "نوع الخطأ", dcNote: "تفاصيل (اختياري)", dcPickEmp: "اختر الموظف", dcPickType: "اختر نوع الخطأ", dcDoc: (n) => `المستند ${n}`, dcSaved: (n) => `سُجّل الخطأ في سجل ${n}`, errs: { qty: "الكمية أو الوزن", drv: "السائق", veh: "رقم المركبة", doc: "رقم المستند", prod: "المنتوج أو الوجهة", stm: "ختم ناقص", oth: "خطأ آخر" },
    col_err: "الأخطاء", col_rate: "نسبة الخطأ %", errBy: "أسباب الأخطاء",
    rank: "ترتيب الموظفين", rankSum: (t, a) => `المجموع ${t}، المعدل ${a}`, rankLow: "الأقل", rankGap: (n) => `أقل من الأول بـ ${n}`,
    lvTitle: "فحص المستندات", lvBox: "المستندات المباشرة", lvOn: "متصل", lvOff: "لا يوجد اتصال", lvWait: "جارٍ الاتصال…", lvEmpty: "لم يصل أي مستند بعد في هذه المناوبة.", lvDocs: "مستند", lvMiss: "أرقام ناقصة", lvDup: "أرقام مكررة", lvFar: "أرقام بعيدة عن التسلسل",
    lvLast: (n, who, t) => `آخر مستند ${n}، ${who}، ${t}`, lvNoName: "بلا اسم بعد", lvWho: (n) => `من هو «${n}»؟`, lvPick: "اختيار الموظف", lvMore: "عرض الأرقام", lvShare: "مشاركة القائمة",
    lvMissHint: "أرقام تقع داخل التسلسل ولم يسجّلها أي لابتوب مربوط.", lvFarHint: "قد يكون في كتابتها خطأ.", lvOpen: (n) => `دفاتر مفتوحة الآن: ${n}`, lvEmpOpen: (c, a) => `المستندات: ${c}، فتح دفتره ${a} وما زال مفتوحًا`, lvEmp: (c, a, b) => `المستندات: ${c}، من ${a} إلى ${b}`,
    lvSetT: "الربط المباشر", lvUrl: "رابط الوسيط", lvLink: "ربط", lvCode: "مشاركة كود الربط", lvUnlink: "إلغاء الربط", lvUnlinkQ: "سيتوقف وصول المستندات من كل اللابتوبات، ويلزمها كود جديد للربط مرة أخرى. ما وصل سابقًا يبقى محفوظًا.", lvDone: "تم الربط. شارك الكود مع اللابتوبات.", lvBad: "تعذّر الاتصال بالوسيط. تأكد من الرابط.",
    lvHint: "يصلك كل مستند باسم من أدخله لحظة تسجيله في Daftar، وتظهر أسماء موظفيك على اللابتوبات ليختار كل واحد نفسه.", lvOld: "الوسيط نسخة قديمة لا تنقل أسماء الموظفين. أعد تثبيته من رابط التثبيت.", lvHintOn: "الصق الكود في Daftar على كل لابتوب مرة واحدة. تمر المستندات مشفّرة ولا تُقرأ إلا على هذا الهاتف.",
  },
  en: {
    tNight: "Shift", tEmps: "Staff", tRep: "Reports", tSet: "Settings",
    present: "Present", absentLeave: "Absent / Leave",
    st_p: "Present", st_l: "Late", st_v: "Leave", st_a: "Absent", st_k: "Sick",
    w_vou: "Vouchers", w_aud: "Audited", w_wgt: "Weighings", post: "Work post", paper: "Work sheet",
    nightNotes: "Shift notes", nightReport: "Share as text",
    noEmps: "Add your staff once, then record their attendance each night with one tap.",
    employees: "Staff", empCount: (n, off) => `Active: ${n}${off ? `, inactive: ${off}` : ""}`, search: "Search by name or phone", noMatch: "No one matches that search.", allRoles: "All",
    addEmp: "Add employee", editEmp: "Edit employee", name: "Full name", role: "Role", phone: "Phone",
    idno: "National ID number", startDate: "Start date", notes: "Notes",
    takePhoto: "Take photo", fromGallery: "Choose from gallery", save: "Save", cancel: "Cancel", del: "Delete employee", close: "Close", edit: "Edit",
    inactive: "Inactive (transferred or resigned)", confirmDel: "This deletes the employee and their notes, and removes them from every report. If they transferred or resigned, mark them inactive to keep their record.",
    roles: { issue: "Voucher issuing", audit: "Tankers", wIn: "Entry scale", wOut: "Exit scale", other: "Other" },
    log: "Record", addNote: "Add note", nk_note: "Note", nk_warn: "Warning", nk_err: "Mistake", nk_thx: "Thanks", noteText: "Note text",
    noNotes: "No notes yet.", delNote: "Delete this note?", info: "Details", call: "Call", delete: "Delete",
    reports: "Monthly report", emp: "Employee", shareReport: "Share as text", noData: "No records this month.", csv: "Excel file (CSV)",
    settings: "Settings", language: "Language", cycleStart: "First day of this rotation", cycleLen: "Rotation length in days",
    appearance: "Appearance", theme: "Theme", thDark: "Night", thLight: "Day", thAuto: "Auto", shiftSet: "Shift and rotation", shStart: "Shift starts", shEnd: "Shift ends", onReports: "Shown on reports", security: "Security",
    changePin: "Change PIN", pinOld: "Current PIN", pinNew: "New PIN (5 digits)", pinAgain: "Repeat new PIN", pinShort: "The PIN must be 5 digits", pinDiff: "The two PINs don’t match", pinDone: "PIN changed",
    pdfSave: "Save or share", pdfZoom: "Tap a page to zoom",
    pdfNight: "PDF report", pdfMonth: "PDF report", pdfEmp: "This month’s PDF", making: "Preparing report…",
    supName: "Supervisor name", siteName: "Site or department", defSite: "Data Entry",
    p_night: "Night shift report", p_month: "Monthly staff report", p_emp: "Employee monthly report", p_sup: "Supervisor", p_sign: "Supervisor signature", p_date: "Date",
    p_status: "Status", p_day: "Day", p_made: "Generated", p_page: "Page", p_summary: "Summary", p_details: "Daily details", p_none: "No records this month",
    p_hours: "Shift hours", p_count: "Staff",
    backup: "Backup", backupHint: "A copy you save to Files yourself. It isn’t encrypted, so don’t share it.",
    export: "Create backup", import: "Restore backup", importOk: "Backup restored", importConfirm: "The backup will replace all current data. Continue?", importBad: "That file can’t be read. Choose a backup made by ZAR Shift. Your data hasn’t changed.",
    lastBk: (d) => `Last backup: ${d}`, noBk: "No backup made yet from this version.", nudgeBk: "It has been over a week since your last backup.", nudgeGo: "Create backup",
    saved: "Saved", saveErr: "Couldn’t save. Check the device’s free storage.", copied: "Copied", enterPin: "Enter PIN", wrongPin: "Wrong PIN, try again", erase: "Erase", face: "Unlock with Face ID or fingerprint", on: "On", off: "Off", faceUse: "Unlock with biometrics", faceOffer: "Use Face ID to open it next time", faceGo: "Turn on", faceOn: "Biometric unlock is on", faceErr: "Biometric setup didn’t finish. Your PIN still works.",
    cycOn: (d, n) => `Day ${d} of ${n} in your rotation`, cycEnd: (e) => `Ends ${e}`, cycOff: (n) => `You are off, days left: ${n}`, cycNext: (e) => `Next rotation starts ${e}`,
    cycNone: "Set the first day of your rotation to track days on and off.", cycSet: "Set",
    nameReq: "Enter the employee’s name", rep_title: "Night shift report", rep_att: "Attendance", rep_work: "Work", rep_total: "Total",
    m_title: "Monthly report", col_p: "Present", col_a: "Absent", col_v: "Leave", col_l: "Late",
    prevDay: "Previous day", nextDay: "Next day", pickDay: "Choose date", prevMonth: "Previous month", nextMonth: "Next month", backToday: "Back to tonight", tonight: "Tonight",
    ckLeft: (t) => `${t} left`, ckGone: (t) => `${t} into the shift`, ckSoon: (t) => `Starts in ${t}`, ckDone: "Shift finished", ckPast: "Past shift", ckFuture: "Upcoming shift",
    dur: (h, m) => [h && `${h}h`, (m || !h) && `${m}m`].filter(Boolean).join(" "),
    markAll: (n) => `Mark the rest present (${n})`, marked: (n) => `Marked present: ${n}`, undo: "Undo", unset: (n) => `Not recorded: ${n}`,
    coverage: "Post coverage", nobody: "No one", output: "Tonight’s output", events: "Shift events", evPh: "What happened? e.g. scale stopped", evAdd: "Add event", evTime: "Event time", evEmpty: "Log faults and visits with their time so they appear in the report.",
    next: "Next employee", done: "Done", viewP: "View sheet", replaceP: "Replace", more: "Increase", less: "Decrease",
    rate: "Attendance rate", perNight: "Output per night", chartHint: "Tap a bar to see that night.", total: "Total", nightsN: "Nights recorded", moreW: "More",
    puT: "Notify me when the app is closed", puOn: "On", puOff: "Turn on", puOffB: "Turn off", puOffQ: "You won’t be notified of differences while the app is closed. They still show inside the app.", puHome: "Add the app to your Home Screen and open it from there first", puDenied: "Notifications are blocked. Allow them in your phone’s settings", puDone: "On. A test notification is on its way", puOld: "The relay is an old version. Update it in Cloudflare", puFail: "Couldn’t turn on",
    docs: "Documents", back: "Back", docsNew: (n) => `Differences to review: ${n}`, docsOpen: (n) => n ? `Open notebooks: ${n}` : "No open notebooks", dcFindPh: "Search by document number",
    nbOpen: "Open notebooks", nbDone: "Closed notebooks", nbNone: "No notebook is open. One appears here when an employee picks their name.", nbNonePast: "No notebook is open in this shift.", nbSince: (a) => `Open since ${a}`, nbFromTo: (a, b) => `${a} to ${b}`, nbLast: (n, t) => `Last document ${n} at ${t}`, nbTitle: (n) => `${n}’s notebook`, nbCount: (n) => `Documents: ${n}`,
    nbName: "Name", nbDate: "Date", nbIn: "Time in", nbOut: "Time out", nbPage: "Page", nbBad: "Difference or mistake", nbDup: "Duplicate number", nbTap: "Tap a number to see its time or log a mistake.",
    erTitle: "Logged mistakes", erNone: "No mistakes logged in this shift.", erMonth: (n) => `This month: ${n}`, erDel: "Mistake deleted",
    ckPic: "Enlarge the paper", ckStm: (n, w) => `${n} of 3 stamps. Missing: ${w}`, ckStms: { L: "receiver’s stamp", M: "third-party stamp", R: "consignor’s stamp" },
    lvClr: "Delete documents from Cloudflare", lvClrQ: (n, z) => `Stored now: ${n} notebooks, ${z}. They will be deleted from Cloudflare and stay on this phone.`, lvClrB: "Delete", lvClrDone: "Deleted from Cloudflare", lvClrNone: "No documents are stored on Cloudflare",
    bkT: "Automatic backup", bkHint: "The app backs up all your records and photos by itself, encrypted with a password you choose. If you lose this phone, restore them on any phone with the password.", bkOn: "Turn on", bkRestore: "Restore with password", bkNow: "Back up now", bkOff: "Turn off automatic backup", bkOffQ: "No new backups will be made. Existing backups stay.", bkOffB: "Turn off",
    next2: "Continue", bkPw: "Password", bkPwHint: "Write it down somewhere other than this phone. Without it nobody can open the backup.", bkSug: "Suggest a password", bkShort: "Use 10 or more characters, not only digits", bkWait: "Backing up…", bkDone: "Backup saved", bkFail: "Couldn’t back up. It will retry by itself", bkNet: "Couldn’t connect. Try again", bkLast: (d) => `Last backup: ${d}`, bkNever: "No backup finished yet",
    bkHasQ: "Backups already exist under this password. Add this phone’s backups to them?", bkHasEmpty: "Backups already exist under this password. Restore them first", bkNone: "No backup under this password. Check the spelling", bkPick: "Choose a backup", bkLoad: "Restoring…", bkSaved: "Write the password down now",
    ckTitle: "Differences to review", ckf: { d: "Document number", l: "Litres", b: "Barrels", k: "Kilograms" }, ckDiff: (f, a, b) => `${f}: typed ${a}, paper says ${b}`, ckPaper: (b) => `The scanned paper belongs to document ${b}`, ckNo: "Not a mistake", ckNoDone: "Difference dismissed", ckNew: (d, n) => `Difference in document ${d}, ${n}`, ckNewN: (n) => `${n} new differences`, ckMore: (n) => `${n} more`, ckCount: (a, b) => `${a} of ${b} checked against the paper`,
    dcFind: "Find a document", dcPh: "Document number", dcTitle: "Document", dcErr: "Log a mistake", dcNone: "No laptop sent this number. You can still log the mistake against an employee you choose.", dcMore: (n) => `${n} more results. Type the full number.`,
    dcType: "Type of mistake", dcNote: "Details (optional)", dcPickEmp: "Choose the employee", dcPickType: "Choose the type of mistake", dcDoc: (n) => `Document ${n}`, dcSaved: (n) => `Mistake logged for ${n}`, errs: { qty: "Quantity or weight", drv: "Driver", veh: "Vehicle number", doc: "Document number", prod: "Product or destination", stm: "Missing stamp", oth: "Other mistake" },
    col_err: "Mistakes", col_rate: "Mistake rate %", errBy: "Causes of mistakes",
    rank: "Staff ranking", rankSum: (t, a) => `Total ${t}, average ${a}`, rankLow: "Lowest", rankGap: (n) => `${n} behind first`,
    lvTitle: "Document check", lvBox: "Live documents", lvOn: "Connected", lvOff: "No connection", lvWait: "Connecting…", lvEmpty: "No documents received yet this shift.", lvDocs: "Documents", lvMiss: "Missing numbers", lvDup: "Duplicate numbers", lvFar: "Numbers far from the sequence",
    lvLast: (n, who, t) => `Last document ${n}, ${who}, ${t}`, lvNoName: "No name yet", lvWho: (n) => `Who is “${n}”?`, lvPick: "Choose employee", lvMore: "View numbers", lvShare: "Share list",
    lvMissHint: "Numbers inside the sequence that no linked laptop recorded.", lvFarHint: "These may be typing mistakes.", lvOpen: (n) => `Notebooks open now: ${n}`, lvEmpOpen: (c, a) => `Documents: ${c}, notebook opened ${a} and still open`, lvEmp: (c, a, b) => `Documents: ${c}, from ${a} to ${b}`,
    lvSetT: "Live link", lvUrl: "Relay address", lvLink: "Connect", lvCode: "Share link code", lvUnlink: "Disconnect", lvUnlinkQ: "Documents will stop arriving from every laptop, and they will need a new code to connect again. Everything already received is kept.", lvDone: "Connected. Share the code with the laptops.", lvBad: "Couldn’t reach the relay. Check the address.",
    lvHint: "Each document reaches you under the name of whoever entered it, the moment Daftar records it. Your staff names appear on the laptops so each person picks their own.", lvOld: "The relay is an old version that can’t carry staff names. Install it again from the install link.", lvHintOn: "Paste the code into Daftar once on each laptop. Documents travel encrypted and can only be read on this phone.",
  },
};
const SETKEY = "zarshift.set";
const readSet = () => { try { return JSON.parse(localStorage.getItem(SETKEY) || "{}"); } catch (e) { return {}; } };
const SET = Object.assign({ lang: "ar", theme: "dark", cycle: "", len: 15, hours: "18:00 – 06:00", sup: "", site: "", lastBackup: 0, pinHash: "" }, readSet());
const saveSet = () => { try { localStorage.setItem(SETKEY, JSON.stringify(SET)); } catch (e) {} };
let L = I18N[SET.lang];
const isAr = () => SET.lang === "ar";
const loc = () => isAr() ? "ar-IQ-u-nu-latn" : "en-GB";

// ======================= الأيقونات =======================
const IC = {
  moon: "M20 14.500A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.500z", people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.5 2.8-6 6.5-6s6.5 2.5 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.2M18 14.5c2.200.8 3.5 2.8 3.5 5.5",
  bars: "M5 20v-7M12 20V4M19 20v-11", gear: "M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  p: "M5 12.5l4.5 4.5L19 7.5", l: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2", v: "M5 6h14v14H5zM5 10.5h14M9 3.5V7M15 3.5V7", k: "M12 5v14M5 12h14", a: "M6.5 6.5l11 11M17.5 6.5l-11 11",
  plus: "M12 5v14M5 12h14", minus: "M5 12h14", x: "M6 6l12 12M18 6L6 18", file: "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6", share: "M12 15V4M8 7.5L12 3.5l4 4M5 13v7h14v-7", table: "M4 5h16v14H4zM4 10h16M10 5v14",
  find: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20",
  down: "M12 4v11M8 11.5l4 4 4-4M5 20h14", up: "M12 16V5M8 8.5l4-4 4 4M5 20h14", pen: "M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM14 6.5l3.5 3.5", cam: "M4 8h4l1.5-3h5L16 8h4v11H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", image: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.5 9h.01",
  phone: "M6 3h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z", bin: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13", R: "M9 5l7 7-7 7", L: "M15 5l-7 7 7 7", back: "M4 12h16M10 6l-6 6 6 6", backR: "M20 12H4M14 6l6 6-6 6", face: "M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5M9 9v1.2M15 9v1.2M12 9v3.8h-.8M9 15.5c1.8 1.4 4.2 1.4 6 0", bksp: "M9 6h11v12H9l-6-6zM12.5 10l4 4M16.5 10l-4 4",
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

// في التطبيق المثبّت على iOS قد تأتي النافذة أقصر من الشاشة بمقدار شريط الحالة، وما تحتها يُقصّ. نبقى داخلها ونضبط المسافات
function fitScreen() {
  const c = document.documentElement.classList, app = navigator.standalone === true, gap = Math.max(screen.height, screen.width) - innerHeight;
  c.toggle("ios", app); c.toggle("short", app && matchMedia("(orientation:portrait)").matches && gap > 20 && gap < 100);
}
fitScreen(); ["resize", "orientationchange", "pageshow"].forEach((e) => addEventListener(e, fitScreen));
function applyTheme() {
  const t = SET.theme === "auto" ? (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark") : SET.theme;
  document.documentElement.dataset.theme = t;
  document.querySelector("meta[name=theme-color]").content = t === "light" ? "#e9efee" : "#0f2129";
}
matchMedia("(prefers-color-scheme:light)").addEventListener("change", applyTheme);
function applyLang() {
  L = I18N[SET.lang];
  document.documentElement.lang = SET.lang; document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = L[e.dataset.t]; });
  document.querySelectorAll("[data-i]").forEach((e) => { e.querySelector(":scope>svg")?.remove(); e.insertAdjacentHTML("afterbegin", ic(e.dataset.i)); });
  document.querySelectorAll("[data-ph]").forEach((e) => { e.placeholder = L[e.dataset.ph]; });
  document.querySelectorAll("[data-tl]").forEach((e) => { e.setAttribute("aria-label", L[e.dataset.tl]); });
  // الأسهم مرسومة كي لا يقلبها اتجاه النص: السابق نحو بداية السطر، والتالي نحو نهايته
  ["nPrev", "rPrev"].forEach((i) => ($(i).innerHTML = ic(isAr() ? "R" : "L"))); ["nNext", "rNext"].forEach((i) => ($(i).innerHTML = ic(isAr() ? "L" : "R")));
  document.querySelectorAll("[data-chev]").forEach((e) => (e.innerHTML = ic(isAr() ? "L" : "R")));
  $("dBack").innerHTML = ic(isAr() ? "R" : "L"); $("dPrev").innerHTML = ic(isAr() ? "R" : "L"); $("dNext").innerHTML = ic(isAr() ? "L" : "R");
  $("evAdd").innerHTML = ic("plus"); $("dcGo").innerHTML = ic("find"); $("pvClose").innerHTML = ic("x");
  press("langSeg", SET.lang); press("themeSeg", SET.theme);
}
const press = (id, v) => $(id).querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));

// ======================= التخزين (IndexedDB) =======================
const STORES = ["emps", "nights", "notes", "blobs"];
let DB;
const idb = {
  open: () => new Promise((ok, no) => {
    const r = indexedDB.open("zarshift", 1);
    r.onupgradeneeded = () => { const d = r.result; STORES.forEach((s) => d.createObjectStore(s, { keyPath: s === "nights" ? "date" : "id" })); };
    r.onsuccess = () => ok(DB = r.result); r.onerror = () => no(r.error);
  }),
  ask: (q) => new Promise((ok, no) => { q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }),
  all: (st) => idb.ask(DB.transaction(st).objectStore(st).getAll()),
  get: (st, k) => idb.ask(DB.transaction(st).objectStore(st).get(k)),
  write: (sts, fn) => new Promise((ok, no) => { const t = DB.transaction(sts, "readwrite"); t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error); fn(t); }),
  put: (st, v) => idb.write([st], (t) => t.objectStore(st).put(v)),
  del: (st, k) => idb.write([st], (t) => t.objectStore(st).delete(k)),
  // الاستعادة عملية واحدة: إمّا أن تنجح كلها أو تبقى البيانات القديمة كما هي
  replace: (data) => idb.write(STORES, (t) => STORES.forEach((s) => { const o = t.objectStore(s); o.clear(); data[s].forEach((x) => o.put(x)); })),
};
let store = idb;
const all = (st) => store.all(st), get = (st, k) => store.get(st, k), del = (st, k) => store.del(st, k);
const put = (st, v) => store.put(st, v).catch((e) => { toast(L.saveErr); throw e; });

// ======================= أدوات =======================
const $ = (id) => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// لوحة المفاتيح العربية قد تكتب ٠١٢٣، فنحوّلها إلى 0123
const latin = (s) => String(s).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0);
const digits = (s) => latin(s).replace(/\D/g, "");
const fold = (s) => latin(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
const num = (n) => (+n || 0).toLocaleString("en-US");
let toastT;
const toastEl = $("toast");
function toast(t, act, fn) {
  const e = toastEl, open = [...document.querySelectorAll("dialog[open]:not(#lock)")].pop();
  (open || document.body).append(e);                     // النافذة المفتوحة تغطي الصفحة، فنُظهر الرسالة داخلها
  e.textContent = t; if (act) { const b = document.createElement("button"); b.textContent = act; b.onclick = () => { e.classList.remove("on"); fn(); }; e.append(b); }
  e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), act ? 6000 : 2400);
}
const openD = (d) => { if (!d.open) d.showModal(); d.scrollTop = 0; };
document.querySelectorAll("dialog:not(#lock)").forEach((d) => {
  d.addEventListener("close", () => { if (d.contains(toastEl)) document.body.append(toastEl); });
  if (!d.classList.contains("full")) d.addEventListener("click", (e) => { if (e.target === d && d.id !== "m-pin") d.close(); });
});
function ask(text, yes) {
  $("askT").textContent = text; $("askYes").textContent = yes; openD($("ask"));
  return new Promise((ok) => { let r = false; $("askYes").onclick = () => { r = true; $("ask").close(); }; $("askNo").onclick = () => $("ask").close(); $("ask").addEventListener("close", () => ok(r), { once: true }); });
}
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseD = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); };
const fmtD = (s, o) => parseD(s).toLocaleDateString(loc(), o || { weekday: "long", day: "numeric", month: "long" });
const hoursOf = () => { const m = latin(SET.hours).match(/(\d{1,2}):(\d{2})\D+(\d{1,2}):(\d{2})/); return m ? [m[1].padStart(2, "0") + ":" + m[2], m[3].padStart(2, "0") + ":" + m[4]] : ["18:00", "06:00"]; };
const shiftDate = () => { const d = new Date(); if (d.getHours() < 12) d.setDate(d.getDate() - 1); return ymd(d); };   // المناوبة الليلية تبدأ مساءً
const initials = (n) => (n || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join(isAr() ? "\u200c" : "");
const byName = (a, b) => a.name.localeCompare(b.name, "ar");
let urls = {};
async function blobURL(id) { if (!id) return ""; if (urls[id]) return urls[id]; const b = await get("blobs", id); return b ? (urls[id] = URL.createObjectURL(b.blob)) : ""; }
const avatar = async (e, big) => { const u = await blobURL(e.photo); return `<span class="av ${big ? "big" : ""}">${u ? `<img src="${u}" alt="">` : esc(initials(e.name))}</span>`; };
function shrink(file, max = 1400) {
  return new Promise((ok, no) => { const img = new Image(); img.onerror = no; img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); c.toBlob(ok, "image/jpeg", 0.82); };
    img.src = URL.createObjectURL(file); });
}
let pickCb = null;
function pickImage(cam, cb) { pickCb = cb; const f = $(cam ? "camFile" : "galFile"); f.value = ""; f.click(); }
["camFile", "galFile"].forEach((id) => $(id).addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f || !pickCb) return; const cb = pickCb; pickCb = null;
  const blob = await shrink(f), bid = uid(); await put("blobs", { id: bid, blob }); cb(bid);
}));
async function viewImage(id) { $("viewImg").src = await blobURL(id); openD($("viewer")); }
$("viewer").onclick = () => $("viewer").close();
async function share(text, title) {
  try { if (navigator.share) { await navigator.share({ text, title }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(L.copied); } catch (e) {}
}
async function giveFile(file) {
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return true; } } catch (e) { if (e && e.name === "AbortError") return false; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); return true;
}

// ======================= التبويبات =======================
let curPage = "night", locked = true;
function go(p) { curPage = p; document.querySelectorAll(".page").forEach((s) => s.classList.toggle("on", s.id === "p-" + p));
  document.querySelectorAll("#tabs button").forEach((b) => { const on = b.dataset.p === (p === "docs" ? "night" : p); b.classList.toggle("on", on); b.toggleAttribute("aria-current", on); }); return render(); }
$("tabs").onclick = (e) => { const b = e.target.closest("button"); if (b) go(b.dataset.p); };
const render = () => locked ? undefined : ({ night: renderNight, docs: renderDocs, emps: renderEmps, rep: renderRep, set: renderSet }[curPage])();

// ======================= السماء =======================
// ألوان السماء عند مراحل المناوبة: غروب، ليل، فجر
const SKY = [[0, "#173a4b", "#5a5560", "#e2894a", 0], [.16, "#0c222c", "#23404c", "#8b5c48", .6], [.32, "#07161d", "#0e2a35", "#1f4a57", 1], [.76, "#07161d", "#0e2a35", "#1f4a57", 1], [.9, "#12303c", "#2f5662", "#a08478", .5], [1, "#1d4c5c", "#467380", "#f0be86", 0]];
const mix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
function skyAt(k, el) { let i = 1; while (SKY[i][0] < k) i++; const A = SKY[i - 1], B = SKY[i], t = (k - A[0]) / (B[0] - A[0]);
  [1, 2, 3].forEach((n) => el.style.setProperty("--s" + n, mix(A[n], B[n], t))); el.style.setProperty("--stars", A[4] * (1 - t) + B[4] * t); }
function paintSky() {
  const [from, to] = hoursOf(), at = (hm) => { const [h, m] = hm.split(":").map(Number), d = parseD(nDate); d.setHours(h, m); return d; };
  const s = at(from), e = at(to); if (e <= s) e.setDate(e.getDate() + 1);
  const now = new Date(), cur = nDate === shiftDate(), p = (now - s) / (e - s), dur = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)); return L.dur(Math.floor(m / 60), m % 60); };
  const live = p >= 0 && p < 1;
  let main, sub = "", k;
  if (live) { main = L.ckLeft(dur(e - now)); sub = L.ckGone(dur(now - s)); k = p; }
  else if (cur) { main = p < 0 ? L.ckSoon(dur(s - now)) : L.ckDone; k = p < 0 ? 0 : 1; }
  else { main = nDate < shiftDate() ? L.ckPast : L.ckFuture; k = .5; }
  $("ckMain").textContent = main; $("ckSub").textContent = sub; $("nToday").hidden = cur;
  skyAt(k, $("sky"));
  // قوس الليل: يقطعه القمر من البداية إلى النهاية
  const box = $("arc"), W = box.clientWidth || 340, x0 = 24, x1 = W - 24, X = (q) => { const x = x0 + (x1 - x0) * q; return isAr() ? W - x : x; }, Y = (q) => 66 - 4 * 54 * q * (1 - q);
  const path = (a, b) => Array.from({ length: 41 }, (_, j) => { const q = a + (b - a) * j / 40; return `${j ? "L" : "M"}${X(q).toFixed(1)} ${Y(q).toFixed(1)}`; }).join("");
  const mx = X(k), my = Y(k), showMoon = cur;
  box.innerHTML = `<svg><path d="${path(0, 1)}" fill="none" stroke="#fff8" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
    ${showMoon ? `<path d="${path(0, k)}" fill="none" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/><circle cx="${mx}" cy="${my}" r="20" fill="#ffd27a33"/><circle cx="${mx}" cy="${my}" r="11" fill="#ffe3ab"/><circle cx="${mx - 3.5}" cy="${my - 2}" r="2.3" fill="#e2b45e"/><circle cx="${mx + 3}" cy="${my + 3.5}" r="1.6" fill="#e2b45e"/>` : ""}
    <text x="${X(0)}" y="90" text-anchor="middle" direction="ltr">${from}</text><text x="${X(1)}" y="90" text-anchor="middle" direction="ltr">${to}</text></svg>`;
}
new ResizeObserver(() => { if (curPage === "night" && !locked) paintSky(); }).observe($("arc"));
setInterval(() => { if (curPage === "night" && !document.hidden) paintSky(); }, 30000);

// ======================= المناوبة =======================
let nDate = shiftDate(), night = null;
const STS = ["p", "l", "v", "k", "a"], WK = ["vou", "aud", "wgt"], POSTS = ["issue", "audit", "wIn", "wOut"];
const works = (r) => !!r && (r.st === "p" || r.st === "l");
const postOf = (e, r) => works(r) ? (r.post || e.role || "") : (r && r.post) || "";
const loadNight = async (d) => (await get("nights", d)) || { date: d, e: {}, note: "" };
const saveNight = () => put("nights", night);
const pill = (st) => `<span class="pill ${st}">${ic(st)}${L["st_" + st]}</span>`;
const activeEmps = async () => (await all("emps")).filter((e) => e.active !== false).sort(byName);
function cycle() {
  if (!SET.cycle) return null;
  const n = +SET.len || 15, per = n * 2, diff = Math.round((parseD(nDate) - parseD(SET.cycle)) / 864e5), pos = ((diff % per) + per) % per;
  return { n, pos, on: pos < n };
}
function renderCycle() {
  const c = cycle(), sh = { day: "numeric", month: "long" };
  if (!c) { $("cyc").innerHTML = `<div class="nudge"><span>${L.cycNone}</span><button class="lnk">${L.cycSet}</button></div>`; $("cyc").querySelector("button").onclick = () => { go("set"); $("sCycle").focus(); }; return; }
  const { n, pos, on } = c, k = on ? pos : pos - n;
  $("cyc").innerHTML = `<p><b>${on ? L.cycOn(pos + 1, n) : L.cycOff(n * 2 - pos)}</b><span>${on ? L.cycEnd(fmtD(addDays(nDate, n - pos - 1), sh)) : L.cycNext(fmtD(addDays(nDate, n * 2 - pos), sh))}</span></p>` +
    (n <= 45 ? `<div class="ticks" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i === k ? "n" : i < k ? "d" : ""}"></i>`).join("")}</div>` : "");
}
let nSeq = 0;
async function renderNight() {
  const seq = ++nSeq, want = nDate;
  const n = night && night.date === want ? night : await loadNight(want), emps = await activeEmps();
  if (seq !== nSeq) return;
  const fresh = night !== n; night = n;
  $("nTitle").textContent = fmtD(nDate); $("nSub").textContent = (nDate === shiftDate() ? L.tonight + (isAr() ? "، " : ", ") : "") + parseD(nDate).getFullYear();
  $("nPick").value = nDate;
  paintSky(); renderCycle();
  const old = emps.length && Date.now() - (SET.lastBackup || 0) > 7 * 864e5 && SET.firstUse && Date.now() - SET.firstUse > 7 * 864e5;
  $("nudge").innerHTML = old ? `<div class="nudge"><span>${L.nudgeBk}</span><button class="lnk">${L.nudgeGo}</button></div>` : ""; if (old) $("nudge").querySelector("button").onclick = exportAll;
  if (fresh) { $("nNote").value = night.note || ""; $("evText").value = $("evTime").value = ""; }
  drawEvents();
  if (!emps.length) { $("nList").innerHTML = `<div class="empty">${L.noEmps}<button class="btn sm">${ic("plus")}${L.addEmp}</button></div>`; $("nList").querySelector("button").onclick = () => editEmp(null); }
  else {
    const html = [];
    for (const e of emps) {
      const r = night.e[e.id] || {}, w = works(r) ? WK.filter((k) => +r[k]).map((k) => `${L[`w_${k}`]} ${num(r[k])}`) : [];
      html.push(`<div class="row" data-e="${e.id}"><button>${await avatar(e)}<span class="nm"><b>${esc(e.name)}</b><small>${esc([L.roles[postOf(e, r) || e.role], ...w].filter(Boolean).join(isAr() ? "، " : ", "))}</small></span>${r.st ? pill(r.st) : ""}</button>${r.st ? "" : `<button class="quick" data-quick aria-label="${L.st_p}: ${esc(e.name)}">${L.st_p}${isAr() ? "؟" : "?"}</button>`}</div>`);
    }
    if (seq !== nSeq) return;
    $("nList").innerHTML = html.join("");
  }
  stats(emps); await drawChk(); await drawLink();
}
function stats(emps) {
  const rs = emps.map((e) => [e, night.e[e.id] || {}]), un = rs.filter(([, r]) => !r.st).length;
  $("nAll").hidden = !un || !emps.length; $("nAll").textContent = L.markAll(un);
  $("tally").innerHTML = STS.map((s) => [s, rs.filter(([, r]) => r.st === s).length]).filter(([, c]) => c).map(([s, c]) => `<span class="pill ${s}">${ic(s)}${L["st_" + s]} ${c}</span>`).join("") + (un ? `<span class="none">${L.unset(un)}</span>` : "");
  $("covBox").hidden = $("totBox").hidden = !emps.length;
  $("cov").innerHTML = POSTS.map((p) => { const who = rs.filter(([e, r]) => works(r) && postOf(e, r) === p).map(([e]) => e.name.trim().split(/\s+/)[0]); return `<div class="${who.length ? "" : "gap"}"><b>${L.roles[p]}</b><small>${esc(who.join(isAr() ? "، " : ", ")) || L.nobody}</small></div>`; }).join("");
  $("figs").innerHTML = WK.map((k) => `<div><b>${num(rs.reduce((s, [, r]) => s + (+r[k] || 0), 0))}</b><span>${L["w_" + k]}</span></div>`).join("");
}
// من أنجز أكثر في هذه المناوبة: الأعلى أولًا. من عمل في الإصدار ولم يسجّل شيئًا يظهر بصفر
function drawRank(rs) {
  const a = rs.map(([e, r]) => ({ e, v: +r.vou || 0, on: works(r) && postOf(e, r) === "issue" })).filter((x) => x.v || x.on).sort((x, y) => y.v - x.v || byName(x.e, y.e));
  const t = a.reduce((s, x) => s + x.v, 0), top = a[0]?.v || 0, low = a.length > 1 && a[a.length - 1].v < top ? a[a.length - 1].v : -1;
  $("rankBox").hidden = !t; if (!t) return;
  $("rankSum").textContent = L.rankSum(num(t), num(Math.round(t / a.length)));
  $("rank").innerHTML = a.map((x) => `<li class="${x.v === low ? "low" : ""}"><button data-e="${x.e.id}"><i>${a.findIndex((y) => y.v === x.v) + 1}</i><span class="nm"><b>${esc(x.e.name)}</b><span class="bar"><u style="width:${x.v / top * 100}%"></u></span><small>${[x.v === low && L.rankLow, x.v < top && L.rankGap(num(top - x.v))].filter(Boolean).join(isAr() ? "، " : ", ")}</small></span><strong>${num(x.v)}</strong></button></li>`).join("");
}
$("rank").onclick = (ev) => { const b = ev.target.closest("[data-e]"); if (b) nightSheet(b.dataset.e); };
$("nList").onclick = async (ev) => {
  const row = ev.target.closest("[data-e]"); if (!row) return; const id = row.dataset.e;
  if (ev.target.closest("[data-quick]")) { (night.e[id] = night.e[id] || {}).st = "p"; await saveNight(); await renderNight(); $("nList").querySelector(`[data-e="${id}"]>button`)?.focus({ preventScroll: true }); return; }
  nightSheet(id);
};
$("nAll").onclick = async () => {
  const n = night, ids = (await activeEmps()).map((e) => e.id).filter((id) => !(n.e[id] && n.e[id].st));
  ids.forEach((id) => ((n.e[id] = n.e[id] || {}).st = "p")); await put("nights", n); renderNight();
  toast(L.marked(ids.length), L.undo, async () => { ids.forEach((id) => { if (n.e[id].st === "p") n.e[id].st = ""; }); await put("nights", n); renderNight(); });
};
// نافذة تسجيل موظف في هذه الليلة
async function nightSheet(id) {
  const emps = await activeEmps(), i = emps.findIndex((e) => e.id === id), e = emps[i], M = $("m-night"); if (!e) return;
  const r = night.e[id] = night.e[id] || {}, w = works(r), paper = await blobURL(r.paper), nx = emps[i + 1];
  M.innerHTML = `<div class="who">${await avatar(e)}<div class="nm"><h2>${esc(e.name)}</h2><small>${esc(L.roles[e.role] || "")}</small></div><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div>
    <div class="sts">${STS.map((s) => `<button class="${s}" data-st="${s}" aria-pressed="${r.st === s}">${ic(s)}${L["st_" + s]}</button>`).join("")}</div>
    ${w ? `<span class="lab">${L.post}</span><div class="chips">${Object.keys(L.roles).map((k) => `<button class="chip" data-post="${k}" aria-pressed="${postOf(e, r) === k}">${L.roles[k]}</button>`).join("")}</div>
    <span class="lab">${L.rep_work}</span>${WK.map((k) => `<div class="num"><label for="n-${k}">${L["w_" + k]}</label><button class="ib" data-step="-1" data-k="${k}" aria-label="${L.less} ${L["w_" + k]}">${ic("minus")}</button><input id="n-${k}" data-k="${k}" inputmode="numeric" maxlength="6" placeholder="0" value="${esc(r[k] ?? "")}"><button class="ib" data-step="1" data-k="${k}" aria-label="${L.more} ${L["w_" + k]}">${ic("plus")}</button></div>`).join("")}
    ${liveOfEmp(id, emps)}<span class="lab">${L.paper}</span><div class="paper">${paper ? `<button data-view aria-label="${L.viewP}"><img src="${paper}" alt=""></button>` : ""}<button class="btn s sm" data-pic="1">${ic("cam")}${paper ? L.replaceP : L.takePhoto}</button><button class="btn s sm" data-pic="">${ic("image")}${L.fromGallery}</button></div>` : ""}
    <div class="foot">${nx ? `<button class="btn s" data-next>${L.next}</button>` : "<span></span>"}<button class="btn" data-x>${L.done}</button></div>`;
  const redo = async () => { await saveNight(); const y = M.scrollTop; await nightSheet(id); M.scrollTop = y; };
  M.onclick = (ev) => {
    if (ev.target === M) { M.close(); return; }
    const b = ev.target.closest("button"); if (!b) return; const d = b.dataset;
    if ("x" in d) M.close();
    else if ("next" in d) nightSheet(nx.id);
    else if (d.st) { r.st = r.st === d.st ? "" : d.st; redo(); }
    else if (d.post) { r.post = d.post; redo(); }
    else if (d.step) { const v = Math.max(0, (+r[d.k] || 0) + +d.step); r[d.k] = v ? String(v) : ""; $("n-" + d.k).value = r[d.k]; saveNight(); }
    else if ("view" in d) viewImage(r.paper);
    else if ("pic" in d) pickImage(!!d.pic, async (bid) => { const o = r.paper; r.paper = bid; await redo(); if (o) del("blobs", o); });
  };
  M.oninput = (ev) => { const k = ev.target.dataset.k; if (!k) return; r[k] = ev.target.value = digits(ev.target.value); saveNight(); };
  M.onclose = () => { if (curPage === "night" || curPage === "docs") render(); };
  openD(M);
}
// أحداث المناوبة، مرتبة من بدايتها: ما بعد منتصف الليل يأتي بعد المساء
const evKey = (h) => (+h.slice(0, 2) < 12 ? "1" : "0") + h;
const eventsOf = (n) => (n.log || []).slice().sort((a, b) => evKey(a.h).localeCompare(evKey(b.h)));
function drawEvents() {
  $("evList").innerHTML = eventsOf(night).map((x) => `<li><time>${esc(x.h)}</time><span>${esc(x.x)}</span><button class="x" data-id="${x.id}" aria-label="${L.delete}: ${esc(x.x)}">${ic("x")}</button></li>`).join("") || `<li><small>${L.evEmpty}</small></li>`;
}
$("evForm").onsubmit = (ev) => {
  ev.preventDefault(); const x = $("evText").value.trim(); if (!x) { $("evText").focus(); return; }
  const h = $("evTime").value || new Date().toTimeString().slice(0, 5);
  (night.log = night.log || []).push({ id: uid(), h, x }); saveNight(); $("evText").value = $("evTime").value = ""; drawEvents();
};
$("evList").onclick = (ev) => { const b = ev.target.closest("[data-id]"); if (!b) return; const n = night, was = n.log; n.log = was.filter((x) => x.id !== b.dataset.id); put("nights", n); drawEvents();
  toast(L.delete, L.undo, () => { n.log = was; put("nights", n); if (night === n) drawEvents(); }); };
$("nNote").addEventListener("input", () => { night.note = $("nNote").value; saveNight(); });
const goDay = (d) => { nDate = d; return render(); };
$("nPrev").onclick = () => goDay(addDays(nDate, -1));
$("nNext").onclick = () => goDay(addDays(nDate, 1));
$("nToday").onclick = () => goDay(shiftDate());
$("nPick").onchange = () => { if ($("nPick").value) goDay($("nPick").value); };
$("nPick").onclick = () => { try { $("nPick").showPicker(); } catch (e) {} };
$("nReport").onclick = async () => {
  const emps = await activeEmps(), sep = isAr() ? "، " : ", ", lines = [L.rep_title, fmtD(nDate, { weekday: "long", year: "numeric", month: "numeric", day: "numeric" }), "", L.rep_att + ":"];
  const by = {}; STS.forEach((s) => (by[s] = emps.filter((e) => night.e[e.id]?.st === s)));
  STS.forEach((s) => { if (by[s].length) lines.push(`${L["st_" + s]} (${by[s].length}): ${by[s].map((e) => e.name).join(sep)}`); });
  const w = [...by.p, ...by.l].map((e) => ({ e, r: night.e[e.id] })).filter((x) => WK.some((k) => +x.r[k])), txt = (f) => WK.filter((k) => f(k)).map((k) => `${L["w_" + k]} ${num(f(k))}`).join(sep);
  if (w.length) {
    lines.push("", L.rep_work + ":");
    w.forEach(({ e, r }) => lines.push(`${e.name}${postOf(e, r) ? ` (${L.roles[postOf(e, r)]})` : ""}: ${txt((k) => +r[k])}`));
    lines.push(`${L.rep_total}: ${txt((k) => w.reduce((s, x) => s + (+x.r[k] || 0), 0))}`);
  }
  const ev = eventsOf(night); if (ev.length) lines.push("", L.events + ":", ...ev.map((x) => `${x.h} ${x.x}`));
  if (night.note) lines.push("", L.nightNotes + ":", night.note);
  share(lines.join("\n"), L.rep_title);
};

// ======================= الموظفون =======================
let eRole = "";
async function renderEmps() {
  const q = fold($("eSearch").value.trim()), emps = (await all("emps")).sort((a, b) => (a.active === false) - (b.active === false) || byName(a, b)), on = emps.filter((e) => e.active !== false).length;
  $("eCount").textContent = L.empCount(on, emps.length - on);
  $("eRoles").innerHTML = emps.length ? [["", L.allRoles], ...Object.entries(L.roles).filter(([k]) => emps.some((e) => e.role === k))].map(([k, t]) => `<button class="chip" data-r="${k}" aria-pressed="${eRole === k}">${t}</button>`).join("") : "";
  const list = emps.filter((e) => (!q || fold(e.name).includes(q) || latin(e.phone || "").includes(q)) && (!eRole || e.role === eRole)), html = [];
  for (const e of list) html.push(`<div class="row ${e.active === false ? "off" : ""}"><button data-open="${e.id}">${await avatar(e)}<span class="nm"><b>${esc(e.name)}</b><small>${esc(L.roles[e.role] || "")}</small></span></button>${e.phone ? `<a class="ib" href="tel:${esc(latin(e.phone).replace(/[^\d+]/g, ""))}" aria-label="${L.call}: ${esc(e.name)}">${ic("phone")}</a>` : ""}</div>`);
  $("eList").innerHTML = html.join("") || `<div class="empty">${emps.length ? L.noMatch : L.noEmps}</div>`;
}
$("eSearch").addEventListener("input", renderEmps);
$("eRoles").onclick = (ev) => { const b = ev.target.closest("[data-r]"); if (b) { eRole = b.dataset.r; renderEmps(); } };
$("eList").onclick = (ev) => { const b = ev.target.closest("[data-open]"); if (b) openEmp(b.dataset.open); };
$("eAdd").onclick = () => editEmp(null);

async function openEmp(id, month = ymd(new Date()).slice(0, 7), keep) {
  const e = await get("emps", id); if (!e) return;
  const nights = (await all("nights")).filter((n) => n.date.startsWith(month)), notes = (await all("notes")).filter((n) => n.emp === id).sort((a, b) => b.t - a.t);
  const day = {}, c = { p: 0, l: 0, v: 0, k: 0, a: 0 }; let vou = 0; nights.forEach((n) => { const r = n.e[id]; if (r && r.st) { day[+n.date.slice(8)] = r.st; c[r.st]++; vou += +r.vou || 0; } });
  const [y, m] = month.split("-").map(Number), len = new Date(y, m, 0).getDate(), W0 = isAr() ? 6 : 1, lead = (new Date(y, m - 1, 1).getDay() - W0 + 7) % 7;
  const wd = Array.from({ length: 7 }, (_, i) => new Date(2026, 1, 1 + W0 + i).toLocaleDateString(loc(), { weekday: "narrow" }));
  const M = $("m-emp"), y0 = M.scrollTop, kv = [[L.phone, latin(e.phone || ""), 1], [L.idno, e.idno, 1], [L.startDate, e.start && fmtD(e.start, { year: "numeric", month: "long", day: "numeric" })], [L.notes, e.notes]].filter((x) => x[1]);
  M.innerHTML = `<div class="top"><button class="ib" id="meBack" aria-label="${L.close}">${ic(isAr() ? "backR" : "back")}</button><button class="btn s sm" id="meEdit">${ic("pen")}${L.edit}</button></div>
    <div class="prof"><button id="meAv">${await avatar(e, 1)}</button><h1>${esc(e.name)}</h1><small>${esc(L.roles[e.role] || "")}</small></div>
    <div class="hd"><h2>${new Date(y, m - 1, 1).toLocaleDateString(loc(), { month: "long", year: "numeric" })}</h2></div>
    <div class="figs four">${[[c.p + c.l, L.col_p], [c.a, L.col_a], [c.v + c.k, L.col_v], [num(vou), L.w_vou]].map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join("")}</div>
    <div class="cal">${wd.map((w) => `<span>${w}</span>`).join("")}${"<b></b>".repeat(lead)}${Array.from({ length: len }, (_, i) => { const s = day[i + 1]; return `<i class="${s ? "has " + s : ""}"${s ? ` title="${L["st_" + s]}"` : ""}>${i + 1}${s ? ic(s) : ""}</i>`; }).join("")}</div>
    ${kv.length ? `<div class="hd"><h2>${L.info}</h2></div><div class="kv">${kv.map(([k, v, l]) => `<div><span>${k}</span><b${l ? ' dir="ltr"' : ""}>${esc(v)}</b></div>`).join("")}</div>` : ""}
    <div class="acts"><button class="btn" id="mePdf">${ic("file")}${L.pdfEmp}</button>${e.phone ? `<a class="btn s" href="tel:${esc(latin(e.phone).replace(/[^\d+]/g, ""))}">${ic("phone")}${L.call}</a>` : ""}</div>
    <div class="hd"><h2>${L.log}</h2></div>
    <div class="seg" id="nkSeg">${["note", "warn", "err", "thx"].map((k) => `<button data-v="${k}">${L["nk_" + k]}</button>`).join("")}</div>
    <textarea id="nkText" rows="2" placeholder="${L.noteText}" aria-label="${L.noteText}" style="margin:10px 0"></textarea><button class="btn s" id="nkAdd">${ic("plus")}${L.addNote}</button>
    <div style="margin-top:12px">${notes.map((n) => `<div class="note ${n.k}"><p><b>${L["nk_" + n.k]}</b> ${esc(n.text)}<small>${new Date(n.t).toLocaleString(loc(), { year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></p><button class="x" data-del="${n.id}" aria-label="${L.delete}">${ic("bin")}</button></div>`).join("") || `<small>${L.noNotes}</small>`}</div>`;
  let nk = "note"; press("nkSeg", nk);
  $("meBack").onclick = () => M.close(); M.onclose = () => render();
  $("meEdit").onclick = () => editEmp(id);
  $("mePdf").onclick = () => pdfRun(() => empPages(e, month), `${e.name} ${month}`);
  $("meAv").onclick = () => { if (e.photo) viewImage(e.photo); };
  $("nkSeg").onclick = (ev) => { const b = ev.target.closest("button"); if (b) press("nkSeg", nk = b.dataset.v); };
  M.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async () => { if (await ask(L.delNote, L.delete)) { await del("notes", b.dataset.del); openEmp(id, month, 1); } }));
  $("nkAdd").onclick = async () => { const t = $("nkText").value.trim(); if (!t) { $("nkText").focus(); return; } await put("notes", { id: uid(), emp: id, k: nk, text: t, t: Date.now() }); openEmp(id, month, 1); };
  openD(M); if (keep) M.scrollTop = y0;
}

async function editEmp(id) {
  const e = id ? await get("emps", id) : { id: uid(), name: "", role: "issue", phone: "", idno: "", start: "", notes: "", photo: "", active: true }, M = $("m-edit"), oldPhoto = e.photo;
  const f = (t, inner) => `<label class="fld"><span>${t}</span>${inner}</label>`;
  const draw = async () => {
    M.innerHTML = `<div class="top"><h1>${id ? L.editEmp : L.addEmp}</h1><button class="ib" id="edX" aria-label="${L.close}">${ic("x")}</button></div>
      <form id="edF"><div class="who">${await avatar(e, 1)}<div style="display:grid;gap:8px;flex:1"><button type="button" class="btn s sm" style="width:100%" id="edCam">${ic("cam")}${L.takePhoto}</button><button type="button" class="btn s sm" style="width:100%" id="edGal">${ic("image")}${L.fromGallery}</button></div></div>
      ${f(L.name, `<input id="edName" autocomplete="off" value="${esc(e.name)}">`)}
      <div class="fld"><span>${L.role}</span><div class="chips" id="edRole">${Object.keys(L.roles).map((k) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${e.role === k}">${L.roles[k]}</button>`).join("")}</div></div>
      ${f(L.phone, `<input id="edPhone" type="tel" dir="ltr" value="${esc(e.phone)}">`)}${f(L.idno, `<input id="edId" inputmode="numeric" dir="ltr" value="${esc(e.idno)}">`)}
      ${f(L.startDate, `<input id="edStart" type="date" value="${esc(e.start)}">`)}${f(L.notes, `<textarea id="edNotes" rows="3">${esc(e.notes)}</textarea>`)}
      <label class="chk"><input type="checkbox" id="edInact" ${e.active === false ? "checked" : ""}>${L.inactive}</label>
      <button class="btn">${L.save}</button></form>${id ? `<button class="btn r" id="edDel">${L.del}</button>` : ""}`;
    const keep = () => { e.name = $("edName").value.trim(); e.phone = latin($("edPhone").value.trim()); e.idno = latin($("edId").value.trim()); e.start = $("edStart").value; e.notes = $("edNotes").value.trim(); e.active = !$("edInact").checked; };
    $("edX").onclick = () => M.close();
    $("edRole").onclick = (ev) => { const b = ev.target.closest("button"); if (b) press("edRole", e.role = b.dataset.v); };
    $("edCam").onclick = () => { keep(); pickImage(true, (b) => { keep(); e.photo = b; draw(); }); };
    $("edGal").onclick = () => { keep(); pickImage(false, (b) => { keep(); e.photo = b; draw(); }); };
    $("edF").onsubmit = async (ev) => { ev.preventDefault(); keep(); if (!e.name) { toast(L.nameReq); $("edName").focus(); return; }
      await put("emps", e); if (oldPhoto && oldPhoto !== e.photo) del("blobs", oldPhoto); M.close(); toast(L.saved); if ($("m-emp").open) openEmp(e.id); else render(); };
    if (id) $("edDel").onclick = async () => { if (!await ask(L.confirmDel, L.delete)) return; await del("emps", id); if (oldPhoto) del("blobs", oldPhoto);
      for (const n of (await all("notes")).filter((n) => n.emp === id)) await del("notes", n.id); M.close(); if ($("m-emp").open) $("m-emp").close(); else render(); };
  };
  await draw(); openD(M); if (!id) $("edName").focus();
}

// ======================= التقارير =======================
let rMonth = ymd(new Date()).slice(0, 7), rKey = "vou", rSort = "name";
async function monthData() {
  const emps = (await all("emps")).sort(byName), nights = (await all("nights")).filter((n) => n.date.startsWith(rMonth)), er = await errsOf(rMonth);
  return emps.map((e) => { const c = { p: 0, l: 0, v: 0, k: 0, a: 0, vou: 0, aud: 0, wgt: 0, err: er.filter((n) => n.emp === e.id).length };
    nights.forEach((n) => { const r = n.e[e.id]; if (r && r.st) { c[r.st]++; WK.forEach((k) => (c[k] += +r[k] || 0)); } });
    return { e, c }; }).filter((x) => x.e.active !== false || Object.values(x.c).some(Boolean));
}
const monthName = () => { const [y, m] = rMonth.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString(loc(), { month: "long", year: "numeric" }); };
const COLS = { vou: (c) => c.vou, err: (c) => c.err, rate: (c) => c.vou ? Math.round(c.err / c.vou * 1000) / 10 : 0, p: (c) => c.p + c.l, l: (c) => c.l, a: (c) => c.a, v: (c) => c.v + c.k, aud: (c) => c.aud, wgt: (c) => c.wgt }, colName = (k) => WK.includes(k) ? L["w_" + k] : L["col_" + k];
async function renderRep() {
  $("rTitle").textContent = monthName();
  const rows = await monthData(), t = {}; ["p", "l", "v", "k", "a", ...WK].forEach((k) => (t[k] = rows.reduce((s, x) => s + x.c[k], 0)));
  const rec = t.p + t.l + t.v + t.k + t.a, B = $("rBody"); $("rActs").hidden = !rec;
  const ets = errTypes(await errsOf(rMonth)), etMax = ets.length ? ets[0][1] : 0;
  if (!rec) { B.innerHTML = `<div class="empty">${L.noData}</div>`; return; }
  const [y, m] = rMonth.split("-").map(Number), len = new Date(y, m, 0).getDate(), ids = new Set(rows.map((x) => x.e.id)), D = Array.from({ length: len }, () => null);
  (await all("nights")).filter((n) => n.date.startsWith(rMonth)).forEach((n) => { const rs = Object.entries(n.e).filter(([i, r]) => ids.has(i) && r.st).map(([, r]) => r); if (rs.length) D[+n.date.slice(8) - 1] = { vou: 0, aud: 0, wgt: 0, on: rs.filter(works).length, ...Object.fromEntries(WK.map((k) => [k, rs.reduce((s, r) => s + (+r[k] || 0), 0)])) }; });
  const max = Math.max(1, ...D.map((d) => d ? d[rKey] : 0)), iso = (i) => `${rMonth}-${String(i + 1).padStart(2, "0")}`;
  const sorted = rSort === "name" ? rows : rows.slice().sort((a, b) => COLS[rSort](b.c) - COLS[rSort](a.c));
  B.innerHTML = `<div class="figs four">${[[Math.round((t.p + t.l) / rec * 100) + "%", L.rate], ...WK.map((k) => [num(t[k]), L["w_" + k]])].map(([v, n]) => `<div><b dir="ltr" style="text-align:start;${isAr() ? "text-align:right" : ""}">${v}</b><span>${n}</span></div>`).join("")}</div>
    <div class="chead"><h2>${L.perNight}</h2><div class="seg" id="rSeg">${WK.map((k) => `<button data-v="${k}">${L["w_" + k]}</button>`).join("")}</div></div>
    <p class="read" id="rRead" aria-live="polite">${L.chartHint}</p>
    <div class="chart" id="rChart">${D.map((d, i) => `<button data-d="${i}" ${d ? "" : "disabled"} aria-label="${fmtD(iso(i))}: ${d ? num(d[rKey]) : ""}"><i style="height:${d ? Math.max(d[rKey] ? 2 : 0, d[rKey] / max * 100) : 0}%"></i></button>`).join("")}</div>
    <div class="xax" aria-hidden="true">${D.map((_, i) => `<span>${i === 0 || (i + 1) % 5 === 0 ? i + 1 : ""}</span>`).join("")}</div>
    <div class="hd"><h2>${L.employees}</h2></div>
    <div class="tbl"><table><thead><tr><th scope="col" ${rSort === "name" ? 'aria-sort="ascending"' : ""}><button data-s="name">${L.emp}</button></th>${Object.keys(COLS).map((k) => `<th scope="col" ${rSort === k ? 'aria-sort="descending"' : ""}><button data-s="${k}">${colName(k)}</button></th>`).join("")}</tr></thead>
    <tbody>${sorted.map(({ e, c }) => `<tr><td><button data-open="${e.id}">${esc(e.name)}</button></td>${Object.entries(COLS).map(([k, fn]) => `<td>${num(fn(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    ${ets.length ? `<div class="hd"><h2>${L.errBy}</h2></div><ol class="rank">${ets.map(([k, n]) => `<li class="low"><div><span class="nm"><b>${L.errs[k]}</b><span class="bar"><u style="width:${n / etMax * 100}%"></u></span></span><strong>${num(n)}</strong></div></li>`).join("")}</ol>` : ""}`;
  press("rSeg", rKey);
  $("rSeg").onclick = (ev) => { const b = ev.target.closest("button"); if (b) { rKey = b.dataset.v; renderRep(); } };
  const show = (ev) => { const b = ev.target.closest("[data-d]:not([disabled])"); if (!b) return; const i = +b.dataset.d; $("rChart").querySelector(".sel")?.classList.remove("sel"); b.classList.add("sel"); $("rRead").innerHTML = `${fmtD(iso(i))}: <b>${L["w_" + rKey]} ${num(D[i][rKey])}</b>${isAr() ? "، " : ", "}${L.col_p} ${D[i].on}`; };
  $("rChart").onclick = $("rChart").onpointerover = show; $("rChart").addEventListener("focusin", show);
  B.querySelector("thead").onclick = (ev) => { const b = ev.target.closest("[data-s]"); if (b) { const x = B.querySelector(".tbl").scrollLeft; rSort = b.dataset.s; renderRep().then(() => (B.querySelector(".tbl").scrollLeft = x)); } };
  B.querySelector("tbody").onclick = (ev) => { const b = ev.target.closest("[data-open]"); if (b) openEmp(b.dataset.open, rMonth); };
}
const goMonth = (n) => { const [y, m] = rMonth.split("-").map(Number); rMonth = ymd(new Date(y, m - 1 + n, 1)).slice(0, 7); renderRep(); };
$("rPrev").onclick = () => goMonth(-1); $("rNext").onclick = () => goMonth(1);
$("rShare").onclick = async () => {
  const rows = await monthData(), sep = isAr() ? "، " : ", ";
  share([`${L.m_title} ${monthName()}`, "", ...rows.map(({ e, c }) => `${e.name}: ` + Object.entries(COLS).filter(([k, fn]) => k === "p" || k === "a" || fn(c)).map(([k, fn]) => `${colName(k)} ${num(fn(c))}`).join(sep))].join("\n"), L.m_title);
};
$("rCsv").onclick = async () => {
  // حقل يبدأ بـ = أو + قد ينفّذه Excel كمعادلة، فنسبقه بفاصلة عليا
  const q = (v) => typeof v === "number" ? v : `"${String(v).replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""')}"`;
  const rows = [[L.emp, L.role, ...Object.keys(COLS).map(colName)], ...(await monthData()).map(({ e, c }) => [e.name, L.roles[e.role] || "", ...Object.values(COLS).map((fn) => fn(c))])];
  giveFile(new File(["\ufeff" + rows.map((r) => r.map(q).join(",")).join("\r\n")], `zarshift-${rMonth}.csv`, { type: "text/csv" }));
};

// ======================= تقارير PDF =======================
// كل صفحة تُرسم على canvas بحجم A4 (المتصفح نفسه يرسم الخط العربي)، ثم تُجمع في ملف PDF
const PW = 1240, PH = 1754, MG = 80, FONT = 'Alexandria,"SF Arabic","Segoe UI",Tahoma,Arial,sans-serif';
function Page(title, sub) {
  const c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const x = c.getContext("2d"), rtl = SET.lang === "ar";
  x.fillStyle = "#fff"; x.fillRect(0, 0, PW, PH); x.direction = rtl ? "rtl" : "ltr"; x.textBaseline = "middle";
  const P = { c, x, rtl, y: 0 };
  P.t = (s, X, Y, o = {}) => { x.font = `${o.b ? 700 : 400} ${o.s || 24}px ${FONT}`; x.fillStyle = o.c || "#10272f"; x.textAlign = o.a || "start"; x.fillText(String(s), P.X(X), Y); };
  P.X = (X) => rtl ? PW - X : X;                       // X من جهة بداية السطر
  P.w = (s, o = {}) => { x.font = `${o.b ? 700 : 400} ${o.s || 24}px ${FONT}`; return x.measureText(String(s)).width; };
  P.rect = (X, Y, W, H, fill, stroke) => { const rx = rtl ? PW - X - W : X; if (fill) { x.fillStyle = fill; x.fillRect(rx, Y, W, H); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = 1.5; x.strokeRect(rx, Y, W, H); } };
  // الترويسة
  x.fillStyle = "#12404d"; x.fillRect(0, 0, PW, 150);
  P.t(SET.site || L.defSite, MG, 52, { s: 26, c: "#bfdde0", b: 1 });
  P.t(title, MG, 102, { s: 40, c: "#fff", b: 1 });
  P.t("ZAR Shift", PW - MG, 52, { s: 22, c: "#bfdde0", a: "end" });
  if (sub) P.t(sub, PW - MG, 102, { s: 26, c: "#fff", a: "end", b: 1 });
  P.y = 190;
  P.line = (txt, o = {}) => { P.t(txt, MG, P.y, o); P.y += (o.s || 24) + 18; };
  P.wrap = (txt, maxW, o = {}) => { const out = []; String(txt).split("\n").forEach((par) => { let ln = ""; par.split(" ").forEach((w) => { const t = ln ? ln + " " + w : w; if (P.w(t, o) > maxW && ln) { out.push(ln); ln = w; } else ln = t; }); out.push(ln); }); return out; };
  P.boxes = (items) => {                                // مربعات الأرقام
    const n = items.length, gap = 14, W = (PW - 2 * MG - gap * (n - 1)) / n, H = n > 6 ? 104 : 120;
    items.forEach(([lab, val, col], i) => { const X = MG + i * (W + gap); P.rect(X, P.y, W, H, "#f1f5f9", "#cbd5e1");
      x.font = `700 44px ${FONT}`; x.fillStyle = col || "#10272f"; x.textAlign = "center"; x.fillText(String(val), P.X(X + W / 2), P.y + 48);
      x.font = `400 21px ${FONT}`; x.fillStyle = "#475569"; x.fillText(lab, P.X(X + W / 2), P.y + 92); });
    P.y += H + 26;
  };
  P.head = (txt) => { P.rect(MG, P.y, 8, 34, "#12404d"); P.t(txt, MG + 22, P.y + 17, { s: 28, b: 1 }); P.y += 56; };
  P.foot = (pg) => { x.strokeStyle = "#cbd5e1"; x.beginPath(); x.moveTo(MG, PH - 90); x.lineTo(PW - MG, PH - 90); x.stroke();
    P.t(`${L.p_made}: ${new Date().toLocaleString(loc(), { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })}`, MG, PH - 55, { s: 19, c: "#64748b" });
    if (pg) P.t(pg, PW - MG, PH - 55, { s: 19, c: "#64748b", a: "end" }); };
  P.sign = () => { const Y = Math.max(P.y + 30, PH - 300); P.t(`${L.p_sup}: ${SET.sup || "........................"}`, MG, Y, { s: 24, b: 1 });
    P.t(`${L.p_sign}: ........................`, PW / 2, Y, { s: 24 }); P.t(`${L.p_date}: ......../......../........`, MG, Y + 60, { s: 24 }); };
  return P;
}
// جدول يتوزع على صفحات حسب الحاجة. cols: [{h, w(نسبة), a}]
function table(pages, mk, cols, rows, opt = {}) {
  let P = pages[pages.length - 1];
  const W = PW - 2 * MG, tw = cols.reduce((s, c) => s + c.w, 0), RH = opt.rh || 50, bottom = PH - 130 - (opt.reserve || 0);
  const xs = []; let acc = MG; cols.forEach((c) => { const w = c.w / tw * W; xs.push([acc, w]); acc += w; });
  const header = () => { P.rect(MG, P.y, W, RH, "#12404d"); cols.forEach((c, i) => cell(c.h, i, P.y, { b: 1, c: "#fff", s: 21 })); P.y += RH; };
  const cell = (v, i, Y, o) => { const [X, w] = xs[i], a = cols[i].a || "center";
    let s = String(v == null ? "" : v); const f = { s: o.s || 22, b: o.b }; while (P.w(s, f) > w - 14 && s.length > 1) s = s.slice(0, -2) + "…";
    P.t(s, a === "center" ? X + w / 2 : X + 10, Y + RH / 2, { ...f, c: o.c, a: a === "center" ? "center" : "start" }); };
  header();
  rows.forEach((r, ri) => {
    if (P.y + RH > bottom) { P = mk(); pages.push(P); header(); }
    P.rect(MG, P.y, W, RH, r.bg || (ri % 2 ? "#f8fafc" : "#fff"), "#e2e8f0");
    r.v.forEach((v, i) => cell(v, i, P.y, { b: r.b && r.b.includes(i), c: r.c && r.c[i] }));
    P.y += RH;
  });
  P.y += 24; return P;
}
const STC = { p: "#15803d", l: "#b45309", v: "#1d4ed8", k: "#7e22ce", a: "#b91c1c" };
const dNum = (s) => fmtD(s, { year: "numeric", month: "numeric", day: "numeric" }), dDay = (s) => fmtD(s, { weekday: "long" });

async function nightPages(date) {
  const n = night && night.date === date ? night : await loadNight(date);
  const emps = (await all("emps")).filter((e) => e.active !== false || (n.e[e.id] && n.e[e.id].st)).sort(byName);
  const mk = () => Page(L.p_night, dNum(date)); const pages = [mk()]; let P = pages[0];
  P.line(`${dDay(date)}   |   ${L.p_hours}: ${SET.hours}${SET.sup ? "   |   " + L.p_sup + ": " + SET.sup : ""}`, { s: 24, c: "#334155" });
  const rs = emps.map((e) => n.e[e.id] || {}), sum = (k) => rs.reduce((s, r) => s + (+r[k] || 0), 0);
  P.boxes([[L.p_count, emps.length], [L.present, rs.filter((r) => r.st === "p" || r.st === "l").length, "#15803d"],
    [L.absentLeave, rs.filter((r) => ["a", "v", "k"].includes(r.st)).length, "#b91c1c"], [L.w_vou, sum("vou")], [L.w_aud, sum("aud")], [L.w_wgt, sum("wgt")]]);
  P.head(L.rep_att);
  P = table(pages, mk, [{ h: "#", w: 4 }, { h: L.emp, w: 26, a: "start" }, { h: L.role, w: 16 }, { h: L.p_status, w: 10 }, { h: L.post, w: 16 }, { h: L.w_vou, w: 10 }, { h: L.w_aud, w: 9 }, { h: L.w_wgt, w: 9 }],
    emps.map((e, i) => { const r = n.e[e.id] || {}; return { v: [i + 1, e.name, L.roles[e.role] || "", r.st ? L["st_" + r.st] : "—", postOf(e, r) ? L.roles[postOf(e, r)] : "", r.vou || "", r.aud || "", r.wgt || ""], c: [, , , r.st ? STC[r.st] : "#94a3b8"], b: [3] }; })
      .concat([{ v: ["", L.rep_total, "", "", "", sum("vou"), sum("aud"), sum("wgt")], bg: "#d8e8ea", b: [1, 5, 6, 7] }]), { reserve: 0 });
  const ev = eventsOf(n), para = (txt) => P.wrap(txt, PW - 2 * MG, { s: 24 }).forEach((l) => { if (P.y > PH - 150) { P = mk(); pages.push(P); } P.line(l, { s: 24 }); });
  if (ev.length) { if (P.y > PH - 300) { P = mk(); pages.push(P); } P.head(L.events); ev.forEach((x) => para(`${x.h}  ${x.x}`)); P.y += 14; }
  if (n.note) { if (P.y > PH - 300) { P = mk(); pages.push(P); } P.head(L.nightNotes); para(n.note); }
  if (P.y > PH - 210) { P = mk(); pages.push(P); }
  P.sign(); return pages;
}
async function empPages(e, month) {
  const nights = (await all("nights")).filter((n) => n.date.startsWith(month) && n.e[e.id] && n.e[e.id].st).sort((a, b) => a.date.localeCompare(b.date));
  const notes = (await all("notes")).filter((n) => n.emp === e.id && errDay(n).startsWith(month)).sort((a, b) => a.t - b.t);
  const [y, m] = month.split("-").map(Number), mName = new Date(y, m - 1, 1).toLocaleDateString(loc(), { month: "long", year: "numeric" });
  const mk = () => Page(L.p_emp, mName); const pages = [mk()]; let P = pages[0];
  // صورة وبيانات الموظف
  const x = P.x; let ph = null; if (e.photo) { try { ph = await createImageBitmap((await get("blobs", e.photo)).blob); } catch (er) {} }
  const S = 120, px = P.rtl ? PW - MG - S : MG;
  x.save(); x.beginPath(); x.arc(px + S / 2, P.y + S / 2, S / 2, 0, Math.PI * 2); x.clip();
  if (ph) { const k = Math.max(S / ph.width, S / ph.height); x.drawImage(ph, px + (S - ph.width * k) / 2, P.y + (S - ph.height * k) / 2, ph.width * k, ph.height * k); }
  else { x.fillStyle = "#e2e8f0"; x.fillRect(px, P.y, S, S); }
  x.restore();
  const tx = MG + S + 30; P.t(e.name, tx, P.y + 22, { s: 34, b: 1 });
  P.t([L.roles[e.role], e.phone, e.idno && (L.idno + ": " + e.idno)].filter(Boolean).join("   |   "), tx, P.y + 66, { s: 22, c: "#475569" });
  if (e.start) P.t(`${L.startDate}: ${dNum(e.start)}`, tx, P.y + 102, { s: 22, c: "#475569" });
  P.y += S + 30;
  const c = { p: 0, l: 0, v: 0, k: 0, a: 0 }, sum = { vou: 0, aud: 0, wgt: 0 };
  nights.forEach((n) => { const r = n.e[e.id]; c[r.st]++; ["vou", "aud", "wgt"].forEach((k) => (sum[k] += +r[k] || 0)); });
  P.head(L.p_summary);
  P.boxes([[L.col_p, c.p + c.l, "#15803d"], [L.col_l, c.l, "#b45309"], [L.col_a, c.a, "#b91c1c"], [L.col_v, c.v + c.k, "#1d4ed8"], [L.w_vou, sum.vou], [L.w_aud, sum.aud], [L.w_wgt, sum.wgt]]);
  P.head(L.p_details);
  if (!nights.length) P.line(L.p_none, { s: 24, c: "#64748b" });
  else P = table(pages, mk, [{ h: L.p_date, w: 16 }, { h: L.p_day, w: 16 }, { h: L.p_status, w: 14 }, { h: L.post, w: 22 }, { h: L.w_vou, w: 10 }, { h: L.w_aud, w: 10 }, { h: L.w_wgt, w: 10 }],
    nights.map((n) => { const r = n.e[e.id]; return { v: [dNum(n.date), dDay(n.date), L["st_" + r.st], postOf(e, r) ? L.roles[postOf(e, r)] : "", r.vou || "", r.aud || "", r.wgt || ""], c: [, , STC[r.st]], b: [2] }; })
      .concat([{ v: [L.rep_total, "", "", "", sum.vou, sum.aud, sum.wgt], bg: "#d8e8ea", b: [0, 4, 5, 6] }]), { rh: nights.length > 24 ? 27 : 36 });
  if (notes.length) {
    if (P.y > PH - 450) { P = mk(); pages.push(P); }
    P.head(L.log);
    for (const nt of notes) { const lines = P.wrap(`${L["nk_" + nt.k]} (${new Date(nt.t).toLocaleDateString(loc())}): ${nt.text}`, PW - 2 * MG, { s: 22 });
      if (P.y + lines.length * 40 > PH - 330) { P = mk(); pages.push(P); }
      lines.forEach((l) => P.line(l, { s: 22, c: nt.k === "err" || nt.k === "warn" ? "#b91c1c" : nt.k === "thx" ? "#15803d" : "#10272f" })); }
  }
  if (P.y > PH - 210) { P = mk(); pages.push(P); }
  P.sign(); return pages;
}
async function monthPages(month) {
  const rows = await monthData(), mName = monthName();
  const mk = () => Page(L.p_month, mName); const pages = [mk()]; let P = pages[0];
  const t = rows.reduce((s, { c }) => (["p", "l", "a", "v", "k", "vou", "aud", "wgt"].forEach((k) => (s[k] = (s[k] || 0) + c[k])), s), {});
  P.boxes([[L.p_count, rows.length], [L.col_p, (t.p || 0) + (t.l || 0), "#15803d"], [L.col_a, t.a || 0, "#b91c1c"], [L.w_vou, t.vou || 0], [L.w_aud, t.aud || 0], [L.w_wgt, t.wgt || 0]]);
  P.head(L.p_summary);
  P = table(pages, mk, [{ h: "#", w: 5 }, { h: L.emp, w: 24, a: "start" }, { h: L.col_p, w: 9 }, { h: L.col_l, w: 8 }, { h: L.col_a, w: 8 }, { h: L.col_v, w: 9 }, { h: L.w_vou, w: 10 }, { h: L.col_err, w: 9 }, { h: L.w_aud, w: 9 }, { h: L.w_wgt, w: 9 }],
    rows.map(({ e, c }, i) => ({ v: [i + 1, e.name, c.p + c.l, c.l, c.a, c.v + c.k, c.vou, c.err, c.aud, c.wgt], c: [, , , , c.a ? "#b91c1c" : null, , , c.err ? "#b91c1c" : null], b: [6] })));
  if (P.y > PH - 210) { P = mk(); pages.push(P); }
  P.sign();
  for (const { e } of rows) pages.push(...(await empPages(e, month)));
  return pages;
}
// يجمع صفحات canvas بملف PDF (صور JPEG داخل صفحات A4)
async function toPDF(pages) {
  const enc = new TextEncoder(), parts = [], xref = []; let off = 0;
  const push = (d) => { const b = typeof d === "string" ? enc.encode(d) : d; parts.push(b); off += b.length; };
  const imgs = [];
  for (const P of pages) imgs.push(new Uint8Array(await (await new Promise((r) => P.c.toBlob(r, "image/jpeg", 0.88))).arrayBuffer()));
  const N = pages.length;
  push("%PDF-1.4\n");
  xref[1] = off; push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  xref[2] = off; push(`2 0 obj\n<< /Type /Pages /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] /Count ${N} >>\nendobj\n`);
  pages.forEach((P, i) => {
    const o = 3 + i * 3, cs = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
    xref[o] = off; push(`${o} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${o + 2} 0 R >> >> /Contents ${o + 1} 0 R >>\nendobj\n`);
    xref[o + 1] = off; push(`${o + 1} 0 obj\n<< /Length ${cs.length} >>\nstream\n${cs}\nendstream\nendobj\n`);
    xref[o + 2] = off; push(`${o + 2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${P.c.width} /Height ${P.c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgs[i].length} >>\nstream\n`);
    push(imgs[i]); push("\nendstream\nendobj\n");
  });
  const xs = off, n = 3 + N * 3;
  push(`xref\n0 ${n}\n0000000000 65535 f \n` + Array.from({ length: n - 1 }, (_, i) => String(xref[i + 1]).padStart(10, "0") + " 00000 n \n").join(""));
  push(`trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${xs}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
let pdfBusy = false, pvFile = null, pvPromise = null;
async function pdfRun(build, name) {
  if (pdfBusy) return; pdfBusy = true; toast(L.making);
  try {
    await Promise.all([400, 700].flatMap((w) => ["أبجد", "Abc 123"].map((s) => document.fonts.load(`${w} 24px Alexandria`, s)))).catch(() => {});
    const pages = await build();
    pages.forEach((P, i) => P.foot(pages.length > 1 ? `${L.p_page} ${i + 1} / ${pages.length}` : ""));
    // نعرض الصفحات قبال المستخدم فورًا، والملف ينجهز بالخلفية للحفظ
    const box = $("pvPages"); box.innerHTML = "";
    for (const P of pages) {
      const img = new Image(); img.src = URL.createObjectURL(await new Promise((r) => P.c.toBlob(r, "image/jpeg", 0.9)));
      img.alt = name; img.onclick = () => img.classList.toggle("z");
      box.appendChild(img);
    }
    box.insertAdjacentHTML("beforeend", L.pdfZoom);
    $("toast").classList.remove("on"); $("pvTitle").textContent = name; openD($("m-pdf"));
    pvFile = null;
    pvPromise = toPDF(pages).then((b) => (pvFile = new File([b], name.replace(/[\\/:*?"<>|]/g, "-") + ".pdf", { type: "application/pdf" })));
  } catch (e) { toast(String(e && e.message || e)); }
  finally { pdfBusy = false; }
}

$("pvClose").onclick = () => $("m-pdf").close();
$("m-pdf").addEventListener("close", () => { $("pvPages").querySelectorAll("img").forEach((i) => URL.revokeObjectURL(i.src)); $("pvPages").innerHTML = ""; });
$("pvSave").onclick = async () => { const f = pvFile || await pvPromise; if (f) giveFile(f); };
$("nPdf").onclick = () => pdfRun(() => nightPages(nDate), `${L.p_night} ${nDate}`);
$("rPdf").onclick = () => pdfRun(() => monthPages(rMonth), `${L.p_month} ${rMonth}`);

// ======================= الإعدادات =======================
// كل تغيير يُحفظ فورًا
function renderSet() {
  applyLang(); const [a, b] = hoursOf(); $("sFrom").value = a; $("sTo").value = b; $("sCycle").value = SET.cycle; $("sLen").value = SET.len; $("sSup").value = SET.sup || ""; $("sSite").value = SET.site || "";
  drawLiveSet(); bkDraw(); $("faceRow").hidden = !faceOk; press("faceSeg", SET.faceId ? "on" : "off");
  $("lastBk").textContent = SET.lastBackup ? L.lastBk(new Date(SET.lastBackup).toLocaleDateString(loc(), { day: "numeric", month: "long", year: "numeric" })) : L.noBk;
}
$("langSeg").onclick = (ev) => { const b = ev.target.closest("button"); if (b) { SET.lang = b.dataset.v; saveSet(); renderSet(); } };
$("themeSeg").onclick = (ev) => { const b = ev.target.closest("button"); if (b) { SET.theme = b.dataset.v; saveSet(); applyTheme(); press("themeSeg", SET.theme); } };
["sFrom", "sTo"].forEach((i) => ($(i).onchange = () => { if ($("sFrom").value && $("sTo").value) { SET.hours = `${$("sFrom").value} – ${$("sTo").value}`; saveSet(); } }));
$("sCycle").onchange = () => { SET.cycle = $("sCycle").value; saveSet(); };
$("sLen").onchange = () => { SET.len = Math.max(1, +digits($("sLen").value) || 15); $("sLen").value = SET.len; saveSet(); };
$("sSup").oninput = () => { SET.sup = $("sSup").value.trim(); saveSet(); };
$("sSite").oninput = () => { SET.site = $("sSite").value.trim(); saveSet(); };

const b64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
async function exportAll() {
  const { pinHash, pin, faceId, bk, ...set } = SET, blobs = await all("blobs");      // رمز القفل لا يخرج مع النسخة
  const data = { app: "zarshift", v: 1, at: Date.now(), set, emps: await all("emps"), nights: await all("nights"), notes: await all("notes"),
    blobs: await Promise.all(blobs.map(async (b) => ({ id: b.id, d: await b64(b.blob) }))) };
  if (await giveFile(new File([JSON.stringify(data)], `zarshift-backup-${ymd(new Date())}.json`, { type: "application/json" }))) { SET.lastBackup = Date.now(); saveSet(); render(); }
}
$("sExport").onclick = exportAll;
$("sImport").onclick = () => { $("impFile").value = ""; $("impFile").click(); };
$("impFile").onchange = async (ev) => {
  const f = ev.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text()); if (d.app !== "zarshift" || !STORES.every((s) => Array.isArray(d[s]))) throw 0;
    const blobs = await Promise.all(d.blobs.map(async (b) => { if (!/^data:image\//.test(b.d)) throw 0; return { id: b.id, blob: await (await fetch(b.d)).blob() }; }));
    if (!await ask(L.importConfirm, L.import)) return;
    await applyData(d, blobs);
  } catch (e) { toast(L.importBad); }
};
async function applyData(d, blobs) {
    await store.replace({ emps: d.emps, nights: d.nights, notes: d.notes, blobs });
    const { pinHash, pin, faceId, bk, ...set } = d.set || {}; Object.assign(SET, set); if (!I18N[SET.lang]) SET.lang = "ar"; if (SET.link) { SET.link.seq = 0; delete SET.link.vap; delete SET.link.ep; } saveSet();   // تُجلب المستندات المباشرة من جديد
    urls = {}; night = null; applyTheme(); renderSet(); toast(L.importOk);
}

// ======================= القفل والتشغيل =======================
// رمز القفل محفوظ كبصمة SHA-256، لا كرقم صريح
const PIN_HASH = "e9d3050c7b2fa5fcabdf9fccdf6d6eb4af75a0c40d023e7ed76473cce5776950", PIN_LEN = 5;
const hashPin = async (v) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("zarshift:" + v)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const pinOk = async (v) => await hashPin(v) === (SET.pinHash || PIN_HASH);
let pinV = "";
// خمس محطات على قوس الليل بدل النقاط: يبلغ القمر محطة مع كل رقم
const ST = [.06, .28, .5, .72, .94], spot = (q) => { const x = 30 + 300 * q; return [isAr() ? 360 - x : x, 158 - 4 * 118 * q * (1 - q)]; };
$("scene").append(document.querySelector("#sky .depot").cloneNode(true));
function drawDots() {
  const n = pinV.length, [x, y] = n ? spot(ST[n - 1]) : [spot(ST[0])[0], 236];
  $("nightArc").querySelectorAll(".node").forEach((c, i) => c.classList.toggle("f", i < n));
  $("moon").style.transform = `translate(${x}px,${y}px)`; skyAt(n ? .2 + n * .16 : .1, $("scene"));
}
function lockUp() {
  locked = true; pinV = ""; document.body.classList.add("locked"); $("lockT").textContent = L.enterPin;
  const line = Array.from({ length: 41 }, (_, j) => spot(ST[0] + (ST[4] - ST[0]) * j / 40).map((v) => v.toFixed(1)).join(" ")).join("L");
  $("nightArc").innerHTML = `<path d="M${line}" fill="none" stroke="#fff6" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round"/>${ST.map((q) => { const [x, y] = spot(q); return `<circle class="node" cx="${x}" cy="${y}" r="6"/>`; }).join("")}<g id="moon"><circle r="30" fill="#ffd27a2e"/><circle r="17" fill="#ffe3ab"/><circle cx="-5" cy="-3" r="3.4" fill="#e2b45e"/><circle cx="5" cy="5" r="2.5" fill="#e2b45e"/></g>`;
  drawDots();
  $("keys").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-n="${n}">${n}</button>`).join("") + (SET.faceId ? `<button class="bare" data-n="f" aria-label="${L.faceUse}">${ic("face")}</button>` : "<span></span>") + `<button data-n="0">0</button><button class="bare" data-n="x" aria-label="${L.erase}">${ic("bksp")}</button>`;
  if (!$("lock").open) $("lock").showModal();            // آخر نافذة تُفتح تكون فوق الجميع
  $("lockT").focus({ preventScroll: true }); if (SET.faceId) setTimeout(faceOpen, 250);   // تُطلب البصمة تلقائيًا بلا ضغط
}
async function unlock() {
  if (!locked) return; locked = false; faceStop?.abort(); document.body.classList.remove("locked"); $("lock").close(); await render(); liveSync();
  if (faceOk && !SET.faceId && !SET.faceAsked) { SET.faceAsked = 1; saveSet(); toast(L.faceOffer, L.faceGo, faceSetup); }
}
async function key(n) {
  if (!locked) return; if (n === "f") return faceOpen(); if (pinV.length >= PIN_LEN) return;
  if (n === "x") { pinV = pinV.slice(0, -1); drawDots(); return; }
  pinV += n; $("lockT").textContent = L.enterPin; drawDots(); if (pinV.length < PIN_LEN) return;
  if (await pinOk(pinV)) { setTimeout(unlock, 380); return; }
  $("lockT").textContent = L.wrongPin; $("lock").classList.add("bad"); setTimeout(() => { pinV = ""; $("lock").classList.remove("bad"); drawDots(); }, 450);
}
// ----- بصمة الوجه أو الإصبع: اختيارية، والجهاز نفسه يتحقق منها. رمز القفل يبقى يعمل دائمًا
let faceOk = false, faceBusy = false, faceStop = null;
const rnd = (n) => crypto.getRandomValues(new Uint8Array(n)), toB = (b) => btoa(String.fromCharCode(...new Uint8Array(b))), fromB = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const faceReady = (async () => { try { faceOk = !!window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); } catch (e) {} })();
async function faceSetup() {
  try {
    const c = await navigator.credentials.create({ publicKey: { challenge: rnd(32), rp: { name: "ZAR Shift" }, user: { id: rnd(16), name: "ZAR Shift", displayName: "ZAR Shift" }, pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" }, timeout: 60000 } });
    SET.faceId = toB(c.rawId); saveSet(); toast(L.faceOn);
  } catch (e) { toast(L.faceErr); }
  if (curPage === "set") renderSet();
}
async function faceOpen() {
  if (faceBusy || !locked || !SET.faceId || document.hidden) return; faceBusy = true; faceStop = new AbortController();
  try {
    const c = await navigator.credentials.get({ signal: faceStop.signal, publicKey: { challenge: rnd(32), allowCredentials: [{ type: "public-key", id: fromB(SET.faceId), transports: ["internal"] }], userVerification: "required", timeout: 60000 } });
    // البتّ الثالث في بيانات الجهاز يعني أن البصمة تحققت فعلًا
    if (locked && c && toB(c.rawId) === SET.faceId && new Uint8Array(c.response.authenticatorData)[32] & 4) { pinV = "•".repeat(PIN_LEN); drawDots(); setTimeout(unlock, 380); }
  } catch (e) {} finally { faceBusy = false; }
}
$("scene").onclick = faceOpen;                          // إن منع النظام الطلب التلقائي، تكفي لمسة على السماء
$("faceSeg").onclick = (ev) => { const b = ev.target.closest("button"); if (!b) return; if (b.dataset.v === "off") { SET.faceId = ""; saveSet(); renderSet(); } else if (!SET.faceId) faceSetup(); };
$("keys").onclick = (ev) => { const b = ev.target.closest("[data-n]"); if (b) key(b.dataset.n); };
$("lock").addEventListener("keydown", (ev) => { const k = latin(ev.key); if (/^\d$/.test(k)) key(k); else if (k === "Backspace") key("x"); });
$("lock").addEventListener("cancel", (ev) => ev.preventDefault());
$("lock").addEventListener("close", () => { if (locked) $("lock").showModal(); });

$("sPin").onclick = () => {
  const M = $("m-pin"), f = (id, t) => `<label class="fld"><span>${t}</span><input id="${id}" type="password" inputmode="numeric" maxlength="5" autocomplete="off" dir="ltr"></label>`;
  M.innerHTML = `<div class="top"><h2>${L.changePin}</h2><button class="ib" data-x aria-label="${L.close}">${ic("x")}</button></div><form>${f("pn0", L.pinOld)}${f("pn1", L.pinNew)}${f("pn2", L.pinAgain)}<button class="btn">${L.changePin}</button></form>`;
  M.querySelector("[data-x]").onclick = () => M.close();
  M.querySelector("form").onsubmit = async (ev) => {
    ev.preventDefault(); const [o, a, b] = ["pn0", "pn1", "pn2"].map((i) => digits($(i).value)), bad = (i, t) => { toast(t); $(i).select(); };
    if (!await pinOk(o)) return bad("pn0", L.wrongPin); if (a.length !== PIN_LEN) return bad("pn1", L.pinShort); if (a !== b) return bad("pn2", L.pinDiff);
    SET.pinHash = await hashPin(a); saveSet(); M.close(); toast(L.pinDone);
  };
  openD(M);
};

const LOCK_AFTER = 5 * 60000;                           // يُطلب الرمز بعد غياب أكثر من 5 دقائق
let hiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  document.body.classList.toggle("veil", document.hidden);   // إخفاء المحتوى عن معاينة التطبيقات المفتوحة
  if (document.hidden) { hiddenAt = Date.now(); return; }
  const away = Date.now() - hiddenAt; if (away > LOCK_AFTER && !faceBusy) lockUp();
  if (curPage === "night" || curPage === "docs") { if (away > 3600000 && nDate !== shiftDate() && !$("m-night").open && !$("m-nb").open) nDate = shiftDate(); render(); }
  liveSync();
});

async function boot() {
  applyTheme(); applyLang(); lockUp(); if (!SET.firstUse) { SET.firstUse = Date.now(); saveSet(); }
  await store.open(); await faceReady; if (!locked) render();   // لا تُقرأ البيانات قبل إدخال الرمز
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").then(pushCheck).catch(() => {});
}
addEventListener("load", boot);
