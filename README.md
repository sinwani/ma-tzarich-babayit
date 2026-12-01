# מה צריך בבית שלנו

רשימת מטלות משותפת לבית, בעברית, למסך טלפון: **מיידי ושוטף**, **פרויקטים לבית** ו**חלומות ליום אחד**.
**לפני שבת** מופיעה רק משישי בבוקר עד מוצאי שבת, ומתאפסת בכל יום ראשון.

- **האתר:** קבצים רגילים (HTML, CSS, JavaScript) שמוגשים מ-GitHub Pages: https://sinwani.github.io/ma-tzarich-babayit/
- **הנתונים:** ב-Firebase (Cloud Firestore), בשני אוספים:
  - `items`: המטלות.
  - `history`: כל פעם שמשהו סומן כבוצע, עם התאריך. נשמר לתמיד, גם של משימות חוזרות.
- **סנכרון:** שינוי בטלפון אחד מופיע מיד בשני. בלי אינטרנט השינויים נשמרים בטלפון ונשלחים כשהחיבור חוזר.
- **בלי כניסה:** כל מי שיש לו את הכתובת יכול לקרוא ולכתוב.

## מה יש בתיקייה

| קובץ | מה הוא עושה |
|---|---|
| `index.html` | המבנה של המסך |
| `style.css` | העיצוב: צבעי הבית, המשולשים של הקיר, האנימציות |
| `app.js` | ההתנהגות: סימון, החזרה, גרירה, עריכה, שמירה וסנכרון |
| `config.js` | **ההגדרות**: החיבור ל-Firebase והצילום |
| `photo.jpg` | הצילום בראש העמוד |
| `vendor/` | הספרייה של Firebase לדפדפן (רישיון Apache-2.0) |
| `fonts/eyal-meir.woff2` | גופן הכותרות (אייל מאיר ברקוביץ, אות חיים) |

## חיבור ל-Firebase

1. https://console.firebase.google.com ← **Create a project** (או **Add project**). שם: `ma-tzarich-babayit`. את Google Analytics אפשר לכבות.
2. בתפריט הצד: **Build ← Firestore Database ← Create database**.
   מיקום: `eur3 (europe-west)`. מצב: **Start in production mode**.
3. בלשונית **Rules** מחליפים את כל מה שכתוב בזה ולוחצים **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```
4. גלגל השיניים ליד **Project Overview** ← **Project settings** ← למטה **Your apps** ← הסמל `</>` (Web).
   כינוי: `site`, **בלי** Firebase Hosting ← **Register app**.
5. מעתיקים את האובייקט `firebaseConfig` (apiKey, authDomain, projectId...) ומדביקים אותו ב-`config.js` במקום `null`.

## כמה דברים שכדאי לדעת
- **בלי הגדרות Firebase** האפליקציה עובדת במצב ניסיון: הכול נשמר רק במכשיר הזה, עם רשימות דוגמה.
- **לראות את "לפני שבת" באמצע השבוע:** מוסיפים `?shabbat=1` לסוף הכתובת.
- **ה-apiKey של Firebase** לא סוד: הוא מזהה את הפרויקט, ומותר שיופיע בקוד.
- **Firebase ישלח מיילים** שהחוקים פתוחים לכולם. זה בכוונה, כי ביקשנו בלי כניסה.
- **משימה חוזרת** שסומנה עוברת ל"מה שכבר עשינו" עם התאריך שבו תחזור, וחוזרת לבד באותו יום.
- **הגופן** מסחרי. כדאי לוודא שהרישיון שלו מתיר שימוש גם כאן.
