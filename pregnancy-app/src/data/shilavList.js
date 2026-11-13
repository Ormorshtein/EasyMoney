// Source: Shilav — "חבילת לידה – הרשימה המלאה" and "רשימת תיק לידה".
// `essential: true` mirrors items Shilav marks as their recommended list (bold);
// the rest belong to their extended list. Hebrew text is kept verbatim.

export const SHILAV_SOURCES = {
  birthList: 'https://www.shilav.co.il/pages/%D7%A8%D7%A9%D7%99%D7%9E%D7%AA-%D7%A6%D7%99%D7%95%D7%93',
  hospitalBag: 'https://www.shilav.co.il/pages/%D7%98%D7%95%D7%A4%D7%A1-%D7%A8%D7%A9%D7%99%D7%9E%D7%AA-%D7%9C%D7%99%D7%93%D7%94',
}

const category = (id, emoji, en, he, items) => ({
  id, emoji, en, he,
  items: items.map(([itemEn, itemHe, essential = false], i) => ({ id: `${id}-${i + 1}`, en: itemEn, he: itemHe, essential })),
})

const E = true

export const birthList = [
  category('room', '🛏️', 'My room', 'החדר שלי', [
    ['Crib', 'מיטת תינוק', E],
    ['Crib mattress', 'מזרן מיטה', E],
    ['Changing dresser', 'שידת החתלה', E],
    ['Changing pad for dresser', 'משטח החתלה לשידה', E],
    ['Bassinet', 'עריסה', E],
    ['Bassinet sheets', 'סדינים לעריסה', E],
    ['Bassinet bedding set', 'סט לעריסה', E],
    ['Crib bumper', 'מגן ראש'],
    ['Crib sheets', 'סדינים למיטה'],
    ['Muslin sheets', 'סדיניות'],
    ['Waterproof mattress cover', 'שעוונית'],
    ['Night light', 'מנורת לילה'],
    ['Baby camera', 'מצלמה לחדר'],
    ['Diaper bin', 'פח חיתולים'],
    ['Breathing monitor', 'מוניטור נשימה'],
    ['Room thermometer', 'מדחום לחדר'],
  ]),
  category('outings', '🚼', 'Going out', 'יוצאים לטייל', [
    ['Stroller', 'עגלה', E],
    ['Diaper bag', 'תיק החתלה', E],
    ['Stroller blanket', 'שמיכה לעגלה', E],
    ['Pacifier case', 'קופסה למוצצים', E],
    ['Stroller sunshade (for summer)', 'צלון לעגלה (מומלץ לחודשי הקיץ)'],
    ['Stroller clip', 'שאקל לעגלה'],
    ['Baby carrier', 'מנשא'],
  ]),
  category('car', '🚗', 'Safe in the car', 'שמרו עלי ברכב', [
    ['Car seat', 'מושב בטיחות לרכב', E],
    ['Infant carrier base', 'בסיס לסל קל', E],
    ['Car seat head support (if not built in)', 'מגן ראש לכסא בטיחות (לכסא שאינו מצוייד)'],
    ['Car seat protector', 'כיסוי מגן למושב בטיחות'],
    ['Rear-facing car mirror', 'מראה לרכב'],
    ['"Baby on board" sign', 'שמרו עלי ברכב (שלט)'],
  ]),
  category('clothing', '👕', 'First clothes', 'הביגוד הראשוני שלי', [
    ['6 wrap bodysuits', '6 בגדי גוף מעטפת', E],
    ['6 footed pants', '6 רגליות לתינוק', E],
    ['First outfit', 'חליפה ראשונה', E],
    ['3 first onesies', '3 אוברולים ראשונים', E],
    ['Hat', 'כובע', E],
    ['Pair of mittens', 'זוג כפפות'],
    ['Socks', 'גרביים'],
    ['Going-home-from-hospital outfit', 'סט בגדים ליציאה מבית החולים'],
  ]),
  category('bath', '🛁', 'Bath time', 'האמבטיה שלי', [
    ['Baby bath with stand', 'אמבטיה כולל מעמד', E],
    ['Bath seat', 'מושב לאמבטיה (דפני)', E],
    ['Gentle baby soap gel', 'אל סבון עדין לתינוק', E],
    ['Tear-free baby shampoo', 'שמפו ללא דמע לתינוקות', E],
    ['Baby bath oil', 'שמן אמבט לתינוק', E],
    ['Bath water thermometer', 'מדחום למי האמבטיה', E],
    ['2 bath towels', '2 מגבות רחצה', E],
    ['Bath pouf', 'פוף צוף'],
    ['Baby body lotion', 'תחליב גוף לתינוק'],
    ['Bath sponge', 'ספוג רחצה'],
    ['Baby massage oil', 'שמן לעיסוי תינוקות'],
  ]),
  category('care', '🧴', 'Daily care', 'איך לטפל בי', [
    ['Disposable diapers', 'חיתולים חד פעמיים', E],
    ['Diaper cream', 'משחת החתלה', E],
    ['Wet wipes', 'מגבונים לחים', E],
    ['70% alcohol', 'אלכוהול 70%', E],
    ['Disposable changing pads', 'משטח החתלה חד פעמי', E],
    ['Cloth (tetra) diapers', 'חיתולי טטרא', E],
    ['Baby nail scissors', 'מספריים בטיחותיים לציפורניים', E],
    ['Baby-safe ear swabs', 'מקלוני אוזניים בטיחותיים', E],
    ['Flexible digital thermometer', 'מדחום דיגיטלי גמיש', E],
    ['Brush and comb', 'מברשת ומסרק', E],
    ['Wipe warmer', 'מחמם מגבונים'],
    ['Laundry powder / gel', "אבקת / ג'ל כביסה"],
    ['Fabric softener', 'מרכך כביסה'],
  ]),
  category('feeding', '🍼', 'Feeding time', 'הפסקת אוכל', [
    ['2 bottles from different brands', '2 בקבוקים ממותגים שונים', E],
    ['Bottle & nipple brush', 'מברשת לניקוי בקבוקים ופטמות', E],
    ['Bottle drying rack', 'מתקן לייבוש בקבוקים', E],
    ['Formula dispenser', 'מחלק מנות', E],
    ['6 cloth (tetra) diapers', '6 חיתולי טטרא', E],
    ['3 flannel cloths', '3 חיתולי פלנל', E],
    ['Sterilizer', 'סטריליזטור', E],
    ['2 pacifiers from different brands', '2 מוצצים ממותגים שונים', E],
    ['Bottle warmer', 'מחמם בקבוקים'],
    ['Formula maker (Baby Brezza)', 'בר להכנת תמ"ל baby brezza'],
    ['Thermos for boiled water', 'תרמוס למים רתוחים'],
  ]),
  category('mom', '🤱', 'For mom', 'לאמא שלי', [
    ['2 maternity & nursing bras', '2 חזיות הריון והנקה', E],
    ['2 packs of nursing pads', '2 חבילות פדים להנקה', E],
    ['Nipple cream', 'משחה לפטמות', E],
    ['Disposable underwear', 'תחתונים חד פעמיים', E],
    ['Nursing pillow', 'כרית הנקה'],
    ['Nursing cover', 'סינר הנקה'],
    ['Breast pump', 'משאבת הנקה'],
    ['Milk storage bags', 'שקיות אחסון לחלב'],
    ['Belly massage oil', 'שמן עיסוי לאיזור הבטן'],
  ]),
  category('play', '🧸', 'Play & development', 'משחק והתפתחות', [
    ['Black & white sensory book', 'ספר התפתחותי שחור לבן', E],
    ['Musical mobile', 'מובייל עם מוסיקה מרגיעה'],
    ['Activity gym', 'משטח פעילות'],
    ['Bouncer', 'טרמפולינה'],
    ['Baby swing', 'נדנדה'],
  ]),
]

// Shilav's hospital bag list has no recommended/extended split, so every item is essential.
const bagCategory = (id, emoji, en, he, items) =>
  category(id, emoji, en, he, items.map(([itemEn, itemHe]) => [itemEn, itemHe, E]))

export const hospitalBag = [
  bagCategory('labor', '🏥', 'Labor bag', 'רשימת תיק לידה', [
    ['Pregnancy record incl. latest tests', 'כרטיס מעקב הריון כולל בדיקות אחרונות'],
    ['ID and HMO card', 'תעודת זהות וכרטיס קופ"ח'],
    ['Birth plan (if you have one)', 'תכנית לידה (אם יש)'],
    ['Phone and charger', 'טלפון נייד ומטען'],
    ['Cord blood collection kit', 'ערכת איסוף דם טבורי'],
    ['Cash', 'כסף מזומן'],
    ['Almond oil (perineal massage)', 'בקבוק שמן שקדים (לעיסוי פרינאום)'],
    ['Wet wipes to freshen up', 'מגבונים לחים לרענון הפנים והגוף'],
    ['Favorite music playlist', 'פלייליסט מוזיקה אהובה'],
    ['Hair ties', 'גומיות לאיסוף השיער'],
    ['Energy bars and snacks', 'חטיפי אנרגיה ונשנושים'],
    ['Water bottle with sport cap', 'בקבוק מים עם פיית ספורט (למניעת נזילה בעת שכיבה)'],
    ['Eye mask and earplugs', 'כיסוי עיניים ואטמי אוזניים'],
    ['Socks for the delivery room', 'גרביים לחדר הלידה'],
  ]),
  bagCategory('comfort', '🩱', 'Clothes & comfort', 'בגדים ונוחות', [
    ['Light shirt / nightgown / tank top', 'חולצה/כותונת לילה/גופיה קלילה'],
    ['Absorbent postpartum underwear', 'תחתונים סופגים לאחר לידה'],
    ['Pair of socks', 'זוג גרביים'],
    ['Comfy slippers / flip-flops', 'נעלי בית נוחות / כפכפים'],
    ['Comfortable going-home clothes', 'בגדים נוחים ליציאה הביתה'],
  ]),
  bagCategory('hygiene', '🪥', 'Hygiene', 'היגיינה', [
    ['Body wash', 'תחליב רחצה לגוף'],
    ['Shampoo / conditioner', 'שמפו/מרכך לשיער'],
    ['Toothbrush and toothpaste', 'מברשת ומשחת שיניים'],
    ['Hairbrush', 'מברשת לשיער'],
    ['Towels / bathrobe', 'מגבת פנים וגוף/חלוק רחצה'],
    ['Shower flip-flops', 'כפכפים למקלחת'],
    ['Heavy-flow maternity pads', 'חבילת פדים לספיגה מוגברת'],
    ['Lip balm', 'שפתון ליובש'],
  ]),
  bagCategory('nursing', '🤍', 'First feed', 'עבור ההנקה הראשונה', [
    ['Nursing bras', 'חזיות הנקה'],
    ['Nursing pads', 'רפידות הנקה'],
    ['Nipple cream', 'משחה לפטמות'],
    ['Nursing pillow', 'כרית הנקה'],
    ['Breast pump', 'משאבת הנקה'],
    ['Nursing cover', 'סינר הנקה'],
  ]),
]
