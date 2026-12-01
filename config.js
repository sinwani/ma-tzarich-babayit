// ההגדרות של האפליקציה. זה הקובץ היחיד שצריך לשנות.
window.APP_CONFIG = {
  // מ-Supabase: Project Settings ← API.
  // כל עוד אחד מהם ריק, האפליקציה עובדת במצב ניסיון ושומרת רק במכשיר שפתח אותה.
  supabaseUrl: '',   // Project URL, למשל https://abcd1234.supabase.co
  supabaseKey: '',   // המפתח הציבורי: anon / publishable. לא את ה-service_role!

  // השורה הקטנה מתחת לכותרת. ריק = לא מוצג.
  subtitle: 'של [שם] ו[שם]',

  // צילום לראש העמוד: שם קובץ שנמצא ליד index.html, או כתובת מלאה. ריק = בלי צילום.
  photo: 'photo.jpg'
};
