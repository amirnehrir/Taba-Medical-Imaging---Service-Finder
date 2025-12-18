import { RadiologyService } from './types';

// Data extracted from Taba Medical Imaging Center (www.tabamic.com) context
export const radiologyServices: RadiologyService[] = [
  // --- MRI (704...) ---
  {
    id: 1,
    nationalCode: "704000",
    loincNum: "037245-800",
    persianName: "ام آر آی مفصل تمپرومندیبولار - دوطرفه - با کنتراست",
    bookDescription: "MRI دوطرفه (به عنوان مثال Proton)",
    longCommonName: "MR Temporomandibular joint - bilateral W contrast IV"
  },
  {
    id: 2,
    nationalCode: "704000",
    loincNum: "037269-800",
    persianName: "ام آر آی مفصل تمپرومندیبولار - دوطرفه - با و بدون کنتراست",
    bookDescription: "MRI دوطرفه (به عنوان مثال Proton)",
    longCommonName: "MR Temporomandibular joint - bilateral WO and W contrast IV"
  },
  {
    id: 3,
    nationalCode: "704000",
    loincNum: "037228-400",
    persianName: "ام آر آی مفصل تمپرومندیبولار - دوطرفه",
    bookDescription: "MRI دوطرفه (به عنوان مثال Proton)",
    longCommonName: "MR Temporomandibular joint - bilateral"
  },
  {
    id: 1004,
    nationalCode: "704005",
    loincNum: "030657-100",
    persianName: "ام آر آی مغز بدون کنتراست",
    bookDescription: "بدون ماده حاجب شامل brainstem (به عنوان مثال proton)",
    longCommonName: "MR Brain WO contrast"
  },
  {
    id: 1005,
    nationalCode: "704005",
    loincNum: "030658-900",
    persianName: "ام آر آی گوش داخلی بدون کنتراست",
    bookDescription: "بدون ماده حاجب شامل brainstem (به عنوان مثال proton)",
    longCommonName: "MR Internal auditory canal WO contrast"
  },
  {
    id: 1006,
    nationalCode: "704005",
    loincNum: "704005-002",
    persianName: "MRI هیپوفیز بدون ماده حاجب",
    bookDescription: "مغز شامل brainstem بدون ماده حاجب (به عنوان مثال proton)",
    longCommonName: "Hypophysis MRI without contrast"
  },
  {
    id: 1007,
    nationalCode: "704010",
    loincNum: "036442-200",
    persianName: "ام آر آی قفسه سینه بدون کنتراست",
    bookDescription: "قفسه صدری (به عنوان مثال برای ارزیابی لنفادنوپاتی مدیاستینال) بدون ماده حاجب",
    longCommonName: "MR Chest WO contrast"
  },
  {
    id: 1008,
    nationalCode: "704015",
    loincNum: "030667-000",
    persianName: "ام آر آی ستون فقرات گردنی بدون کنتراست",
    bookDescription: "ناحیه سرویکال و محتویات آن (به عنوان مثال proton) بدون ماده حاجب",
    longCommonName: "MR Cervical spine WO contrast"
  },
  {
    id: 1009,
    nationalCode: "704020",
    loincNum: "030679-500",
    persianName: "ام آر آی ستون فقرات کمری بدون کنتراست",
    bookDescription: "ناحیه لومبار و محتویات آن (به عنوان مثال proton) بدون ماده حاجب",
    longCommonName: "MR Lumbar spine WO contrast"
  },
  {
    id: 1010,
    nationalCode: "704025",
    loincNum: "036532-000",
    persianName: "ام آر آی ستون فقرات پشتی بدون کنتراست",
    bookDescription: "ناحیه توراسیک و محتویات آن (به عنوان مثال proton) بدون ماده حاجب",
    longCommonName: "MR Thoracic spine WO contrast"
  },
  {
    id: 1011,
    nationalCode: "704030",
    loincNum: "030671-200",
    persianName: "ام آر آی لگن و هیپ بدون کنتراست",
    bookDescription: "لگن بدون ماده حاجب (به عنوان مثال proton)",
    longCommonName: "MR Pelvis and Hip WO contrast"
  },
  {
    id: 1018,
    nationalCode: "704040",
    loincNum: "036446-300",
    persianName: "ام آر آی آرنج - چپ- بدون کنتراست",
    bookDescription: "هر مفصل اندام فوقانی بدون ماده حاجب",
    longCommonName: "MR Elbow - left WO contrast"
  },
  {
    id: 1019,
    nationalCode: "704040",
    loincNum: "036448-900",
    persianName: "ام آر آی آرنج - راست- بدون کنتراست",
    bookDescription: "هر مفصل اندام فوقانی بدون ماده حاجب",
    longCommonName: "MR Elbow - right WO contrast"
  },
  {
    id: 1020,
    nationalCode: "704040",
    loincNum: "036528-800",
    persianName: "ام آر آی شانه - راست- بدون کنتراست",
    bookDescription: "هر مفصل اندام فوقانی بدون ماده حاجب",
    longCommonName: "MR Shoulder - right WO contrast"
  },
  {
    id: 1021,
    nationalCode: "704040",
    loincNum: "037464-500",
    persianName: "ام آر آی مچ دست چپ بدون کنتراست",
    bookDescription: "هر مفصل اندام فوقانی بدون ماده حاجب",
    longCommonName: "MR Wrist - left WO contrast"
  },
  {
    id: 1030,
    nationalCode: "704050",
    loincNum: "036427-300",
    persianName: "ام آر آی مچ پا - چپ - بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Ankle - left WO contrast"
  },
  {
    id: 1031,
    nationalCode: "704050",
    loincNum: "036429-900",
    persianName: "ام آر آی مچ پا - راست - بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Ankle - right WO contrast"
  },
  {
    id: 1032,
    nationalCode: "704050",
    loincNum: "036502-300",
    persianName: "ام آر آی مفصل ساکروایلیاک بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Sacroiliac Joint WO contrast"
  },
  {
    id: 1033,
    nationalCode: "704050",
    loincNum: "036508-000",
    persianName: "ام آر آی زانوی چپ بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Knee - left WO contrast"
  },
  {
    id: 1034,
    nationalCode: "704050",
    loincNum: "036510-600",
    persianName: "ام آر آی زانوی راست بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Knee - right WO contrast"
  },
  {
    id: 1125,
    nationalCode: "704050",
    loincNum: "024538-100",
    persianName: "ام آر آی مچ پا",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MRI Ankle"
  },
  {
    id: 1126,
    nationalCode: "704050",
    loincNum: "026208-900",
    persianName: "ام آر آی مچ پا - دو طرفه",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MRI Ankle - bilateral"
  },
  {
    id: 1130,
    nationalCode: "704050",
    loincNum: "030687-800",
    persianName: "ام آر آی هیپ بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Hip WO contrast"
  },
  {
    id: 1131,
    nationalCode: "704050",
    loincNum: "030691-000",
    persianName: "ام آر آی زانو بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Knee WO contrast"
  },
  {
    id: 1135,
    nationalCode: "704050",
    loincNum: "036486-900",
    persianName: "ام آر آی هیپ - دوطرفه - بدون کنتراست",
    bookDescription: "هر مفصل اندام تحتانی بدون ماده حاجب (به عنوان مثال Proton)",
    longCommonName: "MR Hip - bilateral WO contrast"
  },
  {
    id: 1035,
    nationalCode: "704055",
    loincNum: "030668-800",
    persianName: "ام آر آی شکم بدون کنتراست",
    bookDescription: "شکم بدون مواد حاجب (به عنوان مثال proton)",
    longCommonName: "MR Abdomen WO contrast"
  },
  {
    id: 1036,
    nationalCode: "704060",
    loincNum: "030660-500",
    persianName: "ام آر آی گردن بدون کنتراست",
    bookDescription: "اوربیت، صورت، و یا گردن بدون ماده حاجب",
    longCommonName: "MR Neck WO contrast"
  },
  {
    id: 1039,
    nationalCode: "704065",
    loincNum: "024589-400",
    persianName: "ام آر آی مغز با کنتراست",
    bookDescription: "مغز شامل brainstem با ماده حاجب",
    longCommonName: "MR Brain W contrast IV"
  },
  {
    id: 1040,
    nationalCode: "704065",
    loincNum: "037239-100",
    persianName: "ام آر آی گوش داخلی و مغز با کنتراست",
    bookDescription: "مغز شامل brainstem با ماده حاجب",
    longCommonName: "MR Brain and Internal auditory canal W contrast IV"
  },
  {
    id: 1042,
    nationalCode: "704070",
    loincNum: "036156-800",
    persianName: "ام آر آی قفسه سینه با کنتراست",
    bookDescription: "قفسه صدری با ماده حاجب",
    longCommonName: "MR Chest W contrast IV"
  },
  {
    id: 1070,
    nationalCode: "704115",
    loincNum: "036134-500",
    persianName: "ام آر آی شکم - با کنتراست",
    bookDescription: "شکم با مواد حاجب (به عنوان مثال proton)",
    longCommonName: "MR Abdomen W contrast IV"
  },
  {
    id: 1074,
    nationalCode: "704125",
    loincNum: "024587-800",
    persianName: "ام آر آی مغز با و بدون کنتراست",
    bookDescription: "مغز با و بدون ماده حاجب",
    longCommonName: "MR Brain WO and W contrast IV"
  },
  {
    id: 1079,
    nationalCode: "704135",
    loincNum: "036277-200",
    persianName: "ام آر آی پستان - دوطرفه - با و بدون کنتراست",
    bookDescription: "پستان دو طرفه با و بدون ماده حاجب",
    longCommonName: "MR Breast - bilateral WO and W contrast IV"
  },
  {
    id: 1114,
    nationalCode: "704200",
    loincNum: "036437-200",
    persianName: "ام آر آی پستان - دوطرفه - بدون کنتراست",
    bookDescription: "MRM (ماموگرافی - دو طرفه)",
    longCommonName: "MR Breast - bilateral WO contrast"
  },
  {
    id: 1118,
    nationalCode: "704215",
    loincNum: "036116-200",
    persianName: "ام آر آرتروگرافی مچ پای چپ",
    bookDescription: "MR آرتروگرافی",
    longCommonName: "MR Ankle - left Arthrogram"
  },
  {
    id: 1119,
    nationalCode: "704215",
    loincNum: "036117-000",
    persianName: "ام آر آرتروگرافی مچ پای راست",
    bookDescription: "MR آرتروگرافی",
    longCommonName: "MR Ankle - right Arthrogram"
  },
  {
    id: 1120,
    nationalCode: "704215",
    loincNum: "036118-800",
    persianName: "ام آر آی آرتروگرام آرنج چپ",
    bookDescription: "MR آرتروگرافی",
    longCommonName: "MR Elbow - left Arthrogram"
  },
  {
    id: 1121,
    nationalCode: "704215",
    loincNum: "036122-000",
    persianName: "ام آر آرتروگرام هیپ راست",
    bookDescription: "MR آرتروگرافی",
    longCommonName: "MR Hip - right Arthrogram"
  },
  {
    id: 1162,
    nationalCode: "704275",
    loincNum: "704275-000",
    persianName: "ام آر آی جهت بررسی عملکرد حرکتی قلب (Cine)",
    bookDescription: "MRI کاردیاک برای function با یا بدون مورفولوژی – مطالعه کامل",
    longCommonName: "MR Heart cine for function"
  },

  // --- CT Scan (702...) ---
  {
    id: 2001,
    nationalCode: "702000",
    loincNum: "024725-400",
    persianName: "سی تی اسکن مغز",
    bookDescription: "سی تی اسکن مغز (بدون تزریق)",
    longCommonName: "CT Head"
  },
  {
    id: 2002,
    nationalCode: "702000",
    loincNum: "030799-100",
    persianName: "سی تی اسکن مغز بدون کنتراست",
    bookDescription: "سی تی اسکن مغز (بدون تزریق)",
    longCommonName: "CT Head WO contrast"
  },
  {
    id: 2003,
    nationalCode: "702005",
    loincNum: "024727-000",
    persianName: "سی تی اسکن مغز با کنتراست",
    bookDescription: "سی تی اسکن مغز (با تزریق)",
    longCommonName: "CT Head W contrast IV"
  },
  {
    id: 2004,
    nationalCode: "702010",
    loincNum: "024726-200",
    persianName: "سی تی اسکن مغز با و بدون تزریق",
    bookDescription: "سی تی اسکن مغز (با و بدون تزریق)",
    longCommonName: "CT Head WO and W contrast IV"
  },
  {
    id: 2013,
    nationalCode: "702045",
    loincNum: "024697-500",
    persianName: "سی تی اسکن صورت و سینوس - یک جهت با کنتراست",
    bookDescription: "سی تی اسکن صورت و سینوس - یک جهت با تزریق",
    longCommonName: "CT Facial bones W contrast IV"
  },
  {
    id: 2034,
    nationalCode: "702105",
    loincNum: "030591-200",
    persianName: "سی تی اسکن هیپوفیز و سلا توریکا بدون کنتراست",
    bookDescription: "سی تی اسکن اوربیت -سلا- پوستریور فوسا گوش داخلی خارجی یا میانی بدون تزریق",
    longCommonName: "CT Pituitary and Sella turcica WO contrast"
  },
  {
    id: 2038,
    nationalCode: "702110",
    loincNum: "030590-400",
    persianName: "سی تی اسکن هیپوفیز و سلا توریکا با کنتراست",
    bookDescription: "سی تی اسکن اوربیت -سلا- پوستریور فوسا گوش داخلی خارجی یا میانی با تزریق",
    longCommonName: "CT Pituitary and Sella turcica W contrast IV"
  },
  {
    id: 2095,
    nationalCode: "702240",
    loincNum: "024627-200",
    persianName: "سی تی اسکن قفسه سینه",
    bookDescription: "سی تی اسکن ریه و مدیاستن - بدون تزریق",
    longCommonName: "CT Chest"
  },
  {
    id: 2104,
    nationalCode: "702245",
    loincNum: "024628-000",
    persianName: "سی تی اسکن قفسه سینه با کنتراست",
    bookDescription: "سی تی اسکن ریه و مدیاستن - با تزریق",
    longCommonName: "CT Chest W contrast IV"
  },
  {
    id: 2121,
    nationalCode: "702280",
    loincNum: "036424-000",
    persianName: "سی تی اسکن شکم بدون کنتراست",
    bookDescription: "سی تی اسکن شکم - بدون تزریق",
    longCommonName: "CT Abdomen WO contrast"
  },
  {
    id: 2130,
    nationalCode: "702295",
    loincNum: "044115-400",
    persianName: "سی تی اسکن شکم و لگن",
    bookDescription: "سی تی اسکن شکم و لگن - بدون تزریق",
    longCommonName: "CT Abdomen and Pelvis"
  },
  {
    id: 2210,
    nationalCode: "702425",
    loincNum: "036159-200",
    persianName: "سی تی اسکن آرنج چپ با کنتراست",
    bookDescription: "سی تی اسکن اندام فوقانی با کنتراست",
    longCommonName: "CT Elbow - left W contrast IV"
  },
  {
    id: 2247,
    nationalCode: "702435",
    loincNum: "030625-800",
    persianName: "سی تی اسکن اندام تحتانی بدون کنتراست",
    bookDescription: "سی تی اسکن اندام تحتانی بدون کنتراست",
    longCommonName: "CT Lower extremity WO contrast"
  },

  // --- Ultrasound (701...) ---
  {
    id: 3001,
    nationalCode: "701500",
    loincNum: "081158-800",
    persianName: "سونوگرافی سر کودکان",
    bookDescription: "سونوگرافی مغز نوزادان",
    longCommonName: "US Pediatric Head"
  },
  {
    id: 3006,
    nationalCode: "701520",
    loincNum: "024842-700",
    persianName: "سونوگرافی گردن",
    bookDescription: "سونوگرافی تیروئید یا پاراتیروئید",
    longCommonName: "US Neck"
  },
  {
    id: 3013,
    nationalCode: "701545",
    loincNum: "024601-700",
    persianName: "سونوگرافی پستان",
    bookDescription: "سونوگرافی پستان به همراه فضاهای آگزیلاری با پروب مخصوص – یک یا دو طرفه",
    longCommonName: "US Breast"
  },
  {
    id: 3022,
    nationalCode: "701550",
    loincNum: "024630-600",
    persianName: "سونوگرافی قفسه سینه",
    bookDescription: "سونوگرافی قفسه سینه",
    longCommonName: "US Chest"
  },
  {
    id: 3033,
    nationalCode: "701555",
    loincNum: "024558-900",
    persianName: "سونوگرافی شکم",
    bookDescription: "سونوگرافی شکم (کبد، کیسه صفرا، طحال، کلیه ها، پانکراس)",
    longCommonName: "US Abdomen"
  },
  {
    id: 3036,
    nationalCode: "701560",
    loincNum: "028614-600",
    persianName: "سونوگرافی کبد",
    bookDescription: "سونوگرافی کبد، کیسه صفرا و مجاری صفراوی",
    longCommonName: "US Liver"
  },
  {
    id: 3041,
    nationalCode: "701590",
    loincNum: "038036-000",
    persianName: "سونوگرافی کلیه",
    bookDescription: "سونوگرافی کلیتین",
    longCommonName: "US Kidney"
  },
  {
    id: 3054,
    nationalCode: "701611",
    loincNum: "024869-000",
    persianName: "سونوگرافی لگن",
    bookDescription: "سونوگرافی کامل لگن شامل مثانه پر و خالی، پروستات و وزیکول سمینال و یا رحم و تخمدان",
    longCommonName: "US Pelvis"
  },
  {
    id: 3065,
    nationalCode: "701665",
    loincNum: "025002-700",
    persianName: "سونوگرافی بیضه و اسکروتوم",
    bookDescription: "سونوگرافی بیضه ها",
    longCommonName: "US Scrotum and testicle"
  },
  {
    id: 3099,
    nationalCode: "701706",
    loincNum: "024760-100",
    persianName: "سونوگرافی هیپ",
    bookDescription: "سونوگرافی هر مفصل",
    longCommonName: "US Hip"
  },
  {
    id: 3121,
    nationalCode: "701725",
    loincNum: "080868-300",
    persianName: "سونوگرافی بررسی آنومالی جنین",
    bookDescription: "سونوگرافی برای تشخیص مالفورماسیون های مادرزادی جنین",
    longCommonName: "US for pregnancy with fetal abnormality"
  },
  {
    id: 3130,
    nationalCode: "701740",
    loincNum: "024616-500",
    persianName: "سونوگرافی شریانهای کاروتید",
    bookDescription: "سونوگرافی کالر داپلر شرایین گردن (دوکاروتید و دو ورتبرال و وریدهای ژوگولار)",
    longCommonName: "US Carotid arteries"
  }
];
