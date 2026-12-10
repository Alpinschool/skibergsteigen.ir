/** All entries are replaceable sample content — never present as final. */
export const sampleCourses = [
  {
    id: "course-mountaineering-with-skis",
    sample: true,
    titles: {
      fa: "کوهنوردی با اسکی (نمونه)",
      en: "Mountaineering with skis (sample)",
      ar: "تسلق الجبال بالتزلج (نموذج)",
      fr: "Ski-alpinisme (exemple)",
      de: "Bergsteigen mit Ski (Beispiel)",
    },
    levels: {
      fa: "سطح نمونه — قیمت اعلام‌نشده",
      en: "Sample level — price TBD",
      ar: "مستوى نموذجي — السعر لاحقًا",
      fr: "Niveau exemple — prix à préciser",
      de: "Beispielniveau — Preis offen",
    },
  },
  {
    id: "course-skiing",
    sample: true,
    titles: {
      fa: "اسکی (نمونه)",
      en: "Skiing (sample)",
      ar: "التزلج (نموذج)",
      fr: "Ski (exemple)",
      de: "Skifahren (Beispiel)",
    },
    levels: {
      fa: "سطح نمونه — تاریخ اعلام‌نشده",
      en: "Sample level — date TBD",
      ar: "مستوى نموذجي — التاريخ لاحقًا",
      fr: "Niveau exemple — date à préciser",
      de: "Beispielniveau — Termin offen",
    },
  },
] as const;

export const samplePrograms = [
  {
    id: "prog-unit-domestic",
    sample: true,
    kind: "tour",
    titles: {
      fa: "برنامه نمونهٔ داخلی واحد کوهنوردی با اسکی",
      en: "Sample domestic program — ski mountaineering unit",
      ar: "برنامج محلي نموذجي — وحدة تسلق الجبال بالتزلج",
      fr: "Programme intérieur exemple — unité de ski-alpinisme",
      de: "Beispiel-Inlandsprogramm — Skibergsteigen-Einheit",
    },
    dates: {
      fa: "تاریخ نمونه — اعلام نشده · ظرفیت نمونه",
      en: "Sample date — not confirmed · sample capacity",
      ar: "تاريخ نموذجي — غير مؤكد · سعة نموذجية",
      fr: "Date exemple — non confirmée · capacité exemple",
      de: "Beispieldatum — nicht bestätigt · Beispielkapazität",
    },
  },
  {
    id: "prog-unit-intl",
    sample: true,
    kind: "tour",
    titles: {
      fa: "برنامه نمونهٔ بین‌المللی واحد کوهنوردی با اسکی",
      en: "Sample international program — ski mountaineering unit",
      ar: "برنامج دولي نموذجي — وحدة تسلق الجبال بالتزلج",
      fr: "Programme international exemple — unité de ski-alpinisme",
      de: "Beispiel-Internationalprogramm — Skibergsteigen-Einheit",
    },
    dates: {
      fa: "فصل نمونه — اعلام نشده · قیمت نمونه",
      en: "Sample season — not confirmed · sample price",
      ar: "موسم نموذجي — غير مؤكد · سعر نموذجي",
      fr: "Saison exemple — non confirmée · prix exemple",
      de: "Beispielsaison — nicht bestätigt · Beispielpreis",
    },
  },
] as const;

export const sampleEvents = [
  {
    id: "evt-unit-evening",
    sample: true,
    titles: {
      fa: "رویداد نمونهٔ واحد",
      en: "Sample unit event",
      ar: "فعالية وحدة نموذجية",
      fr: "Événement exemple de l’unité",
      de: "Beispiel-Event der Einheit",
    },
    dates: {
      fa: "زمان نمونه — اعلام نشده",
      en: "Sample time — not confirmed",
      ar: "وقت نموذجي — غير مؤكد",
      fr: "Horaire exemple — non confirmé",
      de: "Beispielzeit — nicht bestätigt",
    },
  },
] as const;

export const sampleReports = [
  {
    id: "rep-1",
    sample: true,
    titles: {
      fa: "گزارش نمونه: برنامه تکمیل‌شده",
      en: "Sample report: completed program",
      ar: "تقرير نموذجي: برنامج مكتمل",
      fr: "Compte rendu exemple : programme terminé",
      de: "Beispielbericht: abgeschlossenes Programm",
    },
    summaries: {
      fa: "خلاصه نمونه — جزئیات واقعی پس از اجرای برنامه منتشر می‌شود؛ اینجا اعلام نمی‌شود.",
      en: "Sample summary — real details publish after a completed program; none are stated here.",
      ar: "ملخص نموذجي — التفاصيل بعد إتمام البرنامج؛ لا تُذكر هنا.",
      fr: "Résumé exemple — détails après une course réalisée ; rien n’est affirmé ici.",
      de: "Beispielzusammenfassung — echte Details nach Abschluss; hier keine Angaben.",
    },
  },
] as const;

export const sampleNews = [
  {
    id: "news-1",
    sample: true,
    titles: {
      fa: "خبر نمونه: بازطراحی سایت واحد کوهنوردی با اسکی",
      en: "Sample news: ski mountaineering unit site rebuild",
      ar: "خبر نموذجي: إعادة بناء موقع وحدة تسلق الجبال بالتزلج",
      fr: "Actu exemple : refonte du site de l’unité de ski-alpinisme",
      de: "Beispiel-News: Neubau der Skibergsteigen-Einheit-Website",
    },
    dates: {
      fa: "تاریخ نمونه",
      en: "Sample date",
      ar: "تاريخ نموذجي",
      fr: "Date exemple",
      de: "Beispieldatum",
    },
  },
] as const;

export const sampleInstructors = [
  {
    id: "inst-1",
    sample: true,
    names: {
      fa: "مربی نمونه",
      en: "Sample instructor",
      ar: "مدرب نموذجي",
      fr: "Encadrant (exemple)",
      de: "Beispiel-Ausbilder",
    },
    roles: {
      fa: "آموزش واحد — شرح نمونه",
      en: "Unit training — sample blurb",
      ar: "تدريب الوحدة — وصف نموذجي",
      fr: "Formation de l’unité — texte exemple",
      de: "Ausbildung der Einheit — Beispieltext",
    },
  },
] as const;
