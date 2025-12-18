export interface RadiologyService {
  id: number;
  nationalCode: string; // کدملی
  loincNum: string; // LOINC_NUM
  persianName: string; // معادل فارسی
  bookDescription: string; // شرح کد در کتاب ارزش نسبی
  longCommonName: string; // LONG_COMMON_NAME
  addOnCode?: string; // کد اضافه شونده
}