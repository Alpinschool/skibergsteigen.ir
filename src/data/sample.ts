/** All entries are replaceable sample content — never present as final. */
export const sampleCourses = [
  {
    id: "course-ski-basics",
    sample: true,
    titles: {
      fa: "مبانی اسکی‌تورینگ (نمونه)",
      en: "Ski touring basics (sample)",
      ar: "أساسيات جولات التزلج (نموذج)",
      fr: "Bases de la randonnée à ski (exemple)",
      de: "Grundlagen Skitouren (Beispiel)",
    },
    levels: {
      fa: "مقدماتی — نمونه · قیمت اعلام‌نشده",
      en: "Beginner — sample · price TBD",
      ar: "مبتدئ — نموذج · السعر لاحقًا",
      fr: "Débutant — exemple · prix à préciser",
      de: "Anfänger — Beispiel · Preis offen",
    },
  },
  {
    id: "course-skimo-ascent",
    sample: true,
    titles: {
      fa: "کوهنوردی با اسکی: صعود و فرود ایمن (نمونه)",
      en: "Ski mountaineering: safe ascent & descent (sample)",
      ar: "تسلق بالتزلج: صعود ونزول آمن (نموذج)",
      fr: "Ski-alpinisme : montée et descente sûres (exemple)",
      de: "Skibergsteigen: sicherer Auf- und Abstieg (Beispiel)",
    },
    levels: {
      fa: "متوسط — نمونه · تاریخ اعلام‌نشده",
      en: "Intermediate — sample · date TBD",
      ar: "متوسط — نموذج · التاريخ لاحقًا",
      fr: "Intermédiaire — exemple · date à préciser",
      de: "Fortgeschritten — Beispiel · Termin offen",
    },
  },
  {
    id: "course-mountain-ski",
    sample: true,
    titles: {
      fa: "اسکی کوهستان و خواندن برف (نمونه)",
      en: "Mountain skiing and reading snow (sample)",
      ar: "التزلج الجبلي وقراءة الثلج (نموذج)",
      fr: "Ski de montagne et lecture de la neige (exemple)",
      de: "Skifahren im Gebirge und Schneelesen (Beispiel)",
    },
    levels: {
      fa: "مقدماتی تا متوسط — نمونه",
      en: "Beginner to intermediate — sample",
      ar: "مبتدئ إلى متوسط — نموذج",
      fr: "Débutant à intermédiaire — exemple",
      de: "Anfänger bis Fortgeschritten — Beispiel",
    },
  },
] as const;

export const samplePrograms = [
  {
    id: "prog-alborz-ski",
    sample: true,
    kind: "tour",
    titles: {
      fa: "تور آموزشی اسکی‌برگ‌اشتایگن در البرز (نمونه)",
      en: "Skibergsteigen training tour in the Alborz (sample)",
      ar: "جولة تدريبية سكيبيرغشتايغن في البرز (نموذج)",
      fr: "Randonnée formative Skibergsteigen dans l’Elbourz (exemple)",
      de: "Skibergsteigen-Ausbildungstour im Elburs (Beispiel)",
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
    id: "prog-intl-ski",
    sample: true,
    kind: "tour",
    titles: {
      fa: "برنامه تور بین‌المللی نمونه اسکی‌برگ‌اشتایگن",
      en: "Sample international Skibergsteigen tour program",
      ar: "برنامج جولة دولية نموذجية لسكيبيرغشتايغن",
      fr: "Programme de randonnée internationale Skibergsteigen (exemple)",
      de: "Internationales Skibergsteigen-Tourenprogramm (Beispiel)",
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
    id: "evt-safety-evening",
    sample: true,
    titles: {
      fa: "نشست آگاهی ایمنی زمستانی (نمونه)",
      en: "Winter safety-awareness evening (sample)",
      ar: "أمسية توعية سلامة شتوية (نموذج)",
      fr: "Soirée de sensibilisation sécurité hivernale (exemple)",
      de: "Abend zu Winter-Sicherheitsbewusstsein (Beispiel)",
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
      fa: "گزارش نمونه: تور یک‌روزه آموزشی",
      en: "Sample report: one-day training tour",
      ar: "تقرير نموذجي: جولة تدريبية ليوم واحد",
      fr: "Compte rendu exemple : randonnée formative d’une journée",
      de: "Beispielbericht: eintägige Ausbildungstour",
    },
    summaries: {
      fa: "خلاصه نمونه — جزئیات واقعی و شرایط برف پس از اجرای برنامه منتشر می‌شود؛ اینجا شرایط اعلام نمی‌شود.",
      en: "Sample summary — real details and snow conditions publish after a completed program; none are stated here.",
      ar: "ملخص نموذجي — التفاصيل وظروف الثلج بعد إتمام البرنامج؛ لا تُذكر هنا.",
      fr: "Résumé exemple — détails et conditions de neige après une course réalisée ; rien n’est affirmé ici.",
      de: "Beispielzusammenfassung — echte Details und Schneeverhältnisse nach Abschluss; hier keine Angaben.",
    },
  },
] as const;

export const sampleNews = [
  {
    id: "news-1",
    sample: true,
    titles: {
      fa: "خبر نمونه: بازطراحی سایت بخش اسکی‌برگ‌اشتایگن",
      en: "Sample news: Skibergsteigen section site rebuild",
      ar: "خبر نموذجي: إعادة بناء موقع قسم Skibergsteigen",
      fr: "Actu exemple : refonte du site de la section Skibergsteigen",
      de: "Beispiel-News: Neubau der Skibergsteigen-Fachbereichsseite",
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
      fa: "مربی نمونه اسکی‌تورینگ",
      en: "Sample ski-touring instructor",
      ar: "مدرب جولات تزلج نموذجي",
      fr: "Encadrant randonnée à ski (exemple)",
      de: "Beispiel-Skitouren-Ausbilder",
    },
    roles: {
      fa: "آموزش اسکی‌برگ‌اشتایگن — شرح نمونه",
      en: "Skibergsteigen training — sample blurb",
      ar: "تدريب سكيبيرغشتايغن — وصف نموذجي",
      fr: "Formation Skibergsteigen — texte exemple",
      de: "Skibergsteigen-Ausbildung — Beispieltext",
    },
  },
] as const;
