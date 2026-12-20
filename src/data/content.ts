import { CONTACT_PHONE_DISPLAY } from './assets';
import type { Lang, LocaleBundle } from '../types';

export const CONTENT: Record<Lang, LocaleBundle> = {
  he: {
    dir: 'rtl',
    brand: 'בר כהן',
    brandFull: 'בר כהן | פסיכותרפיה אינטגרטיבית במודיעין',
    topBar: `קליניקה במודיעין · טיפול בעברית ובאנגלית · ${CONTACT_PHONE_DISPLAY}`,
    skip: 'דלג לתוכן',
    menu: 'תפריט',
    close: 'סגירה',
    cta: 'לשיחת היכרות',
    langSwitch: 'English',
    installLabel: 'התקנת האפליקציה',
    installIOSLabel: 'הוספה למסך הבית',
    iosGuideTitle: 'התקנה באייפון או אייפד',
    iosGuideStep1: '1. לחצו על כפתור השיתוף (Share) בסרגל Safari.',
    iosGuideStep2: '2. גללו ובחרו ב״הוספה למסך הבית״ (Add to Home Screen).',
    offlineLabel: 'מצב לא מקוון — התוכן השמור זמין לעיון',
    backToTop: 'חזרה למעלה',
    nav: [
      { route: 'home', label: 'בית' },
      { route: 'about', label: 'אודות' },
      { route: 'approach', label: 'הגישה' },
      { route: 'services', label: 'תחומי טיפול (עץ החיים)' },
      { route: 'topics', label: 'כל תחומי הטיפול' },
    ],
    mobileTabs: [
      { route: 'home', label: 'בית' },
      { route: 'services', label: 'עץ החיים' },
      { route: 'topics', label: 'תחומים' },
      { route: 'contact', label: 'קשר' },
    ],
    footer: {
      desc: 'פסיכותרפיה אינטגרטיבית למבוגרים במודיעין. טיפול בעברית ובאנגלית.',
      navTitle: 'ניווט',
      topicsTitle: 'תחומי טיפול',
      privacy: 'מדיניות פרטיות',
      accessibility: 'הצהרת נגישות',
    },
    waQuery: '',
    home: {
      title: 'בר כהן | פסיכותרפיה אינטגרטיבית במודיעין',
      eyebrow: 'פסיכותרפיה אינטגרטיבית · מודיעין',
      h1: 'אפשר להגיע בדיוק כפי שאת.ה',
      lead: 'אני בר כהן, פסיכותרפיסטית. אני מלווה מבוגרים בתהליכים המשלבים גוף, נפש וקשר — בקצב שמתאים לך, מתוך סקרנות, נוכחות וללא שיפוטיות.',
      ctaPrimary: 'לשיחת היכרות',
      ctaSecondary: 'להכיר את הגישה',
      sub: 'קליניקה במודיעין · עברית ואנגלית · טיפול למבוגרים',
      introEyebrow: 'נעים להכיר',
      introH2: 'אני בר כהן',
      introP:
        'פסיכותרפיסטית המלווה מבוגרים בתהליכים של חיבור בין גוף, נפש וקשר. ההכשרה שלי בפסיכולוגיה אינטגרטיבית והלימודים בגשטלט ובהאקומי מעצבים גישה שמבקשת לפגוש את האדם השלם.',
      introBtn: 'עוד עליי',
      introImgAlt: 'פינת קריאה שקטה בקליניקה המשקיפה לגינת זיתים',
      treatH2: 'תחומי הטיפול',
      treatP:
        'אני מלווה מבוגרים במגוון מצבים רגשיים ונפשיים, בהתאמה אישית לצרכים של כל אדם ואדם.',
      treatAll: 'לכל תחומי הטיפול',
      approachEyebrow: 'הדרך הטיפולית',
      approachH2: 'הגישה הטיפולית שלי',
      approachP1:
        'הגישה הטיפולית שלי משלבת בין גישות אינטגרטיביות, גשטלט וטיפול גופני (הוקומי), מתוך אמונה שהגוף והנפש קשורים זה בזה ומשפיעים זה על זה.',
      approachP2:
        'בטיפול אני שמה דגש על יצירת קשר טיפולי מכיל ובטוח, שמאפשר לך לחקור רגשות, דפוסי מחשבה וחוויות גופניות בקצב שלך, ולמצוא דרכים חדשות להתמודדות עם אתגרי החיים.',
      approachBtn: 'לקריאה על הגישה',
      contactH2: 'יצירת קשר',
      contactP:
        'מוזמנים.ות ליצור קשר לשיחת היכרות טלפונית קצרה ללא עלות, או לשלוח הודעה ונחזור אליכם בהקדם.',
      principles: [
        {
          num: '01',
          label: 'גוף ונפש כמכלול',
          text: 'הקשבה לתחושות הגוף, לנשימה ולרגש כחלק בלתי נפרד משיחה טיפולית מעמיקה.',
        },
        {
          num: '02',
          label: 'קצב מותאם אישית',
          text: 'בניית מרחב בטוח ומכבד שאינו מאיץ — כל צעד נעשה מתוך בחירה משותפת.',
        },
        {
          num: '03',
          label: 'עברית ואנגלית',
          text: 'מפגשים פרונטליים בקליניקה שקטה במודיעין או מפגשי וידאו מקוונים.',
        },
      ],
    },
    about: {
      title: 'אודות בר כהן | פסיכותרפיה אינטגרטיבית במודיעין',
      crumb: 'אודות בר כהן',
      caption: 'בר כהן — פסיכותרפיסטית אינטגרטיבית במודיעין',
      h2: 'אודותיי',
      p1: 'שמי בר כהן, פסיכותרפיסטית אינטגרטיבית המטפלת במבוגרים בקליניקה במודיעין. אני מאמינה שטיפול הוא מסע משותף של מטפלת ומטופל, שמאפשר צמיחה, ריפוי וחיבור מחדש לעצמנו.',
      p2: 'הטיפול שלי משלב גישות אינטגרטיביות, גשטלט וטיפול גופני (הוקומי), מתוך אמונה שהגוף והנפש קשורים זה בזה ומשפיעים זה על זה. אני מציעה טיפול בעברית ובאנגלית, במפגשים פרונטליים במודיעין או באופן מקוון.',
      credH3: 'השכלה והכשרה',
      creds: [
        'תואר שני (M.A.) בפסיכותרפיה אינטגרטיבית, המכון ללימודים אינטגרטיביים בקליפורניה (CIIS)',
        'הכשרה מעשית בגישת הגשטלט',
        'הכשרה מתקדמת בגישת ההוקומי (טיפול גופני-נפשי)',
        'לימודי שיטת AEDP',
      ],
      cta: 'לתיאום שיחת היכרות',
      guideH2: 'מה מנחה אותי בעבודה הטיפולית',
      guides: [
        'מרחב בטוח, מכבד ולא שיפוטי',
        'התייחסות לגוף ולנפש כמכלול אחד',
        'טיפול מותאם אישית לקצב ולצרכים שלך',
        'ליווי רגשי בתקופות משבר ומעבר',
      ],
    },
    topicsDir: {
      title: 'תחומי טיפול | בר כהן פסיכותרפיה אינטגרטיבית',
      eyebrow: 'תחומי טיפול',
      h1: 'תחומי הטיפול בקליניקה',
      lead: 'אני מלווה מבוגרים במגוון מצבים רגשיים ונפשיים, בקליניקה במודיעין או באופן מקוון.',
      readMore: 'לקריאה נוספת',
      callout:
        'הטיפול מתאים למבוגרים המתמודדים עם אתגרים רגשיים, משברי חיים ושינויים משמעותיים. המפגשים מתקיימים בקליניקה במודיעין או אונליין, בעברית ובאנגלית.',
      treeLink: 'עץ החיים — מפה אינטראקטיבית של התחומים',
      approachLink: 'לקריאה על הגישה הטיפולית',
    },
    cards: [
      {
        route: 'anxiety',
        num: '01',
        group: 'חרדה ולחץ',
        title: 'חרדה, פאניקה ולחץ נפשי',
        desc: 'התקפי חרדה, דאגנות יתר, שחיקה בעבודה, קשיי שינה ורגישות יתר.',
      },
      {
        route: 'trauma',
        num: '02',
        group: 'טראומה וגוף',
        title: 'טראומה, PTSD וכאב כרוני',
        desc: 'טראומה מורכבת, חרדה על רקע המלחמה, ליווי משרתי מילואים והגוף והנפש.',
      },
      {
        route: 'depression',
        num: '03',
        group: 'דיכאון, אבל ואובדן',
        title: 'דיכאון ואבל',
        desc: 'מצב רוח ירוד, בדידות, הריון לידה ואחרי לידה, וליווי מתמודדי נפש ובני משפחתם.',
      },
      {
        route: 'relationships',
        num: '04',
        group: 'זוגיות ומשפחה',
        title: 'זוגיות ומערכות יחסים',
        desc: 'קשיים בזוגיות, דפוסי התקשרות, הורים ומשפחת המוצא, בגידה, פרידה וגירושין.',
      },
      {
        route: 'transitions',
        num: '05',
        group: 'משברי חיים ומעברים',
        title: 'משברים ומעברי שלב',
        desc: 'משבר אמצע החיים, שינוי קריירה, אובדן עבודה, צעירים וסטודנטים, טיפול בהורה מזדקן.',
      },
      {
        route: 'approach',
        num: '06',
        group: 'הגישה הטיפולית',
        title: 'טיפול רגשי למבוגרים',
        desc: 'פסיכותרפיה אינטגרטיבית, גשטלט, הוקומי, AEDP, מיינדפולנס וטיפול אונליין.',
      },
    ],
    pages: {
      anxiety: {
        title: 'טיפול בחרדה במודיעין | בר כהן פסיכותרפיה',
        crumb: 'טיפול בחרדה ולחץ',
        eyebrow: 'חרדה ולחץ',
        h1: 'טיפול בחרדה, פאניקה ולחץ נפשי במודיעין',
        lead: 'טיפול רגשי מותאם אישית למבוגרים הסובלים מחרדה, דאגנות יתר, שחיקה וקשיי שינה.',
        intro:
          'חרדה היא תחושה טבעית של הגוף לנוכח איום או סכנה, אך כאשר היא הופכת לקבועה, עוצמתית או מלווה במחשבות טורדות — היא עלולה לפגוע משמעותית באיכות החיים. אני מציעה טיפול רגשי למבוגרים המתמודדים עם חרדה מסוגים שונים, בקליניקה במודיעין או במפגשים אונליין.',
        listTitle: 'איזה קשיים אני מטפלת?',
        items: [
          'התקפי חרדה ופאניקה',
          'דאגנות יתר ומחשבות טורדניות',
          'לחץ נפשי כרוני',
          'שחיקה בעבודה (ברנאאוט)',
          'קשיי שינה על רקע חרדה ולחץ',
          'רגישות יתר והצפה רגשית',
          'חרדה על רקע המלחמה ומצבי חירום',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'בטיפול ניצור מרחב בטוח ומכבד שבו תוכל.י לבדוק את מקורות החרדה, להבין את הדפוסים שמזינים אותה, ולפתח כלים מעשיים להרגעה ולוויסות רגשי. הטיפול משלב גישות אינטגרטיביות, גשטלט וטיפול גופני (הוקומי), מתוך התייחסות לגוף ולנפש כמכלול אחד.',
      },
      trauma: {
        title: 'טיפול בטראומה במודיעין | בר כהן פסיכותרפיה',
        crumb: 'טיפול בטראומה וגוף',
        eyebrow: 'טראומה וגוף',
        h1: 'טיפול בטראומה, פוסט טראומה וכאב כרוני במודיעין',
        lead: 'טיפול רגשי מכבד ועדין לחוויות טראומטיות, טראומה מורכבת וליווי משרתי מילואים.',
        intro:
          'חוויות טראומטיות מהעבר עלולות להמשיך ולהשפיע על ההווה — בזיכרונות חודרים, בעוררות יתר, בהימנעות או בתחושת ניתוק מהגוף ומעצמי. אני מלווה מבוגרים בתהליך ריפוי עדין ומכבד, בקליניקה במודיעין או במפגשים אונליין.',
        listTitle: 'איזה קשיים אני מטפלת?',
        items: [
          'טראומה מורכבת ופוסט טראומה (CPTSD, PTSD)',
          'חרדה על רקע המלחמה ומצבי חירום',
          'כאב כרוני, גוף ונפש',
          'ליווי משרתי מילואים ובני משפחתם',
          'חוויות של פגיעה ופגיעה מינית',
          'אובדן ואבל טראומטי',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'הגישה משלבת פסיכותרפיה גופנית (הוקומי), גשטלט וגישות אינטגרטיביות, מתוך הבנה שהטראומה מאוחסנת לא רק במחשבות אלא גם בגוף. הטיפול מתקדם בקצב שלך, ביצירת מרחב בטוח קודם כל, ומאפשר עיבוד הדרגתי של החוויה הטראומטית וחזרה לתחושת שליטה וחיות.',
      },
      depression: {
        title: 'טיפול בדיכאון במודיעין | בר כהן פסיכותרפיה',
        crumb: 'טיפול בדיכאון, אבל ואובדן',
        eyebrow: 'דיכאון, אבל ואובדן',
        h1: 'טיפול בדיכאון, בדידות, אבל ואובדן במודיעין',
        lead: 'טיפול רגשי למתמודדים עם דיכאון, מצב רוח ירוד, אובדן ומשברי חיים.',
        intro:
          'דיכאון אינו רק עצבות חולפת — הוא יכול לבוא לידי ביטוי בתחושת ריקנות מתמשכת, אובדן עניין בדברים שעשו טוב בעבר, ירידה באנרגיה ובמוטיבציה, וקושי בתפקוד היומיומי. אני מלווה מבוגרים בתהליך של חזרה לחיוניות ולמשמעות, בקליניקה במודיעין או במפגשים אונליין.',
        listTitle: 'איזה קשיים אני מטפלת?',
        items: [
          'דיכאון ומצב רוח ירוד',
          'בדידות ובידוד רגשי',
          'אבל ואובדן של אדם קרוב',
          'הריון, לידה ואחרי לידה (כולל דיכאון לאחר לידה)',
          'ליווי מתמודדי נפש ובני משפחתם',
          'ריקנות וחוסר משמעות בחיים',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'בטיפול ניצור קשר מכיל ובטוח שיאפשר לך לבטא רגשות קשים מבלי להישפט, להבין את מקורות המצוקה ולמצוא דרכים לחזור לתחושת חיות, חיבור ואנרגיה. הגישה משלבת פסיכותרפיה אינטגרטיבית, גשטלט והוקומי, עם התייחסות לגוף ולנפש כמכלול.',
      },
      relationships: {
        title: 'טיפול זוגי ומשפחתי במודיעין | בר כהן פסיכותרפיה',
        crumb: 'טיפול בזוגיות ומערכות יחסים',
        eyebrow: 'זוגיות, משפחה ומערכות יחסים',
        h1: 'טיפול בזוגיות ומערכות יחסים במודיעין',
        lead: 'טיפול רגשי בקשיים בזוגיות, דפוסי התקשרות, גבולות, בגידה ומשברי גירושין.',
        intro:
          'מערכות יחסים קרובות הן מקור לעוצמה ולשמחה, אך גם לאתגרים משמעותיים. קשיים בתקשורת, חזרה על דפוסים ישנים, משברי אמון או קושי בהצבת גבולות — כל אלה יכולים ליצור מצוקה רגשית עמוקה. אני מלווה מבוגרים בתהליך של הבנה, חיבור מחדש ושינוי דפוסים, בקליניקה במודיעין או במפגשים אונליין.',
        listTitle: 'איזה קשיים אני מטפלת?',
        items: [
          'קשיים בזוגיות ובתקשורת זוגית',
          'דפוסי התקשרות חוזרים ממערכות יחסים קודמות',
          'הורים ומשפחת המוצא',
          'גבולות וריצוי (ריצוי יתר על חשבון עצמך)',
          'בגידה ומשבר אמון',
          'פרידה וגירושין',
          'קשיים במערכות יחסים בין-אישיות בכלל',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'בטיפול נזהה את הדפוסים החוזרים במערכות היחסים שלך, נבין את מקורותיהם ונפתח דרכים חדשות לתקשורת, לאינטימיות ולשימת גבולות בריאים. הטיפול משלב גישות אינטגרטיביות, גשטלט והוקומי, עם התייחסות לגוף ולנפש כמכלול אחד.',
      },
      transitions: {
        title: 'משברי חיים ומעברים במודיעין | בר כהן פסיכותרפיה',
        crumb: 'משברי חיים ומעברים',
        eyebrow: 'תקופות ומעברים בחיים',
        h1: 'ליווי רגשי במשברי חיים ומעברים במודיעין',
        lead: 'טיפול רגשי בהורות, משבר אמצע חיים, שינוי קריירה, צעירים וסטודנטים וטיפול בהורה מזדקן.',
        intro:
          'החיים מלאים בשינויים — חלקם צפויים וחלקם מאתגרים. מעבר דירה, לידה, גירושין, אובדן עבודה, משבר אמצע החיים או טיפול בהורה מזדקן — כל מעבר כזה עלול לעורר חרדה, בלבול ותחושת אובדן. אני מלווה מבוגרים בתקופות של שינוי ומשבר, בקליניקה במודיעין או במפגשים אונליין.',
        listTitle: 'איזה קשיים אני מטפלת?',
        items: [
          'משברים ומעברי חיים שונים',
          'הורות: עומס, אשמה וזהות הורית',
          'משבר אמצע החיים',
          'שינוי קריירה ואובדן עבודה',
          'צעירים וסטודנטים בתקופת מעבר',
          'טיפול בהורה מזדקן',
          'פרידה וגירושין',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'בטיפול ניצור מרחב לעיבוד הרגשות שעולים בתקופת המעבר, נזהה את המשאבים הפנימיים שלך ונבנה יחד כלים להתמודדות עם השינויים. הטיפול משלב גישות אינטגרטיביות, גשטלט והוקומי, עם התייחסות לגוף ולנפש כמכלול אחד.',
      },
      approach: {
        title: 'טיפול רגשי למבוגרים במודיעין | בר כהן פסיכותרפיה',
        crumb: 'טיפול רגשי למבוגרים',
        eyebrow: 'הגישה הטיפולית',
        h1: 'טיפול רגשי למבוגרים במודיעין — הגישה הטיפולית שלי',
        lead: 'פסיכותרפיה אינטגרטיבית, גשטלט, הוקומי, AEDP, מיינדפולנס וטיפול אונליין.',
        intro:
          'הגישה הטיפולית שלי משלבת בין גישות אינטגרטיביות, גשטלט וטיפול גופני (הוקומי), מתוך אמונה שהגוף והנפש קשורים זה בזה ומשפיעים זה על זה. אני מאמינה שטיפול הוא מסע משותף של מטפל ומטופל, שמאפשר צמיחה, ריפוי וחיבור מחדש לעצמנו.',
        listTitle: 'איזה כלים אני משלבת בטיפול?',
        items: [
          'פסיכותרפיה אינטגרטיבית — שילוב גישות מותאם אישית לצרכים שלך',
          'פסיכותרפיה גופנית והוקומי — התייחסות לחוויה הגופנית בריפוי הרגשי',
          'טיפול בשיטת הגשטלט — מודעות לרגע ההווה ולקשר בין אדם לסביבתו',
          'טיפול בשיטת AEDP — עיבוד רגשי מעמיק דרך קשר טיפולי בטוח',
          'מיינדפולנס בטיפול — קשיבות וקשר לגוף ברגע ההווה',
          'טיפול אונליין — מפגשים מרחוק לנוחותך ולגמישות מירבית',
        ],
        howTitle: 'איך הטיפול עובד?',
        howText:
          'בטיפול אני שמה דגש על יצירת קשר טיפולי מכיל ובטוח, שמאפשר לך לחקור רגשות, דפוסי מחשבה וחוויות גופניות בקצב שלך, ולמצוא דרכים חדשות להתמודדות עם אתגרי החיים.',
      },
    },
    sharedTopic: {
      homeCrumb: 'דף הבית',
      topicsCrumb: 'תחומי טיפול',
      callout:
        'המידע בעמוד זה כללי ואינו מהווה אבחון, ייעוץ רפואי או תחליף לטיפול מותאם אישית. במקרה של מצוקה חריפה או סכנה מיידית, יש לפנות לשירותי חירום או לגורם רפואי מתאים.',
      beginH2: 'איך מתחילים?',
      beginP:
        'אפשר להתחיל בשיחת היכרות טלפונית קצרה וללא תשלום, לשאול שאלות ולבדוק אם יש התאמה. הטיפול מיועד למבוגרים ומתקיים בקליניקה במודיעין או אונליין, בעברית ובאנגלית.',
      beginBtn: 'לתיאום שיחת היכרות',
      linkTree: 'למפה האינטראקטיבית של תחומי הטיפול',
      linkApproach: 'לקריאה על הגישה הטיפולית',
    },
    tree: {
      title: 'תחומי טיפול — עץ החיים | בר כהן פסיכותרפיה',
      crumb: 'עץ החיים',
      eyebrow: 'תחומי הטיפול',
      h1: 'עץ החיים — מפה אינטראקטיבית של הגישה הטיפולית',
      lead: 'כל ענף בעץ מייצג תחום טיפולי אחר. בחרו בעלה כדי לראות את הפירוט המלא, הדגשים בטיפול והדרך המומלצת להתחלה.',
      key: 'בחרו בעלה כדי לפתוח את פירוט התחום',
      rootTitle: 'עץ החיים',
      rootSub: 'מפת התחומים הטיפוליים בקליניקה',
      kicker: 'נושא נבחר · מבט מקרוב',
      defaultTitle: 'בחרו בעלה למעלה',
      defaultIntro: 'כאן יופיעו דרכי עבודה אפשריות בהתאמה לנושא שנבחר.',
      col1Title: 'אפשרויות לעבודה טיפולית',
      col2Title: 'איך זה יכול להיראות בתהליך?',
      col2Text:
        'במפגשים אפשר להתחיל בהבנת הסיפור האישי והצרכים בהווה, לזהות מה כבר עוזר ומה מכביד, ובהמשך לבחור יחד מוקדי עבודה ותרגולים שמתאימים לקצב שלך.',
      fullLink: 'לעמוד המלא בנושא',
      methodNote:
        'האפשרויות הן כיווני עבודה כלליים, ולא הבטחה שכל שיטה תתאים לכל אדם. הבחירה נעשית יחד, לאחר היכרות והערכה.',
      startH2: 'לא חייבים לדעת מאיפה להתחיל',
      startP: 'אפשר להביא לשיחה את מה שמעסיק אותך כרגע, ולברר יחד מה עשוי לתמוך בך.',
      startBtn: 'לשיחת היכרות',
      filterAll: 'כל התחומים',
      searchPlaceholder: 'חיפוש נושא (למשל: שינה, שחיקה, זוגיות)...',
      noResults: 'לא נמצאו נושאים התואמים את החיפוש.',
      branches: [
        {
          num: '01',
          color: '#586b54',
          title: 'חרדה ולחץ',
          desc: 'התקפי חרדה, דאגנות יתר, לחץ כרוני ושחיקה.',
          route: 'anxiety',
          leaves: [
            {
              label: 'חרדה',
              details: [
                'זיהוי מעגל החרדה והטריגרים',
                'ויסות מערכת העצבים וקרקוע',
                'עבודה עם מחשבות ודפוסי הימנעות',
                'התקרבות הדרגתית למצבים מעוררי פחד',
                'חיזוק תחושת ביטחון ומשאבים',
              ],
            },
            {
              label: 'התקפי חרדה ופאניקה',
              details: [
                'הבנת תחושות הגוף והפחד מהן',
                'נשימה וקרקוע לוויסות',
                'זיהוי פרשנויות קטסטרופליות',
                'פיתוח תגובה מיטיבה לתחילת התקף',
                'בירור גורמי לחץ מתמשכים',
              ],
            },
            {
              label: 'לחץ נפשי',
              details: [
                'מיפוי מקורות העומס',
                'זיהוי גבולות וצרכים',
                'כלים לוויסות ולנוכחות',
                'שינוי דפוסי חשיבה ותפקוד',
                'בניית שגרה תומכת ומרחב להתאוששות',
              ],
            },
            {
              label: 'שחיקה בעבודה',
              details: [
                'בירור עומס וערכים',
                'עבודה עם פרפקציוניזם וריצוי',
                'חיזוק גבולות',
                'עיבוד רגשי של אכזבה או חוסר משמעות',
                'תכנון צעדים קטנים לשינוי בר-קיימא',
              ],
            },
            {
              label: 'קשיי שינה ולחץ',
              details: [
                'בחינת הקשר בין מתח, מחשבות ושינה',
                'תרגולי הרגעה ומיינדפולנס',
                'זיהוי הרגלים שמגבירים עוררות',
                'עיבוד דאגות',
                'התאמת צעדי שגרה תומכים',
              ],
            },
            {
              label: 'רגישות יתר והצפה רגשית',
              details: [
                'זיהוי סימנים מוקדמים להצפה',
                'ויסות וקרקוע',
                'מתן מקום לרגש בלי להיבלע בו',
                'חקירת צרכים וגבולות',
                'פיתוח יכולת לשהות ברגש בהדרגה',
              ],
            },
            {
              label: 'חרדה בעקבות המלחמה',
              details: [
                'מתן תוקף לתגובות למציאות מאיימת',
                'חיזוק תחושת ביטחון בהווה',
                'ויסות גוף ונשימה',
                'עיבוד חוויות בהתאם לחלון הסיבולת',
                'חיזוק תמיכה ומשאבים',
              ],
            },
          ],
        },
        {
          num: '02',
          color: '#a8563a',
          title: 'טראומה וגוף',
          desc: 'טראומה מורכבת, PTSD, כאב כרוני וליווי מילואים.',
          route: 'trauma',
          leaves: [
            {
              label: 'טראומה',
              details: [
                'יצירת בסיס של ביטחון ויציבות',
                'עבודה הדרגתית ומותאמת-טראומה',
                'זיהוי תגובות גוף',
                'חיזוק משאבים ותחושת בחירה',
                'עיבוד חוויות רק כאשר יש מוכנות ותמיכה',
              ],
            },
            {
              label: 'טראומה מורכבת ופוסט טראומה',
              details: [
                'בניית קשר טיפולי יציב',
                'עבודה עם ויסות וקרקוע',
                'זיהוי דפוסי הישרדות',
                'חיזוק גבולות וסוכנות',
                'עיבוד הדרגתי של זיכרונות ויחסים, לפי התאמה',
              ],
            },
            {
              label: 'משרתי מילואים',
              details: [
                'עיבוד המעבר בין שירות לחיים אזרחיים',
                'התמודדות עם דריכות וקשיי שינה',
                'מתן מקום לחוויות השירות בלי לחץ לחשוף',
                'חיזוק קשרים ומשאבים',
                'תמיכה בהתאקלמות',
              ],
            },
            {
              label: 'כאב כרוני, גוף ונפש',
              details: [
                'הקשבה לחוויית הגוף בלי להאשים',
                'עבודה עם מתח ותגובות רגשיות לכאב',
                'מיינדפולנס ותנועה עדינה',
                'בירור השפעת הכאב על זהות וקשרים',
                'שיתוף פעולה עם טיפול רפואי',
              ],
            },
          ],
        },
        {
          num: '03',
          color: '#826471',
          title: 'דיכאון, אבל ואובדן',
          desc: 'מצב רוח ירוד, בדידות, אבל, הריון ולידה.',
          route: 'depression',
          leaves: [
            {
              label: 'דיכאון',
              details: [
                'יצירת קשר ותמיכה ללא שיפוט',
                'זיהוי דפוסי מחשבה מכבידים',
                'צעדים קטנים של חיבור ופעולה',
                'בירור אובדן, בדידות ומשמעות',
                'חיזוק משאבים וקשרים',
              ],
            },
            {
              label: 'אבל ואובדן',
              details: [
                'מתן מקום לסיפור האובדן',
                'שהייה ברגשות משתנים',
                'עבודה עם אשמה וגעגוע',
                'שמירה על קשר פנימי עם מי או מה שאבד',
                'בניית המשכיות לצד האבל',
              ],
            },
            {
              label: 'בדידות',
              details: [
                'בירור חוויית הבדידות והצרכים שמתחתיה',
                'זיהוי דפוסי התרחקות והגנה',
                'חיזוק תחושת ערך ושייכות',
                'תרגול פנייה לקשר',
                'עיבוד חוויות דחייה',
              ],
            },
            {
              label: 'הריון, לידה ואחרי לידה',
              details: [
                'עיבוד שינויי זהות וציפיות',
                'מקום לאמביוולנטיות ולרגשות מורכבים',
                'תמיכה במעבר להורות',
                'חיזוק משאבים וקשרים',
                'בירור עומס וצרכים בתקופה',
              ],
            },
            {
              label: 'מתמודדי נפש ובני משפחה',
              details: [
                'הקשבה לעומס ולמורכבות המשפחתית',
                'בירור גבולות ותפקידים',
                'עיבוד פחד, אשמה ושחיקה',
                'חיזוק תקשורת ותמיכה',
                'בניית מרחב אישי לצד הקשר',
              ],
            },
          ],
        },
        {
          num: '04',
          color: '#9e7a3a',
          title: 'זוגיות, משפחה ומערכות יחסים',
          desc: 'קשיים בזוגיות, דפוסי התקשרות ומשברי אמון.',
          route: 'relationships',
          leaves: [
            {
              label: 'מערכות יחסים',
              details: [
                'זיהוי דפוסי קשר חוזרים',
                'חקירת צרכים ופחדים',
                'חיזוק תקשורת וגבולות',
                'עבודה עם קרבה ומרחק',
                'עיבוד חוויות קשר מוקדמות שמשפיעות בהווה',
              ],
            },
            {
              label: 'קשיים בזוגיות',
              details: [
                'הבנת מעגלי קונפליקט',
                'בירור צרכים וציפיות',
                'עבודה על הקשבה וביטוי רגשי',
                'זיהוי דפוסי הגנה',
                'חיזוק יכולת לנהל שיחה מורכבת (טיפול פרטני)',
              ],
            },
            {
              label: 'דפוסי התקשרות',
              details: [
                'זיהוי דפוסי קרבה והתרחקות',
                'חקירת חוויות מוקדמות',
                'התבוננות בקשר הטיפולי',
                'חיזוק ביטחון פנימי',
                'תרגול בקשת תמיכה ותקשורת ישירה',
              ],
            },
            {
              label: 'הורים ומשפחת המוצא',
              details: [
                'מיפוי תפקידים וכללים משפחתיים',
                'עיבוד חוויות ילדות',
                'זיהוי נאמנויות וציפיות',
                'חיזוק גבולות',
                'בחירה מודעת מה לשמר ומה לשנות',
              ],
            },
            {
              label: 'גבולות וריצוי',
              details: [
                'זיהוי מצבים של ויתור עצמי',
                'בירור צרכים וערכים',
                'תרגול אמירת לא ובקשת עזרה',
                'עבודה עם אשמה ופחד מדחייה',
                'חיזוק אסרטיביות מיטיבה',
              ],
            },
            {
              label: 'בגידה ומשבר אמון',
              details: [
                'מתן מקום לפגיעה ולערעור הביטחון',
                'עיבוד כעס, עצב ובלבול',
                'בירור צרכים וגבולות',
                'בחינת אפשרויות להמשך',
                'בניית אמון עצמי',
              ],
            },
            {
              label: 'פרידה וגירושין',
              details: [
                'עיבוד אובדן ושינוי',
                'התמודדות עם אי-ודאות',
                'חיזוק זהות ועצמאות',
                'עבודה עם אשמה וכעס',
                'בניית שגרה ותמיכה בתקופת מעבר',
              ],
            },
          ],
        },
        {
          num: '05',
          color: '#637561',
          title: 'משברי חיים ומעברים',
          desc: 'משבר אמצע החיים, שינוי קריירה ואובדן עבודה.',
          route: 'transitions',
          leaves: [
            {
              label: 'משברים ומעברי חיים',
              details: [
                'מתן משמעות לשינוי',
                'בירור ערכים וזהות',
                'זיהוי פחדים ואפשרויות',
                'חיזוק משאבים וקשרים',
                'תרגום תובנות לצעדים קטנים',
              ],
            },
            {
              label: 'הורות: עומס, אשמה וזהות',
              details: [
                'עיבוד פער בין ציפיות למציאות',
                'עבודה עם אשמה ופרפקציוניזם',
                'בירור צרכים וגבולות',
                'חיזוק חמלה עצמית',
                'מציאת איזון בין הורות לזהות האישית',
              ],
            },
            {
              label: 'משבר אמצע החיים',
              details: [
                'בירור משמעות וסדרי עדיפויות',
                'עיבוד אכזבות וחרטות',
                'חקירת זהות ורצונות',
                'התמודדות עם שינויי גוף ומשפחה',
                'יצירת כיוון חדש מתוך בחירה',
              ],
            },
            {
              label: 'שינוי קריירה ואובדן עבודה',
              details: [
                'עיבוד אובדן ואי-ודאות',
                'בירור ערכים וכוחות',
                'עבודה עם פחד מכישלון',
                'חיזוק זהות שאינה תלויה רק בעבודה',
                'תכנון צעדי מעבר',
              ],
            },
            {
              label: 'צעירים וסטודנטים',
              details: [
                'התמודדות עם עצמאות ובחירות',
                'בירור זהות ושייכות',
                'ויסות לחץ לימודי וחברתי',
                'חיזוק גבולות וקשרים',
                'בניית ביטחון בקבלת החלטות',
              ],
            },
            {
              label: 'טיפול בהורה מזדקן',
              details: [
                'מתן מקום לעומס ולרגשות סותרים',
                'עבודה עם אשמה ואחריות',
                'בירור גבולות ותמיכה',
                'התמודדות עם שינוי ביחסי הורה-ילד',
                'חיזוק משאבים אישיים',
              ],
            },
          ],
        },
        {
          num: '06',
          color: '#766455',
          title: 'הגישה הטיפולית',
          desc: 'פסיכותרפיה אינטגרטיבית, גשטלט, הוקומי ו-AEDP.',
          route: 'approach',
          leaves: [
            {
              label: 'טיפול רגשי למבוגרים',
              details: [
                'שיחה טיפולית בקצב אישי',
                'בירור מטרות וצרכים',
                'חקירת רגשות, מחשבות ודפוסים',
                'חיבור בין עבר להווה',
                'יצירת צעדים מעשיים מתוך הבנה עמוקה',
              ],
            },
            {
              label: 'פסיכותרפיה גופנית והוקומי',
              details: [
                'תשומת לב לתחושות גוף ולרגע הנוכחי',
                'חקירה עדינה של אמונות והרגלים',
                'ניסויים חווייתיים בהסכמה',
                'זיהוי משאבים',
                'שילוב מודעות גופנית בתוך שיחה',
              ],
            },
            {
              label: 'טיפול בשיטת הגשטלט',
              details: [
                'התמקדות בחוויה כאן ועכשיו',
                'הגברת מודעות לרגש ולגוף',
                'חקירת דפוסים ביחסים',
                'ניסויים חווייתיים לפי התאמה',
                'חיבור בין חלקים שונים של העצמי',
              ],
            },
            {
              label: 'טיפול בשיטת AEDP',
              details: [
                'עבודה עם רגשות בתוך קשר בטוח',
                'זיהוי והעמקה בחוויה רגשית',
                'חיזוק תחושת נראות ותמיכה',
                'עיבוד רגשות בקצב מותאם',
                'התבוננות בשינוי ובחוויה החדשה',
              ],
            },
            {
              label: 'מיינדפולנס בטיפול',
              details: [
                'תרגול תשומת לב לא שיפוטית',
                'נשימה וקרקוע',
                'הבחנה בין מחשבה לעובדה',
                'פיתוח מרחב תגובה',
                'שילוב תרגול קצר בחיי היומיום',
              ],
            },
            {
              label: 'טיפול אונליין',
              details: [
                'שיחת וידאו במרחב פרטי',
                'התאמת סביבת הטיפול',
                'עבודה רגשית ושיחתית מרחוק',
                'תרגולי ויסות שאפשר לבצע בבית',
                'בדיקת התאמה ובטיחות למפגש מקוון',
              ],
            },
            {
              label: 'פסיכולוג או פסיכותרפיסטית?',
              details: [
                'בירור מטרות הפנייה',
                'הבנת ההבדלים בהכשרה ובתפקיד',
                'התאמת סוג המענה לצורך',
                'שיחה על ציפיות וגבולות הטיפול',
                'הפניה לאיש מקצוע מתאים כשנדרש',
              ],
            },
          ],
        },
      ],
    },
    contact: {
      title: 'צור קשר | בר כהן פסיכותרפיה אינטגרטיבית במודיעין',
      crumb: 'צור קשר',
      eyebrow: 'יצירת קשר',
      h1: 'צור קשר לשיחת היכרות',
      lead: 'מוזמנים.ות ליצור קשר לשיחת היכרות טלפונית קצרה ללא עלות, או לשלוח הודעה ונחזור אליכם בהקדם.',
      detailsH2: 'פרטי יצירת קשר',
      city: 'מודיעין (כתובת מדויקת תימסר בעת קביעת הפגישה)',
      freeNote: 'שיחת ההיכרות הטלפונית ניתנת ללא עלות ונועדת להיכרות ראשונית ולבדיקת התאמה.',
      callBtn: 'חיוג ישיר',
      waBtn: 'הודעת וואטסאפ',
      formH2: 'שליחת הודעה',
      nameLabel: 'שם מלא',
      phoneLabel: 'טלפון',
      msgLabel: 'הודעה',
      msgPlaceholder: 'נא לא לכלול מידע רפואי רגיש',
      submitWaBtn: 'שליחה בוואטסאפ',
      privacyNote:
        'השליחה מכינה הודעת וואטסאפ מקומית במכשיר שלך בלבד ואינה שומרת פרטים על שרת חיצוני.',
      errMsg: 'נא למלא שם מלא והודעה קצרה.',
      okMsg: `ההודעה מוכנה לשליחה בוואטסאפ! ניתן גם ליצור קשר ישירות בטלפון ${CONTACT_PHONE_DISPLAY}.`,
      waGreeting: 'שלום בר,',
    },
    privacy: {
      title: 'מדיניות פרטיות | בר כהן פסיכותרפיה',
      crumb: 'מדיניות פרטיות',
      h1: 'מדיניות פרטיות',
      lead: 'פרטיותך חשובה לנו. מסמך זה מסביר כיצד מנוהל המידע האישי שלך בשימוש באפליקציה.',
      sections: [
        {
          h: '1. מידע שאנחנו אוספים',
          p: 'האפליקציה אינה אוספת או שומרת מידע על שרת חיצוני. מידע אישי נשלח רק כאשר את.ה בוחר.ת לפתוח הודעת וואטסאפ ישירה.',
        },
        {
          h: '2. השימוש במידע',
          p: 'פרטי הפנייה משמשים אך ורק למטרת יצירת קשר עימך, מענה להודעתך וקביעת שיחת היכרות. המידע אינו מועבר לצדדים שלישיים.',
        },
        {
          h: '3. סודיות וחיסיון',
          p: 'כפסיכותרפיסטית, אני כפופה לחובת הסודיות המקצועית. כל הפרטים נשמרים בדיסקרטיות מלאה בהתאם לדין ולכללי האתיקה.',
        },
        {
          h: '4. אחסון מקומי ועבודה לא מקוונת',
          p: 'האפליקציה שומרת את העדפת השפה שלך באופן מקומי בדפדפן בלבד, ומאפשרת שמירה במטמון המכשיר לצפייה מהירה גם ללא חיבור רשת.',
        },
      ],
    },
    accessibility: {
      title: 'הצהרת נגישות | בר כהן פסיכותרפיה',
      crumb: 'הצהרת נגישות',
      h1: 'הצהרת נגישות',
      lead: 'אנו מחויבים להנגשת האפליקציה והאתר לאנשים עם מוגבלות, בהתאם לתקן ת״י 5568 רמה AA ו-WCAG 2.1. עודכן בתאריך 20 בדצמבר 2026.',
      sections: [
        {
          h: 'הסדרי נגישות',
          p: 'ניווט מלא במקלדת, תמיכה בקוראי מסך, ניגודיות צבעים תקינה, כותרות היררכיות, התאמה להפחתת תנועה וקישור דילוג לתוכן.',
        },
        {
          h: 'יצירת קשר בנושא נגישות',
          p: `אם נתקלת בקושי, נשמח לסייע בטלפון ${CONTACT_PHONE_DISPLAY}.`,
        },
      ],
    },
  },

  en: {
    dir: 'ltr',
    brand: 'Bar Cohen',
    brandFull: 'Bar Cohen | Integrative Psychotherapy in Modiin',
    topBar: `Clinic in Modiin · Therapy in Hebrew and English · ${CONTACT_PHONE_DISPLAY}`,
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    cta: 'Introductory Session',
    langSwitch: 'עברית',
    installLabel: 'Install App',
    installIOSLabel: 'Add to Home Screen',
    iosGuideTitle: 'Install on iPhone or iPad',
    iosGuideStep1: '1. Tap the Share button in Safari toolbar.',
    iosGuideStep2: '2. Scroll down and tap Add to Home Screen.',
    offlineLabel: 'Offline Mode — Saved content is available',
    backToTop: 'Back to top',
    nav: [
      { route: 'home', label: 'Home' },
      { route: 'about', label: 'About' },
      { route: 'approach', label: 'Approach' },
      { route: 'services', label: 'Treatment Areas (Tree of Life)' },
      { route: 'topics', label: 'All Treatment Areas' },
    ],
    mobileTabs: [
      { route: 'home', label: 'Home' },
      { route: 'services', label: 'Tree' },
      { route: 'topics', label: 'Topics' },
      { route: 'contact', label: 'Contact' },
    ],
    footer: {
      desc: 'Integrative psychotherapy for adults in Modiin. Sessions in Hebrew and English.',
      navTitle: 'Navigation',
      topicsTitle: 'Treatment Areas',
      privacy: 'Privacy Policy',
      accessibility: 'Accessibility Statement',
    },
    waQuery:
      '?text=Hello%20Bar%2C%20I%20saw%20your%20app%20and%20would%20like%20to%20schedule%20an%20introductory%20call',
    home: {
      title: 'Bar Cohen | Integrative Psychotherapy in Modiin',
      eyebrow: 'Integrative Psychotherapy · Modiin',
      h1: 'A safe space to heal and grow',
      lead: "I'm Bar Cohen, an integrative psychotherapist. I accompany adults in processes connecting body, mind, and relationship — at your pace, with curiosity, presence, and without judgment.",
      ctaPrimary: 'Introductory Session',
      ctaSecondary: 'Explore the Approach',
      sub: 'Clinic in Modiin · Hebrew & English · Adult Therapy',
      introEyebrow: 'Nice to meet you',
      introH2: "I'm Bar Cohen",
      introP:
        'An integrative psychotherapist working with adults on connecting body, mind, and relationship. My training in integrative psychology, Gestalt, and Hakomi shapes an approach that meets the whole person.',
      introBtn: 'More About Me',
      introImgAlt: 'Quiet sunlit clinic reading nook overlooking an olive garden',
      treatH2: 'Treatment Areas',
      treatP:
        "I work with adults facing a range of emotional and psychological challenges, tailored to each person's unique needs.",
      treatAll: 'All Treatment Areas',
      approachEyebrow: 'Therapeutic Method',
      approachH2: 'My Therapeutic Approach',
      approachP1:
        'My therapeutic approach integrates integrative, Gestalt, and body-oriented (Hakomi) modalities, based on the belief that body and mind are connected and influence each other.',
      approachP2:
        'In therapy I focus on creating a safe, containing relationship that allows you to explore emotions, thought patterns, and bodily experiences at your own pace.',
      approachBtn: 'About the Approach',
      contactH2: 'Contact',
      contactP:
        "Welcome to reach out for a brief free introductory phone call, or send a message and I'll get back to you promptly.",
      principles: [
        {
          num: '01',
          label: 'Body and mind together',
          text: 'Attending to bodily sensations, breath, and emotion alongside thoughtful conversation.',
        },
        {
          num: '02',
          label: 'At your own pace',
          text: 'Building a respectful, steady space where every step is chosen collaboratively.',
        },
        {
          num: '03',
          label: 'Hebrew and English',
          text: 'In-person sessions in a quiet Modiin clinic or private online video sessions.',
        },
      ],
    },
    about: {
      title: 'About Bar Cohen | Integrative Psychotherapy in Modiin',
      crumb: 'About Bar Cohen',
      caption: 'Bar Cohen — Integrative Psychotherapist in Modiin',
      h2: 'About Me',
      p1: 'My name is Bar Cohen, an integrative psychotherapist treating adults in my clinic in Modiin. I believe therapy is a shared journey between therapist and client, enabling growth, healing, and reconnection with ourselves.',
      p2: 'My therapy combines integrative approaches, Gestalt and body-oriented (Hakomi) modalities, based on the belief that body and mind are connected and influence each other. I offer therapy in Hebrew and English, in Modiin or online.',
      credH3: 'Education and Training',
      creds: [
        'M.A. in Integrative Psychotherapy, California Institute of Integral Studies (CIIS)',
        'Practical training in the Gestalt approach',
        'Advanced training in the Hakomi approach (body-oriented psychotherapy)',
        'AEDP method studies',
      ],
      cta: 'Book an Introductory Call',
      guideH2: 'What Guides My Clinical Work',
      guides: [
        'A safe, respectful, and non-judgmental space',
        'Treating body and mind as one integrated whole',
        'Therapy tailored to your pace and needs',
        'Emotional support through crises and transitions',
      ],
    },
    topicsDir: {
      title: 'Treatment Areas | Bar Cohen Integrative Psychotherapy',
      eyebrow: 'Treatment Areas',
      h1: 'Treatment Areas',
      lead: 'I work with adults facing a range of emotional and psychological challenges, in my Modiin clinic or online.',
      readMore: 'Read more',
      callout:
        'Therapy is for adults facing emotional challenges, life crises, and significant changes. Sessions take place in my clinic in Modiin or online, in Hebrew and English.',
      treeLink: 'Tree of Life — interactive map of the fields',
      approachLink: 'About the therapeutic approach',
    },
    cards: [
      {
        route: 'anxiety',
        num: '01',
        group: 'Anxiety and Stress',
        title: 'Anxiety, Panic and Stress',
        desc: 'Panic attacks, chronic worry, stress, burnout, sleep difficulties and emotional overwhelm.',
      },
      {
        route: 'trauma',
        num: '02',
        group: 'Trauma and Body',
        title: 'Trauma, PTSD and Chronic Pain',
        desc: 'Complex trauma, PTSD, war-related anxiety, chronic pain and support for reservists.',
      },
      {
        route: 'depression',
        num: '03',
        group: 'Depression, Grief and Loss',
        title: 'Depression, Loneliness and Grief',
        desc: 'Low mood, loneliness, grief and loss, pregnancy and postpartum, and family support.',
      },
      {
        route: 'relationships',
        num: '04',
        group: 'Relationships and Family',
        title: 'Relationships and Family',
        desc: 'Relationship difficulties, attachment patterns, boundaries, betrayal, separation and divorce.',
      },
      {
        route: 'transitions',
        num: '05',
        group: 'Life Crises and Transitions',
        title: 'Life Crises and Transitions',
        desc: 'Parenthood, midlife crisis, career change, young adults and caring for aging parents.',
      },
      {
        route: 'approach',
        num: '06',
        group: 'Therapeutic Approach',
        title: 'Emotional Therapy for Adults',
        desc: 'Integrative psychotherapy, Gestalt, Hakomi, AEDP, mindfulness and online therapy.',
      },
    ],
    pages: {
      anxiety: {
        title: 'Anxiety Therapy in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Anxiety and Stress',
        eyebrow: 'Anxiety and Stress',
        h1: 'Anxiety, Panic and Stress Therapy in Modiin',
        lead: 'Emotional therapy tailored for adults struggling with anxiety, worry, burnout and sleep difficulties.',
        intro:
          'Anxiety is a natural feeling of the body in the face of threat or danger, but when it becomes constant, intense, or accompanied by intrusive thoughts — it can significantly impair quality of life. I offer emotional therapy for adults in my clinic in Modiin or online.',
        listTitle: 'What difficulties do I treat?',
        items: [
          'Panic attacks and anxiety attacks',
          'Chronic worry and intrusive thoughts',
          'Chronic emotional stress',
          'Work burnout',
          'Sleep difficulties related to anxiety and stress',
          'Emotional overwhelm and hypersensitivity',
          'Anxiety related to war and emergency situations',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'In therapy we create a safe and respectful space where you can explore the sources of anxiety, understand the patterns that feed it, and develop practical tools for calming and emotional regulation.',
      },
      trauma: {
        title: 'Trauma Therapy in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Trauma and Body',
        eyebrow: 'Trauma and Body',
        h1: 'Trauma, PTSD and Chronic Pain Therapy in Modiin',
        lead: 'Respectful and gentle emotional therapy for traumatic experiences, complex trauma and support for reservists.',
        intro:
          'Traumatic experiences from the past can continue to affect the present — in intrusive memories, hypervigilance, avoidance, or a sense of disconnection from the body and self. I accompany adults in a gentle and respectful healing process, in Modiin or online.',
        listTitle: 'What difficulties do I treat?',
        items: [
          'Complex trauma and PTSD (CPTSD, PTSD)',
          'Anxiety related to war and emergency situations',
          'Chronic pain, body and mind',
          'Support for reservists and their families',
          'Experiences of violation and sexual violation',
          'Traumatic grief and loss',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'The approach combines body-oriented psychotherapy (Hakomi), Gestalt and integrative modalities, based on the understanding that trauma is stored not only in thoughts but also in the body. Therapy proceeds at your pace, first creating safety.',
      },
      depression: {
        title: 'Depression Therapy in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Depression, Grief and Loss',
        eyebrow: 'Depression, Grief and Loss',
        h1: 'Depression, Loneliness, Grief and Loss Therapy in Modiin',
        lead: 'Emotional therapy for adults dealing with depression, low mood, loss and life crises.',
        intro:
          'Depression is not just passing sadness — it can manifest as a persistent feeling of emptiness, loss of interest, low energy, and difficulty in daily functioning. I accompany adults in a process of returning to vitality and meaning, in Modiin or online.',
        listTitle: 'What difficulties do I treat?',
        items: [
          'Depression and low mood',
          'Loneliness and emotional isolation',
          'Grief and loss of a loved one',
          'Pregnancy, childbirth and postpartum',
          'Support for people with mental illness and their families',
          'Emptiness and lack of meaning in life',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'In therapy we create a containing and safe space that allows you to express difficult feelings without judgment, understand the sources of distress, and find ways to return to vitality, connection and energy.',
      },
      relationships: {
        title: 'Relationships and Family Therapy in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Relationships and Family',
        eyebrow: 'Relationships and Family',
        h1: 'Relationships and Family Therapy in Modiin',
        lead: 'Emotional therapy for relationship difficulties, attachment patterns, boundaries, betrayal and divorce.',
        intro:
          'Close relationships are a source of strength and joy, but also of significant challenges. Communication difficulties, recurring old patterns, trust crises or difficulty setting boundaries can create deep emotional distress.',
        listTitle: 'What difficulties do I treat?',
        items: [
          'Relationship difficulties and couple communication',
          'Recurring attachment patterns from past relationships',
          'Parents and family of origin',
          'Boundaries and people-pleasing',
          'Betrayal and trust crises',
          'Separation and divorce',
          'General interpersonal relationship difficulties',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'In therapy we identify the recurring patterns in your relationships, understand their sources, and develop new ways of communication, intimacy and healthy boundaries.',
      },
      transitions: {
        title: 'Life Transitions Therapy in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Life Crises and Transitions',
        eyebrow: 'Life Crises and Transitions',
        h1: 'Emotional Support for Life Crises and Transitions in Modiin',
        lead: 'Emotional therapy for parenthood, midlife crisis, career change, young adults and caring for aging parents.',
        intro:
          'Life is full of changes — some expected and some challenging. Moving, childbirth, divorce, job loss, midlife crisis or caring for an aging parent can trigger anxiety, confusion and loss. I accompany adults in Modiin or online.',
        listTitle: 'What difficulties do I treat?',
        items: [
          'Life crises and various transitions',
          'Parenthood: overload, guilt and parental identity',
          'Midlife crisis',
          'Career change and job loss',
          'Young adults and students in transition',
          'Caring for an aging parent',
          'Separation and divorce',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'In therapy we create a space for processing the emotions that arise during transitions, identify your inner resources, and build tools for coping with change.',
      },
      approach: {
        title: 'Emotional Therapy for Adults in Modiin | Bar Cohen Psychotherapy',
        crumb: 'Emotional Therapy for Adults',
        eyebrow: 'Therapeutic Approach',
        h1: 'Emotional Therapy for Adults in Modiin — My Therapeutic Approach',
        lead: 'Integrative psychotherapy, Gestalt, Hakomi, AEDP, mindfulness and online therapy.',
        intro:
          'My therapeutic approach integrates integrative, Gestalt, and body-oriented (Hakomi) modalities, based on the belief that body and mind are connected and influence each other.',
        listTitle: 'What tools do I integrate in therapy?',
        items: [
          'Integrative psychotherapy — tailored to your unique needs',
          'Body psychotherapy and Hakomi — attention to bodily experience in emotional healing',
          'Gestalt therapy — awareness of the present moment and connection',
          'AEDP therapy — deep emotional processing through a safe therapeutic relationship',
          'Mindfulness in therapy — awareness and connection to the body',
          'Online therapy — remote sessions for maximum flexibility',
        ],
        howTitle: 'How does therapy work?',
        howText:
          'In therapy I focus on creating a safe, containing relationship that allows you to explore emotions, thought patterns, and bodily experiences at your own pace.',
      },
    },
    sharedTopic: {
      homeCrumb: 'Home',
      topicsCrumb: 'Treatment Areas',
      callout:
        'The information on this page is general and does not constitute a diagnosis, medical advice, or a substitute for personalized treatment. In case of acute distress or immediate danger, please contact emergency services or an appropriate medical provider.',
      beginH2: 'How to Begin',
      beginP:
        'You can start with a brief introductory phone call at no charge, to ask questions and check if there is a good fit. Therapy is for adults and takes place in my clinic in Modiin or online, in Hebrew and English.',
      beginBtn: 'Book an Introductory Call',
      linkTree: 'Tree of Life — interactive map',
      linkApproach: 'About the Therapeutic Approach',
    },
    tree: {
      title: 'Treatment Areas — Tree of Life | Bar Cohen Psychotherapy',
      crumb: 'Tree of Life',
      eyebrow: 'Treatment Areas',
      h1: 'Tree of Life — Interactive Map of the Therapeutic Approach',
      lead: 'Each branch of the tree represents a different treatment area. Select a leaf to explore details, therapeutic highlights, and how to begin.',
      key: 'Select a leaf to open the field details',
      rootTitle: 'Tree of Life',
      rootSub: 'Interactive map of the treatment areas',
      kicker: 'Selected Topic',
      defaultTitle: 'Select a leaf above',
      defaultIntro:
        'You can explore this topic through emotional experience, thoughts, the body and relationships.',
      col1Title: 'Possible focus areas',
      col2Title: 'How to approach treatment',
      col2Text:
        'In sessions you can begin by understanding your personal story and present needs, identify what already helps and what weighs on you, and then choose together focus areas suited to your pace.',
      fullLink: 'Read the full page about this field',
      methodNote:
        'These options are general directions of work, chosen together after getting to know each other and assessing your needs.',
      startH2: 'Ready to Begin?',
      startP: 'A brief introductory phone call is offered free of charge.',
      startBtn: 'Book an Introductory Call',
      filterAll: 'All Areas',
      searchPlaceholder: 'Search a topic (e.g., sleep, burnout, grief)...',
      noResults: 'No topics matched your search.',
      branches: [
        {
          num: '01',
          color: '#586b54',
          title: 'Anxiety and Stress',
          desc: 'Panic attacks, chronic worry, stress and burnout.',
          route: 'anxiety',
          leaves: [
            {
              label: 'Anxiety',
              details: [
                'Identifying the anxiety cycle and triggers',
                'Nervous system regulation and grounding',
                'Working with thoughts and avoidance',
                'Gradual approach to feared situations',
                'Strengthening security and resources',
              ],
            },
            {
              label: 'Panic and anxiety attacks',
              details: [
                'Understanding body sensations',
                'Breathing and grounding',
                'Identifying catastrophic interpretations',
                'Developing a helpful response',
                'Clarifying ongoing stressors',
              ],
            },
            {
              label: 'Emotional stress',
              details: [
                'Mapping sources of overload',
                'Identifying boundaries and needs',
                'Tools for regulation and presence',
                'Building a supportive routine',
              ],
            },
            {
              label: 'Work burnout',
              details: [
                'Clarifying load and values',
                'Working with perfectionism and people-pleasing',
                'Strengthening boundaries',
                'Planning small steps for sustainable change',
              ],
            },
            {
              label: 'Sleep difficulties and stress',
              details: [
                'Examining the connection between tension, thoughts, and sleep',
                'Calming practices and mindfulness',
                'Identifying habits that increase arousal',
                'Processing worries',
              ],
            },
            {
              label: 'Hypersensitivity and overwhelm',
              details: [
                'Identifying early signs of overwhelm',
                'Regulation and grounding',
                'Giving space to emotion',
                'Exploring needs and boundaries',
              ],
            },
            {
              label: 'Anxiety following the war',
              details: [
                'Validating responses to threatening reality',
                'Strengthening security in the present',
                'Body and breath regulation',
                'Processing within the window of tolerance',
              ],
            },
          ],
        },
        {
          num: '02',
          color: '#a8563a',
          title: 'Trauma and Body',
          desc: 'Complex trauma, PTSD, chronic pain and reservist support.',
          route: 'trauma',
          leaves: [
            {
              label: 'Trauma',
              details: [
                'Creating a basis of security and stability',
                'Gradual trauma-adapted work',
                'Identifying body responses',
                'Strengthening resources and choice',
              ],
            },
            {
              label: 'Complex trauma and PTSD',
              details: [
                'Building a stable therapeutic relationship',
                'Working with regulation and grounding',
                'Identifying survival patterns',
                'Strengthening boundaries and agency',
              ],
            },
            {
              label: 'Reservists',
              details: [
                'Processing the transition between service and civilian life',
                'Dealing with vigilance and sleep difficulties',
                'Supporting adjustment without pressure',
              ],
            },
            {
              label: 'Chronic pain, body and mind',
              details: [
                'Listening to body experience without blame',
                'Working with tension and emotional reactions to pain',
                'Mindfulness and gentle awareness',
              ],
            },
          ],
        },
        {
          num: '03',
          color: '#826471',
          title: 'Depression, Grief and Loss',
          desc: 'Low mood, loneliness, grief, pregnancy and postpartum.',
          route: 'depression',
          leaves: [
            {
              label: 'Depression',
              details: [
                'Creating connection and support without judgment',
                'Identifying burdensome thought patterns',
                'Small steps of action',
                'Clarifying meaning',
              ],
            },
            {
              label: 'Grief and loss',
              details: [
                'Giving space to the loss story',
                'Staying with changing emotions',
                'Working with guilt and longing',
                'Building continuity alongside grief',
              ],
            },
            {
              label: 'Loneliness',
              details: [
                'Clarifying the loneliness experience and underlying needs',
                'Identifying distancing patterns',
                'Strengthening sense of worth and belonging',
              ],
            },
            {
              label: 'Pregnancy and postpartum',
              details: [
                'Processing identity changes and expectations',
                'Space for ambivalence',
                'Supporting the transition to parenthood',
                'Clarifying load and needs',
              ],
            },
            {
              label: 'Mental illness & family',
              details: [
                'Listening to overload and family complexity',
                'Clarifying boundaries and roles',
                'Processing fear, guilt and burnout',
              ],
            },
          ],
        },
        {
          num: '04',
          color: '#9e7a3a',
          title: 'Relationships and Family',
          desc: 'Relationship difficulties, attachment patterns and trust crises.',
          route: 'relationships',
          leaves: [
            {
              label: 'Relationships',
              details: [
                'Identifying recurring relationship patterns',
                'Exploring needs and fears',
                'Strengthening communication and boundaries',
                'Working with closeness and distance',
              ],
            },
            {
              label: 'Relationship difficulties',
              details: [
                'Understanding conflict cycles',
                'Clarifying needs and expectations',
                'Working on listening and emotional expression (individual therapy)',
              ],
            },
            {
              label: 'Attachment patterns',
              details: [
                'Identifying closeness and distancing patterns',
                'Exploring early experiences',
                'Strengthening inner security',
                'Practicing direct communication',
              ],
            },
            {
              label: 'Parents and family of origin',
              details: [
                'Mapping family roles and rules',
                'Processing childhood experiences',
                'Strengthening boundaries',
                'Conscious choice of what to preserve',
              ],
            },
            {
              label: 'Boundaries and people-pleasing',
              details: [
                'Identifying self-neglect',
                'Clarifying needs and values',
                'Practicing saying no',
                'Working with guilt and fear of rejection',
              ],
            },
            {
              label: 'Betrayal and trust crisis',
              details: [
                'Giving space to hurt and shaken security',
                'Processing anger, sadness and confusion',
                'Building self-trust before relationship decisions',
              ],
            },
            {
              label: 'Separation and divorce',
              details: [
                'Processing loss and change',
                'Dealing with uncertainty',
                'Strengthening identity and independence',
                'Building routine and support',
              ],
            },
          ],
        },
        {
          num: '05',
          color: '#637561',
          title: 'Life Crises and Transitions',
          desc: 'Midlife crisis, career change, job loss and aging parents.',
          route: 'transitions',
          leaves: [
            {
              label: 'Life crises and transitions',
              details: [
                'Giving meaning to change',
                'Clarifying values and identity',
                'Identifying fears and possibilities',
                'Translating insights into small steps',
              ],
            },
            {
              label: 'Parenthood: overload & guilt',
              details: [
                'Processing the gap between expectations and reality',
                'Working with guilt and perfectionism',
                'Strengthening self-compassion',
              ],
            },
            {
              label: 'Midlife crisis',
              details: [
                'Clarifying meaning and priorities',
                'Processing disappointments',
                'Exploring identity and desires',
                'Creating a new direction from choice',
              ],
            },
            {
              label: 'Career change and job loss',
              details: [
                'Processing loss and uncertainty',
                'Clarifying values and strengths',
                'Working with fear of failure',
                'Planning transition steps',
              ],
            },
            {
              label: 'Young adults and students',
              details: [
                'Dealing with independence and choices',
                'Clarifying identity and belonging',
                'Regulating academic and social pressure',
              ],
            },
            {
              label: 'Caring for an aging parent',
              details: [
                'Giving space to overload and conflicting emotions',
                'Working with guilt and responsibility',
                'Clarifying boundaries and support',
              ],
            },
          ],
        },
        {
          num: '06',
          color: '#766455',
          title: 'Therapeutic Approach',
          desc: 'Integrative psychotherapy, Gestalt, Hakomi and AEDP.',
          route: 'approach',
          leaves: [
            {
              label: 'Emotional therapy for adults',
              details: [
                'Therapeutic conversation at personal pace',
                'Clarifying goals and needs',
                'Exploring emotions, thoughts and patterns',
                'Connecting past to present',
              ],
            },
            {
              label: 'Body psychotherapy & Hakomi',
              details: [
                'Attention to body sensations and the present moment',
                'Gentle exploration of beliefs and habits',
                'Experiential experiments with consent',
              ],
            },
            {
              label: 'Gestalt therapy',
              details: [
                'Focusing on here-and-now experience',
                'Increasing awareness of emotion and body',
                'Exploring patterns in relationships',
              ],
            },
            {
              label: 'AEDP therapy',
              details: [
                'Working with emotions within a safe relationship',
                'Deepening emotional experience',
                'Strengthening sense of being seen and supported',
              ],
            },
            {
              label: 'Mindfulness in therapy',
              details: [
                'Practicing non-judgmental attention',
                'Breathing and grounding',
                'Distinguishing thought from fact',
                'Developing response space',
              ],
            },
            {
              label: 'Online therapy',
              details: [
                'Video conversation in a private space',
                'Emotional and conversational work remotely',
                'Regulation practices at home',
              ],
            },
            {
              label: 'Psychologist or psychotherapist?',
              details: [
                'Clarifying referral goals',
                'Understanding differences in training and role',
                'Adapting the type of response to need',
              ],
            },
          ],
        },
      ],
    },
    contact: {
      title: 'Contact | Bar Cohen Integrative Psychotherapy in Modiin',
      crumb: 'Contact',
      eyebrow: 'Contact',
      h1: 'Get in Touch',
      lead: "Welcome to contact me for a brief free introductory phone call, or send a message and I'll get back to you promptly.",
      detailsH2: 'Contact Details',
      city: 'Modiin (exact address shared upon booking)',
      freeNote:
        'The introductory phone call is offered free of charge and is intended for an initial meeting and checking the fit.',
      callBtn: 'Call Directly',
      waBtn: 'WhatsApp Message',
      formH2: 'Send a Message',
      nameLabel: 'Full Name',
      phoneLabel: 'Phone',
      msgLabel: 'Message',
      msgPlaceholder: 'Please do not include sensitive medical information',
      submitWaBtn: 'Send via WhatsApp',
      privacyNote:
        'Submitting prepares a local WhatsApp message on your device only and does not store data on a server.',
      errMsg: 'Please enter your full name and a brief message.',
      okMsg: `Your WhatsApp message is ready! You can also call directly at ${CONTACT_PHONE_DISPLAY}.`,
      waGreeting: 'Hello Bar,',
    },
    privacy: {
      title: 'Privacy Policy | Bar Cohen Psychotherapy',
      crumb: 'Privacy Policy',
      h1: 'Privacy Policy',
      lead: 'Your privacy is important to us. This document explains how personal information is handled in this app.',
      sections: [
        {
          h: '1. Information Handling',
          p: 'This app does not collect or store personal data on an external server. Information is shared only when you choose to open a direct WhatsApp message.',
        },
        {
          h: '2. Use of Information',
          p: 'Information is used solely to respond to your inquiry and schedule an introductory call. It is never shared with third parties.',
        },
        {
          h: '3. Confidentiality',
          p: 'As a psychotherapist, I am bound by professional confidentiality and clinical ethics.',
        },
        {
          h: '4. Local Storage & Offline Access',
          p: 'This app stores only your chosen language preference locally in your browser, and caches pages for smooth offline reading.',
        },
      ],
    },
    accessibility: {
      title: 'Accessibility Statement | Bar Cohen Psychotherapy',
      crumb: 'Accessibility Statement',
      h1: 'Accessibility Statement',
      lead: 'We are committed to accessibility in accordance with Israeli Standard 5568 level AA and WCAG 2.1. Updated December 20, 2026.',
      sections: [
        {
          h: 'Accessibility Features',
          p: 'Full keyboard navigation, screen-reader landmarks, high contrast ratios, clear heading hierarchy, reduced-motion support, and skip-to-content link.',
        },
        {
          h: 'Contact',
          p: `For any accessibility request, call ${CONTACT_PHONE_DISPLAY}.`,
        },
      ],
    },
  },
};
