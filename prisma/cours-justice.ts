/**
 * Ministry of Justice concours of 31 January 2027 (هيئة كتابة الضبط): منتدب قضائي د2
 * (العلوم القانونية، البيئة), محرر قضائي د3 (الهندسة المدنية، الهندسة الكهربائية),
 * محرر قضائي د4 (كتابة الإدارة / التدبير، ميكانيك السيارات / مرشد السياقة).
 * Written test: 1h30, coefficient 5, on the justice system, the duties of the grade or the
 * specialty. No past paper has been published: all questions are original.
 */
import type { ExamDef, LessonDef } from "./content";

// ───────────────────────── Common: justice system and court registry ─────────────────────────

export const jusSystemeJustice: ExamDef = {
  title: "منظومة العدالة بالمغرب (اختبار مشترك لمباريات كتابة الضبط)",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "كم عدد المديريات المركزية بوزارة العدل حسب المرسوم 2.22.400؟", options: ["9 مديريات", "8 مديريات", "7 مديريات", "6 مديريات"], answer: 1, explanation: "المادة 3 من المرسوم 2.22.400 (صيغة 2024): 8 مديريات، إضافة إلى الكتابة العامة والمفتشية العامة. ويعتبر المعهد الوطني لكتابة الضبط والمهن القانونية والقضائية في حكم مديرية مركزية (المادة 13 مكررة). سؤال من مباراة 14 يونيو 2026." },
    { text: "دخل القانون 38.15 المتعلق بالتنظيم القضائي حيز التنفيذ في:", options: ["يناير 2023", "يناير 2022", "يناير 2021", "يوليوز 2022"], answer: 0, explanation: "نشر بالجريدة الرسمية في 14 يوليوز 2022 ودخل حيز التنفيذ بعد ستة أشهر، أي في 15 يناير 2023. سؤال من مباراة 14 يونيو 2026." },
    { text: "المؤسسة المكلفة بالتكوين الأساسي والمستمر لموظفي هيئة كتابة الضبط هي:", options: ["المعهد الوطني لكتابة الضبط والمهن القانونية والقضائية", "المعهد العالي للقضاء", "المدرسة الوطنية العليا للإدارة", "المعهد العالي للإدارة"], answer: 0, explanation: "المادة 13 مكررة من المرسوم 2.22.400. أما المعهد العالي للقضاء فيكوّن القضاة ويتبع المجلس الأعلى للسلطة القضائية (القانون 37.22). سؤال من مباراة 14 يونيو 2026." },
    { text: "تشتمل هيئة كتابة الضبط على الأطر التالية:", options: ["المنتدبون القضائيون والمحررون القضائيون وكتاب الضبط", "القضاة والمفوضون القضائيون وكتاب الضبط", "المتصرفون والتقنيون والمساعدون الإداريون", "المنتدبون القضائيون والمفوضون القضائيون"], answer: 0, explanation: "المادة 5 من المرسوم 2.11.473. المفوض القضائي يمارس مهنة حرة (القانون 81.03) والقضاة هيئة مستقلة. سؤال من مباراة 14 يونيو 2026 (بالفرنسية: administrateur judiciaire = منتدب قضائي)." },
    { text: "القانون المتعلق بالتنظيم القضائي للمملكة هو:", options: ["القانون رقم 38.15", "القانون رقم 31.13", "القانون رقم 81.03", "القانون رقم 70.03"], answer: 0, explanation: "صدر سنة 2022 وأعاد تنظيم المحاكم وأحدث أقساما متخصصة داخل المحاكم الابتدائية." },
    { text: "يرأس المجلس الأعلى للسلطة القضائية:", options: ["وزير العدل", "الملك", "رئيس الحكومة", "الرئيس الأول لمحكمة النقض"], answer: 1, explanation: "الفصل 115 من الدستور؛ والرئيس المنتدب هو الرئيس الأول لمحكمة النقض." },
    { text: "القانون التنظيمي المتعلق بالمجلس الأعلى للسلطة القضائية هو:", options: ["100.13", "106.13", "33.17", "38.15"], answer: 0, explanation: "القانون التنظيمي 106.13 يتعلق بالنظام الأساسي للقضاة." },
    { text: "منذ القانون 33.17 (2017) أصبحت رئاسة النيابة العامة مسندة إلى:", options: ["وزير العدل", "الوكيل العام للملك لدى محكمة النقض", "رئيس المحكمة الابتدائية", "المدير العام للأمن الوطني"], answer: 1, explanation: "تكريسا لاستقلال النيابة العامة عن السلطة التنفيذية." },
    { text: "أعلى هيئة قضائية في التنظيم القضائي العادي هي:", options: ["محكمة الاستئناف", "محكمة النقض", "المحكمة الدستورية", "المجلس الأعلى للحسابات"], answer: 1, explanation: "المحكمة الدستورية ليست جزءا من التنظيم القضائي العادي." },
    { text: "يعتبر من محاكم الدرجة الأولى:", options: ["المحاكم الابتدائية والإدارية والتجارية", "محاكم الاستئناف", "محكمة النقض", "المجلس الأعلى للحسابات"], answer: 0, explanation: "محاكم الدرجة الثانية: محاكم الاستئناف ومحاكم الاستئناف الإدارية والتجارية." },
    { text: "تختص وزارة العدل بعد استقلال السلطة القضائية أساسا بـ:", options: ["التدبير الإداري والمالي للمحاكم وتدبير شؤون موظفي كتابة الضبط", "إصدار الأحكام", "تعيين القضاة وترقيتهم", "رئاسة النيابة العامة"], answer: 0, explanation: "الوضعية المهنية للقضاة من اختصاص المجلس الأعلى للسلطة القضائية." },
    { text: "ينص الدستور على أن القاضي:", options: ["لا يلزم إلا بتطبيق القانون", "يتلقى التعليمات من وزير العدل", "يعين من طرف البرلمان", "يجوز عزله دون مسطرة"], answer: 0, explanation: "الفصل 110؛ والفصل 109 يمنع كل تدخل في القضايا المعروضة على القضاء." },
    { text: "الحق في التقاضي مكفول دستوريا بموجب الفصل:", options: ["118", "27", "47", "154"], answer: 0, explanation: "حق التقاضي مضمون لكل شخص للدفاع عن حقوقه ومصالحه التي يحميها القانون." },
    { text: "مهنة المفوضين القضائيين المكلفين بالتبليغ والتنفيذ ينظمها القانون:", options: ["81.03", "38.15", "28.08", "16.03"], answer: 0, explanation: "القانون 28.08 ينظم مهنة المحاماة، و16.03 خطة العدالة." },
    { text: "ميثاق إصلاح منظومة العدالة صدر سنة:", options: ["2013", "2003", "2019", "2023"], answer: 0, explanation: "بعد الحوار الوطني حول إصلاح منظومة العدالة؛ من أهدافه استقلال السلطة القضائية وتحديث الإدارة القضائية." },
    { text: "تعد الجلسات علنية كقاعدة عامة، ما لم:", options: ["يقرر القانون خلاف ذلك", "يطلب الخصم ذلك فقط", "يكن الحكم في الصيف", "يكن القاضي مستعجلا"], answer: 0, explanation: "الفصل 123 من الدستور: علنية الجلسات إلا في الحالات المنصوص عليها قانونا." },
    { text: "تعليل الأحكام والنطق بها في جلسة علنية:", options: ["واجب دستوري (الفصل 125)", "اختياري", "خاص بالقضايا الجنائية", "خاص بمحكمة النقض"], answer: 0, explanation: "ويجب أن تصدر الأحكام وتنفذ باسم الملك وطبقا للقانون (الفصل 124)." },
    { text: "مؤسسة الوسيط تعنى أساسا بـ:", options: ["الدفاع عن الحقوق في علاقة المرتفقين بالإدارة", "إصدار الأحكام", "مراقبة الانتخابات", "تسيير المحاكم"], answer: 0, explanation: "الفصل 162 من الدستور." },
    { text: "يختص قضاء القرب بـ:", options: ["القضايا البسيطة ذات القيمة المحدودة", "الجنايات الخطيرة", "النزاعات الإدارية الكبرى", "الطعون بالنقض"], answer: 0, explanation: "أصبح قسما داخل المحاكم الابتدائية في إطار التنظيم القضائي الجديد." },
  ],
};

export const jusMahamGreffe: ExamDef = {
  title: "مهام هيئة كتابة الضبط: السجلات، التبليغ، التنفيذ والرسوم القضائية",
  lang: "ar",
  durationMin: 15,
  common: true,
  questions: [
    { text: "النظام الأساسي الخاص بهيئة كتابة الضبط صدر بموجب المرسوم:", options: ["2.11.473", "2.02.376", "2.22.431", "2.05.1367"], answer: 0, explanation: "مرسوم 14 شتنبر 2011، ويحدد درجات المنتدبين والمحررين القضائيين ومهامهم." },
    { text: "من المهام الأساسية للمحرر القضائي:", options: ["مسك السجلات وتحرير محاضر الجلسات وتلقي الإجراءات", "إصدار الأحكام", "تمثيل النيابة العامة", "الدفاع عن الأطراف"], answer: 0, explanation: "المنتدب القضائي يضطلع أيضا بمهام التأطير والإشراف على مصالح كتابة الضبط." },
    { text: "حضور كاتب الضبط في الجلسة:", options: ["إلزامي لصحة الجلسة وتحرير محضرها", "اختياري", "ممنوع", "مقتصر على القضايا المدنية"], answer: 0, explanation: "محضر الجلسة يوقعه الرئيس وكاتب الضبط." },
    { text: "أجل الاستئناف في القضايا المدنية طبقا للفصل 134 من قانون المسطرة المدنية هو:", options: ["30 يوما من تاريخ التبليغ", "10 أيام", "60 يوما", "15 يوما من النطق"], answer: 0, explanation: "في المادة الزجرية يكون أجل الاستئناف عموما 10 أيام من تاريخ صدور الحكم." },
    { text: "التبليغ في المادة المدنية يتم بواسطة:", options: ["المفوض القضائي أو أعوان كتابة الضبط أو بالطريقة الإدارية أو بالبريد المضمون", "الهاتف فقط", "الجريدة فقط", "المحامي فقط"], answer: 0, explanation: "الفصل 37 من قانون المسطرة المدنية؛ ويحرر بشأنه شهادة التسليم." },
    { text: "الصيغة التنفيذية تسلم عادة:", options: ["مرة واحدة للطرف المحكوم لصالحه", "لكل الأطراف دون قيد", "للمحكوم عليه", "للشهود"], answer: 0, explanation: "لا تسلم نسخة تنفيذية ثانية إلا بأمر من رئيس المحكمة في حالات محددة." },
    { text: "الحجز الذي يهدف إلى وضع يد القضاء على أموال المدين لمنعه من التصرف فيها إضرارا بالدائن هو:", options: ["الحجز التحفظي", "الحجز الارتهاني", "الحجز التنفيذي فقط", "الإكراه البدني"], answer: 0, explanation: "قد يتحول إلى حجز تنفيذي بعد الحصول على سند تنفيذي." },
    { text: "تؤدى الرسوم القضائية عند:", options: ["إيداع المقال أو الطلب بصندوق المحكمة", "صدور الحكم النهائي فقط", "نهاية السنة", "لا تؤدى أبدا"], answer: 0, explanation: "مع وجود إعفاءات قانونية، منها المساعدة القضائية." },
    { text: "المساعدة القضائية تمكن:", options: ["المعوزين من التقاضي دون أداء الرسوم القضائية", "القضاة من الترقية", "المحامين من الإعفاء الضريبي", "كتاب الضبط من التعويض"], answer: 0, explanation: "يمنحها مكتب المساعدة القضائية وفق شروط محددة." },
    { text: "السجل العدلي (السجل العدلي المحلي) يمسك بكتابة ضبط:", options: ["المحكمة الابتدائية لمحل ولادة الشخص", "محكمة النقض لكل المواطنين", "الجماعة", "مركز الشرطة"], answer: 0, explanation: "أما المولودون خارج المغرب أو مجهولو محل الولادة فيمسك سجلهم بالسجل العدلي المركزي." },
    { text: "السجل التجاري المحلي يمسكه:", options: ["كتابة الضبط بالمحكمة التجارية أو المحكمة الابتدائية المختصة", "الجماعة", "المركز الجهوي للاستثمار وحده", "الخزينة العامة"], answer: 0, explanation: "يمسك السجل التجاري المركزي المكتب المغربي للملكية الصناعية والتجارية." },
    { text: "منصة الخدمات الرقمية لتتبع الملفات القضائية التابعة لوزارة العدل هي:", options: ["mahakim.ma", "chikaya.ma", "watiqa.ma", "tax.gov.ma"], answer: 0, explanation: "تمكن من تتبع الملفات ومآلها والاطلاع على الجلسات، في إطار التحول الرقمي للعدالة." },
    { text: "حفظ الملفات بعد البت فيها يتم في:", options: ["أرشيف المحكمة وفق قواعد الحفظ والآجال المحددة", "مكتب القاضي", "بيت المتقاضي", "سلة المهملات"], answer: 0, explanation: "مع التطبيق التدريجي لرقمنة الأرشيف القضائي." },
    { text: "من واجبات موظف كتابة الضبط:", options: ["كتمان السر المهني والحياد وحسن استقبال المرتفقين", "إبداء رأيه في القضايا للمتقاضين", "قبول الهدايا من الأطراف", "تسليم الوثائق دون إذن"], answer: 0, explanation: "يخضع للنظام الأساسي العام للوظيفة العمومية ولمدونة الأخلاقيات." },
    { text: "التعرض على حكم غيابي في المادة المدنية يقدم داخل أجل:", options: ["10 أيام من تاريخ التبليغ", "30 يوما", "شهرين", "سنة"], answer: 0, explanation: "الفصل 130 من قانون المسطرة المدنية." },
  ],
};

export const lessonGreffe: LessonDef = {
  title: "هيئة كتابة الضبط: النظام الأساسي والدرجات والمهام",
  lang: "ar",
  content: `# الإطار القانوني
النظام الأساسي الخاص بهيئة كتابة الضبط: المرسوم 2.11.473 (14 شتنبر 2011)
النظام الأساسي العام للوظيفة العمومية (ظهير 24 فبراير 1958)
# الدرجات المعنية بمباريات 31 يناير 2027
@org هيئة كتابة الضبط
كتابة الضبط
- المنتدبون القضائيون
-- منتدب قضائي من الدرجة الثانية ~ السلم 11، ماستر أو ما يعادله
-- منتدب قضائي من الدرجة الثالثة ~ السلم 10، إجازة
- المحررون القضائيون
-- محرر قضائي من الدرجة الثالثة ~ السلم 9، دبلوم تقني متخصص أو ما يعادله
-- محرر قضائي من الدرجة الرابعة ~ السلم 8، دبلوم تقني
@end
# المهام
تلقي المقالات والشكايات وتسجيلها في السجلات وفتح الملفات
حضور الجلسات وتحرير المحاضر، وتهييء الملفات للقضاة
التبليغ والتنفيذ وتتبع المآل
استخلاص الرسوم القضائية والغرامات وتسيير صندوق المحكمة
مسك السجل العدلي والسجل التجاري وتسليم النسخ والشهادات
المنتدب القضائي: التأطير والإشراف على المصالح، ومهام رئيس كتابة الضبط أو رئيس مصلحة
التقنيون (محررون في الهندسة والكهرباء والميكانيك): صيانة البنايات والتجهيزات وتتبع الأشغال وتسيير حظيرة السيارات
# الأخلاقيات
السر المهني، الحياد، النزاهة، حسن الاستقبال، احترام الآجال
! سؤال متوقع: «ما الدور الذي تقوم به كتابة الضبط في تحقيق النجاعة القضائية؟»`,
};

export const lessonOrg3815: LessonDef = {
  title: "التنظيم القضائي الجديد: القانون 38.15 ومؤسسات العدالة",
  lang: "ar",
  content: `# المؤسسات
@org منظومة العدالة
العدالة بالمغرب
- المجلس الأعلى للسلطة القضائية
-- يرأسه الملك ~ الرئيس المنتدب: الرئيس الأول لمحكمة النقض (القانون التنظيمي 100.13)
- رئاسة النيابة العامة
-- الوكيل العام للملك لدى محكمة النقض (القانون 33.17)
- وزارة العدل
-- التدبير الإداري والمالي للمحاكم ~ تدبير موظفي كتابة الضبط
@end
# هرم المحاكم
@pyramid درجات التقاضي
- محكمة النقض
- محاكم الاستئناف، ومحاكم الاستئناف الإدارية والتجارية
- المحاكم الابتدائية والإدارية والتجارية، وأقسام قضاء القرب وقضاء الأسرة
@end
# أهم مستجدات القانون 38.15 (2022)
توحيد مبادئ التنظيم القضائي: استقلال القضاء، وحدة القضاء، الحق في التقاضي، الولوج المستنير
إحداث أقسام متخصصة داخل المحاكم الابتدائية (قضاء القرب، قضاء الأسرة، أقسام تجارية وإدارية)
تحديد مهام الكتابة العامة للمحكمة وهيئة كتابة الضبط والإدارة القضائية
# مبادئ دستورية
استقلال السلطة القضائية (الفصل 107)، لا يلزم القاضي إلا بتطبيق القانون (110)، حق التقاضي (118)، علنية الجلسات (123)، تعليل الأحكام (125)
! احفظ الأرقام الخمسة: 38.15، 100.13، 106.13، 33.17، 2.11.473.`,
};

export const lessonTablighTanfidh: LessonDef = {
  title: "المساطر العملية لكتابة الضبط: التبليغ والتنفيذ والآجال والرسوم",
  lang: "ar",
  content: `# مسار الملف المدني داخل المحكمة
@flow من المقال إلى التنفيذ
- إيداع المقال وأداء الرسوم القضائية
- التسجيل وفتح الملف وتعيين القاضي المقرر
- استدعاء الأطراف وتبليغهم
- الجلسات وتحرير المحاضر
- النطق بالحكم وتحريره
- تبليغ الحكم وسريان آجال الطعن
- تسليم النسخة التنفيذية وفتح ملف التنفيذ
@end
# التبليغ
طرقه: المفوض القضائي (القانون 81.03)، عون كتابة الضبط، الطريقة الإدارية، البريد المضمون، والتبليغ الإلكتروني في إطار الرقمنة
شهادة التسليم: تحمل تاريخ التبليغ وهوية المتسلم وتوقيعه
# الآجال الأساسية (المسطرة المدنية)
التعرض على الحكم الغيابي: 10 أيام من التبليغ
الاستئناف: 30 يوما من التبليغ
النقض: 30 يوما من التبليغ
في المادة الزجرية: الاستئناف عموما 10 أيام من صدور الحكم
# التنفيذ
السند التنفيذي والصيغة التنفيذية؛ الحجز التحفظي ثم التنفيذي؛ البيع بالمزاد العلني؛ محضر الامتناع
# الرسوم والصندوق
الرسوم القضائية تؤدى عند الإيداع؛ المساعدة القضائية للمعوزين؛ استخلاص الغرامات والمصاريف
! تابع مستجدات قانون المسطرة المدنية الجديد قبل المباراة: بعض الآجال والإجراءات قد تكون عدلت.`,
};

export const lessonJusticeNumerique: LessonDef = {
  title: "التحول الرقمي للعدالة: المحكمة الرقمية والخدمات عن بعد",
  lang: "ar",
  content: `# لماذا الرقمنة؟
تسريع البت، تقريب العدالة من المرتفق، الشفافية، تقليص التنقل والورق
# أهم الخدمات
@mind المحكمة الرقمية
الخدمات الرقمية
- تتبع الملفات
-- بوابة mahakim.ma
- التقاضي عن بعد
-- جلسات المعتقلين عن بعد منذ 2020
- الأداء الإلكتروني
-- الرسوم والغرامات
- الوثائق
-- طلب السجل العدلي والنسخ إلكترونيا
- التبليغ الإلكتروني
@end
# الإطار القانوني
القانون 43.20 المتعلق بخدمات الثقة بشأن المعاملات الإلكترونية (التوقيع الإلكتروني)
القانون 09.08 لحماية المعطيات الشخصية
القانون 55.19 لتبسيط المساطر الإدارية
# دور موظف كتابة الضبط
إدخال المعطيات بدقة، احترام السرية، مواكبة المرتفقين، تأمين الحسابات وكلمات المرور
! سؤال متوقع: «كيف تساهم الرقمنة في تحسين خدمات كتابة الضبط؟» أجب بأمثلة ملموسة.`,
};

export const lessonMethodeJustice: LessonDef = {
  title: "مباريات العدل 31 يناير 2027: الشكل والمنهجية والأسئلة المتوقعة",
  lang: "ar",
  content: `# ما نعرفه عن المباريات
منتدب قضائي د2 (100 منصب): العلوم القانونية 96، العلوم والتقنيات في مجال البيئة 4
محرر قضائي د3 (30 منصبا): الهندسة المدنية أو الأشغال 20، الهندسة الكهربائية 10
محرر قضائي د4 (90 منصبا): كتابة الإدارة أو مساعد إداري (التدبير) 40، ميكانيك السيارات أو مرشد تعليم السياقة 50
الاختبار الكتابي: الأحد 31 يناير 2027، ساعة ونصف، المعامل 5، يتعلق بمنظومة العدالة أو مهام الدرجة أو التخصص
الاختبار الشفوي أو التطبيقي: من 15 إلى 30 دقيقة، المعامل 3
! هذه المعطيات منقولة عن مواقع إخبارية: تحقق دائما من الإعلان الرسمي على drh.justice.gov.ma.
# كيف تقسم الساعة والنصف
@flow تدبير الوقت
- 10 دقائق: قراءة كل الأسئلة وتحديد السهل منها
- 60 دقيقة: الإجابة بدءا بما تتقنه
- 15 دقيقة: المراجعة والتأكد من الأرقام والتواريخ
- 5 دقائق: احتياط
@end
# المحاور التي ينبغي مراجعتها
منظومة العدالة (38.15، المجلس الأعلى للسلطة القضائية، رئاسة النيابة العامة)
مهام كتابة الضبط (السجلات، التبليغ، التنفيذ، الرسوم، السجل العدلي)
تخصصك: القانون، البيئة، الهندسة المدنية، الكهرباء، التدبير، الميكانيك والسياقة
# أسئلة مقالية متوقعة
دور كتابة الضبط في تحقيق النجاعة القضائية
أثر التحول الرقمي على خدمات المحاكم
صيانة بنايات المحاكم وتجهيزاتها (للتقنيين)
تدبير حظيرة السيارات ومصاريفها (لتخصص الميكانيك)`,
};

// ───────────────────────── Environment ─────────────────────────

export const jusEnvironnement: ExamDef = {
  title: "Droit et techniques de l'environnement au Maroc",
  lang: "fr",
  durationMin: 15,
  questions: [
    { text: "La Charte nationale de l'environnement et du développement durable a été adoptée par la loi-cadre :", options: ["n° 99.12 (2014)", "n° 11.03 (2003)", "n° 36.15 (2016)", "n° 28.00 (2006)"], answer: 0, explanation: "Elle consacre notamment les principes de prévention, de précaution, de responsabilité et du pollueur-payeur." },
    { text: "La loi n° 11.03 porte sur :", options: ["La protection et la mise en valeur de l'environnement", "La gestion des déchets", "L'eau", "Le littoral"], answer: 0, explanation: "C'est la loi générale de 2003 sur l'environnement." },
    { text: "Les études d'impact (loi 12.03) ont été remplacées en 2020 par la loi relative à l'évaluation environnementale n° :", options: ["49.17", "77.15", "81.12", "13.09"], answer: 0, explanation: "Elle ajoute l'évaluation environnementale stratégique des politiques et programmes et l'audit environnemental." },
    { text: "La gestion des déchets et leur élimination est régie par la loi :", options: ["28.00", "13.03", "36.15", "99.12"], answer: 0, explanation: "Elle classe les déchets (ménagers, industriels, médicaux et pharmaceutiques, dangereux, inertes...)." },
    { text: "La loi n° 36.15 concerne :", options: ["L'eau", "L'air", "Les forêts", "Les énergies renouvelables"], answer: 0, explanation: "Elle a remplacé la loi 10.95 sur l'eau ; les agences de bassins hydrauliques gèrent la ressource." },
    { text: "La loi n° 77.15 interdit :", options: ["La fabrication, l'importation et la commercialisation des sacs en plastique", "Les voitures diesel", "La pêche côtière", "Les décharges contrôlées"], answer: 0, explanation: "Entrée en vigueur le 1er juillet 2016." },
    { text: "Le principe « pollueur-payeur » signifie que :", options: ["Les coûts de prévention et de réparation des pollutions sont supportés par leur auteur", "L'État paie toutes les pollutions", "Les victimes paient", "La pollution est autorisée moyennant une taxe illimitée"], answer: 0, explanation: "Le principe de précaution s'applique même en l'absence de certitude scientifique sur un risque grave." },
    { text: "Le droit à un environnement sain est consacré par la Constitution de 2011 à l'article :", options: ["31", "6", "118", "154"], answer: 0, explanation: "L'article 35 évoque aussi le développement humain durable." },
    { text: "La loi relative au littoral est la loi :", options: ["81.12", "22.07", "12.90", "65.99"], answer: 0, explanation: "Adoptée en 2015 : bande inconstructible, plan national et schémas régionaux du littoral." },
    { text: "La loi relative à la lutte contre la pollution de l'air est la loi :", options: ["13.03", "11.03", "28.00", "49.17"], answer: 0, explanation: "Elle fixe des normes d'émission et de qualité de l'air." },
    { text: "Le Maroc vise une part des énergies renouvelables dans la puissance électrique installée de :", options: ["Plus de 52 % à l'horizon 2030", "10 % en 2030", "100 % en 2025", "20 % en 2050"], answer: 0, explanation: "Exemples : complexe solaire Noor Ouarzazate, parcs éoliens de Tarfaya et Tanger." },
    { text: "Dans le traitement des eaux usées, le traitement biologique (boues activées) vise principalement à :", options: ["Éliminer la pollution organique dissoute grâce aux micro-organismes", "Retirer les gros déchets solides", "Ajouter du chlore pour la boisson", "Dessaler l'eau de mer"], answer: 0, explanation: "Ordre : prétraitement (dégrillage, dessablage), traitement primaire (décantation), secondaire (biologique), tertiaire." },
    { text: "La DBO5 mesure :", options: ["La quantité d'oxygène consommée en 5 jours par la dégradation biologique de la matière organique", "La dureté de l'eau", "La température", "La radioactivité"], answer: 0, explanation: "La DCO mesure l'oxygène nécessaire à l'oxydation chimique ; le rapport DCO/DBO5 renseigne sur la biodégradabilité." },
    { text: "La Conférence des parties sur le climat COP22 s'est tenue à :", options: ["Marrakech en 2016", "Rabat en 2015", "Paris en 2016", "Tanger en 2018"], answer: 0, explanation: "Elle a suivi l'Accord de Paris (COP21, 2015)." },
  ],
};

export const lessonEnvDroit: LessonDef = {
  title: "Droit de l'environnement au Maroc : les textes à connaître",
  lang: "fr",
  content: `# Les fondements
Constitution de 2011 : droit à un environnement sain (article 31), développement humain durable (article 35)
Loi-cadre 99.12 portant Charte nationale de l'environnement et du développement durable (2014)
Stratégie nationale de développement durable (SNDD) à l'horizon 2030
# Les lois sectorielles
@mind Textes environnementaux
Environnement
- Cadre général
-- 11.03 protection et mise en valeur
-- 49.17 évaluation environnementale (remplace 12.03)
- Milieux
-- 36.15 eau
-- 13.03 air
-- 81.12 littoral
- Déchets et pollution
-- 28.00 déchets
-- 77.15 sacs en plastique
- Énergie
-- 13.09 énergies renouvelables
@end
# Les principes
Prévention, précaution, pollueur-payeur, responsabilité, participation, intégration
# Le rôle de la justice
Infractions environnementales constatées par la police de l'environnement ; sanctions pénales et administratives ; réparation du dommage
Pour un délégué judiciaire spécialisé : appui aux juridictions dans les dossiers techniques (expertises, procès-verbaux, suivi)
! Les numéros de loi reviennent souvent en QCM : associez chacun à son domaine.`,
};

export const lessonEnvTech: LessonDef = {
  title: "Techniques de l'environnement : eau, déchets, air, évaluation",
  lang: "fr",
  content: `# Eau
@flow Station d'épuration
- Prétraitement : dégrillage, dessablage, déshuilage
- Traitement primaire : décantation
- Traitement secondaire : biologique (boues activées, lagunage)
- Traitement tertiaire : élimination de l'azote, du phosphore, désinfection
- Gestion des boues
@end
Indicateurs : DBO5, DCO, MES (matières en suspension), pH, azote, phosphore
# Déchets
Hiérarchie : réduire, réutiliser, recycler, valoriser (énergie), éliminer
Décharge contrôlée et centre d'enfouissement technique ; tri à la source ; déchets dangereux et médicaux traités à part
# Air et climat
Polluants : particules fines, NOx, SO₂, CO, ozone ; gaz à effet de serre : CO₂, CH₄, N₂O
Engagements du Maroc : contribution déterminée au niveau national (CDN) et part croissante des énergies renouvelables
# Évaluation environnementale (loi 49.17)
Étude d'impact : état initial, impacts, mesures d'atténuation, programme de suivi ; enquête publique ; acceptabilité environnementale
! Au concours, illustrez avec un exemple marocain : Noor Ouarzazate, recyclage des eaux usées pour l'arrosage, interdiction des sacs plastiques.`,
};

// ───────────────────────── Electrical engineering ─────────────────────────

export const jusElectricite: ExamDef = {
  title: "Électrotechnique et installations électriques des bâtiments",
  lang: "fr",
  durationMin: 20,
  questions: [
    { text: "Une résistance de 46 Ω est alimentée sous 230 V. Le courant vaut :", options: ["5 A", "0,2 A", "10 A", "46 A"], answer: 0, explanation: "Loi d'Ohm : I = U / R = 230 / 46 = 5 A." },
    { text: "La puissance active absorbée par un récepteur monophasé est :", options: ["P = U × I × cos φ", "P = U × I × sin φ", "P = U / I", "P = √3 × U × I"], answer: 0, explanation: "En triphasé équilibré : P = √3 × U × I × cos φ (U tension composée)." },
    { text: "Sur le réseau basse tension marocain, les tensions usuelles sont :", options: ["230 V entre phase et neutre, 400 V entre phases, 50 Hz", "110 V, 60 Hz", "380 V entre phase et neutre", "12 V continu"], answer: 0, explanation: "Fréquence de 50 Hz." },
    { text: "Le dispositif différentiel de 30 mA protège principalement :", options: ["Les personnes contre les contacts indirects et directs", "Les câbles contre les surcharges uniquement", "Contre la foudre", "Contre les baisses de tension"], answer: 0, explanation: "Le disjoncteur magnétothermique protège contre les surcharges et les courts-circuits." },
    { text: "Dans le schéma de liaison à la terre TT :", options: ["Le neutre est relié à la terre et les masses sont reliées à une prise de terre distincte", "Le neutre est isolé", "Le neutre et le conducteur de protection sont confondus", "Il n'y a pas de terre"], answer: 0, explanation: "Le schéma IT (neutre isolé) assure la continuité de service, par exemple dans les blocs opératoires." },
    { text: "La section de cuivre courante pour un circuit de prises 16 A en habitat est :", options: ["2,5 mm²", "0,75 mm²", "1,5 mm²", "10 mm²"], answer: 0, explanation: "Éclairage : 1,5 mm² ; plaque de cuisson : 6 mm² en général." },
    { text: "La vitesse de synchronisme d'un moteur asynchrone à 4 pôles alimenté en 50 Hz est :", options: ["1 500 tr/min", "3 000 tr/min", "1 000 tr/min", "750 tr/min"], answer: 0, explanation: "ns = 60 × f / p, avec p = 2 paires de pôles ; le rotor tourne un peu moins vite (glissement)." },
    { text: "Le rapport de transformation d'un transformateur est :", options: ["m = U2 / U1 = N2 / N1", "m = U1 × U2", "m = I2 / I1", "m = P2 / P1"], answer: 0, explanation: "Pour un transformateur parfait, I2 / I1 = 1 / m." },
    { text: "On améliore le facteur de puissance d'une installation en ajoutant :", options: ["Des batteries de condensateurs", "Des résistances", "Des fusibles", "Des lampes"], answer: 0, explanation: "Cela réduit l'énergie réactive facturée et le courant dans les câbles." },
    { text: "Un appareil de classe II se reconnaît à :", options: ["Sa double isolation, sans raccordement à la terre", "Son raccordement obligatoire à la terre", "Sa très basse tension", "Son interrupteur rouge"], answer: 0, explanation: "Symbole : deux carrés concentriques." },
    { text: "Dans l'indice IP 54, le chiffre 5 indique :", options: ["La protection contre la poussière", "La protection contre l'eau", "La puissance", "La tension"], answer: 0, explanation: "Premier chiffre : solides et poussières ; second : liquides." },
    { text: "Un onduleur (ASI) dans un tribunal sert à :", options: ["Maintenir l'alimentation des équipements sensibles (serveurs, informatique) pendant une coupure", "Augmenter la tension du réseau", "Remplacer le tableau électrique", "Mesurer la consommation"], answer: 0, explanation: "Le groupe électrogène, avec un inverseur de sources, prend le relais pour les coupures longues." },
    { text: "Un système de sécurité incendie (SSI) comprend notamment :", options: ["Détecteurs, centrale d'alarme, déclencheurs manuels et diffuseurs sonores", "Seulement des extincteurs", "Uniquement des caméras", "Des prises électriques"], answer: 0, explanation: "Les courants faibles regroupent aussi le contrôle d'accès, la vidéosurveillance et le câblage informatique." },
    { text: "L'énergie consommée par un appareil de 2 000 W fonctionnant 3 heures est :", options: ["6 kWh", "0,6 kWh", "60 kWh", "2 kWh"], answer: 0, explanation: "E = P × t = 2 kW × 3 h." },
    { text: "Avant d'intervenir sur un tableau électrique, la première règle de sécurité est :", options: ["La consignation : séparer, condamner, identifier, vérifier l'absence de tension, mettre à la terre", "Porter des gants seulement", "Travailler sous tension avec prudence", "Prévenir après l'intervention"], answer: 0, explanation: "Seul un personnel habilité peut intervenir." },
  ],
};

export const lessonElectricite: LessonDef = {
  title: "Électrotechnique : lois, machines et formules",
  lang: "fr",
  content: `# Lois fondamentales
Loi d'Ohm U = R × I ; puissance P = U × I (continu) ; énergie E = P × t (kWh)
Monophasé : P = U × I × cos φ ; Q = U × I × sin φ ; S = U × I
Triphasé équilibré : P = √3 × U × I × cos φ (U tension composée, 400 V)
# Machines
@mind Machines électriques
Machines
- Transformateur
-- m = U2/U1 = N2/N1
-- pertes fer et pertes cuivre
- Moteur asynchrone
-- ns = 60 f / p
-- glissement g = (ns − n) / ns
-- démarrage étoile-triangle
- Machine à courant continu
-- vitesse liée à la tension d'induit
@end
# Compensation de l'énergie réactive
Condensateurs pour relever le cos φ ; tan φ = Q / P
# Exemple
Moteur triphasé 400 V, 10 A, cos φ = 0,85 : P = 1,732 × 400 × 10 × 0,85 ≈ 5,9 kW
! Écrivez toujours la formule, puis l'application numérique avec les unités.`,
};

export const lessonInstallElec: LessonDef = {
  title: "Installations électriques des bâtiments : protection, terre, maintenance",
  lang: "fr",
  content: `# De l'arrivée au circuit
@flow Architecture d'une installation
- Branchement du distributeur et compteur
- Disjoncteur de branchement (avec différentiel)
- Tableau général : interrupteurs différentiels 30 mA
- Disjoncteurs divisionnaires par circuit
- Circuits : éclairage 1,5 mm², prises 2,5 mm², circuits spécialisés
@end
# Protections
Surcharges et courts-circuits : disjoncteur magnétothermique ou fusible
Personnes : dispositif différentiel 30 mA ; liaison équipotentielle
Foudre : parafoudre
# Schémas de liaison à la terre
TT : neutre à la terre, masses à une terre distincte (le plus répandu en distribution publique)
TN : masses reliées au neutre ; IT : neutre isolé ou impédant (continuité de service)
# Bâtiments publics (tribunaux)
Éclairage de sécurité, SSI, onduleurs pour l'informatique, groupe électrogène, contrôle d'accès, vidéosurveillance
# Maintenance
Préventive : contrôle des serrages, thermographie, essais des différentiels, vérification des terres
Corrective : diagnostic, consignation, réparation, remise en service et compte rendu
! Pour l'oral : savoir expliquer les étapes de la consignation.`,
};

// ───────────────────────── Mechanics and driving instruction ─────────────────────────

export const jusMecaConduite: ExamDef = {
  title: "الميكانيك وقانون السير وتعليم السياقة",
  lang: "ar",
  durationMin: 15,
  questions: [
    { text: "مدونة السير على الطرق صدرت بموجب القانون:", options: ["52.05", "103.14", "38.15", "16.99"], answer: 0, explanation: "دخلت حيز التنفيذ سنة 2010، وأدخلت رخصة السياقة بالنقط." },
    { text: "الرصيد الأولي للنقط في رخصة السياقة النهائية هو:", options: ["30 نقطة", "12 نقطة", "20 نقطة", "50 نقطة"], answer: 0, explanation: "تخصم النقط حسب خطورة المخالفات، ويمكن استرجاع بعضها." },
    { text: "الوكالة الوطنية للسلامة الطرقية (NARSA) أحدثت بموجب القانون:", options: ["103.14", "52.05", "28.00", "81.03"], answer: 0, explanation: "تتولى تدبير السلامة الطرقية ورخص السياقة والتسجيل والمراقبة التقنية." },
    { text: "السرعة القصوى المسموح بها على الطريق السيار للسيارات الخفيفة هي:", options: ["120 كلم/س", "100 كلم/س", "140 كلم/س", "90 كلم/س"], answer: 0, explanation: "100 كلم/س خارج التجمعات العمرانية و60 كلم/س داخلها كقاعدة عامة، ما لم تحدد علامة سرعة أخرى." },
    { text: "رخصة السياقة من الصنف «ب» تخول سياقة:", options: ["السيارات التي لا يتجاوز وزنها الإجمالي 3500 كلغ ولا يتجاوز عدد مقاعدها 9 بما فيها السائق", "الشاحنات الثقيلة", "الحافلات", "الدراجات النارية الكبيرة"], answer: 0, explanation: "الصنف C للشاحنات، والصنف D لنقل الأشخاص." },
    { text: "في غياب علامة أو إشارة، الأسبقية في التقاطع تكون:", options: ["للقادم من اليمين", "للقادم من اليسار", "للسيارة الأكبر", "للأسرع"], answer: 0, explanation: "قاعدة الأسبقية لليمين، مع استثناءات مثل المدارات التي تحمل علامة." },
    { text: "تتكون دورة المحرك رباعي الأشواط من:", options: ["السحب، الضغط، الاحتراق والتمدد، العادم", "الحقن والتبريد فقط", "الضغط والعادم فقط", "الشحن والتفريغ الكهربائي"], answer: 0, explanation: "في محرك الديزل يشتعل الوقود ذاتيا بفعل الضغط، وفي محرك البنزين بشمعة الإشعال." },
    { text: "نظام ABS يمنع:", options: ["انغلاق العجلات عند الفرملة القوية", "ارتفاع حرارة المحرك", "تفريغ البطارية", "تآكل الإطارات بسبب الضغط"], answer: 0, explanation: "يحافظ على إمكانية توجيه السيارة أثناء الفرملة." },
    { text: "دور القابض (الأمبرياج) هو:", options: ["وصل وفصل حركة المحرك عن علبة السرعات", "تبريد المحرك", "شحن البطارية", "إضاءة لوحة القيادة"], answer: 0, explanation: "يمكن من تغيير السرعات والانطلاق دون توقف المحرك." },
    { text: "منفذ التشخيص الإلكتروني الموحد في السيارات الحديثة يسمى:", options: ["OBD", "ABS", "ESP", "GPS"], answer: 0, explanation: "يسمح بقراءة رموز الأعطال بواسطة جهاز التشخيص." },
    { text: "تدبير حظيرة سيارات المحكمة يقتضي خاصة:", options: ["مسك بطاقة لكل سيارة وتتبع الصيانة الدورية والاستهلاك والوثائق", "ترك الصيانة إلى حين العطب", "استعمال السيارات لأغراض شخصية", "إلغاء التأمين"], answer: 0, explanation: "الوثائق: البطاقة الرمادية، التأمين، المراقبة التقنية، الضريبة عند الاقتضاء، سجل الصيانة." },
    { text: "مسافة التوقف تساوي:", options: ["مسافة رد الفعل + مسافة الفرملة", "مسافة الفرملة فقط", "طول السيارة", "مسافة الأمان ناقص الفرملة"], answer: 0, explanation: "تزداد مع السرعة والطريق المبللة والتعب." },
    { text: "في تعليم السياقة، يبدأ المرشد عادة بـ:", options: ["التحكم في السيارة في مكان هادئ قبل الانتقال إلى حركة المرور", "السياقة على الطريق السيار مباشرة", "الامتحان النهائي", "السياقة الليلية"], answer: 0, explanation: "التدرج: التحكم، ثم قواعد السير، ثم المواقف المعقدة، مع التقويم المستمر." },
    { text: "حزام السلامة إجباري:", options: ["للسائق والركاب في المقاعد الأمامية والخلفية", "للسائق فقط", "خارج المدن فقط", "على الطريق السيار فقط"], answer: 0, explanation: "بالإضافة إلى قواعد خاصة بالأطفال." },
  ],
};

export const lessonCodeRoute: LessonDef = {
  title: "مدونة السير وتعليم السياقة: ما يجب معرفته",
  lang: "ar",
  content: `# الإطار القانوني
مدونة السير على الطرق: القانون 52.05 (دخلت حيز التنفيذ سنة 2010)
الوكالة الوطنية للسلامة الطرقية (NARSA): القانون 103.14
# رخصة السياقة
الأصناف: A (الدراجات النارية)، B (السيارات الخفيفة إلى 3500 كلغ)، C (الشاحنات)، D (نقل الأشخاص)، E (المقطورات)
رخصة بالنقط: رصيد أولي 30 نقطة للرخصة النهائية
# قواعد أساسية
السرعة: 120 كلم/س على الطريق السيار، 100 خارج التجمعات العمرانية، 60 داخلها، ما لم تحدد علامة غير ذلك
الأسبقية لليمين عند غياب علامة؛ حزام السلامة للجميع؛ منع استعمال الهاتف أثناء السياقة
مسافة التوقف = مسافة رد الفعل + مسافة الفرملة
# بيداغوجيا تعليم السياقة
@flow مراحل التكوين
- التحكم في السيارة في مكان هادئ
- قواعد السير والإشارات
- السياقة في حركة المرور
- المواقف الصعبة (المدارات، الطرق السريعة، الليل)
- التقويم والتحضير للامتحان
@end
# تدبير حظيرة السيارات
بطاقة لكل مركبة، الصيانة الوقائية حسب الكيلومترات، تتبع الوقود، الوثائق (البطاقة الرمادية، التأمين، المراقبة التقنية)، سجل الحوادث
! في الشفوي: «ما الإجراءات التي تتخذها لتقليص مصاريف حظيرة السيارات؟»`,
};
