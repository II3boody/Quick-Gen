const messages = {
  ar: {
    loginAgain: 'سجل الدخول من جديد.',
    invalidRegistration: 'تأكد من الاسم والبريد، وكلمة المرور 8 حروف على الأقل.',
    emailUsed: 'هذا البريد مسجل بالفعل.',
    invalidCredentials: 'البريد أو كلمة المرور غير صحيحة.',
    certificateNotFound: 'لا توجد شهادة صالحة بهذا الرقم.',
    contactRequired: 'املأ كل الحقول.',
    notAllowed: 'غير مسموح.',
    imageUpload: 'ارفع صورة png أو jpg أو webp.',
    relatedData: 'العنصر مرتبط ببيانات أخرى أو الاختيار غير صحيح.',
    valueUsed: 'القيمة مستخدمة بالفعل.',
    imageTooLarge: 'أقصى حجم للصورة 2 ميجا.',
    invalidRequest: 'طلب غير صالح.',
    serverError: 'حدث خطأ في السيرفر.',
    requiredFields: 'أكمل الحقول المطلوبة.',
    noData: 'لا توجد بيانات.',
    courseNotFound: 'الكورس غير موجود.',
    enrollFirst: 'اشترك في الكورس الأول.',
    pathNotFound: 'المسار غير موجود.',
    invalidEmail: 'اكتب بريد إلكتروني صحيح.',
    otpSent: 'لو البريد مسجل عندنا، هيوصلك كود من 6 أرقام خلال دقائق.',
    otpInvalid: 'الكود غير صحيح، تأكد منه وحاول تاني.',
    otpExpired: 'الكود انتهت صلاحيته، اطلب كود جديد.',
    otpTooMany: 'محاولات كتير غلط، اطلب كود جديد.',
    invalidReset: 'اكتب الكود المكون من 6 أرقام وكلمة مرور 8 حروف على الأقل.',
    passwordResetDone: 'تم تغيير كلمة المرور، سجل دخولك الآن.',
  },
  en: {
    loginAgain: 'Please sign in again.',
    invalidRegistration: 'Check your name and email, and use a password with at least 8 characters.',
    emailUsed: 'This email address is already registered.',
    invalidCredentials: 'The email or password is incorrect.',
    certificateNotFound: 'No valid certificate was found for this number.',
    contactRequired: 'Please complete all fields.',
    notAllowed: 'You are not allowed to perform this action.',
    imageUpload: 'Upload a PNG, JPG, or WebP image.',
    relatedData: 'This item is linked to other data or the selected value is invalid.',
    valueUsed: 'This value is already in use.',
    imageTooLarge: 'The maximum image size is 2 MB.',
    invalidRequest: 'Invalid request.',
    serverError: 'A server error occurred.',
    requiredFields: 'Please complete the required fields.',
    noData: 'No data was provided.',
    courseNotFound: 'Course not found.',
    enrollFirst: 'Enroll in the course first.',
    pathNotFound: 'Learning path not found.',
    invalidEmail: 'Please enter a valid email address.',
    otpSent: 'If this email is registered, a 6-digit code will arrive within a few minutes.',
    otpInvalid: 'The code is incorrect. Check it and try again.',
    otpExpired: 'The code has expired. Request a new one.',
    otpTooMany: 'Too many wrong attempts. Request a new code.',
    invalidReset: 'Enter the 6-digit code and a password of at least 8 characters.',
    passwordResetDone: 'Your password has been changed. Sign in now.',
  },
};

export function requestLocale(req) {
  const languages = String(req.get('Accept-Language') ?? 'ar')
    .split(',')
    .map((item) => {
      const [tag, quality = 'q=1'] = item.trim().split(';');
      return { language: tag.toLowerCase().split('-')[0], quality: Number(quality.replace(/^q=/, '')) || 0 };
    })
    .sort((a, b) => b.quality - a.quality);
  return languages.find(({ language }) => language === 'en' || language === 'ar')?.language ?? 'ar';
}

export function message(req, key) {
  return messages[req.locale]?.[key] ?? messages.ar[key] ?? key;
}

export function localizeRow(req, row, fields) {
  if (!row || req.locale !== 'en') return row;
  const localized = { ...row };
  for (const field of fields) {
    const translated = row[`${field}En`];
    if (typeof translated === 'string' && translated.trim()) localized[field] = translated;
  }
  return localized;
}

export function localizeRows(req, rows, fields) {
  return rows.map((row) => localizeRow(req, row, fields));
}
