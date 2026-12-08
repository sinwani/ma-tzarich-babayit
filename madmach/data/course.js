window.COURSE = {
"title": "מבוא למדמ\"ח 76639 — לומדים ועושים",
"intro": "**איך זה עובד:** כל פרק מתחיל בהגדרות ובמושגים של הקורס. אחריהם באים שלבים קטנים: בכל שלב יש יעד, הסבר קצר, ומיד תרגילים מהקל לקשה. בסוף כל שלב מגיעות שאלות מהקוויזים, מתרגילי הבית ומשאלות החזרה של הקורס.\n**הכלל:** קודם מנסים לבד. אם נתקעים, לוקחים רמז אחד ומנסים שוב. את הפתרון פותחים רק בסוף.\n**כל תרגיל מסומן במקור שלו** (קוויז, תרגיל בית, סיכום של אסף, מצגת). שום דבר כאן לא נכתב מחוץ לחומר הקורס.\n**מחברת טעויות:** תרגיל שטעית בו חוזר אליך היום, אחרי יום ואחרי שלושה ימים.",
"examInfo": "**בוחן האמצע לפי נהלי הקורס:** 90 דקות במודל אקזם בחוות שפרינצק, בלי חומר עזר ובלי אינטרנט. הבדיקה אוטומטית. בשאלות קוד יש משוב רק על שגיאות קומפילציה, חלק מהטסטים חבויים, ונבדקת רק התשובה האחרונה. הציון הוא מגן של 7% לציון המבחן, ואין מועד ב'.\n**התאריך לא מופיע בחומרים שבדרייב.** צריך לבדוק אותו במודל.\n**כדי לתרגל כמו בבוחן:** בשאלות הקוד כאן תראה רק כמה בדיקות עברו. בבוחן האמיתי לא תראה גם את זה.",
"examMinutes": 90,
"chapters": [
{
"id": "expr",
"title": "ביטויים, טיפוסים והדפסה",
"lecture": "הרצאה 1 · קוויז 1",
"goal": "לחשב בראש ערך של ביטוי ואת הטיפוס שלו (`int`, `float`, `str`, `bool`), ולכתוב בדיוק מה ידפיס `print` עם `sep` ו־`end`.",
"intro": {
"defs": [
{
"term": "ביטוי (`Expression`)",
"def": "ערך, או תיאור של חישוב: צירוף של אופרטורים, ערכים, פונקציות וביטויים אחרים. בדרך כלל אפשר לחשב ביטוי ולצמצם אותו לערך אחד.",
"src": "מצגת CS23-types-expressions-print-1.1"
},
{
"term": "טיפוס",
"def": "בפייתון כל דבר הוא אובייקט, ולכל אובייקט יש טיפוס. הטיפוס של `5` הוא `int`, והטיפוס של `5.0` הוא `float`. הטיפוס של משתנה נקבע לפי הערך שמוצב בו.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "אובייקט",
"def": "לכל אובייקט שלוש תכונות: מחלקה (`class`), זהות (`identity`, מה ש־`id` מחזירה) וערך (`value`).",
"src": "מצגת CS23-types-expressions-print-1.1"
},
{
"term": "אופרטורים",
"def": "האופרטור `+` חיבור, `-` חיסור, `*` כפל, `/` חילוק (תמיד מחזיר `float`), `//` חלוקה בשלמים, `%` שארית, `**` חזקה.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "סדר פעולות",
"def": "קודם חזקה, אחר כך כפל וחילוק, ובסוף חיבור וחיסור. אופרטורים עם אותה קדימות מתבצעים משמאל לימין. סוגריים משנים את הסדר.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "הרחבת טיפוס (`Widening Coercion`)",
"def": "בביטוי עם `int` ו־`float` התוצאה היא `float`, למשל `2 + 3.1` נותן `5.1`. הסדר הוא `int` ← `float` ← `complex`.",
"src": "מצגת CS23-types-expressions-print-1.1"
},
{
"term": "אופרטור מועמס (`overloaded`)",
"def": "אופרטור שעובד ביותר מטיפוס אחד ומשמעותו תלויה בהקשר: `+` מחבר מספרים ומשרשר מחרוזות, `*` מכפיל מספרים ומשכפל מחרוזת.",
"src": "מצגת CS23-types-expressions-print-1.1"
},
{
"term": "print",
"def": "פונקציית פלט. ערכים מופרדים בפסיקים מודפסים עם רווח ביניהם. `sep` קובע את המפריד (ברירת מחדל: רווח), ו־`end` קובע את מה שמודפס בסוף (ברירת מחדל: ירידת שורה). `print()` בלי כלום מוריד שורה.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "None",
"def": "`print(1,2,3)` כותבת למסך, אבל הערך שהיא מחזירה הוא `None`: קבוע מיוחד שמסמל \"אין ערך\".",
"src": "מצגת CS23-types-expressions-print-1.1"
}
],
"pitfalls": [
{
"text": "האופרטור `/` תמיד מחזיר `float`: `27/9` נותן `3.0` ולא `3`.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"text": "אם אחד המספרים הוא `float`, גם `//` מחזיר `float`: `12//3.5` נותן `3.0`.",
"src": "קוויז 1, שאלה 11"
},
{
"text": "`print` מחזירה `None`, ולכן אי אפשר להשתמש בה בתוך ביטוי: `2 + print(5) - 3` נכשל.",
"src": "מצגת CS23-types-expressions-print-1.1"
},
{
"text": "בין מחרוזות `+` עובד רק אם שני הצדדים מחרוזות. `'abc' + 2` זו שגיאה, אבל `'abc' * 2` נותן `'abcabc'`.",
"src": "מצגת CS23-types-expressions-print-1.1"
}
]
},
"steps": [
{
"title": "אופרטורים וסדר פעולות",
"goal": "לחשב בראש ביטויים עם `//`, `%`, `**` וסוגריים.",
"explain": "בשיעור הראשון השתמשנו בפייתון כמחשבון. שימו לב במיוחד ל־`//` (כמה פעמים נכנס) ול־`%` (מה נשאר).",
"exercises": [
{
"id": "expr_e1",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך?",
"level": 1,
"code": "10//3",
"answer": "3"
},
{
"id": "expr_e2",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך?",
"level": 1,
"code": "10%3",
"answer": "1"
},
{
"id": "expr_e3",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך? (זכור: חזקה וכפל לפני חיבור)",
"level": 1,
"code": "5+6*3",
"answer": "23"
},
{
"id": "expr_e4",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך? שים לב לטיפוס של התוצאה.",
"level": 2,
"code": "(7+8)*(2-3)/3",
"hints": [
"הסוגריים קודם: `15 * -1`.",
"חילוק עם `/` תמיד מחזיר `float`."
],
"answer": "-5.0"
},
{
"id": "expr_e5",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך?",
"level": 2,
"code": "81**0.5",
"hints": [
"חזקה של `0.5` היא שורש. התוצאה `float`."
],
"answer": "9.0"
},
{
"id": "expr_e6",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה יודפס?",
"level": 2,
"code": "print(20%2, 27/9, 5**2)",
"answer": "0 3.0 25"
},
{
"id": "q1_1",
"level": 3,
"src": "קוויז 1, שאלה 1",
"text": "1. סמנו ביטוים שערכם מספרים שלמים",
"hints": [
"בדוק לכל ביטוי את הטיפוס: יש נקודה עשרונית? יש גרשיים?"
],
"type": "multi",
"options": [
{
"text": "'34'",
"correct": false,
"code": true
},
{
"text": "-3",
"correct": true,
"code": true
},
{
"text": "7.",
"correct": false,
"code": true
},
{
"text": "0",
"correct": true,
"code": true
},
{
"text": "-2.01",
"correct": false,
"code": true
}
]
},
{
"id": "q1_2",
"level": 3,
"src": "קוויז 1, שאלה 2",
"text": "2. סמנו ביטוים שערכם מספרים שלמים",
"hints": [
"הביטוי `1//7.` הוא `float` כי `7.` הוא `float`.",
"הביטוי `10/2` נותן `5.0`, כלומר `float`."
],
"type": "choice",
"options": [
{
"text": "1//7.",
"correct": false,
"code": true
},
{
"text": "50//6",
"correct": true,
"code": true
},
{
"text": "10/2",
"correct": false,
"code": true
},
{
"text": "4//2*(2**1.0)",
"correct": false,
"code": true
},
{
"text": "3-2.",
"correct": false,
"code": true
}
]
},
{
"id": "q1_3",
"level": 4,
"src": "קוויז 1, שאלה 3",
"text": "3. סמנו ביטוים שערכם מספרים שלמים",
"type": "choice",
"options": [
{
"text": "9%8",
"correct": true,
"code": true
},
{
"text": "1.**2",
"correct": false,
"code": true
},
{
"text": "1**2.",
"correct": false,
"code": true
},
{
"text": "8%9.",
"correct": false,
"code": true
}
]
},
{
"id": "q1_4",
"level": 4,
"src": "קוויז 1, שאלה 4",
"text": "4. סמנו איזה ביטוים ערכם אינם מספרים שלמים.",
"type": "choice",
"options": [
{
"text": "47%75**3",
"correct": false,
"code": true
},
{
"text": "5**3",
"correct": false,
"code": true
},
{
"text": "47//7",
"correct": false,
"code": true
},
{
"text": "ערכם של כל הביטוים הינם שלמים",
"correct": true,
"code": false
},
{
"text": "pow(11%9,6//5)",
"correct": false,
"code": true
}
]
}
]
},
{
"title": "טיפוסים: `int`, `float`, `str`, `bool`",
"goal": "לדעת מה הטיפוס של ביטוי, כולל ביטויים עם מחרוזות.",
"explain": "הפונקציה `type` מחזירה את הטיפוס של ערך. בביטוי שמערבב `int` ו־`float` התוצאה היא `float`. מחרוזת היא כל מה שבתוך גרשיים, גם אם בפנים כתוב מספר.",
"exercises": [
{
"id": "expr_t1",
"type": "match",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הטיפוס של כל ערך?",
"level": 1,
"items": [
{
"prompt": "type(5)",
"options": [
"int",
"float",
"str",
"bool"
],
"answer": "int"
},
{
"prompt": "type(5.0)",
"options": [
"int",
"float",
"str",
"bool"
],
"answer": "float"
},
{
"prompt": "type('5')",
"options": [
"int",
"float",
"str",
"bool"
],
"answer": "str"
},
{
"prompt": "type(2 + 3.1)",
"options": [
"int",
"float",
"str",
"bool"
],
"answer": "float"
}
]
},
{
"id": "expr_t2",
"type": "match",
"src": "מצגת CS23-types-expressions-print-1.1",
"text": "מה הערך? (אופרטורים מועמסים)",
"level": 2,
"items": [
{
"prompt": "'abc' * 2",
"answer": "'abcabc'"
},
{
"prompt": "\"Asaf\" * 3",
"answer": "'AsafAsafAsaf'"
},
{
"prompt": "'2' + '3'",
"answer": "'23'"
}
]
},
{
"id": "expr_t3",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך? (המרה מ־`float` ל־`int`)",
"level": 1,
"code": "int(5.9)",
"hints": [
"`int` מעגלת כלפי מטה."
],
"answer": "5"
},
{
"id": "q1_5",
"level": 3,
"src": "קוויז 1, שאלה 5",
"text": "5. מה הם הערכים של הביטוים הבאים",
"type": "match",
"items": [
{
"prompt": "type('2'+'3'*2)",
"answer": "str",
"options": [
"int",
"bool",
"float",
"str"
]
},
{
"prompt": "type('2+3'*(12//5))",
"answer": "str",
"options": [
"int",
"bool",
"float",
"str"
]
},
{
"prompt": "type(5+1.0)",
"answer": "float",
"options": [
"int",
"bool",
"float",
"str"
]
},
{
"prompt": "type(2//1.)",
"answer": "float",
"options": [
"int",
"bool",
"float",
"str"
]
}
]
},
{
"id": "q1_7",
"level": 4,
"src": "קוויז 1, שאלה 7",
"text": "7. מה ערכם של הביטוים הבאים",
"type": "match",
"items": [
{
"prompt": "1/4>=2.26/9",
"answer": "False",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
},
{
"prompt": "'abc'==\"abc\"",
"answer": "True",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
},
{
"prompt": "2==pow(2.,2)/pow(2,1.)",
"answer": "True",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
},
{
"prompt": "1/4>=2/9",
"answer": "True",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
},
{
"prompt": "'abc' == 'abc '",
"answer": "False",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
},
{
"prompt": "'ABC' == \"abc\"",
"answer": "False",
"options": [
"False",
"1",
"0",
"str",
"int",
"True",
"float"
]
}
]
}
]
},
{
"title": "הדפסה עם `sep` ו־`end`, ופונקציות מובנות",
"goal": "לכתוב בדיוק מה ידפיס `print`, ולחשב `max`, `min`, `abs`, `round`, `pow`.",
"explain": "`sep` מחליף את הרווח בין הערכים, ו־`end` מחליף את ירידת השורה שבסוף. כשכותבים מה יודפס, כל רווח חשוב.",
"exercises": [
{
"id": "expr_p1",
"type": "predict",
"src": "מצגת CS23-types-expressions-print-1.1",
"text": "מה יודפס?",
"level": 1,
"code": "print(1, 2, 3, sep = '*')",
"answer": "1*2*3"
},
{
"id": "expr_p2",
"type": "predict",
"src": "מצגת CS23-types-expressions-print-1.1",
"text": "מה יודפס? (שתי פקודות)",
"level": 2,
"code": "print(1, 2, 3, sep = '*')\nprint(1, 2, 3, sep = '$', end = '^^^')",
"answer": "1*2*3\n1$2$3^^^"
},
{
"id": "expr_p3",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה יודפס?",
"level": 2,
"code": "name = \"Asaf\"\ngreet = \"Hello World\"\nprint(name, greet, sep = \"#\", end = \"$\")",
"answer": "Asaf#Hello World$"
},
{
"id": "q1_9",
"level": 4,
"src": "קוויז 1, שאלה 9",
"text": "9. מה ידפיסו הביטוים הבאים",
"type": "match",
"items": [
{
"prompt": "1. print(2//3 + 4, 'functions:', max(min(2, 1, 4), min(-1, -2, -4)), abs(round(11 / 12,2)))",
"answer": "4 functions: 1 0.92"
},
{
"prompt": "2. print(1/2, round(2/3, 2),sep = '==>')",
"answer": "0.5==>0.67"
},
{
"prompt": "3. print(1//2, round(2/5, 2), end = \" ciao\")",
"answer": "0 0.4 ciao"
}
]
},
{
"id": "q1_11",
"level": 4,
"src": "קוויז 1, שאלה 11",
"text": "11. מה ידפיסו ההוראות הבאות:",
"hints": [
"`print()` בלי ערכים מדפיסה רק את `end`."
],
"type": "match",
"items": [
{
"prompt": "1. print(1//2, 12//3.5, end = None)",
"answer": "0 3.0"
},
{
"prompt": "2. print(end = \"hey\")",
"answer": "hey"
},
{
"prompt": "3. print(sep = \"a\", end = 'b')",
"answer": "b"
},
{
"prompt": "4. print('a', sep = \"a\", end = 'b')",
"answer": "ab"
}
]
},
{
"id": "q1_10",
"level": 5,
"src": "קוויז 1, שאלה 10",
"text": "10. מה ערכם של הביטוים הבאים בהנחה שהוראת ה import בוצעה",
"code": "from math import sqrt",
"type": "match",
"items": [
{
"prompt": "1. abs(max(-4, -5, -6) // pow(-2, -3))",
"answer": "32.0"
},
{
"prompt": "2. max(-2,  -2, -3, -1) // min(-3, -4, -1,0)",
"answer": "0"
},
{
"prompt": "3. round(round(11 / 9, 3) - pow(1.9, -2.3) , 2)",
"answer": "0.99"
},
{
"prompt": "4. round(sqrt(max(min(-2, -3, -3, 4), max(2, 1, -5))) ,2)",
"answer": "1.41"
}
]
}
]
},
{
"title": "השוואות, `is` ו־`id`",
"goal": "להבדיל בין `==` (אותו ערך) לבין `is` (אותו אובייקט).",
"explain": "`==` משווה ערכים. `is` בודק אם זה אותו אובייקט, כלומר אותו `id`. בשאלות האלה התשובות תלויות גם באופן שבו פייתון שומרת אובייקטים בזיכרון.",
"exercises": [
{
"id": "q1_6",
"level": 5,
"src": "קוויז 1, שאלה 6",
"text": "6. מה הם הערכים של הביטוים הבאים",
"type": "match",
"items": [
{
"prompt": "type('3//2')",
"answer": "str",
"options": [
"False",
"float",
"0",
"True",
"int",
"str",
"1"
]
},
{
"prompt": "id(300+400)==id(1400/2)",
"answer": "False",
"options": [
"False",
"float",
"0",
"True",
"int",
"str",
"1"
]
},
{
"prompt": "id(300+400)==id(1400//2)",
"answer": "True",
"options": [
"False",
"float",
"0",
"True",
"int",
"str",
"1"
]
}
]
},
{
"id": "q1_8",
"level": 5,
"src": "קוויז 1, שאלה 8",
"text": "8. מה ערכם של הביטוים הבאים",
"type": "match",
"items": [
{
"prompt": "2 is not \"2\"",
"answer": "True",
"options": [
"False",
"int",
"str",
"1",
"True",
"float",
"0"
]
},
{
"prompt": "'22' is '22' * 1",
"answer": "True",
"options": [
"False",
"int",
"str",
"1",
"True",
"float",
"0"
]
},
{
"prompt": "'xyz' != \"xyz\"",
"answer": "False",
"options": [
"False",
"int",
"str",
"1",
"True",
"float",
"0"
]
},
{
"prompt": "'33' == \"3\" + '3' * (2 // 2)",
"answer": "True",
"options": [
"False",
"int",
"str",
"1",
"True",
"float",
"0"
]
},
{
"prompt": "'5'+\"5\" * 1 != \"55\" * 1",
"answer": "False",
"options": [
"False",
"int",
"str",
"1",
"True",
"float",
"0"
]
}
]
}
]
}
]
},
{
"id": "vars",
"title": "משתנים, קלט ופונקציות",
"lecture": "הרצאות 1–2 · קוויז 2 · תרגיל 1",
"goal": "לעקוב אחרי השמות (כולל `+=`, השמה מרובה והחלפה), לקלוט ערכים עם `input` ולהמיר אותם, ולהגדיר פונקציות שמחזירות ערך עם `return`.",
"intro": {
"defs": [
{
"term": "משתנה",
"def": "משתנה שומר ערכי ביניים לשימוש מאוחר יותר. מדובר בשלושה דברים: מקום בזיכרון, שם למקום הזה, והערך שבתוכו. במצגת: משתנה הוא שם (תווית) שמפנה לאובייקט.",
"src": "סיכום שיעור 1 (אסף); מצגת CS23-variables-functions-1.2"
},
{
"term": "הוראת השמה (הצמדה)",
"def": "האופרטור `=` מצמיד את השם שמשמאל לערך שמימין. שם המשתנה תמיד בצד שמאל. אפשר להצמיד מחדש (`rebinding`) ולבטל הצמדה עם `del`.",
"src": "סיכום שיעור 1 (אסף); מצגת CS23-variables-functions-1.2"
},
{
"term": "כללי שמות",
"def": "שם יכול להכיל אותיות, ספרות וקו תחתון, ומתחיל באות או בקו תחתון. אסור להשתמש במילים שמורות. פייתון רגישה לאותיות גדולות וקטנות: `number` ו־`Number` הם שמות שונים. לפי המוסכמה: אותיות קטנות ו־`_` בין מילים.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "טיפוס דינמי (`dynamically typed`)",
"def": "לכל ערך יש טיפוס, אבל לשם המשתנה אין. אותו שם יכול להפנות לכל טיפוס של מידע.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "קיצורי השמה",
"def": "הוראות כמו `+=`, `-=`, `*=`, `/=`, `//=`, `**=`, `%=`: למשל `a += c - b` זה כמו `a = a + (c - b)`.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "השמה מרובה והחלפה",
"def": "אפשר להציב כמה ערכים בבת אחת: `x, y = 2, 3`. החלפת ערכים: `x, y = y, x` (בעזרת `tuple unpacking`). אפשר גם `x = y = 15`.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "קלט",
"def": "`input` מציגה הודעה, קולטת שורה מהמקלדת ומחזירה אותה תמיד כמחרוזת, גם אם הוקלד מספר. כדי לקבל מספר ממירים עם `int` או `float`.",
"src": "סיכום שיעור 1 (אסף); מצגת CS23-strings-input-2.1"
},
{
"term": "הפונקציה `eval`",
"def": "מקבלת מחרוזת שהיא קוד פייתון תקין, מחשבת אותה ומחזירה את התוצאה: `הפונקציה `eval`(\"5+1\")` מחזירה `6`.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"term": "פונקציה",
"def": "קבוצת הוראות שמבצעות יחד משימה מוגדרת. הכותרת מתחילה במילה `def` ונגמרת בנקודתיים, וגוף הפונקציה מוזח פנימה (בדרך כלל 4 רווחים).",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "פרמטרים וארגומנטים",
"def": "בהגדרה, השמות בסוגריים נקראים פרמטרים. הערכים שמעבירים לפונקציה בזמן הקריאה נקראים ארגומנטים.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "המשפט `return`",
"def": "כל פונקציה מחזירה ערך. `return` מחזירה ערך אחד ויוצאת מהפונקציה מיד, גם אם יש אחריה עוד שורות. בלי `return` (או `return` ריק) מוחזר `None`.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"term": "משתנים מקומיים וגלובליים",
"def": "משתנים שמוצבים בתוך גוף הפונקציה, כולל הפרמטרים, הם מקומיים לפונקציה. משתנים שהוגדרו מחוץ לפונקציה הם גלובליים. מותר לקרוא ערך של גלובלי, אבל לא לשנות אותו (אלא עם `global`).",
"src": "מצגת CS23-functions-2.5"
},
{
"term": "ערכי ברירת מחדל",
"def": "אפשר לתת לפרמטר ערך ברירת מחדל, ואז לא חייבים להעביר לו ארגומנט בקריאה.",
"src": "מצגת CS23-functions-2.5"
}
],
"pitfalls": [
{
"text": "הסימן `=` אינו שוויון מתמטי. אגף שמאל חייב להיות שם של משתנה, אחרת מתקבלת שגיאה.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"text": "פנייה למשתנה לפני שהוגדר נותנת `NameError`.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"text": "`input` מחזירה מחרוזת, ולכן `age + 1` נותן `TypeError`. צריך `int(age) + 1`.",
"src": "סיכום שיעור 1 (אסף)"
},
{
"text": "שם שמתחיל בספרה, כמו `2ndString`, נותן `SyntaxError`.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"text": "אי אפשר לקרוא לפונקציה לפני שהוגדרה. הגדרה לא מריצה את הגוף; רק קריאה מריצה אותו.",
"src": "מצגת CS23-variables-functions-1.2; מצגת CS23-functions-2.5"
},
{
"text": "פונקציה שמדפיסה בלי `return` מחזירה `None`. לכן `הפונקציה `print`(f(...))` ידפיס גם `None`.",
"src": "מצגת CS23-variables-functions-1.2"
},
{
"text": "השמה למשתנה בתוך פונקציה הופכת אותו למקומי. אם קוראים אותו לפני ההשמה מתקבל `UnboundLocalError`.",
"src": "מצגת CS23-functions-2.5"
}
]
},
"steps": [
{
"title": "השמה ועדכון משתנים",
"goal": "לעקוב אחרי ערכי המשתנים אחרי כמה השמות, כולל `+=` ו־`%=`.",
"explain": "קוראים את הקוד שורה אחרי שורה. בכל השמה מחשבים קודם את אגף ימין עם הערכים הנוכחיים, ורק אז מצמידים לשם שבשמאל.",
"exercises": [
{
"id": "vars_a1",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה יודפס?",
"level": 1,
"code": "a = 5\na = a + 8\nprint(a)",
"answer": "13"
},
{
"id": "vars_a2",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה יודפס?",
"level": 1,
"code": "greeting = \"Hello, to you. My name is: \"\nname = \"Asaf\"\nfull_greet = greeting + name\nprint(full_greet)\nprint(name*3)",
"answer": "Hello, to you. My name is: Asaf\nAsafAsafAsaf"
},
{
"id": "vars_a3",
"type": "predict",
"src": "קוויז 2, שאלה 4 (על בסיס)",
"text": "מה יודפס?",
"level": 2,
"code": "x = 7\nx = x + 2\ny = x * 2\nprint(x, y)",
"answer": "9 18"
},
{
"id": "q2_4_0",
"level": 2,
"src": "קוויז 2, שאלה 4",
"text": "4. כתבו במדויק מה ידפיסו שני קטעי הקוד הבאים:",
"type": "match",
"items": [
{
"prompt": "x = 3\nx = x + 2\ny = x * 2\nprint(x, y)",
"answer": "5 10"
}
]
},
{
"id": "q2_5",
"level": 3,
"src": "קוויז 2, שאלה 5",
"text": "5. רשמו במדויק מה ידפיס קטע הקוד הבא:",
"hints": [
"`x = y = 15` מצמידה את שני השמות לאותו אובייקט."
],
"type": "match",
"items": [
{
"prompt": "x = y = 15\nprint( x, y, id(x) == id( y ))",
"answer": "15 15 True"
}
]
},
{
"id": "q2_3",
"level": 4,
"src": "קוויז 2, שאלה 3",
"text": "3. רשמו במדויק מה ידפיס קטע הקוד הבא:",
"hints": [
"בצע כל שורה לפי הסדר ועדכן טבלה של `a, b, c, d`.",
"`**` קודם. `*`, `//` ו־`%` באותה קדימות, ומתבצעים משמאל לימין: `a // 2*c` הוא `(a // 2) * c`."
],
"type": "match",
"items": [
{
"prompt": "a = 1 ; b = 2 ; c = 3 ; d = 4\na += c - b\nb *= -2\nd %= a // 2*c\nb //= a % c ** d\nprint(a, b, c, d)",
"answer": "2 -2 3 1"
}
]
}
]
},
{
"title": "שמות של משתנים",
"goal": "לזהות שמות חוקיים ולא חוקיים.",
"explain": "שם חוקי: אותיות, ספרות ו־`_`, ולא מתחיל בספרה. אין בו סימנים כמו `-`, `$`, `%`.",
"exercises": [
{
"id": "vars_n1",
"type": "choice",
"src": "סיכום שיעור 1 (אסף)",
"text": "האם `number` ו־`Number` הם אותו משתנה?",
"level": 1,
"options": [
{
"text": "כן, זה אותו שם",
"correct": false,
"code": false
},
{
"text": "לא, פייתון מבחינה בין אותיות גדולות לקטנות (`case sensitive`)",
"correct": true,
"code": false
}
]
},
{
"id": "vars_n2",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה יקרה? (אם יש שגיאה, כתוב את השורה האחרונה של הודעת השגיאה)",
"level": 2,
"code": "print(aVar)",
"expect_error": true,
"hints": [
"המשתנה לא הוגדר לפני השימוש."
],
"answer": "NameError: name 'aVar' is not defined",
"accept": [
"NameError"
]
},
{
"id": "q2_2",
"level": 3,
"src": "קוויז 2, שאלה 2",
"text": "2. איזה מילים יכולות לשמש כשמות של משתנים חוקיים",
"hints": [
"שם לא יכול להתחיל בספרה או ב־`-`.",
"סימנים כמו `$`, `%`, `}` אסורים בשם."
],
"type": "multi",
"options": [
{
"text": "2times",
"correct": false,
"code": true
},
{
"text": "ab_3_zs",
"correct": true,
"code": true
},
{
"text": "Mx3",
"correct": true,
"code": true
},
{
"text": "Mx-3",
"correct": false,
"code": true
},
{
"text": "_adder",
"correct": true,
"code": true
},
{
"text": "t%4es}",
"correct": false,
"code": true
},
{
"text": "ab$cd",
"correct": false,
"code": true
},
{
"text": "-finder_",
"correct": false,
"code": true
}
]
}
]
},
{
"title": "השמה מרובה והחלפת ערכים",
"goal": "לחשב השמה כמו `x, y = y, x` ולהדפיס עם `sep`.",
"explain": "בהשמה מרובה פייתון מחשבת קודם את כל הערכים שבצד ימין, ורק אחר כך מציבה אותם. לכן `x, y = y, x` מחליפה בין הערכים בלי משתנה עזר.",
"exercises": [
{
"id": "vars_m1",
"type": "predict",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה יודפס?",
"level": 1,
"code": "x, y = 2, 3\nx, y = y, x\nprint(x, y)",
"answer": "3 2"
},
{
"id": "q2_6_0-1",
"level": 2,
"src": "קוויז 2, שאלה 6",
"text": "6. רשמו במדויק מה ידפיסו שלושת קטעי הקוד הבאים",
"type": "match",
"items": [
{
"prompt": "a, b = 12, 35\nprint(a, b)",
"answer": "12 35"
},
{
"prompt": "a = b = c = 2\nx, y = a % b, c // a\nprint(x, y)",
"answer": "0 1"
}
]
},
{
"id": "q2_4_1",
"level": 3,
"src": "קוויז 2, שאלה 4",
"text": "4. כתבו במדויק מה ידפיסו שני קטעי הקוד הבאים:",
"hints": [
"שני הערכים בצד ימין מחושבים עם `x = 12`, לפני ההשמה."
],
"type": "match",
"items": [
{
"prompt": "x = 12\nx , y = x + 2, x * 2\nprint(x, y)",
"answer": "14 24"
}
]
},
{
"id": "q2_7",
"level": 4,
"src": "קוויז 2, שאלה 7",
"text": "7. רשמו במדויק מה ידפיסו שלושת קטעי הקוד הבאים",
"hints": [
"`sep` נכתב בין כל שני ערכים.",
"הביטוי `b*a/500` הוא חילוק עם `/`, ולכן התוצאה `float`."
],
"type": "match",
"items": [
{
"prompt": "a, b , c= 2, 2000 , 4.12\nprint(c, b, a, sep = ' + ')",
"answer": "4.12 + 2000 + 2"
},
{
"prompt": "print(a, b, c, sep = '')",
"answer": "220004.12"
},
{
"prompt": "print(c, a, b, c-1, b*a/500, sep = '; ')",
"answer": "4.12; 2; 2000; 3.12; 8.0"
}
]
},
{
"id": "q2_6_2",
"level": 4,
"src": "קוויז 2, שאלה 6",
"text": "6. רשמו במדויק מה ידפיסו שלושת קטעי הקוד הבאים",
"hints": [
"במצב אינטראקטיבי (`shell`) בלבד, `_` שומר את התוצאה של הפעולה האחרונה."
],
"type": "match",
"items": [
{
"prompt": "1 + 2\na = _\n_ + a\n( _ + 2) % ( a + 1 )",
"answer": "0"
}
]
}
]
},
{
"title": "קלט עם `input` והמרות",
"goal": "לדעת מה הטיפוס של מה שנקלט, ולכתוב תוכנית שקולטת מספרים ומחשבת.",
"explain": "`input` מחזירה תמיד מחרוזת. כדי לחשב צריך להמיר: `int(...)`, `float(...)`, או `הפונקציה `eval`(...)`. בתרגילי הבית שורות הקלט נתונות ואסור לשנות אותן.",
"exercises": [
{
"id": "vars_i1",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "המשתמש מקליד `27`. מה יודפס?",
"level": 1,
"code": "age = input(\"Your age please \")\nprint(int(age) + 1)",
"stdin": [
"27"
],
"answer": "Your age please 27\n28"
},
{
"id": "vars_i2",
"type": "predict",
"src": "סיכום שיעור 1 (אסף)",
"text": "המשתמש מקליד `27`. מה יקרה? (אם יש שגיאה, כתוב את השורה האחרונה)",
"level": 2,
"code": "age = input(\"Your age please \")\nprint(age + 1)",
"stdin": [
"27"
],
"expect_error": true,
"hints": [
"מה הטיפוס של `age`?"
],
"answer": "Your age please 27\nTypeError: can only concatenate str (not \"int\") to str",
"accept": [
"Your age please 27\nTypeError"
]
},
{
"id": "vars_i3",
"type": "value",
"src": "סיכום שיעור 1 (אסף)",
"text": "מה הערך?",
"level": 1,
"code": "eval(\"5+1\")",
"answer": "6"
},
{
"id": "q3_7",
"level": 3,
"src": "קוויז 3, שאלה 7",
"text": "רשמו במדויק מה ידפיסו הקודים בבאים אחרי שהמשתמש יכניס את הקלטים המצויינים לתיבת ה input",
"hints": [
"בלי המרה, `type` של מה ש־`input` מחזירה הוא תמיד `str`."
],
"type": "match",
"items": [
{
"prompt": "n = input('enter an int:')\nprint(n, type(n ))  # what will be printed assuming the user entered 8",
"answer": "8 <class 'str'>"
},
{
"prompt": "n = input('enter an int:')\nprint(n, type(n )) # what will be printed assuming the user entered 8.0",
"answer": "8.0 <class 'str'>"
},
{
"prompt": "n = int(input('enter an int:'))\nprint(n, type(n )) # what will be printed assuming the user entered 12",
"answer": "12 <class 'int'>"
},
{
"prompt": "n = float(input('enter a float:'))\nprint(n, type(n ))# what will be printed assuming the user entered 12.34",
"answer": "12.34 <class 'float'>"
}
]
},
{
"id": "vars_i4",
"type": "code",
"src": "תרגילי רשות שאינם להגשה 1, תרגיל 5",
"text": "קבלו מהמשתמש מספר תלת ספרתי (ניתן להניח שיתקבל מספר שלם תלת ספרתי). הפכו את סדר הספרות של המספר והדפיסו את המספר החדש שהתקבל. למשל, אם התקבל המספר 586, יודפס המספר 685. אסור להשתמש במחרוזות, המרה למחרוזות ופעולות על מחרוזות בפתרון שאלה זו.",
"level": 4,
"starter": "num = int(input())\n",
"solution": "num = int(input())\nones = num % 10\ntens = num // 10 % 10\nhundreds = num // 100\nprint(ones * 100 + tens * 10 + hundreds)",
"tests": [
{
"stdin": [
"586"
],
"stdout": "586\n685"
}
],
"forbidden": [
"str"
],
"constraints": [
"בלי מחרוזות ובלי `str`"
],
"hints": [
"`num % 10` נותן את ספרת האחדות.",
"`num // 10 % 10` נותן את העשרות, ו־`num // 100` את המאות."
]
},
{
"id": "hw1_1",
"type": "code",
"level": 4,
"src": "תרגיל 1, שאלה 1",
"text": "כתבו תכנית הפותרת משוואה ריבועית בהינתן המקדמים שלה. הצורה הכללית של משוואה ריבועית היא:\n\nax2+bx+c=0\n\nכאשר a, b, c הם המקדמים. \n\nהתוכנית קולטת מהמשתמש שלושה מספרים לתוך משתנים a,b,c (שורות קוד אלו נתונות).\n\nהתוכנית תחשב את פתרונות המשוואה הריבועית ותציב את הפתרונות במשתנים x1 ו-x2. \n\nהתוכנית תדפיס ותציג את הפתרונות (גם שורת קוד זו נתונה לכם). \n\nחישוב פתרונות משוואה ריבועית נעשית לפי הנוסחה הבאה:\n\n[תמונה: x_{1,2} = (-b ± √(b² - 4ac)) / 2a]\n\nעליכם לקחת את הנוסחה ולתרגם אותה לקוד פייתון, שיציב את הפתרון הראשון למשוואה במשתנה x1 (הפתרון בו מחברים את השורש) ואת הפתרון השני ב-x2 (הפתרון בו מחסירים את השורש). \n\nשימו לב, למשוואה ריבועית אין פתרון כאשר הביטוי מתחת לשורש הוא שלילי.\n\nאינכם נדרשים להתמודד עם זה במסגרת הקוד של התוכנית, אבל כאשר אתם מציבים פרמטרים a,b,c לבדיקה - הקפידו להציב ערכים גדולים ל-b וקטנים ל-a ול-c.",
"starter": "#HW1 question 1- quadratic equation\n#(assuming that b is big enough so there are two solutions)\n\n# Do not change the input lines\na = float(input(\"Enter coefficient a:\"))\nb = float(input(\"Enter coefficient b:\"))\nc = float(input(\"Enter coefficient c:\"))\n\n# Write your instruction here:\n\n\n\n\n\n# Do not change the following output print line:\nprint (\"The solutions are: \",x1,x2)\n\n \n\n\n\n\n",
"tests": [
{
"stdin": [
"4",
"8",
"1.75"
],
"stdout": "Enter coefficient a:4\nEnter coefficient b:8\nEnter coefficient c:1.75\nThe solutions are:  -0.25 -1.75"
},
{
"stdin": [
"2",
"-4",
"2"
],
"stdout": "Enter coefficient a:2\nEnter coefficient b:-4\nEnter coefficient c:2\nThe solutions are:  1.0 1.0"
},
{
"stdin": [
"1",
"5",
"6"
],
"stdout": "Enter coefficient a:1\nEnter coefficient b:5\nEnter coefficient c:6\nThe solutions are:  -2.0 -3.0"
}
],
"solution": "a = float(input(\"Enter coefficient a:\"))\nb = float(input(\"Enter coefficient b:\"))\nc = float(input(\"Enter coefficient c:\"))\n\nimport math\nx1 = (-b + math.sqrt(b**2 - 4*a*c)) / (2*a)\nx2 = (-b - math.sqrt(b**2 - 4*a*c)) / (2*a)\n\nprint (\"The solutions are: \",x1,x2)\n",
"constraints": [
"שורות הקלט ושורת ההדפסה נתונות ואין לשנותן (\"Do not change the input lines\" / \"Do not change the following output print line\")",
"x1 = הפתרון בו מחברים את השורש, x2 = הפתרון בו מחסירים את השורש",
"\"אינכם נדרשים להתמודד עם זה במסגרת הקוד\" (ביטוי שלילי מתחת לשורש)"
],
"hints": [
"מייבאים את `math` ומשתמשים ב־`math.sqrt`.",
"שים סוגריים סביב `2*a` במכנה."
]
},
{
"id": "hw1_2",
"type": "code",
"level": 4,
"src": "תרגיל 1, שאלה 2",
"text": "חשבו והדפיסו את ערך ההפרש בין נפח של כדור לבין נפח הקובייה החסומה בו. \n\nהתוכנית קולטת מהמשתמש את r רדיוס הכדור בלבד (פקודת הקלט נתונה לכם).\n\nחלק מהנוסחאות הדרושות לפתרון: \n\nנפח כדור בעל רדיוס r:     V=(4/3) πr^3\n\nנפח קובייה בעלת אורך צלע s הוא:   [תמונה חסרה בייצוא (קישור חיצוני למודל)][תמונה: V=s^3]\n\nאורך הצלע של הקובייה s  (בחישוב ע\"י שימוש ברדיוס הכדור):\n\ns=2r/√3\n\n ניתן לקבל את  π באמצעות- math.pi מהמודול המתמטי math.\n\nהערה:  להדפיס את התוצאה כמספר (מספר בלבד, ללא טקסט הסבר לפניו) תוך דיוק של עד 2 ספרות אחרי הנקודה העשרונית.\n\nכדי לעגל, ניתן להשתמש בפונקציה round(x, digits), בזימון זה: x הוא המספר שיש לעגל, ו-digits הוא כמה ספרות אחרי הנקודה העשרונית יש להשאיר.",
"starter": "r = float(input(\"Enter radius: \"))\n# Write your instructions here\n\n#Assign the sphere volume to sphere_vol\n#Assign the cube volume to cube_vol\n\n\n\n",
"tests": [
{
"stdin": [
"2.5"
],
"stdout": "Enter radius: 2.5\n41.39"
},
{
"stdin": [
"4.25"
],
"stdout": "Enter radius: 4.25\n203.37"
},
{
"stdin": [
"1"
],
"stdout": "Enter radius: 1\n2.65"
}
],
"solution": "r = float(input(\"Enter radius: \"))\nimport math\nsphere_vol = (4/3) * math.pi * r**3\ns = 2*r / math.sqrt(3)\ncube_vol = s**3\nprint(round(sphere_vol - cube_vol, 2))\n",
"constraints": [
"להדפיס מספר בלבד, ללא טקסט הסבר, בדיוק של עד 2 ספרות אחרי הנקודה (round(x, 2))",
"שורת הקלט נתונה"
],
"hints": [
"נפח הכדור: `4/3 * math.pi * r**3`.",
"הצלע: `s = 2*r/math.sqrt(3)`, ובסוף `הפונקציה `print`(round(..., 2))`."
]
},
{
"id": "hw1_3",
"type": "code",
"level": 4,
"src": "תרגיל 1, שאלה 3",
"text": "חשבו והדפיסו את ערך ההפרש בין נפח קוביה לנפח הכדור החסום בה. \n\nיש להדפיס את התוצאה בדיוק של 2 ספרות אחרי הנקודה העשרונית.\n\nהתכנית קולטת מהמשתמש את  r רדיוס הכדור בלבד.\n\n \n\nניתן לקבל את  π באמצעות- math.pi מהמודול המתמטי math.",
"starter": "r = float(input(\"Enter radius: \"))\n# Write your instructions in the following lines\n\n\n\n\n\n",
"tests": [
{
"stdin": [
"3"
],
"stdout": "Enter radius: 3\n102.9"
},
{
"stdin": [
"51.19"
],
"stdout": "Enter radius: 51.19\n511232.25"
},
{
"stdin": [
"1"
],
"stdout": "Enter radius: 1\n3.81"
}
],
"solution": "r = float(input(\"Enter radius: \"))\nimport math\nsphere_vol = (4/3) * math.pi * r**3\ncube_vol = (2*r)**3\nprint(round(cube_vol - sphere_vol, 2))\n",
"constraints": [
"להדפיס את התוצאה בדיוק של 2 ספרות אחרי הנקודה העשרונית"
],
"hints": [
"כאן הכדור חסום בקובייה: צלע הקובייה היא `2*r`.",
"מדפיסים את ההפרש מעוגל ל־2 ספרות."
]
}
]
},
{
"title": "הגדרת פונקציות: `return` מול `print`",
"goal": "לכתוב פונקציה תקינה ולדעת מה היא מחזירה ומה היא מדפיסה.",
"explain": "הכותרת: `def name(params):` ואחריה גוף מוזח. `print` רק כותבת למסך; `return` מחזירה ערך למי שקרא. אחרי `return` הפונקציה יוצאת, ושום שורה אחריה לא רצה.",
"exercises": [
{
"id": "vars_f1",
"type": "predict",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה יודפס?",
"level": 1,
"code": "def fahr2cels(deg):\n    return ((deg - 32) * (5 / 9))\n\nf2c = fahr2cels(85) + 12\nprint(f2c)",
"answer": "41.44444444444444"
},
{
"id": "vars_f2",
"type": "match",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה הערך של כל ביטוי?",
"level": 2,
"setup": "def cube(x):\n    return x * x * x\n",
"items": [
{
"prompt": "cube(4)",
"answer": "64"
},
{
"prompt": "cube(3) + cube(4) + 5",
"answer": "96"
},
{
"prompt": "cube(cube(4)) + 3",
"answer": "262147"
}
],
"code": "def cube(x):\n    return x * x * x"
},
{
"id": "vars_f3",
"type": "predict",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה יודפס?",
"level": 2,
"code": "a = 2\nb = 3\ndef f1(x, y):\n    \"\"\"power + 1\"\"\"  # doc string\n    print(pow(x, y) + 1)\n\nf1(a, b)\nprint(f1(a, b))",
"hints": [
"`f1` מדפיסה ולא מחזירה כלום."
],
"answer": "9\n9\nNone"
},
{
"id": "vars_f4",
"type": "predict",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה יודפס?",
"level": 2,
"code": "def try2():\n    print('I am printed')\n    return\n    print('I am not')\n\nprint(try2())",
"answer": "I am printed\nNone"
},
{
"id": "vars_f5",
"type": "predict",
"src": "מצגת CS23-variables-functions-1.2",
"text": "מה יקרה? (אם יש שגיאה, כתוב את השורה האחרונה)",
"level": 3,
"code": "def print_ing(verb):\n    print(verb + 'ing')\n\nx = print_ing('read') + ', what, ' + \"now\" + '?'",
"expect_error": true,
"hints": [
"מה מחזירה `הפונקציה `print`_ing`?"
],
"answer": "reading\nTypeError: unsupported operand type(s) for +: 'NoneType' and 'str'",
"accept": [
"reading\nTypeError"
]
},
{
"id": "q2_8",
"level": 3,
"src": "קוויז 2, שאלה 8",
"text": "8. סמנו את הפונקציות שהגדרתן תקינה",
"hints": [
"צריך `def`, שם, סוגריים עם שמות פרמטרים (לא מספרים), נקודתיים, והזחה."
],
"type": "choice",
"options": [
{
"text": "def poly0()\n    x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10",
"correct": false,
"code": true
},
{
"text": "def poly1(x):\nreturn x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10",
"correct": false,
"code": true
},
{
"text": "def zguare(x):\n    return x*x",
"correct": true,
"code": true
},
{
"text": "define poly2(2*x):\n    x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10",
"correct": false,
"code": true
},
{
"text": "def poly(3):\n    x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10",
"correct": false,
"code": true
},
{
"text": "def poly3:\n   print( x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10)",
"correct": false,
"code": true
}
]
},
{
"id": "q2_9_0-3-4",
"level": 4,
"src": "קוויז 2, שאלה 9",
"text": "9. רשמו במדויק מה ידפיסו חמשת קטעי הקוד הבאים",
"hints": [
"בלי `return` מוחזר `None`.",
"אחרי ה־`return` הראשון הפונקציה יוצאת."
],
"type": "match",
"items": [
{
"prompt": "def poly(x):\n    x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10\nprint(poly(6))",
"answer": "None"
},
{
"prompt": "def poly2(x):\n    return(x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10)\nprint(poly2(4)-poly2(3)- poly2(2))",
"answer": "94"
},
{
"prompt": "def lost_code(a):\n    return 2*a\n    a=a+1\n    return 3*a\nprint(lost_code(5))",
"answer": "10"
}
]
},
{
"id": "q2_9_1-2",
"level": 4,
"src": "קוויז 2, שאלה 9",
"text": "רשמו במדויק מה ידפיס קטע הקוד (שתי שורות: הראשונה מתוך הפונקציה, השנייה מה־`print` שבחוץ).",
"type": "match",
"items": [
{
"prompt": "def poly1(x):\n    print(x**6 - 5*x**5 + 16*x**3 + 21*x**2 + x - 10)\nprint(poly1(2))",
"answer": "108"
},
{
"prompt": "(second line printed by snippet 2)",
"answer": "None"
}
]
}
]
},
{
"title": "משתנים מקומיים וגלובליים, ברירת מחדל",
"goal": "לדעת איזה משתנה משתנה בתוך פונקציה ואיזה לא.",
"explain": "הצבה בתוך פונקציה יוצרת משתנה מקומי, גם אם יש גלובלי באותו שם. הגלובלי לא משתנה. פרמטר עם ברירת מחדל אפשר להשמיט בקריאה.",
"exercises": [
{
"id": "vars_s1",
"type": "predict",
"src": "מצגת CS23-functions-2.5",
"text": "מה יודפס?",
"level": 2,
"code": "x = 0\ny = 0\ndef incr(x):\n    y = x + 1\n    return y\n\nprint(incr(5))\nprint (x, y)",
"answer": "6\n0 0"
},
{
"id": "vars_s2",
"type": "predict",
"src": "מצגת CS23-functions-2.5 (Example 5)",
"text": "מה יודפס?",
"level": 3,
"code": "x = 2\ndef f(a):\n    x = a * a\n    return x\n\ny = f(3)\nprint (x, y)",
"answer": "2 9"
},
{
"id": "vars_s3",
"type": "predict",
"src": "מצגת CS23-functions-2.5 (Example 3)",
"text": "מה יודפס? (אם יש שגיאה, כתוב את השורה האחרונה של ההודעה)",
"level": 4,
"code": "x = 1\ndef f():\n    x = x+2\n    return x\n\nprint (x)\nprint (f())\nprint (x)",
"expect_error": true,
"hints": [
"ההשמה `x = ...` בתוך `f` הופכת את `x` למקומי בכל הפונקציה."
],
"answer": "1\nUnboundLocalError: cannot access local variable 'x' where it is not associated with a value",
"accept": [
"1\nUnboundLocalError"
]
},
{
"id": "vars_s4",
"type": "match",
"src": "מצגת CS23-functions-2.5",
"text": "מה מחזירה כל קריאה?",
"level": 3,
"setup": "def myfun(b, c = 3, d = 'hello'):\n    return b + c\n",
"code": "def myfun(b, c = 3, d = 'hello'):\n    return b + c",
"items": [
{
"prompt": "myfun(5, 3, 'hello')",
"answer": "8"
},
{
"prompt": "myfun(5, 3)",
"answer": "8"
},
{
"prompt": "myfun(5)",
"answer": "8"
}
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לכתוב תוכנית שלמה עם קלט, חישוב והדפסה מדויקת.",
"explain": "בתוכניות האלה שורות הקלט וההדפסה נתונות. כאן צריך גם `if` פשוט (נלמד בפרק התנאים).",
"exercises": [
{
"id": "q2_1",
"level": 5,
"src": "קוויז 2, שאלה 1",
"text": "כתבו תכנית הבודקת אם מועמדות לקורס ראשי צוותים יתקבלו לקורס או לא. בכל פעם שהתוכנית תרוץ, היא תקבל כקלט את הפרטים של מועמדת אחרת, ותציג את הפלט המתאים כמתואר להלן:\n\nראשית, התוכנית תקבל כקלט שלושה מספרים שלמים בין 0-100 המייצגים את הציון שקיבלה המועמדת בשלושה קורסים: engineering, administration ו-finance.\n\nשנית, התוכנית תקבל כקלט שני מספרים שלמים בין 0-100 המייצגים את הציון שקיבלה המועמדת בשני ראיונות: basic interview ו-advanced interview. יש צורך בשתי פקודות קלט שונות.\n\nבכל פקודות הקלט ניתן להניח כי יתקבל מספר שלם בין 0 ל-100.\n\nשלישית, התוכנית תציג פלט מתאים לפי הלוגיקה הבאה:\n\nאם הציון הממוצע של שלושת הקורסים גדול מ-90, המועמדת עברה את שלב הקורסים.\n\nאם הציון של אחד משני הראיונות גדול מ-90, המועמדת עברה את שלב הראיונות.\n\nהפלט יהיה אחת מהאפשרויות הבאות:\n\n“Sorry, but you did not pass any stage”\n\n“You have passed only one stage” (לא משנה איזה שלב מהשניים)\n\n“Congratulations! You have passed both stages!”",
"hints": [
"ממוצע מעל 90 שקול לסכום מעל 270.",
"שלב הראיונות עובר אם אחד הציונים גדול מ־90: `or`.",
"ספור כמה שלבים עברו ובחר הודעה."
],
"type": "code",
"starter": "# Do not change the input lines\n\nengineering = int(input(\"Engineering grade:\"))\nadministration  = int(input(\"Administration grade:\"))\nfinance = int(input(\"Finance grade:\"))\nbasicInterview = int(input(\"Basic Interview grade:\"))\nadvanceInterview = int(input(\"Advance Interview grade:\"))\n\n# Write your instruction here:\n",
"tests": [
{
"stdin": [
"85",
"95",
"90",
"88",
"89"
],
"stdout": "Engineering grade:85\nAdministration grade:95\nFinance grade:90\nBasic Interview grade:88\nAdvance Interview grade:89\nSorry, but you did not pass any stage"
},
{
"stdin": [
"70",
"100",
"85",
"100",
"95"
],
"stdout": "Engineering grade:70\nAdministration grade:100\nFinance grade:85\nBasic Interview grade:100\nAdvance Interview grade:95\nYou have passed only one stage"
},
{
"stdin": [
"90",
"90",
"91",
"100",
"70"
],
"stdout": "Engineering grade:90\nAdministration grade:90\nFinance grade:91\nBasic Interview grade:100\nAdvance Interview grade:70\nCongratulations! You have passed both stages!"
}
],
"solution": "# Do not change the input lines\n\nengineering = int(input(\"Engineering grade:\"))\nadministration  = int(input(\"Administration grade:\"))\nfinance = int(input(\"Finance grade:\"))\nbasicInterview = int(input(\"Basic Interview grade:\"))\nadvanceInterview = int(input(\"Advance Interview grade:\"))\n\n# Write your instruction here:\n    \n    \nif engineering + administration + finance >270 and (basicInterview >90 or advanceInterview >90):\n    print (\"Congratulations! You have passed both stages!\")\nelif engineering + administration + finance <=270 and (basicInterview <=90 and advanceInterview <=90):\n    print(\"Sorry, but you did not pass any stage\")\nelse:\n    print (\"You have passed only one stage\")",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "hw1_4",
"type": "code",
"level": 5,
"src": "תרגיל 1, שאלה 4",
"text": "# Ex1 - Q4\n\n# Zeller's Algorithm\n\nZeller's congruence is an algorithm devised by Christian Zeller ( a German mathematician)  in the 19th century to calculate the day of the week for any Gregorian calendar date.\n\nFor the Gregorian calendar,  Zeller's congruence is\n\n[תמונה: h = ( q + ⌊13(m+1)/5⌋ + K + ⌊K/4⌋ + ⌊J/4⌋ - 2J ) mod 7]\n\nwhere\n\nh is the day of the week (0 = Saturday, 1 = Sunday, 2 = Monday, ..., 6 = Friday)\n\nq is the day of the month\n\nm is the month (3 = March, 4 = April, 5 = May, ... , 13 = January , 14 = February)\n\nK the year of the century ( The two right-hand digits of the year: year as a two-digit number ) \n\nJ is the zero-based century  ( The two left digits of the year: the century as a two-digit number )\n\n⌋ is the floor function or integer part\n\nmod is the modulo operation or remainder after division\n\n* The task:\n\nEnter a date into three variables\n\nday, month, year \n\nin normal date format.\n\nYou need to calculate and print h the day of the week, on this date. \n\n** Note: In this algorithm January and February are counted as months 13 and 14 of the previous year.\n\nE.g. if it is 2 February 2010, the algorithm counts the date as the second day\n\nof the fourteenth month of 2009 (02/14/2009 in DD/MM/YYYY format)\n\nUse a simple if command for this adjustment.\n\n \n\n# see https://en.wikipedia.org/wiki/Zeller%27s_congruence",
"starter": "# Do not change the input lines\nday = int(input(\"Enter day:\"))\nmonth = int(input(\"Enter month:\"))\nyear = int(input(\"Enter year:\"))\n\n# Write your instruction here:\n\n\n\n\n\n\n\n\n# Do not change the following output print lines:\ndays = [\"Saturday\", \"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"]\nprint( h )\nprint( days[h] )\n\n",
"tests": [
{
"stdin": [
"19",
"9",
"2023"
],
"stdout": "Enter day:19\nEnter month:9\nEnter year:2023\n3\nTuesday"
},
{
"stdin": [
"7",
"3",
"2023"
],
"stdout": "Enter day:7\nEnter month:3\nEnter year:2023\n3\nTuesday"
},
{
"stdin": [
"16",
"9",
"2023"
],
"stdout": "Enter day:16\nEnter month:9\nEnter year:2023\n0\nSaturday"
},
{
"stdin": [
"1",
"1",
"2024"
],
"stdout": "Enter day:1\nEnter month:1\nEnter year:2024\n2\nMonday"
},
{
"stdin": [
"2",
"2",
"2010"
],
"stdout": "Enter day:2\nEnter month:2\nEnter year:2010\n3\nTuesday"
}
],
"solution": "day = int(input(\"Enter day:\"))\nmonth = int(input(\"Enter month:\"))\nyear = int(input(\"Enter year:\"))\n\nq = day\nm = month\ny = year\nif m < 3:\n    m = m + 12\n    y = y - 1\nK = y % 100\nJ = y // 100\nh = (q + (13 * (m + 1)) // 5 + K + K // 4 + J // 4 - 2 * J) % 7\n\ndays = [\"Saturday\", \"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"]\nprint( h )\nprint( days[h] )\n",
"constraints": [
"Use a simple if command for this adjustment (ינואר/פברואר = חודשים 13/14 של השנה הקודמת)",
"שורות הקלט ושורות ההדפסה נתונות ואין לשנותן"
],
"hints": [
"אם החודש הוא ינואר או פברואר: מוסיפים 12 לחודש ומורידים 1 מהשנה (`if` פשוט).",
"`K = year % 100`, `J = year // 100`.",
"הסוגריים המרובעים בנוסחה הם `//`."
]
}
]
}
]
},
{
"id": "strings",
"title": "מחרוזות",
"lecture": "הרצאה 2 · קוויז 3 · קוויז 4 (שאלות f5)",
"goal": "לשלוף תווים וחתיכות ממחרוזת עם אינדקסים וחיתוך, ולהשתמש בשיטות של מחרוזות (`find`, `count`, `replace`, `strip`, `split`, `join` ועוד).",
"intro": {
"defs": [
{
"term": "מחרוזת (`string`)",
"def": "רצף של תווים (אותיות, ספרות, סימני פיסוק). נכתבת בתוך גרש בודד, גרשיים או שלושה גרשיים (למחרוזת על כמה שורות). המחרוזת היא \"מכל\" מסודר של תווים בודדים.",
"src": "מצגת CS23-strings-input-2.1; פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "תווים מיוחדים (`escape`)",
"def": "`\\n` ירידת שורה, `\\t` טאב, `\\\\` לוכסן הפוך, `\\'` ו־`\\\"` גרשיים בתוך מחרוזת.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "שרשור ושכפול",
"def": "`+` משרשר מחרוזות, `*` משכפל: `\"x\"*5` נותן `'xxxxx'`. שתי מחרוזות קבועות זו ליד זו משורשרות אוטומטית: `\"str\" \"ing\"`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "len",
"def": "מחזירה את מספר התווים במחרוזת. עובדת רק על מכלים (מחרוזות, רשימות, `tuples`), לא על מספרים.",
"src": "מצגת CS23-strings-input-2.1"
},
{
"term": "הפונקציות `ord` ו־`chr`",
"def": "הפונקציה `ord(c)` מחזירה את המיקום של התו `c` בטבלת `Unicode`. הפונקציה `chr(i)` מחזירה את התו שבמיקום `i`. זו הפעולה ההפוכה של `ord`.",
"src": "מצגת CS23-strings-input-2.1"
},
{
"term": "אינדקס",
"def": "התו הראשון באינדקס 0, והאחרון באינדקס `len(s)-1`. אינדקסים שליליים סופרים מהסוף: `-1` הוא התו האחרון.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "חיתוך (`slice`)",
"def": "`s[start:end]` מחזירה את החלק מהאינדקס `start` (כולל) עד `end` (לא כולל). בלי `start` מתחילים מההתחלה, בלי `end` עד הסוף. `s[start:end:step]` מדלג בצעדים. אם `start` גדול או שווה ל־`end`, מתקבלת מחרוזת ריקה.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "immutable",
"def": "מחרוזות לא ניתנות לשינוי. אפשר להציב במשתנה מחרוזת חדשה, אבל אי אפשר להחליף חלק מתוכה.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "הביטויים `in` ו־`not in`",
"def": "בודקים אם מחרוזת אחת מופיעה בתוך אחרת: `'Py' in 'Python'` נותן `True`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "הפונקציות `find`, `rfind`, `index`",
"def": "`s.find(t)` מחזירה את המיקום הראשון של `t` משמאל, או `-1` אם אין. `rfind` מחפשת מימין. `index` כמו `find`, אבל זורקת `ValueError` אם לא נמצא. אפשר לתת טווח: `find(t, start, end)`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "הפונקציות `count` ו־`replace`",
"def": "`count` סופרת הופעות שלא חופפות. `replace(old, new[, count])` מחזירה עותק שבו ההופעות של `old` הוחלפו ב־`new`; עם `count` רק ההופעות הראשונות.",
"src": "פונקציות ופעולות על מחרוזות Strings (26); מצגת CS23-strings-input-2.1"
},
{
"term": "הפונקציות `strip`, `split`, `join`",
"def": "`strip(chars)` מסירה מההתחלה ומהסוף כל צירוף של התווים שב־`chars` (בלי פרמטר: רווחים). `split(sep)` מפצלת לרשימה. `'x'.join(['a','b','c'])` נותן `'axbxc'`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"term": "שיטות אותיות ובדיקה",
"def": "`upper`, `lower`, `title`, `capitalize` מחזירות עותק עם אותיות משונות. `isalnum`, `isalpha`, `isdigit`, `islower`, `isupper` מחזירות `True` או `False`. `startswith`, `endswith` בודקות התחלה וסוף.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
}
],
"pitfalls": [
{
"text": "`text[len(text)]` נותן `IndexError: string index out of range`. האינדקס האחרון הוא `len(s)-1`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"text": "הביטוי `s[0] = \"x\"` נותן `TypeError`, כי מחרוזת היא `immutable`. שיטות כמו `replace` לא משנות את `s`, הן מחזירות מחרוזת חדשה.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"text": "שרשור אוטומטי של מחרוזות סמוכות עובד רק בקבועים: `\"a\".upper \"bc\"` נותן `SyntaxError`.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
},
{
"text": "קריאה לפונקציה בתוך גרשיים היא סתם טקסט: `'chr(1488)'` לא מחשב כלום.",
"src": "מצגת CS23-strings-input-2.1"
},
{
"text": "`in` לא עובד על מספרים: `2 in 123` נותן `TypeError`.",
"src": "מצגת CS23-strings-input-2.1"
},
{
"text": "`find` מחזירה `-1` כשלא נמצא, אבל `index` זורקת שגיאה.",
"src": "פונקציות ופעולות על מחרוזות Strings (26)"
}
]
},
"steps": [
{
"title": "שרשור, אורך, `ord` ו־`chr`",
"goal": "לחשב ביטויים עם `+`, `*`, `len` ו־`chr`.",
"explain": "`+` מחבר מחרוזות, `*` משכפל. `len` סופרת תווים, כולל רווחים. `chr` הופכת מספר לתו.",
"exercises": [
{
"id": "strings_c1",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה הערך?",
"level": 1,
"items": [
{
"prompt": "'abc'+\"ef\"",
"answer": "'abcef'"
},
{
"prompt": "\"x\"*5",
"answer": "'xxxxx'"
},
{
"prompt": "\"str\" \"ing\"",
"answer": "'string'"
},
{
"prompt": "len('Monty Python')",
"answer": "12"
}
]
},
{
"id": "strings_c2",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה יודפס?",
"level": 2,
"code": "s = 'Monty Python'\nprint(s[:3]+s[3:])\ns = s + \" the great\"\nprint(s)",
"answer": "Monty Python\nMonty Python the great"
},
{
"id": "q3_1",
"level": 3,
"src": "קוויז 3, שאלה 1",
"text": "מה ידפיס הקוד הבא",
"hints": [
"`chr(77)` הוא `M`, `chr(111)` הוא `o`.",
"מחרוזות סמוכות מתחברות לאחת."
],
"type": "match",
"items": [
{
"prompt": "s1 = chr(77) + chr(111)\ns2 = chr(115) + chr(104)\ns3 = chr(101) + chr(33)\ns4 = s1 + s2 + s3\nprint(s4)",
"answer": "Moshe!"
},
{
"prompt": "'abc'+\"efg\"==\"\"\"abc\"\"\"            'ef'  \"g\"",
"answer": "True"
},
{
"prompt": "print(len(\"ab\"   'c' * (4//2) ))",
"answer": "6"
}
]
}
]
},
{
"title": "אינדקסים חיוביים ושליליים",
"goal": "לשלוף תו בודד ממחרוזת.",
"explain": "האינדקס הראשון הוא 0. מהסוף סופרים `-1`, `-2` וכן הלאה. אינדקס מחוץ לטווח נותן `IndexError`.",
"exercises": [
{
"id": "strings_i1",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `text = \"Hello\"`. מה הערך? (אם יש שגיאה, כתוב את שם השגיאה)",
"level": 1,
"setup": "text = \"Hello\"",
"items": [
{
"prompt": "text[1]",
"answer": "'e'"
},
{
"prompt": "text[0]",
"answer": "'H'"
},
{
"prompt": "text[len(text)-1]",
"answer": "'o'"
},
{
"prompt": "text[-1]",
"answer": "'o'"
}
]
},
{
"id": "strings_i2",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `text = \"Hello\"`. מה הערך? (אם יש שגיאה, כתוב את שם השגיאה)",
"level": 2,
"setup": "text = \"Hello\"",
"items": [
{
"prompt": "text[-2]",
"answer": "'l'"
},
{
"prompt": "text[-4]",
"answer": "'e'"
},
{
"prompt": "text[5]",
"answer": "IndexError"
},
{
"prompt": "text[-6]",
"answer": "IndexError"
}
]
},
{
"id": "strings_i3",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה יקרה? (אם יש שגיאה, כתוב את השורה האחרונה של ההודעה)",
"level": 2,
"code": "s = 'Monty Python'\ns[0] = \"x\"",
"expect_error": true,
"hints": [
"אפשר לשנות חלק ממחרוזת?"
],
"answer": "TypeError: 'str' object does not support item assignment",
"accept": [
"TypeError"
]
},
{
"id": "q3_4",
"level": 3,
"src": "קוויז 3, שאלה 4",
"text": "מה יודפס / מה הערך?",
"type": "match",
"items": [
{
"prompt": "'bcd' in 'abcd'",
"answer": "True"
},
{
"prompt": "'bd' in 'ab d'",
"answer": "False"
},
{
"prompt": "'a b' in  ' a b'",
"answer": "True"
},
{
"prompt": "'12' not in '1 2'",
"answer": "True"
},
{
"prompt": "'abcd'[1]",
"answer": "'b'"
},
{
"prompt": "\"abcd\"[len('abcd') - 3]",
"answer": "'b'"
}
]
},
{
"id": "q3_6_4-5-6-7-8-9",
"level": 3,
"src": "קוויז 3, שאלה 6",
"text": "מה יודפס / מה הערך?",
"hints": [
"`[2:6]` של `'abcdxyzu'` הוא `'cdxy'`."
],
"type": "match",
"items": [
{
"prompt": "'abcdabcd'[0]",
"answer": "'a'"
},
{
"prompt": "'abcdxyzu'[-1]",
"answer": "'u'"
},
{
"prompt": "'abcdxyzu'[-2]",
"answer": "'z'"
},
{
"prompt": "'abcdxyzu'[-8]",
"answer": "'a'"
},
{
"prompt": "'x' not in 'abcdxyzu'",
"answer": "False"
},
{
"prompt": "'x' not in 'abcdxyzu'[2:6]",
"answer": "False"
}
]
}
]
},
{
"title": "חיתוך (`slicing`) וצעד",
"goal": "לחשב `s[a:b]` ו־`s[a:b:step]`, ולכתוב פונקציות קצרות עם חיתוך.",
"explain": "החיתוך כולל את `start` ולא כולל את `end`. `s[::2]` לוקח כל תו שני, `s[::-1]` הופך את המחרוזת. חיתוך לא נותן שגיאה גם אם האינדקסים גדולים מהאורך.",
"exercises": [
{
"id": "strings_s1",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `s = 'Monty Python'`. מה הערך?",
"level": 1,
"setup": "s = 'Monty Python'",
"items": [
{
"prompt": "s[0:4]",
"answer": "'Mont'"
},
{
"prompt": "s[6:13]",
"answer": "'Python'"
},
{
"prompt": "s[:3]",
"answer": "'Mon'"
},
{
"prompt": "s[3:]",
"answer": "'ty Python'"
}
]
},
{
"id": "strings_s2",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `s = 'Monty Python'`. מה הערך?",
"level": 2,
"setup": "s = 'Monty Python'",
"items": [
{
"prompt": "s[-4:-2]",
"answer": "'th'"
},
{
"prompt": "s[7:-2]",
"answer": "'yth'"
},
{
"prompt": "s[3:3]",
"answer": "''"
}
]
},
{
"id": "strings_s3",
"type": "value",
"src": "תרגילי רשות שאינם להגשה 2, תרגיל 1",
"text": "מה הערך? (כל אות שלישית, החל מהתו השני)",
"level": 2,
"code": "'abcdefghijklmnop'[1::3]",
"answer": "'behkn'"
},
{
"id": "q3_5",
"level": 3,
"src": "קוויז 3, שאלה 5",
"text": "מה יודפס / מה הערך?",
"hints": [
"`st[a:a]` תמיד ריק.",
"ב־`st[-2:-1]` רק התו באינדקס `-2`."
],
"type": "match",
"items": [
{
"prompt": "st=\"We solved almost all problems\"\nst[:5]",
"answer": "'We so'"
},
{
"prompt": "st[21:]",
"answer": "'problems'"
},
{
"prompt": "st[12:16]",
"answer": "'most'"
},
{
"prompt": "st[6:6]",
"answer": "''"
},
{
"prompt": "st[-2:-1]",
"answer": "'m'"
},
{
"prompt": "st[0:0]",
"answer": "''"
}
]
},
{
"id": "strings_s4",
"type": "code",
"src": "תרגילי רשות שאינם להגשה 2, תרגיל 1",
"text": "כתבו תכנית המקבלת מהמשתמש כקלט מחרוזת. התוכנית תייצר מחרוזת חדשה שהיא כל אות שלישית במחרוזות המקורית החל מהתו השני במחרוזות. התוכנית תדפיס את המחרוזת החדשה. למשל עבור הקלט: `abcdefghijklmnop` התוכנית תדפיס: `behkn`.",
"level": 3,
"starter": "s = input()\n",
"solution": "s = input()\nprint(s[1::3])",
"tests": [
{
"stdin": [
"abcdefghijklmnop"
],
"stdout": "abcdefghijklmnop\nbehkn"
}
],
"hints": [
"התו השני הוא באינדקס 1.",
"חיתוך עם צעד 3."
]
},
{
"id": "q4_8",
"level": 4,
"src": "קוויז 4, שאלה 8",
"text": "Write a function f5_2(s)\n\nthat gets a string s of len(s) > 2, and creates a new string s1 made of the characters of s but without the 1st and the last characters of s\n\nf5_2() returns the list [s, s1]\n\nExample:\n\ns = ’abcd’\n\ns1 = ’bc’",
"hints": [
"בלי התו הראשון והאחרון: `s[1:-1]`."
],
"type": "code",
"starter": "def f5_2(s):",
"tests": [
{
"call": "print(f5_2('abcd'))",
"stdout": "['abcd', 'bc']"
},
{
"call": "print(f5_2('abb '))",
"stdout": "['abb ', 'bb']"
},
{
"call": "print(f5_2('ab '))",
"stdout": "['ab ', 'b']"
},
{
"call": "print(f5_2('a  '))",
"stdout": "['a  ', ' ']"
},
{
"call": "print(f5_2('   '))",
"stdout": "['   ', ' ']"
},
{
"call": "print(f5_2('a  b'))",
"stdout": "['a  b', '  ']"
}
],
"solution": "def f5_2(s):\n    s1 = s[1:-1]\n    return [s, s1]\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q4_9",
"level": 4,
"src": "קוויז 4, שאלה 9",
"text": "Write the function f5_3(s)\n\nthat gets a string s, and creates a new string s1\n\nmade of the characters on the even positions in s: 0,2,..\n\nf5_3 returns the tuple (s, s1)\n\nExample:\n\ns = ’abcde’\n\ns1 = ’ace’",
"hints": [
"האינדקסים הזוגיים: צעד 2 מההתחלה."
],
"type": "code",
"starter": "def f5_3(s):",
"tests": [
{
"call": "print(f5_3('abcde'))",
"stdout": "('abcde', 'ace')"
},
{
"call": "print(f5_3('ab c de'))",
"stdout": "('ab c de', 'a  e')"
},
{
"call": "print(f5_3('a b c d e'))",
"stdout": "('a b c d e', 'abcde')"
},
{
"call": "print(f5_3('a'))",
"stdout": "('a', 'a')"
},
{
"call": "print(f5_3(' a'))",
"stdout": "(' a', ' ')"
}
],
"solution": "def f5_3(s):\n    s1 = s[::2]\n    return (s, s1)\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q4_7",
"level": 4,
"src": "קוויז 4, שאלה 7",
"text": "Write a function f5_1(s)\n\n where s is a string of len(s)>2 and len(s)%2==1 (odd length)\n\nf5_1 will create a new string s1 made of the characters of s while 'removing' the middle character of  s and it will return a list with s, s1\n\nExample:\n\ns = ’abcde’\n\nf(s)==> ['abcde',’abde’]",
"hints": [
"האמצע הוא באינדקס `len(s)//2`.",
"מחברים את מה שלפניו ואת מה שאחריו."
],
"type": "code",
"starter": "def f5_1(s):",
"tests": [
{
"call": "print(f5_1('abcde'))",
"stdout": "['abcde', 'abde']"
},
{
"call": "print(f5_1('abc d e'))",
"stdout": "['abc d e', 'abcd e']"
},
{
"call": "print(f5_1('  abc  '))",
"stdout": "['  abc  ', '  ac  ']"
}
],
"solution": "def f5_1(s):\n    mid = len(s) // 2\n    s1 = s[:mid] + s[mid+1:]\n    return [s, s1]\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q4_11",
"level": 4,
"src": "קוויז 4, שאלה 11",
"text": "Write a function f5_5(s, n) that gets a string s, and a positive integer n, such that len(s) > 3 , and 0 <= n <= len(s)-1.\n\nf5_5() returns a tuple with 2 elements: 2 strings.\n\nThe first string contains the first n characters of s\n\nThe second string contains all characters of s with even indices between 0 and n-1.",
"hints": [
"קודם `s[:n]`, ואז מהתוצאה כל תו שני."
],
"type": "code",
"starter": "def f5_5(s,n):\n",
"tests": [
{
"call": "print(f5_5('abcdefghijklmn', 7))",
"stdout": "('abcdefg', 'aceg')"
},
{
"call": "print(f5_5('a b c d e f', 2))",
"stdout": "('a ', 'a')"
},
{
"call": "print(f5_5('abcdefg', 1))",
"stdout": "('a', 'a')"
},
{
"call": "print(f5_5('bcdefghijklm', 3))",
"stdout": "('bcd', 'bd')"
}
],
"solution": "def f5_5(s, n):\n    first = s[:n]\n    return (first, first[::2])\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
}
]
},
{
"title": "חיפוש, ספירה והחלפה",
"goal": "לחשב `find`, `rfind`, `index`, `count`, `replace`, `startswith`, `endswith`.",
"explain": "`find` מחזירה מיקום או `-1`. הפרמטר השני הוא מאיפה להתחיל לחפש. `replace` מחזירה מחרוזת חדשה; הפרמטר השלישי אומר כמה החלפות לעשות.",
"exercises": [
{
"id": "strings_f1",
"type": "match",
"src": "מצגת CS23-strings-input-2.1",
"text": "נתון `s3 = \"abracadabra\"`. מה הערך?",
"level": 1,
"setup": "s3 = \"abracadabra\"",
"items": [
{
"prompt": "s3.count('a')",
"answer": "5"
},
{
"prompt": "s3.count('ab')",
"answer": "2"
},
{
"prompt": "s3.find('c')",
"answer": "4"
},
{
"prompt": "s3.find('x')",
"answer": "-1"
}
]
},
{
"id": "strings_f2",
"type": "match",
"src": "מצגת CS23-strings-input-2.1",
"text": "נתון `s3 = \"abracadabra\"`. מה הערך?",
"level": 2,
"setup": "s3 = \"abracadabra\"",
"items": [
{
"prompt": "s3.replace(\"a\", '*',2)",
"answer": "'*br*cadabra'"
},
{
"prompt": "s3.replace(\"ab\", '*/')",
"answer": "'*/racad*/ra'"
}
]
},
{
"id": "strings_f3",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה הערך?",
"level": 2,
"setup": "sent=\"Winnie the Pooh is a fictional teddy bear \"\na=\"the cat in the hat\"",
"code": "sent=\"Winnie the Pooh is a fictional teddy bear \"\na=\"the cat in the hat\"",
"items": [
{
"prompt": "sent.find(\"t\")",
"answer": "7"
},
{
"prompt": "sent.find(\"t\",10)",
"answer": "24"
},
{
"prompt": "sent.find(\"t\",10,20)",
"answer": "-1"
},
{
"prompt": "sent.find(\"t\",10,30)",
"answer": "24"
},
{
"prompt": "a.rfind(\"t\",4,13)",
"answer": "11"
}
]
},
{
"id": "q3_6_0-1-2-3",
"level": 3,
"src": "קוויז 3, שאלה 6",
"text": "מה יודפס / מה הערך?",
"type": "match",
"items": [
{
"prompt": "'abcdabcd'.find('a')",
"answer": "0"
},
{
"prompt": "'abcdabcd'.find('cd')",
"answer": "2"
},
{
"prompt": "'abcdabcd'.find('ab',2) # return the index of the 2nd ocurrence of 'ab' in 'abcdabcd'",
"answer": "4"
},
{
"prompt": "'abcdabcd'.find('x') #  if 'x' is not in 'abcdabcd' , find returns -1",
"answer": "-1"
}
]
},
{
"id": "q3_2",
"level": 3,
"src": "קוויז 3, שאלה 2",
"text": "מה יודפס / מה הערך?",
"hints": [
"קודם מחשבים את המחרוזת בסוגריים, אחר כך `count`, ובסוף הכפל."
],
"type": "match",
"items": [
{
"prompt": "3*\"2234\".count(\"2\")",
"answer": "6"
},
{
"prompt": "2*(\"2234\"*3).count(\"2\")",
"answer": "12"
},
{
"prompt": "8//2*(\"2234\"*(3-1)).count(\"2\")",
"answer": "16"
},
{
"prompt": "8//8*(\"2234\"*(2-1)).count(\"5\")",
"answer": "0"
}
]
},
{
"id": "strings_f4",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26), תרגיל 4",
"text": "מה הערך? (אם יש שגיאה, כתוב את שם השגיאה)",
"level": 3,
"setup": "a=\"the cat in the hat\"",
"code": "a=\"the cat in the hat\"",
"items": [
{
"prompt": "\"corona\".endswith(\"a\")",
"answer": "True"
},
{
"prompt": "\"corona\".endswith(\"na\")",
"answer": "True"
},
{
"prompt": "\"corona \".endswith(\"na\")",
"answer": "False"
},
{
"prompt": "a.find(\"in\") == a.rfind(\"in\")",
"answer": "True"
},
{
"prompt": "a.find(\"din\")",
"answer": "-1"
},
{
"prompt": "a.index(\"in\")",
"answer": "8"
},
{
"prompt": "a.index(\"din\")",
"answer": "ValueError"
},
{
"prompt": "a.startswith(\"cat\")",
"answer": "False"
},
{
"prompt": "a.startswith(\"cat\",4)",
"answer": "True"
},
{
"prompt": "a.startswith(\"cat\",6)",
"answer": "False"
}
],
"hints": [
"`index` כמו `find`, אבל כשלא נמצא היא זורקת `ValueError`."
]
},
{
"id": "q3_3",
"level": 4,
"src": "קוויז 3, שאלה 3",
"text": "מה יודפס / מה הערך?",
"hints": [
"`replace` עם מחרוזת ריקה כ־`old` מכניסה את `new` לפני כל תו ובסוף.",
"הפרמטר השלישי מגביל את מספר ההחלפות."
],
"type": "match",
"items": [
{
"prompt": "txt = \"Hello World\"\ntxt1 = txt.replace('W', 'B')\nprint(txt, txt1, sep = ',' ,end = '?' )",
"answer": "Hello World,Hello Borld?"
},
{
"prompt": "st = \"It's raining now\"\nst1 = st.replace('ain', 'ust', 1)\nprint(st1)",
"answer": "It's rusting now"
},
{
"prompt": "st='War and Peace'\nst.replace('a', '' ,2)",
"answer": "'Wr nd Peace'"
},
{
"prompt": "st='DAY'\nst.replace('', 'x')",
"answer": "'xDxAxYx'"
},
{
"prompt": "st='O.K.'\nst.replace('' , '.' , 2)",
"answer": "'.O..K.'"
},
{
"prompt": "st='now'\nst.replace('' ,\"it's \",1 )",
"answer": "\"it's now\""
}
]
}
]
},
{
"title": "`strip`, `split`, `join` ושיטות אותיות",
"goal": "לחשב מה מחזירות השיטות האלה ולהשתמש בהן בפונקציה.",
"explain": "`strip` מסירה מהקצוות כל תו שמופיע בפרמטר, בכל סדר, עד שמגיעה לתו שאינו שם. `split` מחזירה רשימה, ו־`join` מחברת רשימה למחרוזת עם המפריד.",
"exercises": [
{
"id": "strings_m1",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `b=\"-----cat------\"`. מה הערך?",
"level": 1,
"setup": "b=\"-----cat------\"",
"items": [
{
"prompt": "b.strip(\"-\")",
"answer": "'cat'"
},
{
"prompt": "b.lstrip(\"-\")",
"answer": "'cat------'"
},
{
"prompt": "b.rstrip(\"-\")",
"answer": "'-----cat'"
},
{
"prompt": "b.strip()",
"answer": "'-----cat------'"
}
]
},
{
"id": "strings_m2",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "נתון `a=\"the#last#man#on#earth\"`. מה הערך?",
"level": 2,
"setup": "a=\"the#last#man#on#earth\"",
"items": [
{
"prompt": "a.split(\"#\")",
"answer": "['the', 'last', 'man', 'on', 'earth']"
},
{
"prompt": "a.rsplit(\"#\",3)",
"answer": "['the#last', 'man', 'on', 'earth']"
},
{
"prompt": "a.split(\"#\",3)",
"answer": "['the', 'last', 'man', 'on#earth']"
}
]
},
{
"id": "strings_m3",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה הערך?",
"level": 2,
"items": [
{
"prompt": "'x'.join(['a','b','c'])",
"answer": "'axbxc'"
},
{
"prompt": "'abc'.capitalize()",
"answer": "'Abc'"
},
{
"prompt": "'aBC'.capitalize()",
"answer": "'Abc'"
},
{
"prompt": "\"aB7\".isalnum()",
"answer": "True"
},
{
"prompt": "\"aB 7\".isalnum()",
"answer": "False"
},
{
"prompt": "\"1$2\".isdigit()",
"answer": "False"
}
]
},
{
"id": "strings_m4",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26), תרגיל 3",
"text": "מה יודפס?",
"level": 2,
"code": "print(\"fish\".isalnum())\nprint(\"A\".isalnum())\nprint(\"123\".isalnum())\nprint(\"123Abc\".isalnum())\nprint(\"5&8\".isalnum())\nprint(\"\".isalnum())",
"hints": [
"מחרוזת ריקה: אין אף תו, ולכן `False`."
],
"answer": "True\nTrue\nTrue\nTrue\nFalse\nFalse"
},
{
"id": "strings_m5",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26)",
"text": "מה יודפס?",
"level": 3,
"code": "say=\"Say a little prayer for me\"\nprint(say.strip(\"Sme\"))",
"answer": "ay a little prayer for"
},
{
"id": "strings_m6",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26), תרגיל 5",
"text": "מה יודפס?",
"level": 3,
"code": "txt = \",,,,,rrttgg.....banana....rrr\"\nprint( txt.strip(\",.grt\"))\nprint(txt.strip(\",.gr\"))",
"hints": [
"ההסרה נעצרת בתו הראשון שלא נמצא בפרמטר."
],
"answer": "banana\nttgg.....banana"
},
{
"id": "strings_m7",
"type": "match",
"src": "פונקציות ופעולות על מחרוזות Strings (26), תרגיל 6",
"text": "נתון `a=\"don't let me down\"`. מה הערך?",
"level": 3,
"setup": "a=\"don't let me down\"",
"items": [
{
"prompt": "\"-\".join(a.split())",
"answer": "\"don't-let-me-down\""
},
{
"prompt": "a.title()",
"answer": "\"Don'T Let Me Down\""
},
{
"prompt": "a.capitalize()",
"answer": "\"Don't let me down\""
},
{
"prompt": "a.upper()",
"answer": "\"DON'T LET ME DOWN\""
},
{
"prompt": "a.replace(\"d\",\"fr\")",
"answer": "\"fron't let me frown\""
}
],
"hints": [
"`title` רואה בגרש גבול של מילה."
]
},
{
"id": "q4_10",
"level": 4,
"src": "קוויז 4, שאלה 10",
"text": "Write the function f5_4(s) that gets a string s\n\nand creates a new string s1 made of the characters of s interleaved by dashes (-)\n\nf5_4() returns the tuple (s, s1)\n\nExample:\n\ns = ’abc’\ns1 = ’a-b-c’",
"hints": [
"איזו שיטה מחברת תווים עם מפריד?"
],
"type": "code",
"starter": "def f5_4(s):\n",
"tests": [
{
"call": "print(f5_4('abc'))",
"stdout": "('abc', 'a-b-c')"
},
{
"call": "print(f5_4('a-b-c'))",
"stdout": "('a-b-c', 'a---b---c')"
},
{
"call": "print(f5_4('ab-22-23=c'))",
"stdout": "('ab-22-23=c', 'a-b---2-2---2-3-=-c')"
},
{
"call": "print(f5_4('a'))",
"stdout": "('a', 'a')"
},
{
"call": "print(f5_4('  '))",
"stdout": "('  ', ' - ')"
},
{
"call": "print(f5_4(' -'))",
"stdout": "(' -', ' --')"
}
],
"solution": "def f5_4(s):\n    s1 = '-'.join(s)\n    return (s, s1)\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "strings_m8",
"type": "code",
"src": "תרגילי רשות שאינם להגשה 2, תרגיל 3",
"text": "כתבו תכנית המקבלת מהמשתמש כקלט מחרוזות מהצורה הבאה: `name-lastName-age`. למשל: `\"Asaf-Rimon-33\"`. התוכנית תפריד את השם, שם המשפחה והגיל לשלושה משתנים שונים. לאחר מכן התוכנית תוציא פלט שעבור הדוגמא לעיל יראה כך:\n```\nHello first name: Asaf, last name: Rimon. Your age this year is: 33, next year you will be: 34\n```\nיש לפתור את השאלה מבלי להשתמש במתודה `split`.",
"level": 4,
"starter": "s = input()\n",
"solution": "s = input()\ni = s.find(\"-\")\nj = s.rfind(\"-\")\nname = s[:i]\nlast = s[i+1:j]\nage = int(s[j+1:])\nprint(\"Hello first name: \" + name + \", last name: \" + last + \". Your age this year is: \" + str(age) + \", next year you will be: \" + str(age + 1))",
"tests": [
{
"stdin": [
"Asaf-Rimon-33"
],
"stdout": "Asaf-Rimon-33\nHello first name: Asaf, last name: Rimon. Your age this year is: 33, next year you will be: 34"
}
],
"forbidden": [
"split",
"rsplit"
],
"constraints": [
"בלי `split`"
],
"hints": [
"מצא את המקום של המקף הראשון עם `find` ושל האחרון עם `rfind`.",
"חתוך את שלושת החלקים, והמר את הגיל ל־`int` כדי לחשב את השנה הבאה."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור את שאלות המחרוזות הקשות של הקוויזים ולעקוב אחרי קוד מהתרגול.",
"explain": "כאן משלבים הכול: אורכים, חיתוך מהסוף, תנאים ולולאה על תווי המחרוזת.",
"exercises": [
{
"id": "q4_12",
"level": 5,
"src": "קוויז 4, שאלה 12",
"text": "Write a function f5_6(s1, s2) that gets 2 strings of different\n\nlengths (>3) : s1,s2\n\nf5_6 returns a tuple with 2 strings:\n\n-the first string will be the longest string (between s1,s2) if its length is even, else the shortest string\n\n-the second string will be the string of the last abs(len(s1) - len(s2)) characters of the longer string\n\nExamples:\ns1 = ’abcde’, s2 = ’xyz’\nresult: (’xyz’, ‘de’)\n\n***\ns1 = ’abcdef’, s2 = ’aceg’\nresult : ('abcdef', 'ef')",
"hints": [
"קודם קבע מי הארוכה ומי הקצרה.",
"ה־`abs(len(s1) - len(s2))` התווים האחרונים: חיתוך עם אינדקס שלילי."
],
"type": "code",
"starter": "def f5_6(s1,s2):\n",
"tests": [
{
"call": "print(f5_6('abcdefg', 'aceg'))",
"stdout": "('aceg', 'efg')"
},
{
"call": "print(f5_6('abcdef', 'aceg'))",
"stdout": "('abcdef', 'ef')"
},
{
"call": "print(f5_6('abc', 'abcdefg'))",
"stdout": "('abc', 'defg')"
},
{
"call": "print(f5_6('abc', 'abcdef'))",
"stdout": "('abcdef', 'def')"
}
],
"solution": "def f5_6(s1, s2):\n    if len(s1) > len(s2):\n        longer, shorter = s1, s2\n    else:\n        longer, shorter = s2, s1\n    if len(longer) % 2 == 0:\n        first = longer\n    else:\n        first = shorter\n    diff = len(longer) - len(shorter)\n    second = longer[-diff:]\n    return (first, second)\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q4_13",
"level": 5,
"src": "קוויז 4, שאלה 13",
"text": "Write a function f5_7(s) that gets a string s\n\nIf s contains digits :\n\n- create a string sd with all the digits from s, in order of their appearance in s, and\n\n- create a string swd with all the non-digits characters of s  in order of their appearance in s\n\nf5_7() will return the tuple  (sd, swd)\n\nif there are no digits in s , f5_7 will return the string s in reverse order\n\nExample:\ns = ’a1b23c’\nsd= '123'\n\nswd = ’abc’\n\nelse, if for s has no digits, like 'abcde', f5_7 will return 'edcba'\n\nHint : use a string containing all digits :\ndigits = ’0123456789’\n\nit can be imported with the statement:\n\nfrom string import digits",
"hints": [
"עבור על כל תו ובדוק אם הוא `in digits`.",
"אם לא נאספה אף ספרה, החזר `s[::-1]`."
],
"type": "code",
"starter": "def f5_7(s):\n",
"tests": [
{
"call": "print(f5_7('12a3bcd00'))",
"stdout": "('12300', 'abcd')"
},
{
"call": "print(f5_7('abcde'))",
"stdout": "edcba"
},
{
"call": "print(f5_7('abcde0'))",
"stdout": "('0', 'abcde')"
},
{
"call": "print(f5_7('0'))",
"stdout": "('0', '')"
},
{
"call": "print(f5_7('a'))",
"stdout": "a"
}
],
"solution": "def f5_7(s):\n    digits = '0123456789'\n    sd = ''\n    swd = ''\n    for ch in s:\n        if ch in digits:\n            sd += ch\n        else:\n            swd += ch\n    if sd == '':\n        return s[::-1]\n    return (sd, swd)\n",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "strings_x1",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26), פתרון תרגיל כתה 1",
"text": "מה יודפס?",
"level": 4,
"code": "def countLetters (s):\n    import string\n    cnt=0\n    for i in sent:\n        if i in string.ascii_letters:\n            cnt+=1\n    return cnt\n\nsent= \"Hey, how r u? have a good semester\"\nprint(countLetters(sent))",
"hints": [
"`string.ascii_letters` הן כל האותיות באנגלית, קטנות וגדולות.",
"סופרים רק אותיות, לא רווחים ולא סימנים."
],
"answer": "25"
},
{
"id": "strings_x2",
"type": "predict",
"src": "פונקציות ופעולות על מחרוזות Strings (26), פתרון תרגיל כתה 2",
"text": "מה יודפס?",
"level": 5,
"code": "def myEncode(s):\n    import string\n    sNew=\"\"\n    for i in s:\n        if i in string.ascii_lowercase:\n            if i == \"z\":\n                sNew+=\"a\"\n            else:\n                newLet=chr(ord(i)+1)\n                sNew+=newLet\n        else:\n            sNew+=i\n    return sNew\n\nprint(myEncode(\"The wizard of oz\"))",
"hints": [
"כל אות קטנה הופכת לאות שאחריה, ו־`z` הופכת ל־`a`.",
"אותיות גדולות ורווחים לא משתנים."
],
"answer": "Tif xjabse pg pa"
}
]
}
]
},
{
"id": "cond",
"title": "ביטויים בוליאניים ותנאים",
"lecture": "הרצאה 2 · קוויז 3 · תרגיל 2",
"goal": "לחשב ביטויים בוליאניים (`and`, `or`, `not`, `bool`), ולכתוב ולעקוב אחרי `if`, `elif`, `else` ו־`if` מקונן.",
"intro": {
"defs": [
{
"term": "המחלקה `bool`",
"def": "הערכים `True` ו־`False` הם היחידים במחלקה `bool`. האופרטורים שלה: `and`, `or`, `not`.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "ערך אמת של אובייקט",
"def": "מספרים שונים מאפס הם `True`. אפס (`0`, `0.0`), `False` וכל מכל ריק (למשל מחרוזת ריקה) הם `False`. כל השאר `True`.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "שרשור השוואות",
"def": "`x < y <= z` שקול ל־`x < y and y <= z`. אם `x < y` הוא `False`, את `z` כבר לא מחשבים.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "חישוב מקוצר (`Short Circuit`)",
"def": "פייתון מפסיקה לחשב ברגע שהתוצאה ידועה. `and` מחזיר את האופרנד הראשון שהוא `False` (או את האחרון). `or` מחזיר את האופרנד הראשון שהוא `True`, ואם אין, את האחרון.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "הוראת `if`",
"def": "הפקודה `if condition:` ואחריה בלוק מוזח של הוראה אחת או יותר. זו הוראה מורכבת (`compound statement`).",
"src": "מצגת CS23-if-2.2"
},
{
"term": "הבלוק `else`",
"def": "הבלוק של `else` רץ כשהתנאי לא מתקיים. יש לו תנאי סמוי: `not(cond1)`.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "הבלוק `elif`",
"def": "קיצור של הבלוק `else` if, כדי לא להזיח יותר מדי. התנאים נבדקים מלמעלה למטה, ורק הבלוק הראשון שהתנאי שלו `True` רץ, גם אם גם תנאים מאוחרים יותר נכונים.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "המשפט `pass`",
"def": "הוראה שלא עושה כלום. משתמשים בה כשצריך הוראה מבחינת התחביר אבל אין מה לבצע.",
"src": "מצגת CS23-if-2.2"
},
{
"term": "ביטוי תנאי",
"def": "`x if Cond הבלוק `else` y`: אם התנאי נכון מתקבל `x`, אחרת `y`. למשל `max = x if x >= y הבלוק `else` y`.",
"src": "מצגת CS23-if-2.2"
}
],
"pitfalls": [
{
"text": "`==` הוא השוואה, `=` הוא השמה. `if b = 2:` היא שגיאת תחביר. וגם `=>` במקום `>=` היא טעות.",
"src": "מצגת CS23-if-2.2; קוויז 3, שאלה 11"
},
{
"text": "שורת `if` חייבת להסתיים בנקודתיים, והבלוק חייב להיות מוזח.",
"src": "קוויז 3, שאלה 11"
},
{
"text": "אובייקטים מטיפוסים שונים לעולם לא שווים, חוץ ממספרים מטיפוסים שונים (`2 == 2.0`).",
"src": "מצגת CS23-if-2.2"
},
{
"text": "`bool(\"False\")` הוא `True`: זו מחרוזת לא ריקה.",
"src": "קוויז 3, שאלה 10"
},
{
"text": "הזחה שרירותית גורמת לשגיאות. הזחה רגילה היא 4 רווחים.",
"src": "מצגת CS23-if-2.2"
}
]
},
"steps": [
{
"title": "השוואות ו־`and`, `or`, `not`",
"goal": "לחשב ערך של ביטוי בוליאני עם חשבון והשוואות.",
"explain": "קודם מחשבים את החשבון, אחר כך את ההשוואות, ובסוף `not`, `and`, `or`. `and` ו־`or` מחזירים את אחד האופרנדים, לא תמיד `True` או `False`.",
"exercises": [
{
"id": "cond_b1",
"type": "match",
"src": "מצגת CS23-if-2.2",
"text": "מה הערך? (`or` ו־`and` מחזירים את אחד האופרנדים)",
"level": 2,
"items": [
{
"prompt": "0 or 12",
"answer": "12"
},
{
"prompt": "True and \"\"",
"answer": "''"
}
],
"hints": [
"`or` מחזיר את האופרנד הראשון שהוא `True`.",
"`and` מחזיר את האופרנד הראשון שהוא `False`."
]
},
{
"id": "cond_b2",
"type": "predict",
"src": "מצגת CS23-if-2.2",
"text": "מה יודפס?",
"level": 1,
"code": "x = 3\ny = 7\nmax = x if x >= y else y\nprint(max)",
"answer": "7"
},
{
"id": "q3_8",
"level": 3,
"src": "קוויז 3, שאלה 8",
"text": "רשמו במדויק מה ערכם של הביטוים הבאים",
"hints": [
"`8. / 4.` הוא `2.0`, ו־`2 == 2.0` נכון.",
"`'1 '` (עם רווח) צריך להופיע ברצף בתוך המחרוזת."
],
"type": "match",
"items": [
{
"prompt": "2 == 8. / 4.",
"answer": "True"
},
{
"prompt": "9 / 3. == 15.0 // (4 + 0.5 * 2)",
"answer": "True"
},
{
"prompt": "a = 3\na += 1.0\n24./(8 - 1. -0.5 * 2.) == a / 1.0",
"answer": "True"
},
{
"prompt": "'1 ' in '123 '",
"answer": "False"
}
]
},
{
"id": "q3_9",
"level": 4,
"src": "קוויז 3, שאלה 9",
"text": "רשמו במדויק מה ערכם של הביטוים הבאים",
"hints": [
"הצב `a=1, b=2, c=3, d=4` וחשב כל צד בנפרד."
],
"type": "match",
"items": [
{
"prompt": "a = 1; b = 2; c = 3; d = 4\na + b < d - c and a + d > a + 2 * c",
"answer": "False"
},
{
"prompt": "a = 1; b = 2; c = 3; d = 4\na - 2*b < 2*d + c or a - d < b - 2*c # True",
"answer": "True"
},
{
"prompt": "a = 1; b = 2; c = 3; d = 4\na - 2*b <= 2*d + c and not(a + d <= b - 2*c)",
"answer": "True"
},
{
"prompt": "a = 1; b = 2; c = 3; d = 4\na % 2 == 0 or b % 2 == 0",
"answer": "True"
},
{
"prompt": "a = 1; b = 2; c = 3; d = 4\nc % b != 0 and not (d % c == 0)",
"answer": "True"
}
]
}
]
},
{
"title": "ערך אמת: `bool` של ערכים",
"goal": "לדעת מתי ערך נחשב `True` ומתי `False`.",
"explain": "אפס, `False` ומחרוזת ריקה הם `False`. כל השאר `True`, גם `-1`, גם `\" \"` וגם `\"False\"`.",
"exercises": [
{
"id": "cond_v1",
"type": "match",
"src": "מצגת CS23-if-2.2",
"text": "מה הערך?",
"level": 1,
"items": [
{
"prompt": "bool(0)",
"answer": "False"
},
{
"prompt": "bool(0.0)",
"answer": "False"
},
{
"prompt": "bool('')",
"answer": "False"
},
{
"prompt": "bool(12)",
"answer": "True"
}
]
},
{
"id": "q3_10",
"level": 3,
"src": "קוויז 3, שאלה 10",
"text": "מה יודפס / מה הערך?",
"hints": [
"מחרוזת עם רווח אחד אינה ריקה.",
"גם `type` הוא אובייקט, ולכן `True`."
],
"type": "match",
"items": [
{
"prompt": "bool(0)",
"answer": "False"
},
{
"prompt": "bool(-1)",
"answer": "True"
},
{
"prompt": "bool(\"False\")",
"answer": "True"
},
{
"prompt": "bool(False)",
"answer": "False"
},
{
"prompt": "bool('') # empty string",
"answer": "False"
},
{
"prompt": "bool(' ') # string with one blanc",
"answer": "True"
},
{
"prompt": "bool(type)",
"answer": "True"
},
{
"prompt": "bool(pow(2,3.))",
"answer": "True"
},
{
"prompt": "a = 1; b = 2; c = 3;\nbool(a > 2 and b < c)",
"answer": "False"
},
{
"prompt": "bool(a > 2 or b < c)",
"answer": "True"
}
]
}
]
},
{
"title": "`if`, `else`, `elif`",
"goal": "לכתוב הוראת `if` תקינה ולדעת איזה בלוק ירוץ.",
"explain": "אחרי התנאי באות נקודתיים, והבלוק מוזח. ב־`if`/`elif`/`else` רק הבלוק הראשון שהתנאי שלו נכון רץ. התנאי יכול להיות כל ערך, ופייתון בודקת את ערך האמת שלו.",
"exercises": [
{
"id": "cond_i1",
"type": "predict",
"src": "מצגת CS23-if-2.2",
"text": "המשתמש מקליד `80`. מה יודפס?",
"level": 1,
"stdin": [
"80"
],
"code": "grade = int(input(\"Enter your Grade> \"))\nif grade >= 85:\n    Lgrade = 'A'\nelif grade >= 75:\n    Lgrade = 'B'\nelif grade >= 65:\n    Lgrade = 'C'\nelif grade >= 55:\n    Lgrade = 'Over'\nelse:\n    Lgrade = 'Ciao Bambino'\nprint (\"\\nYour Letter Grade is:\" + Lgrade)",
"hints": [
"`\\n` בתחילת ההדפסה יוצר שורה ריקה."
],
"answer": "Enter your Grade> 80\n\nYour Letter Grade is:B"
},
{
"id": "cond_i2",
"type": "predict",
"src": "מצגת CS23-if-2.2 (על בסיס)",
"text": "אותו קוד, והמשתמש מקליד `90`. מה יודפס?",
"level": 2,
"stdin": [
"90"
],
"code": "grade = int(input(\"Enter your Grade> \"))\nif grade >= 85:\n    Lgrade = 'A'\nelif grade >= 75:\n    Lgrade = 'B'\nelif grade >= 65:\n    Lgrade = 'C'\nelif grade >= 55:\n    Lgrade = 'Over'\nelse:\n    Lgrade = 'Ciao Bambino'\nprint (\"\\nYour Letter Grade is:\" + Lgrade)",
"hints": [
"`90 >= 75` נכון, אבל רק הבלוק הראשון שמתקיים רץ."
],
"answer": "Enter your Grade> 90\n\nYour Letter Grade is:A"
},
{
"id": "cond_i3",
"type": "predict",
"src": "מצגת CS23-if-2.2 (על בסיס)",
"text": "אותו קוד, והמשתמש מקליד `40`. מה יודפס?",
"level": 2,
"stdin": [
"40"
],
"code": "grade = int(input(\"Enter your Grade> \"))\nif grade >= 85:\n    Lgrade = 'A'\nelif grade >= 75:\n    Lgrade = 'B'\nelif grade >= 65:\n    Lgrade = 'C'\nelif grade >= 55:\n    Lgrade = 'Over'\nelse:\n    Lgrade = 'Ciao Bambino'\nprint (\"\\nYour Letter Grade is:\" + Lgrade)",
"answer": "Enter your Grade> 40\n\nYour Letter Grade is:Ciao Bambino"
},
{
"id": "q3_11",
"level": 3,
"src": "קוויז 3, שאלה 11",
"text": "הניחו שבוצעו ההשמות הבאות a = 3; b = 2\n\nסמנו את הגדרות הוראותו ה if. התקינות",
"code": "a = 3; b = 2",
"hints": [
"חסרות נקודתיים? חסרה הזחה? יש `=` במקום `==`?",
"תנאי יכול להיות גם ערך כמו `b` או `''`."
],
"type": "multi",
"options": [
{
"text": "if b%2:\nprint(\"b >= 2\")",
"correct": false,
"code": true
},
{
"text": "if b:\n    print(b+1)",
"correct": true,
"code": true
},
{
"text": "if b = 2:\n    print(\"a > 2\")",
"correct": false,
"code": true
},
{
"text": "if a>2\n    print(\"a > 2\")",
"correct": false,
"code": true
},
{
"text": "if '':\n    print('empty string')",
"correct": true,
"code": true
},
{
"text": "if b+=1:\n    print(b)",
"correct": false,
"code": true
}
]
},
{
"id": "q3_14",
"level": 3,
"src": "קוויז 3, שאלה 14",
"text": "הניחו ששתי ההוראות הבאות בוצעו: a = 50; b = 10\n\nהשלימו את החסר כדי שהוראת ה if הבאה תדפיס Hello World אם a, b אינם שווים:\n\n   if a  ____(1)  b  ____(2)\n\n       print(\"Hello World\")\n\nהשלימו את החסר כדי שהוראת ה if הבאה תדפיס  Yes אם a, b שווים, אחרת תדפיס No\n\n   if a  ____(3)  b  ____(4)\n\n       print(\"Yes\")\n\n____(5)\n\n       print(\"No\")\n\nהשלימו את החסר כדי שהוראת ה if הבאה תדפיס את המספר 1 אם a, b שווים, את 2 אם a גדולה מ b, ואת 3 אחרת:\n\n   if a  ____(6)  b  ____(7)\n\n       print(1)\n\n____(8) a  ____(9)  b  ____(10)\n\n       print(2)\n\n____(11)\n\n       print(3)\n\nבשאלות הבאות הניחו ש a, b, c, d מאותחלים\n\nהשלימו את הוראת ה if הבאה כך שזו תדפיס Hello אם a, b שווים ו c, d שונים, ו a*b קטן מ c*d:\n\n   if a  ____(12)  b  ____(13)  c ____(14)  d   ____(15)  a*b   ____(16)  c*d  ____(17)\n\n       print(\"Hello\")\n\nהשלימו את הוראת ה if הבאה כך שזו תדפיס Hello אם a, b שווים או c, d שונים:\n\n   if a  ____(18)  b  ____(19)  c ____(20)  d   ____(21)\n\n       print(\"Hello\")",
"code": "a = 50; b = 10",
"hints": [
"`!=` הוא \"לא שווה\".",
"אחרי כל תנאי באות נקודתיים, ו־`else` כותבים עם נקודתיים."
],
"type": "match",
"items": [
{
"prompt": "____(1)",
"answer": "!="
},
{
"prompt": "____(2)",
"answer": ":"
},
{
"prompt": "____(3)",
"answer": "=="
},
{
"prompt": "____(4)",
"answer": ":"
},
{
"prompt": "____(5)",
"answer": "else:"
},
{
"prompt": "____(6)",
"answer": "=="
},
{
"prompt": "____(7)",
"answer": ":"
},
{
"prompt": "____(8)",
"answer": "elif"
},
{
"prompt": "____(9)",
"answer": ">"
},
{
"prompt": "____(10)",
"answer": ":"
},
{
"prompt": "____(11)",
"answer": "else:"
},
{
"prompt": "____(12)",
"answer": "=="
},
{
"prompt": "____(13)",
"answer": "and"
},
{
"prompt": "____(14)",
"answer": "!="
},
{
"prompt": "____(15)",
"answer": "and"
},
{
"prompt": "____(16)",
"answer": "<"
},
{
"prompt": "____(17)",
"answer": ":"
},
{
"prompt": "____(18)",
"answer": "=="
},
{
"prompt": "____(19)",
"answer": "or"
},
{
"prompt": "____(20)",
"answer": "!="
},
{
"prompt": "____(21)",
"answer": ":"
}
]
},
{
"id": "q3_15",
"level": 4,
"src": "קוויז 3, שאלה 15",
"text": "רשמו מה ידפיס קטע הקוד הבא:",
"code": "a, b, c = 12, 5, -15/3\nif c + b:\n    print('What')\nelif b + c:\n    print(0)\nelif a + b:\n    print('True')\nelse:\n    print('False')",
"hints": [
"`-15/3` הוא `-5.0`, אז `c + b` הוא `0.0`.",
"אפס הוא `False`."
],
"type": "choice",
"options": [
{
"text": "None",
"correct": false,
"code": true
},
{
"text": "True",
"correct": true,
"code": true
},
{
"text": "0",
"correct": false,
"code": true
},
{
"text": "What",
"correct": false,
"code": true
},
{
"text": "False",
"correct": false,
"code": true
}
]
}
]
},
{
"title": "`if` מקונן",
"goal": "לעקוב אחרי `if` בתוך `if`.",
"explain": "בודקים קודם את התנאי החיצוני. רק אם הוא נכון נכנסים פנימה ובודקים את התנאים הפנימיים. ה־`else` שייך ל־`if` שבאותה הזחה.",
"exercises": [
{
"id": "q3_12",
"level": 3,
"src": "קוויז 3, שאלה 12",
"text": "רשמו מה ידפיס קטע הקוד הבא:",
"code": "x = 0\na = 0\nb = -5\nif a > 0:\n    if b < 0:\n        x = x + 5\n    elif a > 5:\n        x = x + 4\n    else:\n        x = x + 3\nelse:\n    x = x + 2\nprint(x)",
"type": "choice",
"options": [
{
"text": "2",
"correct": true,
"code": true
},
{
"text": "4",
"correct": false,
"code": true
},
{
"text": "3",
"correct": false,
"code": true
},
{
"text": "0",
"correct": false,
"code": true
},
{
"text": "5",
"correct": false,
"code": true
}
]
},
{
"id": "q3_13",
"level": 3,
"src": "קוויז 3, שאלה 13",
"text": "רשמו מה ידפיס קטע הקוד הבא:",
"code": "x = 0\na = 5\nb = 5\nif a > 0:\n    if b < 0:\n        x = x + 5\n    elif a > 5:\n        x = x + 4\n    else:\n        x = x + 3\nelse:\n    x = x + 2\nprint(x)",
"hints": [
"`a > 5` כש־`a = 5` אינו נכון."
],
"type": "choice",
"options": [
{
"text": "2",
"correct": false,
"code": true
},
{
"text": "5",
"correct": false,
"code": true
},
{
"text": "3",
"correct": true,
"code": true
},
{
"text": "4",
"correct": false,
"code": true
},
{
"text": "0",
"correct": false,
"code": true
}
]
},
{
"id": "cond_n1",
"type": "predict",
"src": "קוויז 3, שאלה 12 (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "x = 0\na = 7\nb = 5\nif a > 0:\n    if b < 0:\n        x = x + 5\n    elif a > 5:\n        x = x + 4\n    else:\n        x = x + 3\nelse:\n    x = x + 2\nprint(x)",
"answer": "4"
}
]
},
{
"title": "פונקציות עם תנאים וספרות",
"goal": "לכתוב פונקציה שבודקת תנאים ומחזירה ערך, ולעבוד עם ספרות בעזרת `%` ו־`//`.",
"explain": "ספרת האחדות היא `n % 10`, והעשרות `n // 10 % 10`. פונקציה שמחזירה ערך לא מדפיסה. כשאסור להשתמש ב־`max` וב־`min`, משווים בעזרת `if`.",
"exercises": [
{
"id": "q3_16",
"level": 4,
"src": "קוויז 3, שאלה 16",
"text": "Write a function f1(n ) that gets an integer n and checks the following conditions:\n\n- n is positive\n\n- it has 2 digits (only),\n\n- it divides by 5 and by 7.\n\nIf the conditions are fulfilled, f1(n ) returns \"OK\", else it returns: \"wrong input\"",
"hints": [
"דו ספרתי וחיובי: `10 <= n <= 99`.",
"מתחלק ב־5 וב־7: שני תנאי `%` עם `and`."
],
"type": "code",
"starter": "def f1(n):",
"tests": [
{
"call": "print(f1(15))",
"stdout": "wrong input"
},
{
"call": "print(f1(35))",
"stdout": "OK"
},
{
"call": "print(f1(-70))",
"stdout": "wrong input"
},
{
"call": "print(f1(35))",
"stdout": "OK"
}
],
"solution": "def f1(n):\n    if 10 <= n <= 99 and n % 5 == 0 and n % 7 == 0:\n        return \"OK\"\n    else:\n        return \"wrong input\"",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q3_18",
"level": 4,
"src": "קוויז 3, שאלה 18",
"text": "Write a function f3(n ) that gets an integer > 9, from the user, and it checks if the sum of its last 2 digits is even, or if their product is odd.\n\nIf this condition holds, f3(n ) returns True, else it returns False.",
"hints": [
"שתי הספרות האחרונות: `n % 10` ו־`n // 10 % 10`.",
"חבר את שני התנאים עם `or`."
],
"type": "code",
"starter": "",
"tests": [
{
"call": "print(f3(1234))",
"stdout": "False"
},
{
"call": "print(f3(1235))",
"stdout": "True"
},
{
"call": "print(f3(23))",
"stdout": "False"
},
{
"call": "print(f3(35))",
"stdout": "True"
}
],
"solution": "def f3(n):\n    n = int(n)\n    last = n % 10\n    second = (n // 10) % 10\n    if (last + second) % 2 == 0 or (last * second) % 2 == 1:\n        return True\n    else:\n        return False",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q3_17",
"level": 4,
"src": "קוויז 3, שאלה 17",
"text": "Assume that the following statement was performed correctly :\n\nn = input(\"enter a positive integer:\")\n\nWrite a function f2(n ) that gets this n, and checks if n has 3 digits (exactly)\n\nIf it does, the function f2 will return the middle digit of n (as a number),\n\nelse, it returns \"Bad input\".",
"hints": [
"`n` היא מחרוזת. בדוק את האורך שלה.",
"הספרה האמצעית: `n[1]`, והמר ל־`int`."
],
"type": "code",
"starter": "",
"tests": [
{
"call": "print(f2('123'))",
"stdout": "2"
},
{
"call": "print(f2('12'))",
"stdout": "Bad input"
},
{
"call": "print(f2('769'))",
"stdout": "6"
},
{
"call": "print(f2('1234'))",
"stdout": "Bad input"
},
{
"call": "print(f2('109'))",
"stdout": "0"
}
],
"solution": "def f2(n):\n    s = str(n)\n    if len(s) == 3:\n        return int(s[1])\n    else:\n        return \"Bad input\"",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "hw2_5",
"type": "code",
"level": 4,
"src": "תרגיל 2, שאלה 5",
"text": "שאלה 5\n\nכתבו תוכנית המקבלת מהשתמש מספר. התוכנית תיקח את שלושת הספרות הימניות (אחדות, עשרות ומאות) תהפוך את סדר הספרות ותדפיס את המספר התלת ספרתי החדש שהתקבל. לצורך פתרון התרגיל אסור להמיר את המספר ל-str או להשתמש בפונקציות או פעולות של מחרוזות.\n\nלמשל: עבור הקלט 567 התוכנית תדפיס את המספר 765. \n\nעבור הקלט 353658 התוכנית תדפיס את המספר 856.\n\nעבור הקלט 45 התוכנית תדפיס 540.",
"starter": "#Ex1 Q5\n\n# Do not change the input lines\nnum = int(input(\"A number:\"))\n\n# Write your instruction here:\n\n\n\n# Do not change the following output print line:\nprint(newNum)\n",
"tests": [
{
"stdin": [
"568"
],
"stdout": "A number:568\n865"
},
{
"stdin": [
"308"
],
"stdout": "A number:308\n803"
},
{
"stdin": [
"352431"
],
"stdout": "A number:352431\n134"
},
{
"stdin": [
"1320"
],
"stdout": "A number:1320\n23"
},
{
"stdin": [
"567"
],
"stdout": "A number:567\n765"
},
{
"stdin": [
"353658"
],
"stdout": "A number:353658\n856"
},
{
"stdin": [
"45"
],
"stdout": "A number:45\n540"
}
],
"solution": "num = int(input(\"A number:\"))\n\nones = num % 10\ntens = (num // 10) % 10\nhundreds = (num // 100) % 10\nnewNum = ones * 100 + tens * 10 + hundreds\n\nprint(newNum)\n",
"constraints": [
"\"אסור להמיר את המספר ל-str או להשתמש בפונקציות או פעולות של מחרוזות\"",
"שורת הקלט ושורת ההדפסה print(newNum) נתונות (במשתנה newNum)"
],
"forbidden": [
"str"
],
"hints": [
"`num % 10` אחדות, `num // 10 % 10` עשרות, `num // 100 % 10` מאות.",
"בנה את המספר החדש: `ones*100 + tens*10 + hundreds`."
]
},
{
"id": "hw2_1",
"type": "code",
"level": 4,
"src": "תרגיל 2, שאלה 1",
"text": "שאלה 1)\nפונקציה המקבלת פרמטרים ומחזירה ערך:\n\nכתבו פונקציה calc_math_exp המקבלת שני מספרים ואחת מארבע הפעולות\nהמתמטיות המופיעות לעיל ומחזירה את תוצאת החישוב.\n\nהנחיות:\n\nהפונקציה מקבלת שלושה פרמטרים: פרמטרים ראשון ושני: מספרים )שלם int ,או שבר (ﬂoat פרמטר שלישי: אחת מהמחרוזות:    '+' , '-' , '*' , ':'\n\n'+' עבור חיבור, '-' עבור חיסור, '*' עבור כפל, ':' עבור חילוק.\n\nהפונקציה מחזירה את ערך החישוב\nשל שני המספרים בעזרת פעולת החשבון הנתונה\nולא מדפיסה דבר למסך.\n\nבפעולות החשבון בהן יש חשיבות\nלסדר:\n\nחיסור: יש לחסר את המספר השני מהמספר הראשון.\n\nחילוק: יש לחלק את המספר הראשון\nבמספר השני. תוצאת החלוקה צריכה\nלהיות של שבר )בפרט,התוצאה לא צריכה\nלהיות חלוקה ללא שארית(.\n\nדוגמא: קריאה לפונקציה באופן הבא  calc_math_exp(5, 6, '+')   תחזיר את הערך 11 ולא תדפיס\nלמסך דבר.\n\nקריאה לפונקציה עם הערכים 10 )ראשון(, 6 )שני( ו - '-' תחזיר את הערך 4 ולא תדפיס למסך דבר.  \n\nקריאה לפונקציה עם הערכים 6, 5 ו - '*' תחזיר\nאת הערך 30  .ולא תדפיס למסך דבר\n\nקריאה לפונקציה עם הערכים 5 )ראשון(, 4 )שני( ו - ':' תחזיר\nאת הערך 1.25 ולא תדפיס למסך דבר \n\nקריאה לפונקציה עם הערכים 10 )ראשון(, 2 )שני( ו - ':' תחזיר\nאת הערך 5.0 ולא תדפיס למסך דבר .\n\n \n\nהניחו שהקלט תקין ושני הפרמטרים\nהראשונים הם מספרים\nוהפרמטר השלישי הוא מחרוזת.\n\nבמקרה ומתקבלת פקודה\nלא חוקית על הפונקציה להחזיר\nאת הערך .None\n\nפקודות לא חוקיות הן:\n\n-חלוקה באפס. \n-פרמטר שלישי שאינו אחת המחרוזות : '+' , '-' , '*' , ':'",
"starter": "def calc_math_exp(n1, n2, s):",
"tests": [
{
"call": "print( calc_math_exp(7,2,'-') )",
"stdout": "5"
},
{
"call": "print( calc_math_exp(2,7,'*') )",
"stdout": "14"
},
{
"call": "print( calc_math_exp(-1.2,15,'+') )",
"stdout": "13.8"
},
{
"call": "print( calc_math_exp(5,10,':') )",
"stdout": "0.5"
},
{
"call": "print( calc_math_exp(8.0,0,':') )",
"stdout": "None"
},
{
"call": "print( calc_math_exp(10,4,'%') )",
"stdout": "None"
},
{
"call": "print( calc_math_exp(5, 6, '+') )",
"stdout": "11"
},
{
"call": "print( calc_math_exp(10, 6, '-') )",
"stdout": "4"
},
{
"call": "print( calc_math_exp(6, 5, '*') )",
"stdout": "30"
},
{
"call": "print( calc_math_exp(5, 4, ':') )",
"stdout": "1.25"
},
{
"call": "print( calc_math_exp(10, 2, ':') )",
"stdout": "5.0"
},
{
"call": "print( calc_math_exp(8.0, 0, ':') is None )",
"stdout": "True"
},
{
"call": "print( calc_math_exp(10, 4, '%') is None )",
"stdout": "True"
}
],
"solution": "def calc_math_exp(n1, n2, s):\n    if s == '+':\n        return n1 + n2\n    elif s == '-':\n        return n1 - n2\n    elif s == '*':\n        return n1 * n2\n    elif s == ':':\n        if n2 == 0:\n            return None\n        return n1 / n2\n    return None\n",
"constraints": [
"הפונקציה מחזירה את הערך ולא מדפיסה דבר למסך",
"חילוק: התוצאה צריכה להיות שבר (לא חלוקה ללא שארית)",
"פקודה לא חוקית (חלוקה באפס, או פרמטר שלישי שאינו '+','-','*',':') => להחזיר None"
],
"hints": [
"שרשרת `if/הבלוק `elif`` לפי הפעולה.",
"בחילוק: אם המספר השני הוא 0, החזר `None`.",
"פעולה לא מוכרת: בסוף הפונקציה `return None`."
]
},
{
"id": "hw2_3",
"type": "code",
"level": 4,
"src": "תרגיל 2, שאלה 3",
"text": "שאלה 3\n\nכתבו פונקציה largest_and_smallest המקבלת שלושה ערכים\nמספריים ומחזירה שני ערכים\n– הראשון: הגדול ביותר, והשני: הקטן ביותר.\n\nהנחיות:\n\nהפונקציה מקבלת שלושה\nפרמטרים מספריים, אשר יכולים להיות חלקם או כולם שווים בערכם. הפונקציה מחזירה\nשני ערכים - הערך הראשון הוא הגדול ביותר מבין השלושה והשני הוא הקטן ביותר מבין השלושה.\n\nלדוגמה:\n\nקריאה לפונקציה עם הערכים 10 ,5 ,1 צריכה להחזירה שני ערכים, הראשון 10 והשני .1\n\nקריאה לפונקציה עם הערכים 7.3 ,2 ,8 צריכה להחזירה שני ערכים, הראשון 8 והשני .2\n\nקריאה לדוגמה לפונקציה:\n\nmax_val, min_val\n= largest_and_smallest(5, 1, 10)\nתחזיר (1, 10) \n\nבפתרון השאלה אין להשתמש בפונקציות max, min ו .sort\n\nניתן להניח כי הקלט לפונקציות\nהוא תקין.",
"starter": "def largest_and_smallest(a, b, c):",
"tests": [
{
"call": "print( largest_and_smallest(1,2,3) )",
"stdout": "(3, 1)"
},
{
"call": "print( largest_and_smallest(10,5,2) )",
"stdout": "(10, 2)"
},
{
"call": "print( largest_and_smallest(4,100,9) )",
"stdout": "(100, 4)"
},
{
"call": "print( largest_and_smallest(4.5,22,-5) )",
"stdout": "(22, -5)"
},
{
"call": "print( largest_and_smallest(0, -4.4 , -0.5) )",
"stdout": "(0, -4.4)"
},
{
"call": "print( largest_and_smallest(2, 2 , 2) )",
"stdout": "(2, 2)"
},
{
"call": "print( largest_and_smallest(1, 2 , 1) )",
"stdout": "(2, 1)"
},
{
"call": "print( largest_and_smallest(10, 5, 1) )",
"stdout": "(10, 1)"
},
{
"call": "print( largest_and_smallest(7.3, 2, 8) )",
"stdout": "(8, 2)"
},
{
"call": "print( largest_and_smallest(5, 1, 10) )",
"stdout": "(10, 1)"
}
],
"solution": "def largest_and_smallest(a, b, c):\n    largest = a\n    if b > largest:\n        largest = b\n    if c > largest:\n        largest = c\n    smallest = a\n    if b < smallest:\n        smallest = b\n    if c < smallest:\n        smallest = c\n    return largest, smallest\n",
"constraints": [
"\"בפתרון השאלה אין להשתמש בפונקציות max, min ו sort\"",
"מחזירה שני ערכים: הראשון הגדול ביותר, השני הקטן ביותר"
],
"forbidden": [
"max",
"min",
"sort",
"sorted"
],
"hints": [
"התחל עם `largest = a`, ועדכן אם `b` או `c` גדולים יותר.",
"אותו דבר בשביל הקטן. החזר `largest, smallest`."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור את שאלות תרגיל הבית שמשלבות פונקציות, תנאים ומחרוזות.",
"explain": "כאן צריך לפרק בעיה לכמה מקרים, לבדוק כל מקרה בתנאי, ולהשתמש בפונקציה אחת בתוך אחרת.",
"exercises": [
{
"id": "hw2_4",
"type": "code",
"level": 5,
"src": "תרגיל 2, שאלה 4",
"text": "שאלה 4\n \n\nפתרון משוואה ריבועית: משוואה ריבועית היא משוואה במשתנה אחד מהצורה :   ax2 + bx +c = 0  כאשר a b, ו c - הם מספרים ממשיים. \n\nפתרון משוואה ריבועית הוא הצבה של ערכי x אשר מקיימים את המשוואה. למשוואה ריבועית יכולים להיות בין 0 ל-2 פתרונות ממשיים.\n\nכתבו פונקציה quad_equation המקבלת את שלושת מקדמי המשוואה ומחזירה את פתרונותיה.\n\nהנחיות:\n\nהפונקציה מקבלת שלושה פרמטרים:\n\nהראשון הוא המקדם של  x2  בדוגמה לעיל a - ניתן להניח כי מקדם זה שונה מ.0-\n\nהשני הוא המקדם של x ,בדוגמה לעיל b והשלישי הוא המקדם החופשי ,בדוגמה לעיל c\n\nבכל מקרה הפונקציה תחזיר שני ערכים:\n\nאם קיימים למשוואה שני פתרונות, ערכי ההחזרה הם שני הפתרונות הללו ,ללא חשיבות לסדר.\n\nאם קיים למשוואה פתרון יחיד, ערך ההחזרה הראשון הוא פתרון המשוואה והערך השני הוא .None\n\nאם לא קיימים פתרונות למשוואה, שני ערכי ההחזרה של הפונקציה הם .None\n\nלדוגמה, קריאה לפונקציה עם הערכים : -1 1.5, 1, \n\nתחזיר את הפתרונות ,-2 0.5 \n\nקריאה עם הערכים: ,16 ,-8 1 תחזיר את הפתרונות: ,4 None   וקריאה עם הערכים: ,34.5 ,-2 1 תחזיר את הפתרונות : None None,\n\n \n\nניתן לייבא את הספריה math לצורך פתרון שאלה זו.\n\nהנחיות לפתרון משוואה ריבועית ניתן למצוא בויקיפדיה כאן.\n\nניתן להניח כי הקלט לפונקציות הוא תקין.",
"starter": "def quad_equation(a, b, c):",
"tests": [
{
"call": "print( quad_equation(1, -3, 2))",
"stdout": "(2.0, 1.0)"
},
{
"call": "print( quad_equation(1, -4, 4))",
"stdout": "(2.0, None)"
},
{
"call": "print( quad_equation(1, 2, 5))",
"stdout": "(None, None)"
},
{
"call": "print( quad_equation(1, 1.5, -1))",
"stdout": "(0.5, -2.0)"
},
{
"call": "print( quad_equation(1, -8, 16))",
"stdout": "(4.0, None)"
},
{
"call": "print( quad_equation(1, -2, 34.5) )",
"stdout": "(None, None)"
},
{
"call": "print( sorted(quad_equation(1, 1.5, -1)) )",
"stdout": "[-2.0, 0.5]"
}
],
"solution": "import math\n\ndef quad_equation(a, b, c):\n    d = b**2 - 4*a*c\n    if d > 0:\n        root = math.sqrt(d)\n        return (-b + root) / (2*a), (-b - root) / (2*a)\n    elif d == 0:\n        return -b / (2*a), None\n    return None, None\n",
"constraints": [
"תמיד מחזירה שני ערכים",
"שני פתרונות => שניהם (ללא חשיבות לסדר)",
"פתרון יחיד => (פתרון, None)",
"אין פתרון => (None, None)",
"a שונה מ-0; מותר לייבא math"
],
"hints": [
"חשב את הדיסקרימיננטה `d = b**2 - 4*a*c`.",
"שלושה מקרים: `d > 0`, `d == 0`, אחרת.",
"בפתרון יחיד החזר `(-b/(2*a), None)`."
]
},
{
"id": "hw2_2",
"type": "code",
"level": 5,
"src": "תרגיל 2, שאלה 2",
"text": "שאלה 2\nכתבו פונקציה ()calc_from_string המקבלת מחרוזת המכילה\nשני מספרים המופרדים\nבפעולת חשבון\n\nומחזירה את הערך המחושב של הביטוי החשבוני.\n\nהנחיות:\n\nהפונקציה מקבלת פרמטר יחיד - מחרוזת המכילה:\n\nמספר, תו רווח, אחד מסימני הפעולות המתמטיות\n: '+' , '-' , '*' , ':' , תו רווח, ומספר נוסף. המספרים עשויים\nלהינתן בכתיב עם נקודה עשרונית\nלדוגמה -7.0 , ,4.2 או ללא נקודה עשרונית לדוגמה 15, 6\n\nהפונקציה מחזירה את ערך החישוב\nשל הביטוי המתמטי\nעל פי סדר המספרים הנתון במחרוזת ולא מדפיסה דבר למסך.\n\nבפעולות החשבון בהן יש חשיבות\nלסדר: יש לחשב משמאל\nלימין )כרגיל בביטויים מתמטיים.(\n\nלדוגמא:\n\nקריאה לפונקציה עם המחרוזת 7’ - ‘2 לא תדפיס למסך דבר ותחזיר את הערך  -5.0\n\nבפתרון השאלה יש להשתמש בפונקציה\nמתרגיל 1.\n\nבפתרון השאלה אין להשתמש בפונקציה eval\n\nלצורך הפתרון, אפשר להשתמש בפונקציה split על מנת לבצע את החלוקה\nלתת מחרוזות רלוונטיות.\n\nניתן להניח כי המחרוזת המתקבלת\nהיא בפורמט של: מספר, תו רווח, מחרוזת ללא רווחים, תו רווח, מספר נוסף.\n\nבדומה לשאלה הקודמת\n- אם המחרוזת מייצגת\nחישוב לא חוקי, על הפונקציה\nלהחזיר את הערך .None",
"starter": "def calc_math_exp(n1, n2, s):\n #copy from Q2\n\n\ndef calc_from_str(s):\n #enter your code here",
"tests": [
{
"call": "print( calc_from_str('7 - 2') )",
"stdout": "5.0"
},
{
"call": "print( calc_from_str('2 * -7') )",
"stdout": "-14.0"
},
{
"call": "print( calc_from_str('-1.2 + 15') )",
"stdout": "13.8"
},
{
"call": "print( calc_from_str('5 : 10') )",
"stdout": "0.5"
},
{
"call": "print( calc_from_str('8.0 : 0') )",
"stdout": "None"
},
{
"call": "print( calc_from_str('10 % 4') )",
"stdout": "None"
},
{
"call": "print( calc_from_str('8.0 : 0') is None )",
"stdout": "True"
}
],
"solution": "def calc_math_exp(n1, n2, s):\n    if s == '+':\n        return n1 + n2\n    elif s == '-':\n        return n1 - n2\n    elif s == '*':\n        return n1 * n2\n    elif s == ':':\n        if n2 == 0:\n            return None\n        return n1 / n2\n    return None\n\n\ndef calc_from_str(s):\n    parts = s.split()\n    n1 = float(parts[0])\n    op = parts[1]\n    n2 = float(parts[2])\n    return calc_math_exp(n1, n2, op)\n",
"constraints": [
"\"בפתרון השאלה יש להשתמש בפונקציה מתרגיל 1\" (calc_math_exp)",
"\"בפתרון השאלה אין להשתמש בפונקציה eval\"",
"מותר split",
"לא מדפיסה דבר למסך",
"חישוב לא חוקי => None"
],
"forbidden": [
"eval"
],
"hints": [
"`s.split()` נותן רשימה של שלושה חלקים.",
"המר את המספרים ל־`float` וקרא ל־`calc_math_exp`."
]
},
{
"id": "hw2_7",
"type": "code",
"level": 5,
"src": "תרגיל 2, שאלה 7",
"text": "שאלה 7 \n\nרצף של DNA ניתן לייצוג ע\"י מחרוזת תווים המכילה רק את ארבעה התווים הבאים: A,T,C,G\n\nהמייצגים ארבעה בסיסים חנקניים (נוקלאוטידים) שהם אבני הבניין של הסליל הכפול של ה . DNA\n\nאדנין (A) , גואנין (G) , תימין (T) וציטוזין (C)  (למידע נוסף ראו:   https://he.wikipedia.org/wiki/DNA )\n\n  \n\nכתבו פונקציה שמקבלת במחרוזת רצף DNA (מחרוזת שמורכבת מאותיות A,T,C,G בלבד).\n\nהפונקציה תחשב ותחזיר אחוז המופעים של הנוקלאוטידים C או G (C+G) במחרוזת הקלט:\n\n CG percent = 100.0 * (number of C + number of G)/(length of the dna)",
"starter": "def GC_percent( dna_seq ):",
"tests": [
{
"call": "dna = 'GAATTCTATGAATGGACTGTCCCCAAAGAAGTAGGACCCACTAATGCAGATCCCTAGCTAAGT'\nprint( round(GC_percent(dna),5) )",
"stdout": "44.44444"
},
{
"call": "dna = 'TAGCCTAGTTAAGCGCTAGTGATTCTATGAATGGACTGTCCCCAAAGAAGTAGGACCCACTAATGCAGATCCCTAGCTAAGTGTCCCCAAAGAAGTAGGACC'\nprint( round(GC_percent(dna),5) )",
"stdout": "47.05882"
},
{
"call": "print( GC_percent('GGCC') )",
"stdout": "100.0"
},
{
"call": "print( GC_percent('ATAT') )",
"stdout": "0.0"
}
],
"solution": "def GC_percent( dna_seq ):\n    count = 0\n    for base in dna_seq:\n        if base == 'C' or base == 'G':\n            count += 1\n    return 100.0 * count / len(dna_seq)\n",
"constraints": [
"CG percent = 100.0 * (number of C + number of G)/(length of the dna)",
"הפונקציה מחזירה את הערך"
],
"hints": [
"אפשר לספור עם `count` או עם לולאה על התווים.",
"הנוסחה: `100.0 * (C + G) / הפונקציה `len`(dna_seq)`."
]
},
{
"id": "hw2_6",
"type": "code",
"level": 5,
"src": "תרגיל 2, שאלה 6",
"text": "שאלה 6\n\nרצף של DNA ניתן לייצוג ע\"י מחרוזת תווים המכילה רק את ארבעה התווים הבאים: A,T,C,G\n\nהמייצגים ארבעה בסיסים חנקניים (נוקלאוטידים) שהם אבני הבניין של הסליל הכפול של ה . DNA\n\nאדנין (A) , גואנין (G) , תימין (T) וציטוזין (C) \n\n(למידע נוסף ראו:   https://he.wikipedia.org/wiki/DNA )\n\n  \n\nכתבו פונקציה שמקבלת במחרוזת רצף DNA (מחרוזת שמורכבת מאותיות A,T,C,G בלבד).\n\nהפונקציה תייצר ותחזיר את הרצף המשלים ( complement:  A <-> T ,  G <-> C   ) .",
"starter": "def dna_complement( dna_seq ):",
"tests": [
{
"call": "dna = 'GAATTCTATGAATGGACTGTCCCCAAAGAAGTAGGACCCACTAATGCAGATCCCTAGCTAAGT'\nprint( dna_complement( dna ) )",
"stdout": "CTTAAGATACTTACCTGACAGGGGTTTCTTCATCCTGGGTGATTACGTCTAGGGATCGATTCA"
},
{
"call": "dna = 'TAGCCTAGTTAAGCGCTAGTGATTCTATGAATGGACTGTCCCCAAAGAAGTAGGACCCACTAATGCAGATCCCTAGCTAAGTGTCCCCAAAGAAGTAGGACC'\nprint( dna_complement( dna ) )",
"stdout": "ATCGGATCAATTCGCGATCACTAAGATACTTACCTGACAGGGGTTTCTTCATCCTGGGTGATTACGTCTAGGGATCGATTCACAGGGGTTTCTTCATCCTGG"
},
{
"call": "print( dna_complement('ATGC') )",
"stdout": "TACG"
}
],
"solution": "def dna_complement( dna_seq ):\n    result = \"\"\n    for base in dna_seq:\n        if base == 'A':\n            result += 'T'\n        elif base == 'T':\n            result += 'A'\n        elif base == 'G':\n            result += 'C'\n        elif base == 'C':\n            result += 'G'\n    return result\n",
"constraints": [
"הקלט מכיל רק A,T,C,G",
"הפונקציה מחזירה (לא מדפיסה) את הרצף המשלים A<->T, G<->C"
],
"hints": [
"עבור על כל תו במחרוזת עם `for`.",
"לכל תו הוסף לתוצאה את המשלים שלו בעזרת `if/הבלוק `elif``."
]
}
]
}
]
},
{
"id": "lists",
"title": "רשימות ולולאות",
"lecture": "הרצאות 2–3 · קוויז 4 · תרגילים 3–4",
"heavy": true,
"goal": "לעבוד עם רשימות (אינדקס, חיתוך, קינון ושינוי), לכתוב לולאות `for` ו־`while` עם `break`, `continue` ו־`else`, ולטפל ברשימות דו־ממדיות עם לולאות מקוננות.",
"intro": {
"defs": [
{
"term": "רשימה (`list`)",
"def": "סדרה סדורה כמו מחרוזת, אבל האיברים יכולים להיות מכל טיפוס. כותבים אותה בסוגריים מרובעים `[ ]` ומפרידים בפסיקים. ניגשים לאיבר לפי אינדקס, והתוצאה היא האיבר עצמו, מהטיפוס שלו.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "אינדקס שלילי",
"def": "ברשימה `L` הביטוי `L[-k]` הוא קיצור של `L[len(L)-k]`. לכן `L[-1]` הוא האיבר האחרון.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "חיתוך (`slice`)",
"def": "החיתוך `L[start:end:step]` מתחיל ב־`start` ומתקדם בקפיצות של `step`, בלי לעבור את `end` (האיבר ב־`end` לא נכלל). התוצאה של חיתוך רשימה היא רשימה חדשה. ברירת המחדל של `step` היא `1`. כש־`step` שלילי, ההתחלה היא מהסוף.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "סלחנות של חיתוך",
"def": "אינדקס גדול מדי או קטן מדי בחיתוך מוחלף ב־`len` או ב־`0`. אם אין איברים בטווח מתקבלת רשימה ריקה, לא שגיאה.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "רשימה היא `mutable`",
"def": "מחרוזת אי אפשר לשנות אחרי שנוצרה, אבל רשימה אפשר: `del`, `remove`, `append`, `extend`, `insert` והשמה למקום `L[3] = ...`. הביטוי `del` מוחק לפי אינדקס, ו־`remove` מוחק לפי ערך.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "ההבדל בין `append` ל־`extend`",
"def": "המתודה `append` מוסיפה לסוף הרשימה ארגומנט אחד כמו שהוא (גם אם הוא רשימה). הביטוי `extend` מקבל `container` ומוסיף את האיברים שלו אחד אחד. הביטוי `extend(23)` נכשל כי הארגומנט חייב להיות `container`.",
"src": "מצגת CS23-list-2.3"
},
{
"term": "המתודה `insert(where, what)`",
"def": "מכניס איבר לפני המקום `where`. אם `where` גדול מהאורך, ההכנסה היא בסוף (כמו `append`). אם הוא שלילי מאוד, ההכנסה היא בהתחלה.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"term": "לולאת `while`",
"def": "חוזרת על הגוף כל עוד התנאי `True`. התנאי נבדק לפני כל סיבוב. אם הוא `False` כבר בהתחלה, הגוף לא רץ אף פעם (`can`’`t start`). אם הגוף לא משנה את התנאי, הלולאה לא נעצרת (`can`’`t stop`).",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "לולאת `for`",
"def": "עוברת על איברי `iterable` לפי הסדר. בכל סיבוב משתנה הלולאה מקבל את האיבר הבא. כשצריך את המקומות ולא את האיברים, עוברים על `range(len(L))`.",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "הפונקציה `range`",
"def": "הביטוי `range(stop)` נותן את השלמים מ־`0` עד `stop-1`. הביטוי `range(start, stop)` מ־`start` עד `stop-1`. הביטוי `range(start, stop, step)` בקפיצות של `step`. כדי לראות את כל האיברים כותבים `list(range(...))`.",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "הפקודות `break` ו־`continue`",
"def": "הפקודה `break` יוצאת מהלולאה (ובלולאה מקוננת רק מהלולאה הפנימית שבה הוא נמצא). הביטוי `continue` מדלג על שאר הגוף ומתחיל את הסיבוב הבא.",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "בלוק `else` של לולאה",
"def": "הבלוק של `else` רץ רק אם הלולאה הסתיימה באופן טבעי (או לא רצה בכלל). אם יצאנו ממנה עם `break`, מדלגים על `else`.",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "רשימה דו־ממדית (מטריצה)",
"def": "רשימה של רשימות. הביטוי `m[i][j]` הוא האיבר בשורה `i` ובעמודה `j`. עוברים עליה בשתי לולאות מקוננות: החיצונית על השורות והפנימית על האיברים בשורה.",
"src": "סיכום לולאות (loops summary.docx)"
}
],
"pitfalls": [
{
"text": "הלולאה `for i in L1: print(i + L2[i])` שגויה: `i` הוא איבר ולא אינדקס. כשצריך אינדקסים עוברים על `range(len(L1))`.",
"src": "סיכום לולאות (loops summary.docx)"
},
{
"text": "לא מוחקים איברים מרשימה בתוך `for` שעוברת עליה עם `range(len(L))`: הרשימה מתקצרת ומתקבלת שגיאת `IndexError`.",
"src": "סיכום לולאות (loops summary.docx)"
},
{
"text": "גישה לאינדקס ברשימה ריקה, למשל `L5[0]` כש־`L5 = []`, היא שגיאה.",
"src": "מצגת CS23-list-2.3"
},
{
"text": "הביטויים `L * 2` ו־`L + [..]` יוצרים רשימה חדשה ולא משנים את `L`. כדי ש־`L` ישתנה צריך השמה מחדש: `L = L * 2`.",
"src": "מצגת CS23-list-2.3"
},
{
"text": "האיבר ב־`end` של חיתוך לא נכלל: `L[1:5]` כולל את המקומות `1` עד `4`.",
"src": "מצגת CS23-list-2.3"
}
]
},
"steps": [
{
"title": "אינדקס, חיתוך וקינון",
"goal": "לשלוף איבר או תת־רשימה, כולל אינדקסים שליליים, צעד שלילי ורשימות מקוננות.",
"explain": "חיתוך של רשימה עובד בדיוק כמו חיתוך של מחרוזת, והתוצאה היא רשימה. ברשימה מקוננת כותבים כמה סוגריים ברצף: `L[1][2]` הוא האיבר `2` בתוך האיבר `1`.",
"exercises": [
{
"id": "lists_i1",
"type": "match",
"src": "מצגת CS23-list-2.3",
"text": "מה הערך? (נתון `L9 = [0, 1, 2, 3, 4, 5, 6]`)",
"level": 1,
"setup": "L9 = [0, 1, 2, 3, 4, 5, 6]",
"items": [
{
"prompt": "L9[-1]",
"answer": "6"
},
{
"prompt": "L9[-2]",
"answer": "5"
},
{
"prompt": "L9[1:4]",
"answer": "[1, 2, 3]"
},
{
"prompt": "L9[1:6:2]",
"answer": "[1, 3, 5]"
}
]
},
{
"id": "lists_i2",
"type": "match",
"src": "מצגת CS23-list-2.3",
"text": "מה הערך? (אותה רשימה `L9`)",
"level": 2,
"setup": "L9 = [0, 1, 2, 3, 4, 5, 6]",
"items": [
{
"prompt": "L9[-3:]",
"answer": "[4, 5, 6]"
},
{
"prompt": "L9[:-3]",
"answer": "[0, 1, 2, 3]"
},
{
"prompt": "L9[::-1]",
"answer": "[6, 5, 4, 3, 2, 1, 0]"
},
{
"prompt": "L9[::-2]",
"answer": "[6, 4, 2, 0]"
}
],
"hints": [
"צעד שלילי מתחיל מהסוף."
]
},
{
"id": "lists_i3",
"type": "match",
"src": "מצגת CS23-list-2.3",
"text": "מה הערך? (צעד שלילי וסלחנות של חיתוך)",
"level": 3,
"setup": "L9 = [0, 1, 2, 3, 4, 5, 6]\nL11 = [\"a\"]",
"items": [
{
"prompt": "L9[2::-1]",
"answer": "[2, 1, 0]"
},
{
"prompt": "L9[:-3:-1]",
"answer": "[6, 5]"
},
{
"prompt": "L9[-3::-1]",
"answer": "[4, 3, 2, 1, 0]"
},
{
"prompt": "L9[4:1]",
"answer": "[]"
},
{
"prompt": "L9[-1000:1000]",
"answer": "[0, 1, 2, 3, 4, 5, 6]"
},
{
"prompt": "L11[:-2]",
"answer": "[]"
}
],
"hints": [
"עם צעד `-1` ההתחלה ברירת המחדל היא האיבר האחרון.",
"אם אין איברים בטווח מתקבלת `[]` ולא שגיאה."
]
},
{
"id": "lists_i4",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס? (רשימה של רשימות)",
"level": 1,
"code": "L6 = [1, 2]\nL7 = [3, 4]\nL8 = [L6, L7]\nprint(L8)\nprint(L8[0])\nprint(L8[1][0])",
"answer": "[[1, 2], [3, 4]]\n[1, 2]\n3"
},
{
"id": "lists_i5",
"type": "predict",
"src": "מצגת CS23-refactoring-nested-for-3.1",
"text": "מה יודפס?",
"level": 2,
"code": "L = [[1, 2], ['a', 'b']]\nprint(L[1])\nprint(L[0][1])\nL[1][0] = 'Python'\nprint(L)\ndel L[1][0]\nprint(L)",
"answer": "['a', 'b']\n2\n[[1, 2], ['Python', 'b']]\n[[1, 2], ['b']]"
},
{
"id": "lists_i6",
"type": "match",
"src": "מצגת CS23-list-2.3",
"text": "מה הערך? (פעולות על רשימות שלמות)",
"level": 1,
"items": [
{
"prompt": "['a', 1] + [2, 'toto']",
"answer": "['a', 1, 2, 'toto']"
},
{
"prompt": "[1, 'a'] * 3",
"answer": "[1, 'a', 1, 'a', 1, 'a']"
},
{
"prompt": "len([])",
"answer": "0"
}
]
},
{
"id": "q4_1",
"level": 3,
"src": "קוויז 4, שאלה 1",
"text": "הניחו שקיימת הרשימה הבאה:\n\na = ['a', 'b', 'c', 'd', 'e', 'f']\n\nמה ידפיס כל אחד מהביטוים הבאים, בחרו את התשובות הנכונות:",
"code": "a = ['a', 'b', 'c', 'd', 'e', 'f']",
"hints": [
"`a[1:5:2]` לוקח את המקומות `1` ו־`3`.",
"`a[:]` יוצר רשימה חדשה, ולכן `is` נותן `False`."
],
"type": "match",
"items": [
{
"prompt": "print(a[1:5:2] == ['b'] + ['d'])",
"answer": "True",
"options": [
"['e', 'c', 'a']",
"['b', 'c']",
"True",
"False"
]
},
{
"prompt": "print(a[-5:-3])",
"answer": "['b', 'c']",
"options": [
"['e', 'c', 'a']",
"['b', 'c']",
"True",
"False"
]
},
{
"prompt": "a[:] is a",
"answer": "False",
"options": [
"['e', 'c', 'a']",
"['b', 'c']",
"True",
"False"
]
},
{
"prompt": "print(a[4 : : -2])",
"answer": "['e', 'c', 'a']",
"options": [
"['e', 'c', 'a']",
"['b', 'c']",
"True",
"False"
]
}
]
},
{
"id": "q4_2",
"level": 4,
"src": "קוויז 4, שאלה 2",
"text": "נתונה הרשימה L הבאה:\nL = [1, [2.1, 2, [3, 'Iosi', 4.7]], 'IoSi']\nכתבו את הביטוי )\n     (  בצרוף האינקסים המתאימים  L[ index1 ][ index2 ]...",
"code": "L = [1, [2.1, 2, [3, 'Iosi', 4.7]], 'IoSi']",
"hints": [
"קודם מוצאים באיזה איבר של `L` נמצאת המחרוזת, ואז ממשיכים פנימה.",
"גם מחרוזת היא סדרה: אפשר להמשיך עם אינדקס על התו."
],
"type": "match",
"items": [
{
"prompt": "What is the index of 's' in the list L :",
"answer": "L[1][2][1][2]"
},
{
"prompt": "What is the index of 'S' in the list L :",
"answer": "L[2][2]"
},
{
"prompt": "Which expression will evaluate to ['Iosi', 4.7], use L indices and slicing:",
"answer": "L[1][2][1:]"
}
]
},
{
"id": "q4_4_0-1-2",
"level": 3,
"src": "קוויז 4, שאלה 4",
"text": "הניחו שקיימת הרשימה הבאה:\nרישמו מה ידפיסו ההוראות הבאות:",
"code": "k = [2, 4.3, [\"bat\", \"snow\", \"train\"], \"light\", [], 5.38, True]",
"hints": [
"`k[2]` הוא רשימת המילים."
],
"type": "match",
"items": [
{
"prompt": "print(k[2][0])",
"answer": "bat"
},
{
"prompt": "print(k[2][0][2])",
"answer": "t"
},
{
"prompt": "print(len(k))",
"answer": "7"
}
]
}
]
},
{
"title": "שינוי רשימה: `append`, `extend`, `insert`, `remove`, `del`, השמה לחיתוך",
"goal": "לדעת בדיוק איך כל פעולה משנה את הרשימה.",
"explain": "רשימה אפשר לשנות במקום. הביטוי `append` מוסיף איבר אחד כמו שהוא, ו־`extend` פותח `container` ומוסיף את האיברים שלו. השמה לחיתוך `L[a:b] = [...]` מחליפה את החלק הזה ברשימה אחרת (גם באורך שונה).",
"exercises": [
{
"id": "lists_m1",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס?",
"level": 1,
"code": "L12 = [0, 1, 2, 3, 4, 5, 6]\ndel L12[0]\ndel L12[-1]\nprint(L12)\ndel L12[0:3]\nprint(L12)",
"answer": "[1, 2, 3, 4, 5]\n[4, 5]"
},
{
"id": "lists_m2",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס?",
"level": 2,
"code": "L = [2, 'red', 5.6]\nL.append('blue')\nprint(L)\nL.remove('red')\nprint(L)\nL.extend(['x', 'y'])\nprint(L)\nL.extend('Iosi')\nprint(L)",
"answer": "[2, 'red', 5.6, 'blue']\n[2, 5.6, 'blue']\n[2, 5.6, 'blue', 'x', 'y']\n[2, 5.6, 'blue', 'x', 'y', 'I', 'o', 's', 'i']"
},
{
"id": "lists_m3",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס?",
"level": 2,
"code": "L = [5.6, 'blue']\nL.append(23)\nL.append(['z', 'u'])\nprint(L)\nL.insert(1, 'Lior')\nprint(L)\nL[3] = 'green'\nprint(L)",
"answer": "[5.6, 'blue', 23, ['z', 'u']]\n[5.6, 'Lior', 'blue', 23, ['z', 'u']]\n[5.6, 'Lior', 'blue', 'green', ['z', 'u']]"
},
{
"id": "lists_m4",
"type": "match",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה הרשימה אחרי הפקודה? (`insert` עם מקום מחוץ לטווח, ו־`extend` עם מחרוזת)",
"level": 2,
"items": [
{
"prompt": "Lst = ['y', 'd', 'x']; Lst.insert(50, [100, 200])",
"answer": "['y', 'd', 'x', [100, 200]]"
},
{
"prompt": "Lst = ['y', 'd', 'x']; Lst.insert(-1200, 100)",
"answer": "[100, 'y', 'd', 'x']"
},
{
"prompt": "Lst = [1, 2, 3]; Lst.extend('abc')",
"answer": "[1, 2, 3, 'a', 'b', 'c']"
}
]
},
{
"id": "lists_m5",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס? (שימו לב: הקוד נכשל בשורה האחרונה. כתבו גם את שורת השגיאה)",
"level": 3,
"code": "L = ['x', 'y']\nL.extend('Iosi')\nprint(L)\nL.extend(23)",
"expect_error": true,
"hints": [
"הארגומנט של `extend` חייב להיות `container`."
],
"answer": "['x', 'y', 'I', 'o', 's', 'i']\nTypeError: 'int' object is not iterable",
"accept": [
"['x', 'y', 'I', 'o', 's', 'i']\nTypeError"
]
},
{
"id": "lists_m6",
"type": "predict",
"src": "מצגת CS23-list-2.3",
"text": "מה יודפס?",
"level": 2,
"code": "L11 = [1, 3, 5]\nprint(L11 * 2)\nprint(L11)\nL11 = L11 * 2\nprint(L11)",
"answer": "[1, 3, 5, 1, 3, 5]\n[1, 3, 5]\n[1, 3, 5, 1, 3, 5]"
},
{
"id": "q4_3",
"level": 3,
"src": "קוויז 4, שאלה 3",
"text": "הניחו קיום הרשימה הבאה:\n\nLiz = ['a', 'b', 'c', 'd', 'e']\n\nסמנו את כל ההוראות אשר מסלקות את האיבר 'c' מ הרשימה Liz, כך שהרשימה תהיה:\n\nLiz = ['a', 'b', 'd', 'e']",
"code": "Liz = ['a', 'b', 'c', 'd', 'e']",
"hints": [
"`Liz[2:2]` הוא חיתוך ריק, ולכן השמה אליו לא מוחקת כלום.",
"`Liz[2] = []` שם רשימה ריקה במקום `c` ולא מוחק."
],
"type": "multi",
"options": [
{
"text": "Liz[2:3] = []",
"correct": true,
"code": true
},
{
"text": "Liz.remove('c')",
"correct": true,
"code": true
},
{
"text": "Liz[2:2]=[]",
"correct": false,
"code": true
},
{
"text": "Liz[2] = []",
"correct": false,
"code": true
},
{
"text": "del Liz[2]",
"correct": true,
"code": true
}
]
},
{
"id": "q4_4_3",
"level": 4,
"src": "קוויז 4, שאלה 4",
"text": "הניחו שקיימת הרשימה הבאה:\nרישמו מה ידפיסו ההוראות הבאות:",
"code": "k = [2, 4.3, [\"bat\", \"snow\", \"train\"], \"light\", [], 5.38, True]",
"hints": [
"`extend(\"piano\")` מוסיף חמישה תווים.",
"ספרו את האורך אחרי כל פקודה."
],
"type": "match",
"items": [
{
"prompt": "k.insert(1, \"car\")\nk.append([\"pen\", 5])\nk.extend(\"piano\")\nprint(len(k[3:]))",
"answer": "11"
}
]
},
{
"id": "q4_5",
"level": 4,
"src": "קוויז 4, שאלה 5",
"text": "הניחו שקיימת הרשימה הבאה: m = [1, 2.2, 'qc']\n\n סמנו את ההוראות אשר יוסיפו לסוף הרשימה m את שני האיברים [],['a'] כך שהיא תהיה :\n\nm = [1, 2.2, 'qc', ['a'], []]",
"code": "m = [1, 2.2, 'qc']",
"hints": [
"צריך להוסיף שני איברים: הרשימה `['a']` והרשימה `[]`.",
"השמה לחיתוך `m[len(m):]` מוסיפה בסוף את האיברים של הרשימה שבצד ימין."
],
"type": "multi",
"options": [
{
"text": "m[len(m):] = [['a'], []]",
"correct": true,
"code": true
},
{
"text": "m.insert(len(m),['a',[]])",
"correct": false,
"code": true
},
{
"text": "m += ['a']+[]",
"correct": false,
"code": true
},
{
"text": "m.append(['a', []])",
"correct": false,
"code": true
},
{
"text": "m.extend([['a'], []])",
"correct": true,
"code": true
},
{
"text": "m += ['a', []]",
"correct": false,
"code": true
},
{
"text": "m.extend(['a', []])",
"correct": false,
"code": true
},
{
"text": "m[len(m):] = ['a', []]",
"correct": false,
"code": true
}
]
},
{
"id": "q4_6",
"level": 4,
"src": "קוויז 4, שאלה 6",
"text": "הניחו שקיימת הרשימה p = [6, 5, 2, 1].השתמשו בהוראת השמה לתוך slice  של p ,\nכדי שהרשימה p תהיה :  p = [6, 5, 4, 3, 2, 1].\nצורת ההשמה לתוך p של האיברים החדשים (שיצורפו ל p) תהיה:  [...] = p[a : b],\nכאשר  a>0, ו b<len(p)-1,\n*כתבו את הפתרון ללא רווחים כלל",
"code": "p = [6, 5, 2, 1]",
"hints": [
"חיתוך ריק `p[2:2]` הוא מקום בין `5` ל־`2`."
],
"type": "match",
"items": [
{
"prompt": "Slice-assignment statement into p (written without spaces)",
"answer": "p[2:2]=[4,3]"
}
]
}
]
},
{
"title": "לולאת `for` ו־`range`",
"goal": "לעבור על רשימה, מחרוזת או `range`, ולהבחין מתי צריך את האיבר ומתי את האינדקס.",
"explain": "בלולאת `for` המשתנה מקבל בכל סיבוב את האיבר הבא. כשצריך גם את המקום (למשל כדי לגשת לשתי רשימות באותו מקום) עוברים על `range(len(L))` ומשתמשים ב־`L[i]`.",
"exercises": [
{
"id": "lists_f1",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 1,
"code": "for i in \"Jerusalem\"[1:5]:\n    print(i, end = ' ')\nprint()\nfor i in \"Jerusalem\"[::-2]:\n    print(i, end = ' ')",
"answer": "e r u s\nm l s r J"
},
{
"id": "lists_f2",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 1,
"code": "for char in \"abcd\":\n    print(char, char*3)",
"answer": "a aaa\nb bbb\nc ccc\nd ddd"
},
{
"id": "lists_f3",
"type": "match",
"src": "מצגת CS23-loops-2.4",
"text": "מה הערך?",
"level": 1,
"items": [
{
"prompt": "list(range(0, 30, 5))",
"answer": "[0, 5, 10, 15, 20, 25]"
},
{
"prompt": "list(range(0, -10, -1))",
"answer": "[0, -1, -2, -3, -4, -5, -6, -7, -8, -9]"
},
{
"prompt": "list(range(1, 0))",
"answer": "[]"
},
{
"prompt": "list(range(-2, 3))",
"answer": "[-2, -1, 0, 1, 2]"
}
]
},
{
"id": "lists_f4",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 2,
"code": "for i in range(2, 12, 2):\n    print(i, i ** 2 - i)\nfor i in range (2, 10):\n    if i == 4:\n        continue\n    print (i, end = ' ')",
"answer": "2 2\n4 12\n6 30\n8 56\n10 90\n2 3 5 6 7 8 9"
},
{
"id": "lists_f5",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 2,
"code": "for i in range(5,0,-1):\n    print(i * '*')",
"answer": "*****\n****\n***\n**\n*"
},
{
"id": "lists_f6",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 2,
"code": "L = [\"cat\", \"fish\", \"dog\", 6, 7]\nfor i in range(len(L)):\n    print(i , L[i])",
"answer": "0 cat\n1 fish\n2 dog\n3 6\n4 7"
},
{
"id": "lists_f7",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס? (כתבו גם את שורת השגיאה)",
"level": 3,
"code": "L1 = [5, 9, 8, 7]\nL2 = [10, 20, 30 ,40]\nfor i in L1:\n    print(i + L2[i])",
"expect_error": true,
"hints": [
"בסיבוב הראשון `i` הוא `5`, לא `0`."
],
"explain": "זו הלולאה ה\"שגויה\" מהסיכום: `i` הוא איבר ולא אינדקס.",
"answer": "IndexError: list index out of range",
"accept": [
"IndexError"
]
},
{
"id": "lists_f8",
"type": "predict",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 5",
"text": "עקבו אחר ההוראות הבאות וכתבו מה יודפס:",
"level": 3,
"code": "L1 = [1,2,3,4]\nL2 = [11,12,13,14]\nLresult = []\nfor i in range(len(L1)):\n    Lresult.append(L1[i]*L2[-i-1])\nprint ('The resulting list is ', Lresult)",
"hints": [
"כש־`i` הוא `0`, ‏`-i-1` הוא `-1`."
],
"answer": "The resulting list is  [14, 26, 36, 44]"
},
{
"id": "lists_f9",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 1א",
"text": "נתונה הרשימה `L` (בקוד ההתחלתי). כתבו תכנית המדפיסה רק את המספרים השליליים שברשימה, כל מספר בשורה נפרדת.",
"level": 2,
"starter": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\n",
"solution": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\nfor x in L:\n    if x < 0:\n        print(x)",
"tests": [
{
"stdout": "-3\n-17\n-5\n-6"
}
]
},
{
"id": "lists_f10",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 1ב",
"text": "אותה רשימה `L`. כתבו תכנית המדפיסה רק את המספרים השליליים ברשימה, אבל כל המספרים בשורה אחת (עם רווח ביניהם).",
"level": 2,
"starter": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\n",
"solution": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\nfor x in L:\n    if x < 0:\n        print(x, end=' ')",
"tests": [
{
"stdout": "-3 -17 -5 -6"
}
],
"hints": [
"השתמשו ב־`end` של `print`."
]
},
{
"id": "lists_f11",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 1ג",
"text": "אותה רשימה `L`. כתבו תכנית המייצרת רשימה חדשה המכילה רק את המספרים השליליים ומדפיסה את הרשימה החדשה.",
"level": 2,
"starter": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\n",
"solution": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\nneg = []\nfor x in L:\n    if x < 0:\n        neg.append(x)\nprint(neg)",
"tests": [
{
"stdout": "[-3, -17, -5, -6]"
}
],
"hints": [
"מתחילים מרשימה ריקה ומוסיפים עם `append`."
]
},
{
"id": "lists_f12",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 2א",
"text": "אותה רשימה `L`. כתבו תכנית המדפיסה רק את האיברים ברשימה שהאינדקס שלהם הוא מספר זוגי (בשורה אחת, עם רווח ביניהם).",
"level": 3,
"starter": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\n",
"solution": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\nfor i in range(len(L)):\n    if i % 2 == 0:\n        print(L[i], end=' ')",
"tests": [
{
"stdout": "16 -3 100 -17 12 -5 66"
}
],
"hints": [
"צריך את האינדקס, ולכן עוברים על `range(len(L))`."
]
},
{
"id": "lists_f13",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 2ב",
"text": "אותה רשימה `L`. כתבו תכנית המדפיסה רק את האיברים ברשימה שהאינדקס שלהם מתחלק בשלוש (בשורה אחת, עם רווח ביניהם).",
"level": 3,
"starter": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\n",
"solution": "L = [16,78,-3,55,100,22,-17, 34, 12, 19, -5, -6, 66]\nfor i in range(len(L)):\n    if i % 3 == 0:\n        print(L[i], end=' ')",
"tests": [
{
"stdout": "16 55 -17 19 66"
}
]
},
{
"id": "lists_f14",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 5, תרגיל 3",
"text": "הגדירו את המחרוזת `\"aeiou\"`. עברו על המחרוזת `\"elephant\"` והדפיסו כל אות ב־`elephant` שאינה מופיעה במחרוזת `aeiou` (בשורה אחת, עם רווח ביניהן).",
"level": 2,
"starter": "",
"solution": "vowels = \"aeiou\"\nfor ch in \"elephant\":\n    if ch not in vowels:\n        print(ch, end=' ')",
"tests": [
{
"stdout": "l p h n t"
}
],
"hints": [
"השתמשו ב־`not in`."
]
}
]
},
{
"title": "לולאת `while`, `break`, `continue` ו־`else`",
"goal": "לעקוב אחרי לולאת `while`, ולדעת מתי `else` של לולאה רץ.",
"explain": "ב־`while` התנאי נבדק לפני כל סיבוב. הביטוי `break` עוצר את הלולאה מיד, ואז `else` של הלולאה לא רץ. הביטוי `continue` מדלג לסיבוב הבא. במצגת: `while b:` פירושו \"כל עוד `b` לא אפס\".",
"exercises": [
{
"id": "lists_w1",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 1,
"code": "n = 0\nwhile n < 10:\n    print(n, end=\" \")\n    n += 1",
"answer": "0 1 2 3 4 5 6 7 8 9"
},
{
"id": "lists_w2",
"type": "predict",
"src": "מצגת CS23-loops-2.4 (על בסיס)",
"text": "מה יודפס? (קירוב שלם של `log2`)",
"level": 2,
"code": "num = 70\nres = 0\nwhile num >= 2:\n    num /= 2\n    res += 1\nprint( \"log2(num) is approx: \", res)",
"answer": "log2(num) is approx:  6"
},
{
"id": "lists_w3",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס? (פיבונאצ׳י עד 100 — במצגת עד 1000)",
"level": 2,
"code": "a, b = 0, 1\nwhile b < 100:\n    print(b, end = ', ')\n    a, b = b, a + b",
"hints": [
"בהשמה `a, b = b, a + b` כל צד ימין מחושב לפני ההשמה."
],
"answer": "1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89,"
},
{
"id": "lists_w4",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 2,
"code": "x = 10\nwhile True :\n    print(x)\n    x -= 1\n    if x == 7:\n        break\nprint(\"x mod 7:\",x % 7)",
"answer": "10\n9\n8\nx mod 7: 0"
},
{
"id": "lists_w5",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס? (מדפיסים רק אי־זוגיים)",
"level": 3,
"code": "x = 9\nwhile x :\n    x -= 1\n    if not x % 2 :\n        continue\n    print(x)",
"hints": [
"`not x % 2` הוא `True` כש־`x` זוגי.",
"הסיבוב האחרון הוא כש־`x` הופך ל־`0`."
],
"answer": "7\n5\n3\n1"
},
{
"id": "lists_w6",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס כשהקלט הוא `91`?",
"level": 3,
"stdin": [
"91"
],
"code": "from math import ceil\nn = int(input(\"Enter a positive integer : \"))\ni = 2\nsqr = ceil(n ** 0.5)\nwhile i <= sqr:\n    if n % i == 0:\n        print(n, \"is not prime\")\n        break\n    i += 1\nelse:\n    print(n, \"is prime\")",
"hints": [
"`91 = 7 * 13`.",
"אחרי `break` לא מגיעים ל־`else`."
],
"answer": "Enter a positive integer : 91\n91 is not prime"
},
{
"id": "lists_w7",
"type": "predict",
"src": "מצגת CS23-loops-2.4 (על בסיס)",
"text": "אותה תכנית. מה יודפס כשהקלט הוא `97`?",
"level": 3,
"stdin": [
"97"
],
"code": "from math import ceil\nn = int(input(\"Enter a positive integer : \"))\ni = 2\nsqr = ceil(n ** 0.5)\nwhile i <= sqr:\n    if n % i == 0:\n        print(n, \"is not prime\")\n        break\n    i += 1\nelse:\n    print(n, \"is prime\")",
"answer": "Enter a positive integer : 97\n97 is prime"
},
{
"id": "lists_w8",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס כשהמשתמש מקליד `80`, `90`, `-1`?",
"level": 3,
"stdin": [
"80",
"90",
"-1"
],
"code": "sm = 0\ncount =0\nwhile True:\n    grade = eval(input(\"enter your grade\"))\n    if grade==-1:\n        break\n    sm+=grade\n    count+=1\navg = sm/count\nprint(avg)",
"hints": [
"הקלט שהמשתמש מקליד מופיע אחרי ההודעה."
],
"answer": "enter your grade80\nenter your grade90\nenter your grade-1\n85.0"
},
{
"id": "lists_w9",
"type": "predict",
"src": "מצגת CS23-loops-2.4 (על בסיס)",
"text": "מה יודפס כשהקלט הוא `48` ואז `18`? (אלגוריתם אוקלידס)",
"level": 3,
"stdin": [
"48",
"18"
],
"code": "a = int(input('Enter int a: '))\nb = int(input('Enter int b: '))\nans = 'The GCD of ' + str(a) + ' and ' + str(b)+ ' is'\nwhile b :\n    a, b = b, a % b\nprint(ans, a)",
"answer": "Enter int a: 48\nEnter int b: 18\nThe GCD of 48 and 18 is 6"
},
{
"id": "hw3_1",
"type": "code",
"level": 4,
"src": "תרגיל 3, שאלה 1",
"text": "שאלה 1\n\nכתבו פונקציה input_list אשר מקבלת מספרים רבים מהמשתמש עד אשר יכניס מחרוזת ריקה. \n\nהפונקציה מחזירה רשימה בה כל הקלטים שהכניס המשתמש (כמספרים) ובסוף הרשימה את סכומם. \n\nהקלט האחרון: המחרוזת הריקה, לא צריכה להיות איבר ברשימה.\n\nבמקרה שהקלט הראשון הוא מחרוזת ריקה, תחזיר הפונקציה רשימה עם איבר יחיד 0 .\n\nניתן להניח שהמשתמש אכן יקליד רק מספרים.\n\nיש לקרוא לפונקציה input ללא מחרוזת (כלומר אין להדפיס למסך prompt עם הודעה לבקשת קלט) \n\nהשתמשו בפונקציה float כדי לבצע המרה ממחרוזת למספר.\n\nאין להשתמש בפונקציה sum ,\n\nמומלץ להשתמש בפונקציה append .\n\nהערה:\n\nהפונקציה input מקבלת שורת קלט מהמשתמש וממירה אותה למחרוזת לה ניתן לתת שם באמצעות משתנה. \n\nלדוגמה:\n\nstring_from_user = input()\n\nprint(string_from_user)\n\nהגדרות:\n\n\"רשימה ריקה\" – רשימה שאינה מכילה איברים. היא עדיין נחשבת רשימה וגודלה הוא 0\n\n\"מחרוזת ריקה\" – מחרוזת שאינה מכילה תווים, כלומר \"\" (מירכאות פותחות וסוגרות) או '' (גרש פתיחה וסגירה).\n\nזוהי עדיין מחרוזת, ואורכה 0. מחרוזת המכילה לפחות רווח אחד אינה ריקה.",
"starter": "def input_list():",
"tests": [
{
"call": "result = input_list()\nprint(result)",
"stdout": "311\n0\n-4\n2\n\n[311.0, 0.0, -4.0, 2.0, 309.0]",
"stdin": [
"311",
"0",
"-4",
"2",
"",
""
]
},
{
"call": "result = input_list()\nprint(result)",
"stdout": "1\n2\n3\n-99\n\n[1.0, 2.0, 3.0, -99.0, -93.0]",
"stdin": [
"1",
"2",
"3",
"-99",
"",
""
]
},
{
"call": "result = input_list()\nprint(result)",
"stdout": "\n[0.0]",
"stdin": [
"",
""
]
}
],
"solution": "def input_list():\n    nums = []\n    total = 0.0\n    s = input()\n    while s != \"\":\n        num = float(s)\n        nums.append(num)\n        total = total + num\n        s = input()\n    nums.append(total)\n    return nums\n",
"constraints": [
"\"יש לקרוא לפונקציה input ללא מחרוזת\" (בלי prompt)",
"\"השתמשו בפונקציה float\"",
"\"אין להשתמש בפונקציה sum\"",
"מומלץ append",
"המחרוזת הריקה לא נכנסת לרשימה; קלט ראשון ריק => רשימה עם איבר יחיד 0"
],
"forbidden": [
"sum"
],
"hints": [
"קוראים קלט ראשון לפני הלולאה, ובסוף כל סיבוב קוראים את הבא.",
"התנאי: `while s != \"\"`.",
"הסכום נצבר במשתנה נפרד, ובסוף מוסיפים אותו עם `append`."
]
}
]
},
{
"title": "צבירה וספירה",
"goal": "לצבור סכום או מונה בתוך לולאה, ולבנות רשימה חדשה מתוך רשימות קיימות.",
"explain": "תבנית הצבירה: מאתחלים לפני הלולאה (`sm = 0`, `count = 0`, `L3 = []`), מעדכנים בכל סיבוב, ומשתמשים בתוצאה אחרי הלולאה. כשמשווים כל זוג פעם אחת, הלולאה הפנימית מתחילה מ־`i+1`.",
"exercises": [
{
"id": "lists_s1",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 1,
"code": "grades = [80, 90, 65, 40, 87]\nsm = 0\nfor grd in grades:\n    sm+=grd\navg = sm/len(grades)\nprint(avg)",
"answer": "72.4"
},
{
"id": "lists_s2",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס? (מספר הזוגות שסכומם 10)",
"level": 3,
"code": "L=[7,0,8,2,7,5,10,4]\ncount = 0\nfor i in range(len(L)):\n    for j in range(i+1, len(L)):\n        if L[i]+L[j]==10:\n            count+=1\nprint(\"number of couples \" , count)",
"hints": [
"`j` מתחיל מ־`i+1`, ולכן כל זוג נספר פעם אחת."
],
"answer": "number of couples  2"
},
{
"id": "lists_s3",
"type": "value",
"src": "מצגת CS23-functions-2.5",
"text": "מה הערך?",
"level": 2,
"code": "def gatherDivisors(num):\n    divisors = []\n    for d in range(1, num//2+1):\n        if (num % d == 0):\n            divisors.append(d)\n    return divisors\n\ngatherDivisors(299)",
"setup": "def gatherDivisors(num):\n    divisors = []\n    for d in range(1, num//2+1):\n        if (num % d == 0):\n            divisors.append(d)\n    return divisors",
"answer": "[1, 13, 23]"
},
{
"id": "lists_s4",
"type": "code",
"src": "תרגול נוסף שאינו להגשה 7, תרגיל 1",
"text": "כתבו פונקציה המקבלת שני פרמטרים, כל פרמטר הוא רשימת מספרים בלבד. הניחו ששתי הרשימות באותו האורך. הפונקציה מחזירה רשימה אחת בה התא ה־`i` מכיל את סכום שני המספרים בתאים ה־`i`־ים משתי הרשימות. לדוגמה, עבור `L1=[5,10,15]` ו־`L2=[3,8,2]` הפונקציה תחזיר `[8,18,17]`.",
"level": 3,
"starter": "def sum_lists(L1, L2):\n    ",
"solution": "def sum_lists(L1,L2):\n    L3 = []\n    for i in range(len(L1)):\n        L3.append(L1[i] + L2[i])\n    return L3",
"tests": [
{
"call": "sum_lists([5,10,15], [3,8,2])",
"expected": "[8,18,17]"
}
],
"hints": [
"צריך את אותו מקום בשתי הרשימות, ולכן `range(len(L1))`."
],
"explain": "זה הפתרון של `sum_lists` מסיכום הלולאות."
},
{
"id": "hw3_2",
"type": "code",
"level": 4,
"src": "תרגיל 3, שאלה 2",
"text": "שאלה 2 \nחישוב מכפלה פנימית\n[תמונה: a = [a1, a2, ..., an] , b = [b1, b2, ..., bn] ;  a·b = Σ_{i=1..n} ai·bi = a1b1 + a2b2 + ... + anbn]\n\nכתבו פונקציה המקבלת שתי רשימות של מספרים, ומחזירה את המכפלה הפנימית שלהן.\nחתימת הפונקציה:\n:def inner_product(v1, v2)\nפלט הפונקציה: מספר.\n\nניתן להניח שהקלט הוא אכן שתי רשימות , אשר מכילות מספרים מסוג float או int בלבד.\nאם הרשימות אינן באותו האורך, הפונקציה צריכה להחזיר את הערך None .\n\nאם הרשימות ריקות, הפונקציה צריכה להחזיר את הערך 0 .",
"starter": "def inner_product(v1, v2):",
"tests": [
{
"call": "v1 = [1, 2, 3]\nv2 = [4, -5, 6]\nresult = inner_product(v1, v2)\nprint(result)",
"stdout": "12"
},
{
"call": "v1 = [1.1, -2.2, 3.45]\nv2 = [14.14, -15.78, -6.56]\nresult = inner_product(v1, v2)\nprint(result)",
"stdout": "27.638"
},
{
"call": "v1 = [1, 2, 3]\nv2 = [4, 9]\nresult = inner_product(v1, v2)\nprint(result)",
"stdout": "None"
},
{
"call": "v1 = []\nv2 = []\nresult = inner_product(v1, v2)\nprint(result)",
"stdout": "0"
}
],
"solution": "def inner_product(v1, v2):\n    if len(v1) != len(v2):\n        return None\n    total = 0\n    for i in range(len(v1)):\n        total = total + v1[i] * v2[i]\n    return total\n",
"constraints": [
"אורכים שונים => None",
"רשימות ריקות => 0"
],
"hints": [
"קודם בודקים אורכים שונים ומחזירים `None`.",
"צוברים `v1[i] * v2[i]` לכל `i`. רשימות ריקות יתנו `0` לבד."
]
},
{
"id": "hw3_3",
"type": "code",
"level": 4,
"src": "תרגיל 3, שאלה 3",
"text": "שאלה 3) בדיקת מונוטוניות של סדרה סופית.\n\nהגדרה: \n\n[תמונה: בהינתן סדרת מספרים (a_n)_{n=0}^{N} בעלת N+1 איברים (a0, a1, a2, ..., a_{N-1}, a_N):\n0. נאמר שהסדרה מונוטונית עולה אם לכל 1 ≤ n ≤ N מתקיים: a_{n-1} ≤ a_n.\n1. נאמר שהסדרה מונוטונית עולה ממש אם לכל 1 ≤ n ≤ N מתקיים: a_{n-1} < a_n.\n2. נאמר שהסדרה מונוטונית יורדת אם לכל 1 ≤ n ≤ N מתקיים: a_{n-1} ≥ a_n.\n3. נאמר שהסדרה מונוטונית יורדת ממש אם לכל 1 ≤ n ≤ N מתקיים: a_{n-1} > a_n.]\n\nכתבו פונקציה monotonic_series(seq) אשר מקבלת רשימה של מספרים seq \n\nומחזירה רשימה של ארבעה ערכים בוליאנים :\n\nהמקום ה 0 ברשימה המוחזרת ע\"י הפונקציה מתייחס להגדרה 0 (מונוטונית עולה), מקום 1 להגדרה 1, וכך הלאה.\n\nאם הסדרה עונה להגדרה, במיקום המתאים ברשימה יוחזר הערך True , אחרת False .\n\nדוגמאות לקלט ופלט:\n\nsequence_monotonicity ([1,2,3,4,5,6]) → [True, True, False, False]\n\nsequence_monotonicity ( [1,2,2,7]) → [True, False, False, False]\n\nsequence_monotonicity ( [8.5, 4, 3.141, 0.211]) → [False, False, True, True]\n\nsequence_monotonicity ( [1, 0, -2, 1]) → [False, False, False, False]\n\nהערות:\n\n• ניתן להניח שהקלט לפונקציה הוא אכן רשימה, וברשימה אין איברים שאינם מסוג float או int .\n\n• בהינתן רשימה ריקה או רשימה בעלת איבר יחיד, הפונקציה תחזיר [True, True, True, True] .",
"starter": "def monotonic_series(seq):",
"tests": [
{
"call": "print( monotonic_series([1,2,3,4,5,6]) )",
"stdout": "[True, True, False, False]"
},
{
"call": "print( monotonic_series([1,2,2,5]) )",
"stdout": "[True, False, False, False]"
},
{
"call": "print( monotonic_series([8.2, 7.13, 2.45 , -5.6]) )",
"stdout": "[False, False, True, True]"
},
{
"call": "print( monotonic_series([9,4,4,1]) )",
"stdout": "[False, False, True, False]"
},
{
"call": "print( monotonic_series([1,4,2,1]) )",
"stdout": "[False, False, False, False]"
},
{
"call": "print( monotonic_series([4]) )",
"stdout": "[True, True, True, True]"
},
{
"call": "print( monotonic_series([1,2,2,7]) )",
"stdout": "[True, False, False, False]"
},
{
"call": "print( monotonic_series([8.5, 4, 3.141, 0.211]) )",
"stdout": "[False, False, True, True]"
},
{
"call": "print( monotonic_series([1, 0, -2, 1]) )",
"stdout": "[False, False, False, False]"
},
{
"call": "print( monotonic_series([]) )",
"stdout": "[True, True, True, True]"
}
],
"solution": "def monotonic_series(seq):\n    result = [True, True, True, True]\n    for i in range(1, len(seq)):\n        if seq[i-1] > seq[i]:\n            result[0] = False\n        if seq[i-1] >= seq[i]:\n            result[1] = False\n        if seq[i-1] < seq[i]:\n            result[2] = False\n        if seq[i-1] <= seq[i]:\n            result[3] = False\n    return result\n",
"constraints": [
"מחזירה רשימה של 4 בוליאנים לפי הגדרות 0-3",
"רשימה ריקה או בעלת איבר יחיד => [True, True, True, True]"
],
"hints": [
"מתחילים מ־`[True, True, True, True]` ומשנים ל־`False` כשזוג סמוך שובר הגדרה.",
"עוברים על `i` מ־`1` עד הסוף ומשווים את `seq[i-1]` ל־`seq[i]`."
]
},
{
"id": "hw3_6",
"type": "code",
"level": 4,
"src": "תרגיל 3, שאלה 6",
"text": "כתבו תכנית הקולטת רשימה L (מגודל כלשהו עם ערכים כלשהם) ומספר שלם n. \n\nהתכנית תבצע הזזה מעגלית של הרשימה n צעדים שמאלה אם n חיובי, ו-n צעדים ימינה אם הוא שלילי. הרשימה תיוותר ללא שינוי אם n הוא 0.\n\nלאחר מכן תדפיס את הרשימה L לאחר השינוי.\n\nלמשל: \n\nעבור הרשימה: L=[1,2,3,4,5,6], n=2\n\nהרשימה L לאחר ההזזה תראה כך: L=[3,4,5,6,1,2]\n\nעבור הרשימה: L=[1,2,3,4,5,6], n=-1\n\nהרשימה L לאחר ההזזה תראה כך:  L=[6,1,2,3,4,5]\n\nכדאי להעביר את המודל לאנגלית על מנת לראות את הדוגמאות בסדר הנכון.",
"starter": "L = eval(input(\"Enter List:\"))\nn = int(input(\"Rotate by:\"))\n\n\n#write your instructions here #\n\n\nprint( L )\n\n",
"tests": [
{
"stdin": [
"[1,2,3,4,5,6]",
"2"
],
"stdout": "Enter List:[1,2,3,4,5,6]\nRotate by:2\n[3, 4, 5, 6, 1, 2]"
},
{
"stdin": [
"[1,2,3,4,5,6]",
"-1"
],
"stdout": "Enter List:[1,2,3,4,5,6]\nRotate by:-1\n[6, 1, 2, 3, 4, 5]"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"3"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:3\n['D', 'E', 'F', 'G', 'H', 'I', 'A', 'B', 'C']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"-4"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:-4\n['F', 'G', 'H', 'I', 'A', 'B', 'C', 'D', 'E']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"8"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:8\n['I', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"9"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:9\n['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"10"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:10\n['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'A']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"-8"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:-8\n['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'A']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"-9"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:-9\n['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"-13"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:-13\n['F', 'G', 'H', 'I', 'A', 'B', 'C', 'D', 'E']"
},
{
"stdin": [
"[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]",
"0"
],
"stdout": "Enter List:[\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\",\"H\",\"I\"]\nRotate by:0\n['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']"
}
],
"solution": "L = eval(input(\"Enter List:\"))\nn = int(input(\"Rotate by:\"))\n\nif len(L) > 0:\n    k = n % len(L)\n    L = L[k:] + L[:k]\n\nprint( L )\n",
"constraints": [
"n חיובי => שמאלה, n שלילי => ימינה, 0 => ללא שינוי",
"שורות הקלט (eval/int) ושורת print(L) נתונות"
],
"hints": [
"הזזה שמאלה ב־`k`: `L[k:] + L[:k]`.",
"`n % len(L)` מטפל גם ב־`n` שלילי וגם ב־`n` גדול מהאורך. שימו לב לרשימה ריקה."
]
}
]
},
{
"title": "לולאות מקוננות ורשימות דו־ממדיות",
"goal": "להדפיס צורות עם לולאות מקוננות ולעבור על מטריצה.",
"explain": "בלולאה מקוננת, הלולאה הפנימית רצה מההתחלה עד הסוף בכל סיבוב של החיצונית. במטריצה `m` הלולאה החיצונית עוברת על השורות (`for row in m`) והפנימית על האיברים בשורה.",
"exercises": [
{
"id": "lists_n1",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 1,
"code": "for i in range(3):\n    for j in range(4):\n        print(i, j)",
"answer": "0 0\n0 1\n0 2\n0 3\n1 0\n1 1\n1 2\n1 3\n2 0\n2 1\n2 2\n2 3"
},
{
"id": "lists_n2",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 1,
"code": "for i in range(3):\n    for j in range(5):\n        print(\"*\", end=\"\")\n    print()",
"answer": "*****\n*****\n*****"
},
{
"id": "lists_n3",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס?",
"level": 2,
"code": "m = [[1,2,3] ,\n     [4,5,6] ,\n     [7,8,9]]\nsm=0\nfor row in m:\n    for val in row:\n        sm+=val\nprint(sm)",
"answer": "45"
},
{
"id": "lists_n4",
"type": "predict",
"src": "מצגת CS23-refactoring-nested-for-3.1",
"text": "מה יודפס?",
"level": 2,
"code": "lst_of_words = ['humus', 'pita', 'salad', 'yogurt']\nlst_of_letters = [ ]\nfor word in lst_of_words:\n    for let in word:\n        lst_of_letters.append(let)\nprint(lst_of_letters)",
"answer": "['h', 'u', 'm', 'u', 's', 'p', 'i', 't', 'a', 's', 'a', 'l', 'a', 'd', 'y', 'o', 'g', 'u', 'r', 't']"
},
{
"id": "lists_n5",
"type": "predict",
"src": "מצגת CS23-refactoring-nested-for-3.1",
"text": "מה יודפס?",
"level": 2,
"code": "for i in range(1, 6):\n    for j in range(1, i + 1):\n        print (j, end = '')\n    print()",
"answer": "1\n12\n123\n1234\n12345"
},
{
"id": "lists_n6",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס? (הגרסה `version 1`)",
"level": 3,
"code": "lst = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nf = 1\nfor i in range(0, 3):\n    f *= 10\n    for j in range(0, 3):\n        lst[i][j] *= f\nprint(lst)",
"answer": "[[10, 20, 30], [400, 500, 600], [7000, 8000, 9000]]"
},
{
"id": "lists_n7",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 2",
"text": "כתבו תכנית המקבלת מספר שורות ומדפיסה פירמידה של כוכביות כמספר שהתקבל. למשל, אם התקבל כקלט `4` התוכנית תדפיס:\n```\n*\n**\n***\n****\n```\n(קראו את הקלט עם `input()` בלי הודעה.)",
"level": 2,
"starter": "n = int(input())\n",
"solution": "n = int(input())\nfor i in range(1, n + 1):\n    print(i * '*')",
"tests": [
{
"stdin": [
"4"
],
"stdout": "4\n*\n**\n***\n****"
}
],
"hints": [
"`i * '*'` היא מחרוזת של `i` כוכביות."
]
},
{
"id": "lists_n8",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 3",
"text": "כתבו תכנית המקבלת מספר שורות ומספר עמודות, ומדפיסה מלבן של כוכביות במימדים שהתקבלו. אם למשל התקבל כקלט `3` ו־`6` התכנית תדפיס:\n```\n******\n******\n******\n```\n(קראו את שני המספרים עם `input()` בלי הודעה, כל אחד בשורה.)",
"level": 2,
"starter": "rows = int(input())\ncols = int(input())\n",
"solution": "rows = int(input())\ncols = int(input())\nfor i in range(rows):\n    for j in range(cols):\n        print('*', end='')\n    print()",
"tests": [
{
"stdin": [
"3",
"6"
],
"stdout": "3\n6\n******\n******\n******"
}
],
"hints": [
"לולאה חיצונית לשורות, פנימית לעמודות, ו־`print()` בסוף כל שורה."
]
},
{
"id": "lists_n9",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 4",
"text": "כתבו תכנית המדפיסה על המסך משולש בו בכל שורה `i`, כתוב המספר `i`, ‏`i` פעמים. לדוגמה, עבור משולש בעל 7 שורות יראה הפלט כך:\n```\n1\n22\n333\n4444\n55555\n666666\n7777777\n```",
"level": 2,
"starter": "n = 7\n",
"solution": "n = 7\nfor i in range(1, n + 1):\n    for j in range(i):\n        print(i, end='')\n    print()",
"tests": [
{
"stdout": "1\n22\n333\n4444\n55555\n666666\n7777777"
}
]
},
{
"id": "lists_n10",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 5",
"text": "כתבו המשך לתכנית הקודמת (עוד זוג לולאות) שתייצר את הפלט הבא:\n```\n1\n22\n333\n4444\n55555\n666666\n55555\n4444\n333\n22\n1\n```",
"level": 3,
"starter": "",
"solution": "for i in range(1, 7):\n    for j in range(i):\n        print(i, end='')\n    print()\nfor i in range(5, 0, -1):\n    for j in range(i):\n        print(i, end='')\n    print()",
"tests": [
{
"stdout": "1\n22\n333\n4444\n55555\n666666\n55555\n4444\n333\n22\n1"
}
],
"hints": [
"בזוג הלולאות השני `range` עם צעד `-1`."
]
},
{
"id": "lists_n11",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 1",
"text": "כתבו תכנית המקבלת רשימה של רשימות (כל רשימה מקוננת היא רשימה של מספרים בלבד). התכנית תבנה רשימה של רשומות (`tuple`). עבור כל רשימה מקוננת מתאים `tuple` ברשימה החדשה, ובו הפריט הראשון הוא הערך המינימלי ברשימה המקוננת, הפריט השני הוא הערך המקסימלי, והפריט השלישי הוא סכום הרשימה המקוננת. התכנית תדפיס את הרשימה החדשה. למשל עבור `L` שבקוד ההתחלתי תודפס הרשימה:\n`[(-6, 45, 69), (6, 99, 150), (-56, 122, 430)]`",
"level": 3,
"starter": "L = [[23,45,-6,7],[45,6,99],[122,100,-56,78,99,34,53]]\n",
"solution": "L = [[23,45,-6,7],[45,6,99],[122,100,-56,78,99,34,53]]\nres = []\nfor inner in L:\n    res.append((min(inner), max(inner), sum(inner)))\nprint(res)",
"tests": [
{
"stdout": "[(-6, 45, 69), (6, 99, 150), (-56, 122, 430)]"
}
],
"hints": [
"לכל רשימה פנימית: `min`, `max`, `sum`."
]
},
{
"id": "lists_n12",
"type": "code",
"src": "תרגילים נוספים שאינם להגשה 6, תרגיל 6",
"text": "כתבו תכנית אשר מקבלת רשימה המכילה מספרים ורשימות, והרשימות המקוננות מכילות מספרים. התכנית תיצור רשימה חדשה המכילה רק מספרים, כולל המספרים המופיעים ברשימות המקוננות, ותדפיס אותה. למשל עבור `L` שבקוד ההתחלתי תודפס הרשימה `[23, 45, -6, 45, 6, 99, 122, 100, -56, 78, 99, 34, 53]`.",
"level": 3,
"starter": "L = [23,45,-6,[45,6,99], 122,[100,-56],78,99,[34,53]]\n",
"solution": "L = [23,45,-6,[45,6,99], 122,[100,-56],78,99,[34,53]]\nres = []\nfor x in L:\n    if isinstance(x, list):\n        res.extend(x)\n    else:\n        res.append(x)\nprint(res)",
"tests": [
{
"stdout": "[23, 45, -6, 45, 6, 99, 122, 100, -56, 78, 99, 34, 53]"
}
],
"hints": [
"`isinstance(x, list)` בודק אם האיבר הוא רשימה.",
"רשימה מוסיפים עם `extend`, ומספר עם `append`."
]
},
{
"id": "hw3_4",
"type": "code",
"level": 4,
"src": "תרגיל 3, שאלה 4",
"text": "שאלה 4 - בדיקת אורתוגונליות\nהגדרה : שני וקטורים אורתוגונליים זה לזה, אם המכפלה הפנימית ביניהם היא 0.\n\nבאופן כללי, אפשר לחשוב על זה כ-\"וקטורים הניצבים זה לזה\".\n\nכתבו פונקציה ( vectors )num_of_orthogonal המקבלת רשימה של וקטורים (כלומר רשימה של רשימות) \n\nומחזירה את מספר הזוגות של הרשימות הניצבות זו לזו.\n\nפלט הפונקציה: \n\nמספר הזוגות של הרשימות הניצבות זו לזו ברשימה. \n\nדוגמה לקלטים ופלטים:\n\nnum_of_orthogonal([[1,0,0], [0,1,0], [0,0,1]])→3\n\nnum_of_orthogonal([[0,0,0], [0,1,0], [0,0,1]])→3\n\nnum_of_orthogonal([[0, 0], [1, 2], [10, 5]])→2\n\nnum_of_orthogonal([[1,1,1,1], [2,1,3,3], [0, 0, 100, 33], [8, 8, 8, 1.5], [9,9,9,9]])→0\n\nניתן להניח כי הקלט הוא אכן רשימה.\n\nניתן להניח שהרשימות באותו האורך, ושאינן מכילות ערכים שאינם מספרים ( int  או  float).\n\nשימו לב לכפילויות: כל זוג סופרים פעם אחת ולא יותר.\n\nהמנעו מכפילויות קוד ושמרו על קוד נאה.",
"starter": "def num_of_orthogonal(vectors):\n\n \n\n",
"tests": [
{
"call": "print(num_of_orthogonal([[1,0,0], [0,1,0], [0,0,1]]))",
"stdout": "3"
},
{
"call": "print(num_of_orthogonal([[0,0,0], [0,1,0], [0,0,1]]))",
"stdout": "3"
},
{
"call": "print(num_of_orthogonal([[0, 0], [1, 2], [10, 5]]))",
"stdout": "2"
},
{
"call": "print(num_of_orthogonal([[1,1,1,1], [2,1,3,3], [0, 0, 100, 33], [8, 8, 8, 1.5], [9,9,9,9]]))",
"stdout": "0"
}
],
"solution": "def inner_product(v1, v2):\n    total = 0\n    for i in range(len(v1)):\n        total = total + v1[i] * v2[i]\n    return total\n\n\ndef num_of_orthogonal(vectors):\n    count = 0\n    for i in range(len(vectors)):\n        for j in range(i + 1, len(vectors)):\n            if inner_product(vectors[i], vectors[j]) == 0:\n                count = count + 1\n    return count\n",
"constraints": [
"כל זוג נספר פעם אחת בלבד",
"\"המנעו מכפילויות קוד ושמרו על קוד נאה\""
],
"hints": [
"כתבו קודם פונקציית עזר למכפלה פנימית.",
"כדי שכל זוג ייספר פעם אחת: `for j in range(i + 1, len(vectors))`."
]
},
{
"id": "hw3_5",
"type": "code",
"level": 5,
"src": "תרגיל 3, שאלה 5",
"text": "שאלה 5 - לולאות מקוננות\n\n \nקונבולוציה על מטריצה דו מימדית.\n\nקונבולוציה היא פעולה מתמטית המוגדרת באופנים והקשרים רבים. בשאלה זו נממש אופרטור קונבולוציה המשמש לראייה ממוחשבת ונפוץ בעיבוד תמונה קלאסי, בינה מלאכותית, ועוד.\n\nהגדרות: \n\nמטריצה: רשימה של רשימות )ויזואלית, ניתן לחשוב עליהן כמלבן של מספרים.( \n\n• האיבר ה i,j\n\nבמטריצה: המספר שממוקם בשורה ה i ובעמודה ה j )כאשר 0,0 הוא האיבר השמאלי העליון.(\n\n אופרטור קונבולוציה: פונקציה כאשר מפעילים אותה על מטריצה נתונה, התוצאה היא בעצמה מטריצה כאשר כל  איבר בה הוא סכום של 9 איברים בתוך ריבוע של ,3x3 ש״רץ״ על מטריצת הקלט , משמאל לימין מלמעלה עד מטה.\n\nכלומר, אם ניקח ריבוע בגודל 3 על 3 ,נמקם אותו בחפיפה מקצה השמאלי עליון של המטריצה המקורית ונסכום את האיברים של המטריצה המקורית שנכנסו בתוכו: נקבל את האיבר ה - 0,0 במטריצת התוצאה.\n\nאם נסיט את הריבוע מקום אחד ימינה )ונסכום את האיברים החדשים הנכנסים בו( נקבל את האיבר ה - 0,1 במטריצת התוצאה וכך הלאה.\n\nברגע שלא ניתן להזיז את הריבוע עוד ימינה על מטריצת הקלט המקורית, נחזיר אותו שוב לעמודה ה-0 ונוריד אותו שורה אחת למטה, ונחזור על התהליך.\n\nדוגמה לחישוב תוצאת קונבולוציה:\n\n[תמונה: המחשה שלב אחר שלב של חלון 3x3 שרץ על המטריצה [[1,1,1,1,0],[1,1,0,0,0],[0,0,1,0,1],[0.5,0,0,1,0]] ומייצר את התוצאה [[6,5,4],[3.5,3,3]]]\n\nכתבו פונקציה convolve(mat)  המקבלת מטריצה )רשימה של רשימות( ומחזירה את מטריצת התוצאה של אופרטור הקונבולוציה עליה )רשימה של רשימות.(  \n\nדוגמאות לקלטים ופלטים:\n\nconvolve([[1, 1, 1, 1, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, 1], [0.5, 0, 0, 1, 0]])→[[6, 5, 4], [3.5, 3, 3]]\n\n \n\nconvolve ([[1, 1, 1, 1], [1, 0, 1, 0], [0, 0, 1, 0], [0.5, 0, 0, 1], [2, 0, 0, 0]])→[[6.0, 5.0], [3.5, 3.0], [3.5, 2.0]]\n\n \n\nconvolve ([[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]])→[[9, 9], [9, 9]]\n\n \n\nconvolve ([[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 0]])→[[9], [8]]\n\nהערות למימוש:\n\nניתן להניח כי הקלט הוא אכן רשימה של רשימות.\n\nאם הקלט הוא רשימה ריקה, הפונקציה תחזיר .רשימה ריקה\n\nאחרת, ניתן להניח כי כל אחת מהרשימות שבקלט היא רשימת מספרים מסוג int או ,float שהרשימות באותו האורך, ישנם לפחות 3 רשימות, ובכל רשימה יש לפחות 3 איברים )כלומר יתקבל לכל הפחות ריבוע בגודל 3 על 3).",
"starter": "def convolve(m):\n # Kernel def\n kernel = [\n [1, 1, 1],\n [1, 1, 1],\n [1, 1, 1]\n ]\n # Enter your code\n \n\n",
"tests": [
{
"call": "m=[[1, 1, 1, 1, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, 1], [0.5, 0, 0, 1, 0]]\nprint( convolve(m))",
"stdout": "[[6, 5, 4], [3.5, 3, 3]]"
},
{
"call": "m=[[1, 1, 1, 1], [1, 0, 1, 0], [0, 0, 1, 0], [0.5, 0, 0, 1], [2, 0, 0, 0]]\nprint( convolve(m))",
"stdout": "[[6, 5], [3.5, 3], [3.5, 2]]"
},
{
"call": "m=[[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]\nprint( convolve(m))",
"stdout": "[[9, 9], [9, 9]]"
},
{
"call": "m=[[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 0]]\nprint( convolve(m))",
"stdout": "[[9], [8]]"
},
{
"call": "m=[]\nprint( convolve(m))",
"stdout": "[]"
}
],
"solution": "def convolve(m):\n    if len(m) == 0:\n        return []\n    result = []\n    for i in range(len(m) - 2):\n        new_row = []\n        for j in range(len(m[0]) - 2):\n            total = 0\n            for di in range(3):\n                for dj in range(3):\n                    total = total + m[i + di][j + dj]\n            new_row.append(total)\n        result.append(new_row)\n    return result\n",
"constraints": [
"קלט רשימה ריקה => רשימה ריקה",
"אחרת לפחות 3x3, כל השורות באותו אורך"
],
"hints": [
"מספר השורות בתוצאה הוא `len(m) - 2`, ומספר העמודות `len(m[0]) - 2`.",
"לכל מקום `(i, j)` סוכמים את `m[i+di][j+dj]` עבור `di` ו־`dj` בין `0` ל־`2`.",
"אל תשכחו: קלט `[]` מחזיר `[]`."
]
}
]
},
{
"title": "פרויקט: צוללות (תרגיל 4)",
"goal": "לבנות משחק שלם על לוח דו־ממדי: אתחול, הדפסה, הצבה אקראית, תורות ולולאת משחק.",
"explain": "כל שאלה היא פונקציה אחת, והשאלות הבאות משתמשות בפונקציות הקודמות. הלוח הוא רשימה של 5 רשימות, ו־`board[x][y]` הוא תא. הביטוי `random.randint(0, 4)` מגריל שורה ואז עמודה.",
"exercises": [
{
"id": "hw4_1",
"type": "code",
"level": 3,
"src": "תרגיל 4, שאלה 1",
"text": "כתבו גרסה פשוטה של המשחק הקלאסי \"צוללות\" בפייתון, בו שחקן משחק מול המחשב. לוח המשחק בגודל 5x5 ובו נמצאות שתי צוללות שהוצבו באופן אקראי: אחת של המחשב והשנייה של השחקן. מטרת המשחק היא לפגוע בצוללת\nשל היריב על ידי ניחוש נכון של הקואורדינטות שלה.\nשאלה 1 - \nכתבו את הפונקציה ()initialize_board , \nהפונקציה תיצור לוח משחק בגודל 5x5 , כאשר כל תא מאותחל ל- 'O'  (האות O) שמייצגת מקום ריק.\nהלוח צריך להיות מיוצג כרשימה דו-ממדית. וודאו שהלוח מוחזר כראוי לשימוש בשאר חלקי המשחק.\nהפונקציה תחזיר את הרשימה הדו-ממדית שיצרה.",
"starter": "def initialize_board():",
"tests": [
{
"call": "print(initialize_board())",
"stdout": "[['O', 'O', 'O', 'O', 'O'], ['O', 'O', 'O', 'O', 'O'], ['O', 'O', 'O', 'O', 'O'], ['O', 'O', 'O', 'O', 'O'], ['O', 'O', 'O', 'O', 'O']]"
},
{
"call": "b = initialize_board()\nb[0][0] = 'S'\nprint(b[1][0])",
"stdout": "O"
}
],
"solution": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n",
"constraints": [
"לוח 5x5, כל תא 'O' (האות O)",
"רשימה דו-ממדית; הפונקציה מחזירה אותה"
],
"hints": [
"בונים כל שורה עם לולאה ו־`append`, ואז מוסיפים את השורה ללוח."
],
"explain": "כל שורה היא רשימה חדשה. אם תבנו `[['O']*5]*5` כל השורות יהיו אותה רשימה."
},
{
"id": "hw4_2",
"type": "code",
"level": 3,
"src": "תרגיל 4, שאלה 2",
"text": "שאלה 2 \n\nכתבו את הפונקציה (board)print_board , הפונקציה מקבלת את לוח המשחק ומדפיסה אותו בצורה קריאה\n(עם רווח יחיד בין כל שני תוים בשורה).\nדוגמה לפלט המצופה במהלך המשחק ובין ההוראות:\n[תמונה: דוגמת פלט – לוח 5x5 של O עם S בשורה 1 עמודה 2:\nO O O O O\nO O S O O\nO O O O O\nO O O O O\nO O O O O]",
"starter": "def print_board(board):",
"tests": [
{
"call": "b = []\nprint_board(b)",
"stdout": ""
},
{
"call": "b = [['O', 'O', 'O', '-', '-'], ['O', '-', '-', 'O', '-'], ['O', 'O', 'O', 'O', 'O'], ['O', 'O', 'O', 'S', 'O'], ['-', '-', 'O', '-', 'O']]\nprint_board(b)",
"stdout": "O O O - -\nO - - O -\nO O O O O\nO O O S O\n- - O - O"
}
],
"solution": "def print_board(board):\n    for row in board:\n        print(\" \".join(row))\n",
"constraints": [
"רווח יחיד בין כל שני תווים בשורה"
],
"hints": [
"`\" \".join(row)` מחבר את תווי השורה עם רווח."
]
},
{
"id": "hw4_3",
"type": "code",
"level": 4,
"src": "תרגיל 4, שאלה 3",
"text": "שאלה 3  \n\nכתבו פונקציה בשם place_ship(board) ,  \n\nהפונקציה צריכה להציב את הצוללת כנקודה אחת מסומנת כ- ''S- על הלוח,\n\nקורדינאטות הנקודה x, y על הלוח יחושבו באופן אקראי (השתמשו במודול random) . \n\nאין צורך לוודא שהצוללת מוצבת רק על מקום ריק ('O')  - ניתן להניח שהלוח ריק.\n\nהפונקציה תחזיר את הקורדינאטות  (x,y)  כ-tuple.",
"starter": "def place_ship(board):",
"tests": [
{
"call": "b = initialize_board()\nx,y = place_ship(b)\nprint(board_verification(b))",
"stdout": "True",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef board_verification(b):\n    # ASSUMPTION (helper hidden in Moodle): exactly one 'S' and all other cells 'O'\n    cells = [c for row in b for c in row]\n    return cells.count('S') == 1 and cells.count('O') == len(cells) - 1\n"
},
{
"call": "b = initialize_board()\nx,y = place_ship(b)\nif b[0][0]=='S':\n b[0][1] = 'S'\nelse:\n b[0][0] = 'S'\nprint(board_verification(b))",
"stdout": "False",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef board_verification(b):\n    # ASSUMPTION (helper hidden in Moodle): exactly one 'S' and all other cells 'O'\n    cells = [c for row in b for c in row]\n    return cells.count('S') == 1 and cells.count('O') == len(cells) - 1\n"
},
{
"call": "import random\nrandom.seed(5)\nb = initialize_board()\nprint(place_ship(b))\nprint(b[4][2])",
"stdout": "(4, 2)\nS",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef board_verification(b):\n    # ASSUMPTION (helper hidden in Moodle): exactly one 'S' and all other cells 'O'\n    cells = [c for row in b for c in row]\n    return cells.count('S') == 1 and cells.count('O') == len(cells) - 1\n"
}
],
"solution": "import random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n",
"constraints": [
"להשתמש במודול random",
"סימון 'S' בנקודה אחת",
"מחזירה (x, y) כ-tuple",
"ניתן להניח שהלוח ריק"
],
"hints": [
"`import random` ואז `random.randint(0, len(board) - 1)` לשורה ולעמודה.",
"מחזירים `(x, y)`."
]
},
{
"id": "hw4_4",
"type": "code",
"level": 4,
"src": "תרגיל 4, שאלה 4",
"text": "שאלה 4  \n\nכתבו את הפונקציה) player_turn(comp_board \n\nשמקבלת כפרמטר את הלוח של המחשב.\n\nהפונקציה צריכה לבקש מהשחקן להזין את הניחוש שלו לגבי מיקום צוללת המחשב. \n\nההוראה :\n\n\"Enter your shot (row col): \"\n\nהניחוש צריך להכיל שני מספרים שלמים המייצגים את השורה והטור על הלוח. \n\nודאו שהקלט תקין ונמצא בתוך גבולות הלוח. עדכנו את הלוח עם 'X'   (אות גדולה)  אם הניחוש נכון, או '-' אם לא.\n\nהפונקציה תחזיר ערך בוליאני המציין אם המהלך היה פגיעה או החטאה.",
"starter": "def player_turn(comp_board):",
"tests": [
{
"call": "import random\nrandom.seed(5)\nb = initialize_board()\nx,y = place_ship(b)\nprint(player_turn(b))\nprint_board(b)",
"stdout": "Enter your shot (row col): 1 4\nFalse\nO O O O O\nO O O O -\nO O O O O\nO O O O O\nO O S O O",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n\nimport random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n",
"stdin": [
"1 4"
]
},
{
"call": "import random\nrandom.seed(1)\nb = initialize_board()\nx,y = place_ship(b)\nprint(player_turn(b))\nprint_board(b)",
"stdout": "Enter your shot (row col): 2 0\nFalse\nO O O O O\nO O O O S\n- O O O O\nO O O O O\nO O O O O",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n\nimport random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n",
"stdin": [
"2 0"
]
},
{
"call": "import random\nrandom.seed(9)\nb = initialize_board()\nx,y = place_ship(b)\nprint(player_turn(b))\nprint_board(b)",
"stdout": "Enter your shot (row col): 3 4\nTrue\nO O O O O\nO O O O O\nO O O O O\nO O O O X\nO O O O O",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n\nimport random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n",
"stdin": [
"3 4"
]
}
],
"solution": "def player_turn(comp_board):\n    size = len(comp_board)\n    while True:\n        parts = input(\"Enter your shot (row col): \").split()\n        if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():\n            row = int(parts[0])\n            col = int(parts[1])\n            if row < size and col < size:\n                break\n    if comp_board[row][col] == 'S':\n        comp_board[row][col] = 'X'\n        return True\n    comp_board[row][col] = '-'\n    return False\n",
"constraints": [
"prompt בדיוק: \"Enter your shot (row col): \"",
"קלט: שני שלמים שורה וטור; לוודא תקינות וגבולות",
"'X' (אות גדולה) בפגיעה, '-' בהחטאה",
"מחזירה בוליאני פגיעה/החטאה"
],
"hints": [
"`input(...).split()` נותן שתי מחרוזות. ממירים עם `int`.",
"בודקים שהם בגבולות הלוח, ואם לא — מבקשים שוב בלולאת `while`.",
"בפגיעה שמים `'X'` ומחזירים `True`, אחרת `'-'` ו־`False`."
]
},
{
"id": "hw4_5",
"type": "code",
"level": 4,
"src": "תרגיל 4, שאלה 5",
"text": "שאלה 5 - \n\nכתבו את הפונקציה computer_turn(player_board)  שמקבלת כפרמטר את לוח השחקן.\n\nהפונקציה צריכה לגרום למחשב לבחור באופן אקראי את הניחוש שלו לגבי מיקום צוללת השחקן. להשוות בין הניחוש למיקום האמיתי של צוללת השחקן. \n\nהפונקציה תדפיס את הניחוש, לדוגמה עבור הערכים המוגרלים x=0  y=3   יודפס :   \"Computer guesses: 0 3\"\n\nעדכנו את הלוח עם 'X' אם הניחוש נכון, או '-' אם אינו נכון והחזירו True/False  בהתאם.",
"starter": "def computer_turn(player_board):",
"tests": [
{
"call": "b = [['O','O','O','O','O'], ['O','O','O','S','O'],['O','O','O','O','O'],['O','O','O','O','O'],['O','O','O','O','O']]\nimport random\nrandom.seed(1)\nprint(computer_turn(b))\nprint_board(b)",
"stdout": "Computer guesses: 1 4\nFalse\nO O O O O\nO O O S -\nO O O O O\nO O O O O\nO O O O O",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n"
},
{
"call": "b = [['O','O','O','O','O'], ['O','O','O','O','O'],['O','S','O','O','O'],['O','O','O','O','O'],['O','O','O','O','O']]\nimport random\nrandom.seed(7)\nprint(computer_turn(b))\nprint_board(b)",
"stdout": "Computer guesses: 2 1\nTrue\nO O O O O\nO O O O O\nO X O O O\nO O O O O\nO O O O O",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n"
}
],
"solution": "import random\n\ndef computer_turn(player_board):\n    x = random.randint(0, len(player_board) - 1)\n    y = random.randint(0, len(player_board) - 1)\n    print(\"Computer guesses:\", x, y)\n    if player_board[x][y] == 'S':\n        player_board[x][y] = 'X'\n        return True\n    player_board[x][y] = '-'\n    return False\n",
"constraints": [
"ניחוש אקראי (random)",
"הדפסה בפורמט: \"Computer guesses: 0 3\"",
"'X' בפגיעה, '-' בהחטאה; מחזירה True/False"
],
"hints": [
"מגרילים שורה ואז עמודה, ומדפיסים `\"Computer guesses:\", x, y`."
]
},
{
"id": "hw4_6",
"type": "code",
"level": 5,
"src": "תרגיל 4, שאלה 6",
"text": "שאלה 6  \n\nכתבו את הפונקציה main() שתנהל את תהליך המשחק. \n\nהפונקציה צריכה להיות אחראית לאתחול הלוחות, הצבת הצוללות, ביצוע התורות והכרזה על המנצח.\n\n הפונקציה main() צריכה לכלול את הפעולות הבאות:\n\n \n\n.1 אתחול הלוחות:\n\n- קריאה לפונקציה initialize_board() ליצירת לוחות משחק נפרדים תחילה לשחקן ולאחר מכן למחשב.\n\n- ודאו כי הלוחות מאותחלים כראוי ומוכנים לשימוש.\n\n \n\n.2 הצבת הצוללות:\n\n- קריאה לפונקציה place_ship() להצבת הצוללות באופן אקראי על הלוחות (תחילה לשחקן ולאחר מכן למחשב).\n\n- ודאו כי הצוללות מוצבות במקומות ריקים ובמיקום תקין.\n\n.3 ביצוע התורות:\n\n- כתיבת לולאה לתורות המשחק, בה השחקן והמחשב יתחלפו בביצוע תורות, . השחקן יתחיל ראשון\n\n- הדפסת הלוח של השחקן לפני התור שלו ושל המחשב. \n\nלפני הדפסת לוח השחקן יש להוסיף את ההודעה הבאה- \n\nYour board during gameplay:\n\n- בכל תור, יש לקרוא לפונקציה player_turn() ואז computer_turn().\n\n- ודאו כי הלוח מתעדכן כראוי לאחר כל תור.\n\n \n\n.5 הכרזה על המנצח:\n\n- ברגע שאחת הצוללות נפגעת, יש להכריז על זהות המנצח – האם זה השחקן או המחשב.\n\n- השתמשו בהודעות הבאות על מנת להכריז על המנצח : \n\n\"Congratulations! You sunk the computer's battleship!\"\n\n\"The computer sunk your battleship!\"\n\n \n\nדוגמה לקריאה לפונקציה :main()\n\nif __name__ == \"__main__\"\n\n        main()\n\nפלט לדוגמה :\n\nYour board during gameplay:\n\nO O O O O \n\nO O O O S \n\nO O O O O \n\nO O O O O \n\nO O O O O \n\nEnter your shot (row col): 1 1\n\nComputer guesses: 0 3\n\nYour board during gameplay:\n\nO O O - O \n\nO O O O S \n\nO O O O O \n\nO O O O O \n\nO O O O O \n\nEnter your shot (row col): 3 4\n\nComputer guesses: 3 3\n\nYour board during gameplay:\n\nO O O - O \n\nO O O O S \n\nO O O O O \n\nO O O - O \n\nO O O O O \n\nEnter your shot (row col): 0 2\n\nCongratulations! You sunk the computer's battleship!",
"starter": "def main():\n # Enter your code here:\n \n\n\n# Do not delete! \nif __name__ == \"__main__\":\n main()",
"tests": [
{
"stdin": [
"2 2",
"3 4",
"0 3"
],
"stdout": "Your board during gameplay:\nO O O O O\nO O S O O\nO O O O O\nO O O O O\nO O O O O\nEnter your shot (row col): 2 2\nComputer guesses: 3 1\nYour board during gameplay:\nO O O O O\nO O S O O\nO O O O O\nO - O O O\nO O O O O\nEnter your shot (row col): 3 4\nComputer guesses: 0 0\nYour board during gameplay:\n- O O O O\nO O S O O\nO O O O O\nO - O O O\nO O O O O\nEnter your shot (row col): 0 3\nCongratulations! You sunk the computer's battleship!",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n\nimport random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n\ndef player_turn(comp_board):\n    size = len(comp_board)\n    while True:\n        parts = input(\"Enter your shot (row col): \").split()\n        if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():\n            row = int(parts[0])\n            col = int(parts[1])\n            if row < size and col < size:\n                break\n    if comp_board[row][col] == 'S':\n        comp_board[row][col] = 'X'\n        return True\n    comp_board[row][col] = '-'\n    return False\n\nimport random\n\ndef computer_turn(player_board):\n    x = random.randint(0, len(player_board) - 1)\n    y = random.randint(0, len(player_board) - 1)\n    print(\"Computer guesses:\", x, y)\n    if player_board[x][y] == 'S':\n        player_board[x][y] = 'X'\n        return True\n    player_board[x][y] = '-'\n    return False\n\nimport random\nrandom.seed(4)\n"
},
{
"stdin": [
"1 1",
"3 4",
"0 2"
],
"stdout": "Your board during gameplay:\nO O O O O\nO O O O S\nO O O O O\nO O O O O\nO O O O O\nEnter your shot (row col): 1 1\nComputer guesses: 0 3\nYour board during gameplay:\nO O O - O\nO O O O S\nO O O O O\nO O O O O\nO O O O O\nEnter your shot (row col): 3 4\nComputer guesses: 3 3\nYour board during gameplay:\nO O O - O\nO O O O S\nO O O O O\nO O O - O\nO O O O O\nEnter your shot (row col): 0 2\nCongratulations! You sunk the computer's battleship!",
"pre": "def initialize_board():\n    board = []\n    for i in range(5):\n        row = []\n        for j in range(5):\n            row.append('O')\n        board.append(row)\n    return board\n\ndef print_board(board):\n    for row in board:\n        print(\" \".join(row))\n\nimport random\n\ndef place_ship(board):\n    x = random.randint(0, len(board) - 1)\n    y = random.randint(0, len(board) - 1)\n    board[x][y] = 'S'\n    return (x, y)\n\ndef player_turn(comp_board):\n    size = len(comp_board)\n    while True:\n        parts = input(\"Enter your shot (row col): \").split()\n        if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():\n            row = int(parts[0])\n            col = int(parts[1])\n            if row < size and col < size:\n                break\n    if comp_board[row][col] == 'S':\n        comp_board[row][col] = 'X'\n        return True\n    comp_board[row][col] = '-'\n    return False\n\nimport random\n\ndef computer_turn(player_board):\n    x = random.randint(0, len(player_board) - 1)\n    y = random.randint(0, len(player_board) - 1)\n    print(\"Computer guesses:\", x, y)\n    if player_board[x][y] == 'S':\n        player_board[x][y] = 'X'\n        return True\n    player_board[x][y] = '-'\n    return False\n\nimport random\nrandom.seed(1)\n"
}
],
"solution": "def main():\n    player_board = initialize_board()\n    comp_board = initialize_board()\n    place_ship(player_board)\n    place_ship(comp_board)\n    while True:\n        print(\"Your board during gameplay:\")\n        print_board(player_board)\n        if player_turn(comp_board):\n            print(\"Congratulations! You sunk the computer's battleship!\")\n            break\n        if computer_turn(player_board):\n            print(\"The computer sunk your battleship!\")\n            break\n\n# Do not delete!\nif __name__ == \"__main__\":\n    main()\n",
"constraints": [
"סדר: לוח שחקן ואז מחשב; הצבה לשחקן ואז למחשב",
"השחקן מתחיל; לפני כל תור להדפיס \"Your board during gameplay:\" ואז את לוח השחקן",
"בכל סבב: player_turn() ואז computer_turn()",
"הודעות סיום: \"Congratulations! You sunk the computer's battleship!\" / \"The computer sunk your battleship!\"",
"if __name__ == \"__main__\": main()  (Do not delete!)"
],
"hints": [
"קודם לוח השחקן ואז לוח המחשב, ובאותו סדר מציבים צוללות.",
"לולאת `while True`: מדפיסים הודעה ולוח, תור שחקן, ואז תור מחשב.",
"יוצאים עם `break` ברגע שיש פגיעה."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור שאלות מעקב קשות על חיתוכים, השמה לחיתוך ולולאות.",
"explain": "בשאלות החזרה של הקורס ביקשו למצוא ערכים שגורמים לקוד להדפיס תוצאה מסוימת. כאן הקוד מופיע עם הערכים מהפתרון הרשמי — עקבו בזהירות וכתבו מה יודפס.",
"exercises": [
{
"id": "lists_x1",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א1",
"text": "בשאלת החזרה ביקשו למצוא `x, y, z` כך שיודפס `[6, 'g', 4, 'i', 2, 'h']`. הנה הקוד עם הערכים מהפתרון הרשמי. מה יודפס?",
"level": 5,
"code": "a = \"English cake\"\nx = 6\ny = 0\nz = -2\nliz = list(range(6, 0, -1))\nliz[x : y : z] = a[x : y : z]\nprint (liz)",
"hints": [
"קודם כתבו את `liz` ואת `a[6:0:-2]`.",
"ב־`liz` (אורך 6) ההתחלה `6` מוחלפת ב־`5`, ולכן מחליפים את המקומות `5, 3, 1`. ב־`a` (אורך 12) המקומות הם `6, 4, 2`."
],
"answer": "[6, 'g', 4, 'i', 2, 'h']"
},
{
"id": "lists_x2",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א7",
"text": "בשאלת החזרה ביקשו `x != y` כך שיודפס `2`. הנה הקוד עם הערכים מהפתרון הרשמי. מה יודפס?",
"level": 5,
"code": "x = 7\ny = 10\nz = 0\nfor i in range(10, -2, -2):\n    val = (i // x) % y\n    z += val\nprint(z)",
"hints": [
"`range(10, -2, -2)` נותן `10, 8, 6, 4, 2, 0`."
],
"answer": "2"
},
{
"id": "lists_x3",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "למה לא מוחקים איברים בתוך לולאה? מה יודפס? (כתבו גם את שורת השגיאה)",
"level": 5,
"code": "L=[1,1,2,2,4,5,2,2,2,2,7,8,2]\nfor i in range(len(L)):\n    print(i, end=\" \")\n    if L[i]==2:\n        del L[i]",
"expect_error": true,
"hints": [
"`range(len(L))` מחושב פעם אחת, כש־`len(L)` הוא `13`.",
"כל מחיקה מקצרת את הרשימה ומזיזה איברים שמאלה."
],
"answer": "0 1 2 3 4 5 6 7 8 9 10 IndexError: list index out of range"
},
{
"id": "lists_x4",
"type": "predict",
"src": "סיכום לולאות (loops summary.docx)",
"text": "מה יודפס? (הגרסה `version 2`: עם `break` בלולאה הפנימית)",
"level": 5,
"code": "lst1 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nf = 1\nfor i in range(0, 3):\n    f *= 10\n    for j in range(0, 3):\n        lst1[i][j] *= f\n        if lst1[i][j] >= 400:\n            break\nprint(lst1)",
"hints": [
"`break` יוצא רק מהלולאה הפנימית."
],
"answer": "[[10, 20, 30], [400, 5, 6], [7000, 8, 9]]"
},
{
"id": "lists_x5",
"type": "predict",
"src": "מצגת CS23-refactoring-nested-for-3.1",
"text": "מה יודפס? (כפל מטריצות מהמצגת — שימו לב שהרשימות הפנימיות ב־`b` מייצגות עמודות)",
"level": 5,
"code": "a = [[1, 0, 0], [0, 1, 0], [0, 0, 1] ]\nb = [[1, 2, 3], [4, 5, 6], [7, 8, 9] ]\nc = []\nfor irow in range (3):\n    c.append ([])\n    for icol in range (3):\n        c[irow].append (0)\n        for k in range (3):\n            c[irow][icol] += a[irow][k] * b[icol][k]\nprint (c)",
"hints": [
"`a` היא מטריצת היחידה, אז `a[irow][k]` שונה מ־`0` רק כש־`k == irow`."
],
"answer": "[[1, 4, 7], [2, 5, 8], [3, 6, 9]]"
}
]
}
]
},
{
"id": "dicts",
"title": "קבוצות, מילונים ו־`list comprehension`",
"lecture": "הרצאה 3 · קוויזים 5.1, 5.2 · תרגיל 5",
"heavy": true,
"goal": "להשתמש ב־`set` לביטול כפילויות ולפעולות של קבוצות, לבנות ולסרוק מילונים (כולל מילון שכיחויות ומקסימום לפי ערך), ולכתוב `list comprehension` עם `if`.",
"intro": {
"defs": [
{
"term": "קבוצה (`set`)",
"def": "אוסף לא סדור של איברים, שבו כל איבר מופיע רק פעם אחת. שימושים עיקריים: בדיקת שייכות וביטול כפילויות. אין סדר — כמו סלסלה שבה הפריטים זרוקים בפנים.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"term": "סט ריק",
"def": "אי אפשר ליצור סט ריק עם `{}` (זה מילון ריק). סט ריק יוצרים רק עם `set()`.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"term": "אופרטורים של `set`",
"def": "חיתוך `&` — גם בראשון וגם בשני. איחוד `|` — בראשון או בשני. הפרש `-` — בראשון ולא בשני (לא סימטרי). הפרש סימטרי `^` — באחד מהם אבל לא בשניהם. התוצאה היא תמיד סט חדש.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"term": "יחסי הכלה",
"def": "הביטוי `s1 < s2` נכון אם כל פריט ב־`s1` נמצא ב־`s2`, וב־`s2` יש לפחות פריט אחד שאין ב־`s1`. הביטוי `s1 <= s2` אם כל פריט ב־`s1` נמצא ב־`s2`.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"term": "המתודות `remove`, `discard`, `pop`, `add`",
"def": "המתודה `add` מוסיפה פריט. הביטוי `remove` מסיר פריט, ואם הוא לא בסט — שגיאת `KeyError`. הביטוי `discard` כמו `remove` אבל בלי שגיאה. הביטוי `pop` מוציא ומחזיר פריט כלשהו.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"term": "ערך `hashable`",
"def": "רק טיפוסים `immutable` יכולים להיות פריטים בסט או מפתחות במילון: מספרים, מחרוזות, ערכים בוליאניים ו־`tuple` \"טהור\". הטיפוסים `list`, `set`, `dict` ו־`tuple` שיש בו רשימה אינם `hashable`.",
"src": "מצגת CS23-Sets-Dictionaries-3.2"
},
{
"term": "מילון (`dict`)",
"def": "אוסף של זוגות `key : value`. ניגשים לערך לפי המפתח ולא לפי מקום. מפתח הוא יחיד במילון, וחייב להיות `hashable`. ערך יכול להיות כל אובייקט.",
"src": "py008 מילונים (דוגמאות נוספות set, dict)"
},
{
"term": "פעולות על מילון",
"def": "ההשמה `d[k] = v` מוסיפה זוג, או מחליף את הערך אם המפתח כבר קיים. הביטוי `del d[k]` מוחק זוג. הביטוי `k in d` בודק אם המפתח קיים. הביטוי `d[k]` למפתח שלא קיים נותן `KeyError`.",
"src": "py008 מילונים (דוגמאות נוספות set, dict)"
},
{
"term": "המתודה `get(key, NotFoundValue)`",
"def": "מחזירה את הערך של `key`. אם המפתח לא קיים, מחזירה את `NotFoundValue` (ברירת מחדל `None`) במקום שגיאה.",
"src": "מצגת CS23-Sets-Dictionaries-3.2"
},
{
"term": "המתודות `keys`, `values`, `items`",
"def": "הלולאה `for k in d` עוברת על המפתחות. הביטוי `d.items()` נותן זוגות, ולכן כותבים `for k, v in d.items():`. אלה `views` ולא רשימות; אפשר להמיר עם `list(...)`.",
"src": "py008 מילונים (דוגמאות נוספות set, dict)"
},
{
"term": "מילון שכיחויות",
"def": "עוברים על הנתונים. אם התו לא במילון — `d[c] = 1`, אחרת `d[c] = d[c] + 1`. בסוף `d[c]` הוא מספר הפעמים ש־`c` הופיע.",
"src": "String_hist_dict.py"
},
{
"term": "תחביר רשימות מקוצר (`list comprehension`)",
"def": "דרך מקוצרת ליצור רשימה: `[expression for item in list]`, עם `if` לסינון: `[expression for item in list if condition]`, ועם `for` נוסף לצירופים. ה־`for` השני הוא המקונן. אין כאן שום דבר חדש — אפשר לכתוב הכול גם בלולאה רגילה.",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף)"
},
{
"term": "תחביר מקוצר לסט ולמילון",
"def": "אותו תחביר עם סוגריים מסולסלים. במילון האיבר הכללי הוא זוג `key: value`.",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף)"
}
],
"pitfalls": [
{
"text": "הסימון `{}` הוא מילון ריק ולא סט ריק.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"text": "אין סדר לסט: אי אפשר לסמוך על סדר ההדפסה, ואין גישה לפי אינדקס.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"text": "רשימה או סט בתוך סט נותנים `TypeError: unhashable type`.",
"src": "מצגת CS23-Sets-Dictionaries-3.2"
},
{
"text": "הפעלת `remove` על פריט שאינו בסט נותן `KeyError`. אם לא בטוחים — `discard`.",
"src": "סיכום שיעור 8 - קבוצות (אסף)"
},
{
"text": "גישה למפתח שלא קיים (`C[3.1]`) נותנת `KeyError`. בודקים קודם עם `in` או משתמשים ב־`get`.",
"src": "מצגת CS23-Sets-Dictionaries-3.2"
},
{
"text": "ב־`comprehension` שהאיבר בו הוא `tuple` חובה סוגריים: `[(x, x ** 2) for x in range(6)]`. בלי סוגריים — שגיאת תחביר.",
"src": "מצגת CS23-comprehensions-3.3"
}
]
},
"steps": [
{
"title": "קבוצות: יצירה, כפילויות ו־`in`",
"goal": "ליצור סט, להבין שהוא מבטל כפילויות, ולבדוק שייכות.",
"explain": "סט שומר כל ערך פעם אחת בלבד. הביטוי `set(...)` ממיר כל `container` לסט ומסיר כפילויות. מאחר שאין סדר, נבדוק כאן אורכים, שייכות, או נציג את התוצאה ממוינת עם `sorted`.",
"exercises": [
{
"id": "dicts_s1",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף)",
"text": "מה הערך? (נתון `s1 = {1,1,1,2,2,3,3,4,1,1}`)",
"level": 1,
"setup": "s1 = {1,1,1,2,2,3,3,4,1,1}",
"items": [
{
"prompt": "1 in s1",
"answer": "True"
},
{
"prompt": "\"a\" not in s1",
"answer": "True"
},
{
"prompt": "len(s1)",
"answer": "4"
}
]
},
{
"id": "dicts_s2",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף)",
"text": "מה הטיפוס?",
"level": 1,
"items": [
{
"prompt": "type({})",
"options": [
"set",
"dict",
"list",
"tuple"
],
"answer": "dict"
},
{
"prompt": "type(set())",
"options": [
"set",
"dict",
"list",
"tuple"
],
"answer": "set"
},
{
"prompt": "type({1, 2})",
"options": [
"set",
"dict",
"list",
"tuple"
],
"answer": "set"
}
]
},
{
"id": "dicts_s3",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף) (על בסיס)",
"text": "מה הערך? (הסט מוצג ממוין עם `sorted`, כי לסט אין סדר)",
"level": 2,
"items": [
{
"prompt": "sorted(set(\"apple\"))",
"answer": "['a', 'e', 'l', 'p']"
},
{
"prompt": "sorted(set(range(1,3)))",
"answer": "[1, 2]"
},
{
"prompt": "len({\"a\",\"b\",\"c\",\"b\",\"b\",\"c\"})",
"answer": "3"
},
{
"prompt": "len({(1,2),1,\"2\",1})",
"answer": "3"
}
]
},
{
"id": "dicts_s4",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף)",
"text": "מה הערך? (`add`, `remove`)",
"level": 2,
"items": [
{
"prompt": "a = {1,2,3}; a.add(4); a.add(2); len(a)",
"answer": "4"
},
{
"prompt": "a = {4,7,1,2,8}; a.remove(7); sorted(a)",
"answer": "[1, 2, 4, 8]"
},
{
"prompt": "a = {4,7,1,2,8}; a.remove(10)",
"answer": "KeyError"
}
],
"hints": [
"`remove` של פריט שאינו בסט — שגיאה. איזו?"
]
}
]
},
{
"title": "אופרטורים של קבוצות: `&`, `|`, `-`, `^` והכלה",
"goal": "לחשב חיתוך, איחוד, הפרש והפרש סימטרי, ולפתור בעיות בעזרתם.",
"explain": "כל אופרטור של סטים מחזיר סט חדש. הפרש `-` אינו סימטרי: `a - b` שונה מ־`b - a`. השוואות `<` ו־`<=` בודקות הכלה.",
"exercises": [
{
"id": "dicts_o1",
"type": "match",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "מה הערך? (נתון `s1 = set('abcd')` ו־`s2 = set('cdef')`; התוצאה מוצגת ממוינת)",
"level": 1,
"setup": "s1 = set('abcd')\ns2 = set('cdef')",
"items": [
{
"prompt": "sorted(s1 - s2)",
"answer": "['a', 'b']"
},
{
"prompt": "sorted(s1 | s2)",
"answer": "['a', 'b', 'c', 'd', 'e', 'f']"
},
{
"prompt": "sorted(s1 & s2)",
"answer": "['c', 'd']"
},
{
"prompt": "sorted(s1 ^ s2)",
"answer": "['a', 'b', 'e', 'f']"
}
]
},
{
"id": "dicts_o2",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף)",
"text": "מה הערך? (הדוגמה של הפירות; התוצאה מוצגת ממוינת)",
"level": 2,
"setup": "basket = ['apple', 'orange', 'apple', 'pear', 'orange', 'banana']\nfruit = set(basket)\nfruitILike = {'watermelon', 'apple', 'grapes', 'banana'}",
"items": [
{
"prompt": "sorted(fruit & fruitILike)",
"answer": "['apple', 'banana']"
},
{
"prompt": "sorted(fruit - fruitILike)",
"answer": "['orange', 'pear']"
},
{
"prompt": "sorted(fruitILike.difference(fruit))",
"answer": "['grapes', 'watermelon']"
},
{
"prompt": "len(fruit | fruitILike)",
"answer": "6"
},
{
"prompt": "sorted(fruit ^ fruitILike)",
"answer": "['grapes', 'orange', 'pear', 'watermelon']"
}
]
},
{
"id": "dicts_o3",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף)",
"text": "מה הערך? (יחסי הכלה)",
"level": 2,
"setup": "sp={1,2,3,5,7,11,13,17, 19}\nsa={7, 19, 3, 2}",
"items": [
{
"prompt": "sa<sp",
"answer": "True"
},
{
"prompt": "sa<=sp",
"answer": "True"
},
{
"prompt": "sp<sp",
"answer": "False"
},
{
"prompt": "sp<=sp",
"answer": "True"
}
]
},
{
"id": "dicts_o4",
"type": "match",
"src": "סיכום שיעור 8 - קבוצות (אסף), תרגול 3",
"text": "נתונות 2 רשימות של מספרי זיהוי של תלמידים בשני קורסים:\n`course1 = [234, 678, 109, 267, 345, 897]`\n`course2 = [112, 345, 777, 234, 803, 112, 402]`\nמה הערך של כל ביטוי? (כל ביטוי עונה על אחד הסעיפים בתרגול)",
"level": 3,
"setup": "course1 = [234, 678, 109, 267, 345, 897]\ncourse2 = [112, 345, 777, 234, 803, 112, 402]",
"items": [
{
"prompt": "sorted(set(course1) & set(course2))",
"answer": "[234, 345]"
},
{
"prompt": "sorted(set(course1) - set(course2))",
"answer": "[109, 267, 678, 897]"
},
{
"prompt": "len(course2) != len(set(course2))",
"answer": "True"
},
{
"prompt": "len(set(course1) | set(course2))",
"answer": "10"
},
{
"prompt": "{x for x in course2 if course2.count(x) > 1}",
"answer": "{112}"
}
],
"hints": [
"אם יש כפילות ב־`course2`, הסט שלו קצר יותר מהרשימה."
]
},
{
"id": "dicts_o5",
"type": "code",
"src": "סיכום שיעור 8 - קבוצות (אסף), תרגול 2",
"text": "כתבו פונקציה `empty_months(birthdays)` המקבלת רשימה של רשומות (ימי הולדת בצורה `(יום, חודש, שנה)`). הפונקציה תחזיר סט המכיל את החודשים בשנה בהם אין יום הולדת. בדקו אותה על הרשימה `birthdays` שבקוד ההתחלתי.",
"level": 3,
"starter": "birthdays = [(19, 3, 1968), (6, 4, 2011), (13, 1, 1972), (8, 7, 2005), (28, 4, 2003), (25, 7, 1985), (8, 3, 1978), (22, 8, 1988), (18, 9, 1974), (22, 10, 2004), (25, 5, 1969), (1, 4, 1943), (17, 2, 1990), (23, 12, 1986), (10, 4, 2000)]\n\ndef empty_months(birthdays):\n    ",
"solution": "def empty_months(birthdays):\n    months = set()\n    for b in birthdays:\n        months.add(b[1])\n    return set(range(1, 13)) - months",
"tests": [
{
"call": "empty_months([(19, 3, 1968), (6, 4, 2011), (13, 1, 1972), (8, 7, 2005), (28, 4, 2003), (25, 7, 1985), (8, 3, 1978), (22, 8, 1988), (18, 9, 1974), (22, 10, 2004), (25, 5, 1969), (1, 4, 1943), (17, 2, 1990), (23, 12, 1986), (10, 4, 2000)])",
"expected": "{6, 11}"
}
],
"hints": [
"אספו לסט את כל החודשים שמופיעים (`b[1]`).",
"החודשים החסרים: הפרש בין `set(range(1, 13))` לבין הסט הזה."
]
},
{
"id": "dicts_o6",
"type": "code",
"src": "סיכום שיעור 8 - קבוצות (אסף), תרגול 4",
"text": "כתבו פונקציה `missing_letters(s)` המקבלת כפרמטר מחרוזת (משפט). הפונקציה תחזיר סט עם כל האותיות בשפה האנגלית (קטנות וגדולות) שלא מופיעות במשפט. למשל עבור `\"My name is Daniela Solomonowitch.\"` יחזור הסט:\n`{'A', 'B', 'C', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'N', 'O', 'P', 'Q', 'R', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'b', 'd', 'f', 'g', 'j', 'k', 'p', 'q', 'r', 'u', 'v', 'x', 'z'}`",
"level": 3,
"starter": "import string\n\ndef missing_letters(s):\n    ",
"solution": "import string\n\ndef missing_letters(s):\n    return set(string.ascii_letters) - set(s)",
"tests": [
{
"call": "missing_letters(\"My name is Daniela Solomonowitch.\")",
"expected": "{'A', 'B', 'C', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'N', 'O', 'P', 'Q', 'R', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'b', 'd', 'f', 'g', 'j', 'k', 'p', 'q', 'r', 'u', 'v', 'x', 'z'}"
}
],
"hints": [
"`string.ascii_letters` היא מחרוזת של כל האותיות באנגלית.",
"הפרש בין שני סטים."
]
},
{
"id": "hw5_2",
"type": "code",
"level": 4,
"src": "תרגיל 5, שאלה 2",
"text": "Write a python function lett_sets(Ln), which gets a non-empty list Ln of strings from the user. Assume that all the strings in Ln are non-empty, and contain only lowercase letters. The function creates  the following 4 sets:\n1. A set with all the vowels from all the strings in Ln.\n2. A set of all consonants from b - m from all the strings in Ln.\n3. A set of all consonants from n - z from all the strings in Ln.\n4. A set of all the pairs of adjacent letters (זוגגות של 2 אותיות צמודות): vowel+consonant, or consonant+vowel, from all the strings in Ln. (2-letters sub-strings)\n\nUse set operations and loops.\n\nReturn a tuple with the lengths of the 4 sets created by the function by their order.\n\nExample 1:\n\nfor the list: ['abe', 'can'], the 4 sets are:\n\n1. Vowels: {'e', 'a'}\n\n2. Consonants from b-m: {'c',  'b'}\n\n3. Consonants from n-z: {'n'}\n\n4. Pairs of adjacent vowel+consonants or consonants+vowels : {'ca', 'ab', 'an', 'be'}\n\nThe function returns the tuple: (2, 2, 1, 4)\n\nExample2: for the following list:\n\nLn = [ \"applesarenotblue\", \"thisbushadsaltywheels\", \"besttreesdonotwrite\"]\n\nThe 4 sets are:\n1. Vowels: {'u', 'o', 'e', 'a', 'i'},\n2. Consonants between b to m: {'b', 'h', 'd', 'l'}\n3. Consonants between n to z: {'w', 'n', 's', 't', 'y', 'r', 'p'}\n4. Pairs of adjacent vowel+consonants and consonants+vowels:\n - {'le', 'hi', 'sa', 'on', 'en', 'us', 'he', 'do', 'be', 'is', 'ot', 'lu', 'ar', 'ri', 'ha', 'ap', 're', 'el', 'no', 'it', 'al', 'bu', 'ad', 'es', 'te'}\n\n - in this example, the function returns the tuple: (5, 4, 7, 25)\n\nRemainder: there is a Lexicographic order between strings (like in a telephone book):\n\nFor example the order between:  'mx',  'akj',  'f2cl'  is :  'akj' <= 'f2cl' <= 'mx', (because 'a' <='f' <= 'm')\n\nThe Vowels(lower case) are: ‘aeiou’",
"starter": "def lett_sets(Ln):",
"tests": [
{
"call": "print(lett_sets([\"apples\", \"salty\", \"trees\"]))",
"stdout": "(2, 1, 5, 6)"
},
{
"call": "print(lett_sets([\"applesarenotblue\", \"thisbushadsaltywheels\", \"besttreesdonotwrite\"]))",
"stdout": "(5, 4, 7, 25)"
},
{
"call": "print(lett_sets([\"abc\", \"def\", \"ghi\",\"jkl\",\"mno\"]))",
"stdout": "(4, 10, 1, 5)"
},
{
"call": "print(lett_sets([\"a\", \"b\", \"c\"]))",
"stdout": "(1, 2, 0, 0)"
},
{
"call": "print(lett_sets(['abe', 'can']))",
"stdout": "(2, 2, 1, 4)"
}
],
"solution": "def lett_sets(Ln):\n    vowels_all = set('aeiou')\n    letters = set()\n    pairs = set()\n    for s in Ln:\n        for ch in s:\n            letters.add(ch)\n        for i in range(len(s) - 1):\n            if (s[i] in vowels_all) != (s[i + 1] in vowels_all):\n                pairs.add(s[i:i + 2])\n    vowels = letters & vowels_all\n    consonants = letters - vowels_all\n    b_to_m = set()\n    n_to_z = set()\n    for ch in consonants:\n        if 'b' <= ch <= 'm':\n            b_to_m.add(ch)\n        else:\n            n_to_z.add(ch)\n    return (len(vowels), len(b_to_m), len(n_to_z), len(pairs))\n",
"constraints": [
"Use set operations and loops.",
"Return a tuple with the lengths of the 4 sets by their order",
"Vowels: 'aeiou'; consonants b-m and n-z",
"pairs: vowel+consonant or consonant+vowel adjacent letters (within each string)"
],
"hints": [
"אספו את כל האותיות לסט אחד, ואז חיתוך עם `set('aeiou')` נותן את ה־`vowels`, והפרש נותן את העיצורים.",
"לעיצורים: `'b' <= ch <= 'm'` מול השאר.",
"זוג סמוך `s[i:i+2]` נכנס אם בדיוק אחת משתי האותיות היא `vowel`."
]
}
]
},
{
"title": "ערכים `hashable`: מה יכול להיות בסט ומפתח במילון",
"goal": "לזהות אילו ערכים מותרים כאיברים בסט או כמפתחות.",
"explain": "פייתון מוצאת איבר בסט או מפתח במילון בעזרת פונקציית `hash`. לכן מותר רק ערך שאי אפשר לשנות (`immutable`). אם מנסים להכניס רשימה מקבלים `TypeError: unhashable type`.",
"exercises": [
{
"id": "dicts_h1",
"type": "multi",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "אילו מהערכים הבאים יכולים להיות איבר בסט (או מפתח במילון)? סמנו את כולם.",
"level": 2,
"options": [
{
"text": "17",
"correct": true,
"code": true
},
{
"text": "'abc'",
"correct": true,
"code": true
},
{
"text": "(1, 2)",
"correct": true,
"code": true
},
{
"text": "[1, 2, 3]",
"correct": false,
"code": true
},
{
"text": "{11, 22}",
"correct": false,
"code": true
},
{
"text": "([2, 3], 'a')",
"correct": false,
"code": true
}
],
"hints": [
"הטיפוס `tuple` שיש בתוכו רשימה אינו `hashable`."
]
},
{
"id": "dicts_h2",
"type": "match",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "מה הערך? (אם יש שגיאה, כתבו את שם השגיאה)",
"level": 3,
"items": [
{
"prompt": "set([1, 2, [11, 22]])",
"answer": "TypeError"
},
{
"prompt": "{1, 2, {11, 22}}",
"answer": "TypeError"
},
{
"prompt": "{(1,2) : False, 'bar' : [1, 7, 3]}[(1,2)]",
"answer": "False"
},
{
"prompt": "hash(1) == hash(1.0)",
"answer": "True"
}
],
"hints": [
"מספרים שווים (`1` ו־`1.0`) מקבלים אותו `hash`."
]
}
]
},
{
"title": "מילונים: יצירה, גישה, שינוי ו־`get`",
"goal": "ליצור מילון, להוסיף, לשנות ולמחוק זוגות, ולגשת בבטחה עם `in` ו־`get`.",
"explain": "ניגשים לערך לפי המפתח: `phones['Moshe']`. השמה למפתח קיים מחליפה את הערך, ולמפתח חדש — מוסיפה זוג. מפתח שלא קיים נותן `KeyError`, ולכן בודקים עם `in` או משתמשים ב־`get`.",
"exercises": [
{
"id": "dicts_d1",
"type": "predict",
"src": "py008 מילונים (דוגמאות נוספות set, dict)",
"text": "מה יודפס?",
"level": 1,
"code": "EngToFr = {'talk':'parler','chair':'chaise','walk':'marcher'}\nprint(EngToFr['chair'])\nprint(len(EngToFr))",
"answer": "chaise\n3"
},
{
"id": "dicts_d2",
"type": "predict",
"src": "py008 מילונים (דוגמאות נוספות set, dict)",
"text": "מה יודפס?",
"level": 2,
"code": "phones={'Iosi':111222,'Ety':222333,'Moshe':333444}\nphones['Itai']=765654\nprint(phones['Moshe'])\ndel phones['Ety']\nphones['Itai']=555666\nprint(phones)\nfor k in phones:\n    print (k)",
"answer": "333444\n{'Iosi': 111222, 'Moshe': 333444, 'Itai': 555666}\nIosi\nMoshe\nItai"
},
{
"id": "dicts_d3",
"type": "predict",
"src": "py008 מילונים (דוגמאות נוספות set, dict)",
"text": "מה יודפס?",
"level": 2,
"code": "a ={}\nfor x in ['Iosi','Ety','Nabucodonosor']:\n    a[x] = len(x)\nprint(a)\nphones1=dict([('Iosi',111222),('Ety',222333),('Moshe',333444)])\nprint(phones1['Ety'])",
"answer": "{'Iosi': 4, 'Ety': 3, 'Nabucodonosor': 13}\n222333"
},
{
"id": "dicts_d4",
"type": "match",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "מה הערך? (אם יש שגיאה, כתבו את שם השגיאה)",
"level": 2,
"setup": "C = {(1,2) : False, \"bar\" : [1, 7, 3], 2.99 : \"almost three\"}\nd = {1:11, 2:22}",
"items": [
{
"prompt": "C[2.99]",
"answer": "'almost three'"
},
{
"prompt": "C[3.1]",
"answer": "KeyError"
},
{
"prompt": "d.get(1)",
"answer": "11"
},
{
"prompt": "d.get(3,'ain\"t in yet')",
"answer": "'ain\"t in yet'"
},
{
"prompt": "d.get(3)",
"answer": "None"
}
]
},
{
"id": "dicts_d5",
"type": "predict",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "מה יודפס?",
"level": 2,
"code": "A = {1: 20, -5: 7, 8.2: 31}\nB = {1:'foobar', 8.2:0}\nA.update(B)\nprint ('The New updated A =', A)",
"answer": "The New updated A = {1: 'foobar', -5: 7, 8.2: 0}"
},
{
"id": "dicts_d6",
"type": "predict",
"src": "py008 מילונים (דוגמאות נוספות set, dict)",
"text": "מה יודפס?",
"level": 3,
"code": "phones = {'Iosi': 111222, 'Itai': 555666, 'Moshe': 333444}\nif 'Ety' in phones:\n    del phones['Ety']\nelif 'Itai' in phones:\n    del phones['Itai']\nelse:\n    phones['Gezer']=321432\nprint(list(phones.keys()))",
"answer": "['Iosi', 'Moshe']"
}
]
},
{
"title": "מעבר על מילון ומילון שכיחויות",
"goal": "לסרוק מילון עם `items`, לבנות מילון שכיחויות ולהשוות מילונים.",
"explain": "הלולאה `for k, v in d.items():` נותנת בכל סיבוב מפתח וערך. מילון שכיחויות בונים בלולאה: אם המפתח עוד לא קיים מציבים `1`, אחרת מוסיפים `1`. שני מילונים שווים ב־`==` אם יש בהם אותם זוגות.",
"exercises": [
{
"id": "dicts_f1",
"type": "predict",
"src": "מצגת CS23-Sets-Dictionaries-3.2",
"text": "מה יודפס?",
"level": 1,
"code": "d = {1: 11, 2: 22, 3: 33, 4: 44}\nfor i in d.items():\n    print(i, end = ' ')\nprint()\nprint(list(d.values()))",
"answer": "(1, 11) (2, 22) (3, 33) (4, 44)\n[11, 22, 33, 44]"
},
{
"id": "dicts_f2",
"type": "predict",
"src": "py008 מילונים (דוגמאות נוספות set, dict)",
"text": "מה יודפס?",
"level": 2,
"code": "knights = {'gallahad': 'the pure', 'robin': 'the brave'}\nfor k, v in knights.items( ):\n    print (k, v)\nfor i, v in enumerate(['tic', 'tac', 'toe']):\n    print (i, v)",
"answer": "gallahad the pure\nrobin the brave\n0 tic\n1 tac\n2 toe"
},
{
"id": "dicts_f3",
"type": "predict",
"src": "String_hist_dict.py",
"text": "מה יודפס?",
"level": 2,
"code": "s = \"Tyrannosaurus\"\nd = {}\nfor c in s:\n    if c not in d:\n        d[c] = 1\n    else:\n        d[c] = d[c]+1\nprint(d)",
"hints": [
"המפתחות נכנסים לפי סדר ההופעה הראשונה."
],
"answer": "{'T': 1, 'y': 1, 'r': 2, 'a': 2, 'n': 2, 'o': 1, 's': 2, 'u': 2}"
},
{
"id": "dicts_f4",
"type": "code",
"src": "String_hist_dict.py (על בסיס)",
"text": "כתבו פונקציה `hist(s)` שמקבלת מחרוזת ומחזירה מילון שכיחויות: כל תו במחרוזת הוא מפתח, והערך הוא מספר הפעמים שהוא מופיע.",
"level": 3,
"starter": "def hist(s):\n    ",
"solution": "def hist(s):\n    d = {}\n    for c in s:\n        if c not in d:\n            d[c] = 1\n        else:\n            d[c] = d[c]+1\n    return d",
"tests": [
{
"call": "hist(\"Tyrannosaurus\")",
"expected": "{'T': 1, 'y': 1, 'r': 2, 'a': 2, 'n': 2, 'o': 1, 's': 2, 'u': 2}"
}
],
"hints": [
"מתחילים ממילון ריק `d = {}`.",
"לכל תו: אם `c not in d` — ‏`d[c] = 1`, אחרת מגדילים ב־`1`."
]
},
{
"id": "hw5_3",
"type": "code",
"level": 4,
"src": "תרגיל 5, שאלה 3",
"text": "כתבו פונקציה בשם sameVowels(s1, s2) המקבלת שתי מחרוזות ומחזירה True אם בשתי המחרוזות יש בדיוק אותם ה-vowels (סוג ומספר). הגדירו בפונקציה סט ובו כל ה-vowels:   {  ' vowels = {'a','e','o','u','i .\n\nנסו לכתוב את הפתרון תוך שימוש בפונקציה נוספת המקבלת מחרוזת אחת ומחזירה מילון  (dict) ובו שכיחות של ה -vowels במילה. זמנו את הפונקציה פעם אחת עבור כל אחת משתי המילים והשוו את המילונים המתקבלים מהפונקציה.",
"starter": "def sameVowels(s1,s2):",
"tests": [
{
"call": "print( sameVowels('aabcefiok','xcexvcxaioa') )",
"stdout": "True"
},
{
"call": "print( sameVowels('aabcefiok','xcexvcxaioia') )",
"stdout": "False"
},
{
"call": "print( sameVowels('bcd','xyz') )",
"stdout": "True"
},
{
"call": "print( sameVowels('ae','ea') )",
"stdout": "True"
}
],
"solution": "def vowel_count(s, vowels):\n    counts = {}\n    for ch in s:\n        if ch in vowels:\n            counts[ch] = counts.get(ch, 0) + 1\n    return counts\n\n\ndef sameVowels(s1, s2):\n    vowels = {'a', 'e', 'o', 'u', 'i'}\n    return vowel_count(s1, vowels) == vowel_count(s2, vowels)\n",
"constraints": [
"להגדיר בפונקציה סט vowels = {'a','e','o','u','i'}",
"\"נסו לכתוב\" עם פונקציית עזר שמחזירה מילון (dict) של שכיחויות ה-vowels ולהשוות את המילונים (המלצה)",
"True אם בדיוק אותם vowels (סוג ומספר)"
],
"hints": [
"פונקציית עזר: עוברים על המחרוזת, ולכל תו שהוא ב־`vowels` מגדילים את המונה במילון.",
"משווים את שני המילונים עם `==`."
]
}
]
},
{
"title": "מילון שערכיו רשומות: ממוצעים, מקסימום ומינימום (קוויז 5.1)",
"goal": "לחשב ערכים לכל מפתח, ולמצוא מפתח עם ערך מקסימלי או מינימלי.",
"explain": "כאן הערך של כל מפתח הוא `tuple`: ‏`d[k][0]` הוא נקודות הזכות ו־`d[k][1]` הוא רשימת הציונים. למקסימום לפי ערך: שומרים את הערך הטוב ביותר עד עכשיו ואת המפתח שלו, ומעדכנים בלולאה.",
"exercises": [
{
"id": "q5_1_1",
"level": 3,
"src": "קוויז 5.1 (מילונים), שאלה 1",
"text": "מילון \"מידע אישי\" של סטודנט הוא מילון שבו המפתחות הם מספרי הקורס, והערכים הם רשומות (tuple) כך שהפריט הראשון ב-tuple הוא מספר שלם המייצג כמה נקודות זכות (נ\"ז) הקורס, והפריט השני ב-tuple הוא רשימת הציונים של הסטודנט בקורס זה.\n\nלמשל:\n\npd = {121 : ( 3 , [86,90]), 987 :  (5, [100,98,78]), 203 : (2,[91])}\n\nמייצג מידע אישי של סטודנט מסוים, שלמד שלושה קורסים (121,987 ו-203). הקורס שמספרו 121 שווה 3 נ\"ז, והסטודנט קיבל בו שני ציונים – 86 ו-90.\n\nכתבו פונקציה courseAvg המקבלת מילון \"מידע אישי\" ומחזירה מילון שבו כל מפתח הוא מספר קורס, והערך הוא הציון הממוצע של הסטודנט באותו קורס.",
"hints": [
"`d[k][1]` היא רשימת הציונים של הקורס `k`.",
"ממוצע: `sum(grades) / len(grades)`."
],
"type": "code",
"starter": "def courseAvg(d):\n",
"tests": [
{
"call": "pd = {121:(3, [86,90]), 987: (5, [100,98,78]), 203:(2,[91])}\nc_avg = courseAvg(pd)\nfor k in sorted(c_avg.keys()):\n    print(round(c_avg[k],2))",
"stdout": "88.0\n91.0\n92.0"
},
{
"call": "pd = {121:(4, [86,90,90,100]), 187: (2, [98,78]), 203:(5,[91]),186:(6,[90,90,88,88,90])}\nc_avg = courseAvg(pd)\nfor k in sorted(c_avg.keys()):\n    print(round(c_avg[k],2))",
"stdout": "91.5\n89.2\n88.0\n91.0"
}
],
"solution": "def courseAvg(d):\n    result = {}\n    for k in d:\n        grades = d[k][1]\n        result[k] = sum(grades) / len(grades)\n    return result",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q5_1_2",
"level": 4,
"src": "קוויז 5.1 (מילונים), שאלה 2",
"text": "מילון \"מידע אישי\" של סטודנט הוא מילון שבו המפתחות הם מספרי הקורס, והערכים הם רשומות (tuple) כך שהפריט הראשון ב-tuple הוא מספר שלם המייצג כמה נקודות זכות (נ\"ז) הקורס, והפריט השני ב-tuple הוא רשימת הציונים של הסטודנט בקורס זה.\n\nלמשל:\n\npd = {121 : (3, [86,90]), 987 : (5, [100,98,78]), 203 : (2,[91])}\n\nמייצג מידע אישי של סטודנט מסוים, שלמד שלושה קורסים (121,987 ו-203). הקורס שמספרו 121 שווה 3 נ\"ז, והסטודנט קיבל בו שני ציונים – 86 ו-90.\n\nכתבו פונקציה בשם bestCourse, הפונקציה מקבלת מילון \"מידע אישי\" כמתואר לעיל, ומחזירה את מספר הקורס בו ממוצע הציונים של הסטודנט הוא הגבוה ביותר (ניתן להניח שיהיה ממוצע הכי גבוה). ניתן ומומלץ להיעזר בפונקציה מהסעיף הקודם (עליכם להעתיק את הפתרון שלכם לצורך כך).",
"hints": [
"השתמשו ב־`courseAvg` מהשאלה הקודמת.",
"שומרים `best` ו־`bestAvg`, ומעדכנים כשמוצאים ממוצע גדול יותר."
],
"explain": "הפתרון שהוגש במודל השתמש במשתנה הגלובלי `pd` במקום בפרמטר `d`. כאן הפתרון מתוקן ומשתמש בפרמטר.",
"type": "code",
"starter": "def bestCourse(d):\n",
"tests": [
{
"call": "pd = {121:(3, [86,90]), 987: (5, [100,98,78]), 203:(2,[91])}\nprint(bestCourse(pd))",
"stdout": "987"
},
{
"call": "pd = {121:(4, [86,90,90,100]), 187: (2, [98,78]), 203:(5,[91]),186:(6,[90,90,88,88,90])}\nprint(bestCourse(pd))",
"stdout": "121"
}
],
"solution": "def courseAvg(d):\n    result = {}\n    for k in d:\n        grades = d[k][1]\n        result[k] = sum(grades) / len(grades)\n    return result\n\ndef bestCourse(d):\n    avgs = courseAvg(d)\n    best = None\n    bestAvg = -1\n    for k in avgs:\n        if avgs[k] > bestAvg:\n            best = k\n            bestAvg = avgs[k]\n    return best",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q5_1_3",
"level": 4,
"src": "קוויז 5.1 (מילונים), שאלה 3",
"text": "מילון \"מידע אישי\" של סטודנט הוא מילון שבו המפתחות הם מספרי הקורס, והערכים הם רשומות (tuple) כך שהפריט הראשון ב-tuple הוא מספר שלם המייצג כמה נקודות זכות (נ\"ז) הקורס, והפריט השני ב-tuple הוא רשימת הציונים של הסטודנט בקורס זה.\n\nלמשל:\n\npd = {121 : (3, [86,90]), 987 : (5, [100,98,78]), 203 : (2,[91])}\n\nמייצג מידע אישי של סטודנט מסוים, שלמד שלושה קורסים (121,987 ו-203). הקורס שמספרו 121 שווה 3 נ\"ז, והסטודנט קיבל בו שני ציונים – 86 ו-90.\n\nכתבו פונקציה studentAvg(pd) המקבלת מילון \"מידע אישי\" כמפורט לעיל, ומחשבת את הציון הממוצע המשוקלל של הסטודנט ומחזירה אותו.\n\nממוצע משוקלל של סטודנט מחושב באופן הבא, עבור כל קורס בנפרד מחשבים את ממוצע הציונים שלו באופן רגיל. לאחר מכן, כופלים את ממוצע הקורס במספר נקודות הזכות שהקורס שווה. סוכמים את כל המכפלות, ולבסוף מחלקים בסה\"כ נקודות הזכות שיש במילון. למשל, עבור המילון לעיל, שבו הממוצע של הקורס 121 הוא 88.0, וממוצע הקורס 987 הוא .092, וממוצע הקורס 203 הוא .091. יתקבל הממוצע המשוקלל הבא:\n\navg = (88.0*3+92.0*5+91.0*2) / (3+5+2) = 90.6",
"hints": [
"סכום של `ממוצע * נ\"ז` לכל קורס, חלקי סכום נקודות הזכות."
],
"type": "code",
"starter": "def studentAvg(s):\n",
"tests": [
{
"call": "pd = {121:(3, [86,90]), 987: (5, [100,98,78]), 203:(2,[91])}\nprint(round(studentAvg(pd),2))",
"stdout": "90.6"
},
{
"call": "pd = {121:(4, [86,90,90,100]), 187: (2, [98,78]), 203:(5,[91]),186:(6,[90,90,88,88,90])}\nprint(round(studentAvg(pd),2))",
"stdout": "90.13"
}
],
"solution": "def courseAvg(d):\n    result = {}\n    for k in d:\n        grades = d[k][1]\n        result[k] = sum(grades) / len(grades)\n    return result\n\ndef studentAvg(d):\n    avgs = courseAvg(d)\n    total = 0\n    credits = 0\n    for k in d:\n        c = d[k][0]\n        total = total + avgs[k] * c\n        credits = credits + c\n    return total / credits",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q5_1_4",
"level": 4,
"src": "קוויז 5.1 (מילונים), שאלה 4",
"text": "מילון \"מידע אישי\" של סטודנט הוא מילון שבו המפתחות הם מספרי הקורס, והערכים הם רשומות (tuple) כך שהפריט הראשון ב-tuple הוא מספר שלם המייצג כמה נקודות זכות (נ\"ז) הקורס, והפריט השני ב-tuple הוא רשימת הציונים של הסטודנט בקורס זה.\n\nלמשל:\n\npd = {121 : (3, [86,90]), 987 : (5, [100,98,78]), 203 : (2,[91])}\n\nמייצג מידע אישי של סטודנט מסוים, שלמד שלושה קורסים (121,987 ו-203). הקורס שמספרו 121 שווה 3 נ\"ז, והסטודנט קיבל בו שני ציונים – 86 ו-90.\n\nכתבו פונקציה minCourse אשר מקבלת מילון \"מידע אישי\" כמתואר לעיל.  הפונקציה תחזיר את מספר קורס בו הסטודנט קיבל את הציון הנמוך ביותר מבין כל הציונים שקיבל (בכל הקורסים). ניתן להניח כי כל הציונים של הסטודנט שונים זה מזה (כלומר יש ציון יחיד שהוא הכי נמוך).\n\nלמשל : עבור המילון pd  שלעיל יוחזר 987 משום שבקורס 987 הציון הנמוך ביותר מבין כל הציונים (78).",
"hints": [
"לולאה מקוננת: על הקורסים, ובתוך כל קורס על הציונים.",
"שומרים את הציון הנמוך ביותר ואת הקורס שבו הוא נמצא."
],
"type": "code",
"starter": "def minCourse(s):\n",
"tests": [
{
"call": "pd = {121:(3, [86,90]), 987: (5, [100,98,78]), 203:(2,[91])}\nprint(minCourse(pd))",
"stdout": "987"
},
{
"call": "pd = {121:(4, [86,97,95,100]), 187: (2, [98,78]), 203:(5,[91]),186:(6,[90,92,87,88,93])}\nprint(minCourse(pd))",
"stdout": "187"
}
],
"solution": "def minCourse(d):\n    best = None\n    lowest = 101\n    for k in d:\n        for g in d[k][1]:\n            if g < lowest:\n                lowest = g\n                best = k\n    return best",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
}
]
},
{
"title": "תחביר רשימות מקוצר: `list comprehension` (קוויז 5.2)",
"goal": "לכתוב ולקרוא `list comprehension`, עם `if` ועם שני `for`.",
"explain": "הביטוי `[x * 2 for x in vec]` מפעיל ביטוי על כל איבר. הביטוי `[x for x in vec if x >= 0]` מסנן. ‏`[a + b for a in L1 for b in L2]` מייצר צירופים, וה־`for` השני הוא המקונן. אותו תחביר עם `{}` נותן סט או מילון.",
"exercises": [
{
"id": "dicts_c1",
"type": "match",
"src": "מצגת CS23-comprehensions-3.3",
"text": "מה הערך? (נתון `vec = [-4, -2, 0, 2, 4]`)",
"level": 1,
"setup": "vec = [-4, -2, 0, 2, 4]",
"items": [
{
"prompt": "[x * 2 for x in vec]",
"answer": "[-8, -4, 0, 4, 8]"
},
{
"prompt": "[x for x in vec if x >= 0]",
"answer": "[0, 2, 4]"
},
{
"prompt": "[abs(x) for x in vec]",
"answer": "[4, 2, 0, 2, 4]"
},
{
"prompt": "[x ** 2 for x in range(10)]",
"answer": "[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]"
}
]
},
{
"id": "dicts_c2",
"type": "match",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף)",
"text": "מה הערך?",
"level": 2,
"setup": "ls = [('a',3,'x'),('b',5,'p'),('c',-1,'x')]\nnums = [3,6,-1,-7,5,0,99,45,-10,7]\nwords = ['We', 'are', 'studying' ,'Python']",
"items": [
{
"prompt": "[item[1] for item in ls]",
"answer": "[3, 5, -1]"
},
{
"prompt": "sorted({i[2] for i in ls})",
"answer": "['p', 'x']"
},
{
"prompt": "[i for i in nums if i > 0]",
"answer": "[3, 6, 5, 99, 45, 7]"
},
{
"prompt": "[w for w in words if w.lower()==w]",
"answer": "['are', 'studying']"
}
]
},
{
"id": "dicts_c3",
"type": "match",
"src": "מצגת CS23-comprehensions-3.3",
"text": "מה הערך? (שני `for`)",
"level": 3,
"items": [
{
"prompt": "[x for x in range(3) if x % 2 == 0]",
"answer": "[0, 2]"
},
{
"prompt": "[x ** y for x in range(3) for y in range(2) if x != y]",
"answer": "[0, 1, 1, 2]"
},
{
"prompt": "[(x, y) for x in range(3) for y in range(2) if x != y ]",
"answer": "[(0, 1), (1, 0), (2, 0), (2, 1)]"
},
{
"prompt": "[x for elem in [[1, 2, 3], [4, 5, 6], [7, 8, 9]] for x in elem]",
"answer": "[1, 2, 3, 4, 5, 6, 7, 8, 9]"
}
],
"hints": [
"ה־`for` הראשון הוא החיצוני."
]
},
{
"id": "dicts_c4",
"type": "match",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף)",
"text": "מה הערך?",
"level": 3,
"setup": "freq=[1, 2, 2, 5, 1, 4, 2, 5, 1, 2, 0, 1]\nL1 = [\"a\",\"b\",\"c\",\"d\"]\nL2 = [\"x\",\"y\",\"z\"]",
"items": [
{
"prompt": "[i for i, n in enumerate(freq) if max(freq) == n]",
"answer": "[3, 7]"
},
{
"prompt": "[fst + scnd for fst in L1 for scnd in L2]",
"answer": "['ax', 'ay', 'az', 'bx', 'by', 'bz', 'cx', 'cy', 'cz', 'dx', 'dy', 'dz']"
},
{
"prompt": "len([x+y for x in range(1,7) for y in range(1,7)])",
"answer": "36"
}
]
},
{
"id": "dicts_c5",
"type": "predict",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף)",
"text": "מה יודפס? (מילון: כמה פעמים יוצא כל סכום בהטלת שתי קוביות)",
"level": 4,
"code": "l = [x+y for x in range(1,7) for y in range(1,7)]\ns = {x+y for x in range(1,7) for y in range(1,7)}\nd = {sm:l.count(sm) for sm in s}\nprint(d)",
"answer": "{2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1}"
},
{
"id": "dicts_c6",
"type": "code",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף), תרגול 1",
"text": "נתונה הרשימה `words` (בקוד ההתחלתי). צרו (עם `list comprehension`) והדפיסו, כל אחת בשורה: רשימה של האות הראשונה של כל מילה; רשימה של האות האחרונה של כל מילה; רשימה `l` של המילים באותיות קטנות (`lower`); רשימה `u` של המילים באותיות גדולות (`upper`).",
"level": 2,
"starter": "words = [\"We\", \"are\", \"studying\" ,\"Python\"]\n",
"solution": "words = [\"We\", \"are\", \"studying\" ,\"Python\"]\nprint([w[0] for w in words])\nprint([w[-1] for w in words])\nl = [w.lower() for w in words]\nprint(l)\nu = [w.upper() for w in words]\nprint(u)",
"tests": [
{
"stdout": "['W', 'a', 's', 'P']\n['e', 'e', 'g', 'n']\n['we', 'are', 'studying', 'python']\n['WE', 'ARE', 'STUDYING', 'PYTHON']"
}
]
},
{
"id": "dicts_c7",
"type": "code",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף), תרגול 2",
"text": "נתונה הרשימה `nums = [1.25, 6.073, 89, 0.54, 4.39]`. הכינו (עם `list comprehension`) רשימה בשם `ints` שתכיל רק את החלקים השלמים של המספרים ברשימה, והדפיסו אותה.",
"level": 2,
"starter": "nums = [1.25, 6.073, 89, 0.54, 4.39]\n",
"solution": "nums = [1.25, 6.073, 89, 0.54, 4.39]\nints = [int(x) for x in nums]\nprint(ints)",
"tests": [
{
"stdout": "[1, 6, 89, 0, 4]"
}
],
"hints": [
"`int` חותך את החלק שאחרי הנקודה."
]
},
{
"id": "dicts_c8",
"type": "code",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף), תרגול 3",
"text": "נתונה הרשימה `nums = [3,6,-1,-7,5,99,45,-10,7]`. צרו (עם `list comprehension`) רשימה חדשה שתכיל רק את המספרים השליליים, והדפיסו אותה.",
"level": 2,
"starter": "nums = [3,6,-1,-7,5,99,45,-10,7]\n",
"solution": "nums = [3,6,-1,-7,5,99,45,-10,7]\nprint([x for x in nums if x < 0])",
"tests": [
{
"stdout": "[-1, -7, -10]"
}
]
},
{
"id": "dicts_c9",
"type": "code",
"src": "סיכום שיעור 12 - תחביר רשימות מקוצר (אסף), תרגול 4",
"text": "נתונה הרשימה `words` (בקוד ההתחלתי). 1. צרו רשימה חדשה שתכיל רק את המחרוזות שארוכות יותר מ־3. 2. צרו רשימה חדשה שתכיל רק את המחרוזות שיש בהן לפחות אחת מהאותיות `{\"i\",\"r\",\"a\"}`. הדפיסו את שתי הרשימות, כל אחת בשורה.",
"level": 3,
"starter": "words = [\"We\", \"are\", \"studying\" ,\"Python\"]\n",
"solution": "words = [\"We\", \"are\", \"studying\" ,\"Python\"]\nprint([w for w in words if len(w) > 3])\nprint([w for w in words if set(w) & {\"i\",\"r\",\"a\"}])",
"tests": [
{
"stdout": "['studying', 'Python']\n['are', 'studying']"
}
],
"hints": [
"לסעיף 2: חיתוך בין `set(w)` לבין סט האותיות לא ריק."
]
},
{
"id": "q5_2_1",
"level": 4,
"src": "קוויז 5.2 (list comprehension), שאלה 1",
"text": "Write a function f8_1(n1, n2) that given 2 positive integers n1<n2, uses list comprehension to create and return a list of inner lists, where in each inner list there are 3 numbers such that [ 2*x, x**2 - 1, x**3 + 1] for the odd x’s in the range(n1, n2 + 1) .\n\nFor example :\n\nf8_1(1, 2) ==> [[2, 0, 2]]\n\nf8_1(3, 6) ==> [[6, 8, 28], [10, 24, 126]]\n\nf8_1(2,11) ==> [[6, 8, 28], [10, 24, 126], [14, 48, 344], [18, 80, 730], [22, 120, 1332]]",
"hints": [
"`range(n1, n2 + 1)` עם `if x % 2 == 1`."
],
"type": "code",
"starter": "def f8_1(n1,n2):",
"tests": [
{
"call": "print(f8_1(1, 2))",
"stdout": "[[2, 0, 2]]"
},
{
"call": "print(f8_1(3, 6))",
"stdout": "[[6, 8, 28], [10, 24, 126]]"
},
{
"call": "print(f8_1(2,11))",
"stdout": "[[6, 8, 28], [10, 24, 126], [14, 48, 344], [18, 80, 730], [22, 120, 1332]]"
}
],
"solution": "def f8_1(n1, n2):\n    return [[2*x, x**2 - 1, x**3 + 1] for x in range(n1, n2 + 1) if x % 2 == 1]",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q5_2_2",
"level": 4,
"src": "קוויז 5.2 (list comprehension), שאלה 2",
"text": "Write a function f8_2(L1,L2,L3) that gets 3 different lists of integers, of equal lengths: L1, L2, L3 ,\n\nand uses list comprehension to create a list of inner lists of the format: [x, y, z] ,\n\n where x, y, z are from L1, L2, L3 , respectively, and they fulfill the conditions: x > y , and x > z , and y > 2*z .\n\nExamples:\n\nf8_2([2, 8, 1],[5, 0, 9],[-1, 21, -3])\n\n==> [[2, 0, -1],[2, 0, -3], [8, 5, -1], [8, 5, -3],[8, 0, -1], [8, 0, -3], [1, 0, -1], [1, 0, -3]]",
"hints": [
"שלושה `for` ברצף, ואחריהם `if` עם שלושת התנאים."
],
"type": "code",
"starter": "def f8_2(L1, L2, L3):",
"tests": [
{
"call": "print(f8_2([2, 8, 1],[5, 0, 9],[-1, 21, -3]))",
"stdout": "[[2, 0, -1], [2, 0, -3], [8, 5, -1], [8, 5, -3], [8, 0, -1], [8, 0, -3], [1, 0, -1], [1, 0, -3]]"
},
{
"call": "print(f8_2([2,4,1],[3,0,4],[-1,9,3]))",
"stdout": "[[2, 0, -1], [4, 3, -1], [4, 0, -1], [1, 0, -1]]"
},
{
"call": "print(f8_2([0,1,0],[1,0,2],[-1,2,1]))",
"stdout": "[[1, 0, -1]]"
},
{
"call": "print(f8_2([4,5],[2,3],[3,1]))",
"stdout": "[[4, 3, 1], [5, 3, 1]]"
},
{
"call": "print(f8_2([2,5],[1,3],[2,1]))",
"stdout": "[[5, 3, 1]]"
},
{
"call": "print(f8_2([1,0,1],[0,1,0],[0,0,2]))",
"stdout": "[]"
}
],
"solution": "def f8_2(L1, L2, L3):\n    return [[x, y, z] for x in L1 for y in L2 for z in L3\n            if x > y and x > z and y > 2*z]",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
},
{
"id": "q5_2_3",
"level": 4,
"src": "קוויז 5.2 (list comprehension), שאלה 3",
"text": " תת-מחרוזת-מספר, היא תת-מחרוזת שבה כל התווים הם ספרות והיא מוקפת משני צדדיה בתווים שאינם ספרות (או בתחילת או סיום המחרוזת).\n\nלמשל, אם המחרוזת היא: \"A32b76x141y07\".\n\nתת-מחרוזת-מספר בה: \"32\", \"76\", \"141\", \"07\". יש לשים לב כי \"14\" ו-\"41\" אינם נחשבים תת-מחרוזת-מספר.\n\nנקרא לתת-מחרוזת-מספר \"עשירייה\" אם הוא בדיוק באורך 2 ולא מתחיל ב-0.\n\nעבור המחרוזת לעיל העשיריות הן: \"76\", \"32\".\n\n\"141\" אינו עשירייה כי אורכו גדול מ-3.  \"07\" אינו עשירייה כי הוא מתחיל ב-0.\n\nכתבו פונקציה count_tenz(s) המקבלת כפרמטר מחרוזת s. הפונקציה מחזירה tuple (רשומה) עם שני פריטים:\n\nהפריט הראשון: כמה עשיריות יש במחרוזת. הפריט השני: רשימה עם כל התת-מחרוזת-מספר במחרוזת.",
"hints": [
"עוברים תו אחר תו ובונים מחרוזת `current` של ספרות. כשמגיע תו שאינו ספרה — שומרים אותה ומאפסים.",
"אל תשכחו לשמור את `current` גם אחרי הלולאה."
],
"type": "code",
"starter": "def count_tenz(s):",
"tests": [
{
"call": "print(count_tenz('1'))",
"stdout": "(0, ['1'])"
},
{
"call": "print(count_tenz('23'))",
"stdout": "(1, ['23'])"
},
{
"call": "print(count_tenz('a2b34'))",
"stdout": "(1, ['2', '34'])"
},
{
"call": "print(count_tenz('12a34b567c89'))",
"stdout": "(3, ['12', '34', '567', '89'])"
},
{
"call": "print(count_tenz('1 2 a b 3 4'))",
"stdout": "(0, ['1', '2', '3', '4'])"
},
{
"call": "print(count_tenz(''))",
"stdout": "(0, [])"
}
],
"solution": "def count_tenz(s):\n    numbers = []\n    current = \"\"\n    for ch in s:\n        if ch.isdigit():\n            current = current + ch\n        else:\n            if current != \"\":\n                numbers.append(current)\n            current = \"\"\n    if current != \"\":\n        numbers.append(current)\n\n    count = 0\n    for num in numbers:\n        if len(num) == 2 and num[0] != \"0\":\n            count = count + 1\n\n    return (count, numbers)",
"solution_note": "הפתרון שהוגש במודל ועבר את כל הבדיקות"
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור את השאלות הקשות של שאלות החזרה ותרגיל 5 על מילונים, סטים ו־`comprehension`.",
"explain": "בשאלות החזרה (חלק א) ביקשו למצוא ערכים שיגרמו לקוד להדפיס תוצאה מסוימת. כאן הקוד מופיע עם הערכים מהפתרון הרשמי, ואתה כותב מה יודפס. בחלק ב יש שאלות תכנות.",
"exercises": [
{
"id": "dicts_x1",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א2 (על בסיס)",
"text": "בשאלה ביקשו `t, n` כך שיתקבל `'ios'`. הנה הקוד עם הערכים מהפתרון (הוספנו `print`). מה יודפס?",
"level": 5,
"code": "t = \"iosi\"\nn = 5\nls = {x : y for x in list(t) for y in sorted(range(n)) if y < n}\nprint(ls)\nprint(\"\".join(ls))",
"hints": [
"מפתח שחוזר מקבל את הערך האחרון שהוצב בו.",
"`join` על מילון מחבר את המפתחות."
],
"answer": "{'i': 4, 'o': 4, 's': 4}\nios"
},
{
"id": "dicts_x2",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א5",
"text": "בשאלה ביקשו מחרוזת `s` כך שיודפס `{1 : ('3', 4)}`. הנה הקוד עם הערך מהפתרון. מה יודפס?",
"level": 5,
"code": "s = '331'\nld=[{i:(j, int(j)+1)} for i,j in enumerate(reversed( list(s))) if 0 <=int(j)<=4 ]\nprint(ld)\nprint(ld[1])",
"answer": "[{0: ('1', 2)}, {1: ('3', 4)}, {2: ('3', 4)}]\n{1: ('3', 4)}"
},
{
"id": "dicts_x3",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א8",
"text": "בשאלה ביקשו רשימה `b` של שלושה שלמים שונים כך שיודפס `[(0,6)]`. הנה הקוד עם הערך מהפתרון. מה יודפס?",
"level": 5,
"code": "a = [2, 3, 4]\nb = [5, 3, 1]\nd = [(y - x, y + x) for x, y in reversed(list(zip(a, b))) if abs(x - y) <= 2]\nprint(d)",
"hints": [
"`zip(a, b)` נותן `(2, 5), (3, 3), (4, 1)`."
],
"answer": "[(0, 6)]"
},
{
"id": "dicts_x4",
"type": "code",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה ב6",
"text": "כתבו פונקציה `f6(st)` אשר מקבלת מחרוזת `st` שכל איבר בה הוא `0` או `1`, ובונה ומחזירה קבוצה (`set`) של שלמים. עוברים על `st` משמאל לימין:\n- אם הספרה הראשונה היא `0`, נכנס לקבוצה המספר הזוגי מבין `len(st)` ו־`len(st)+1`. אם היא `1`, נכנס האי־זוגי מביניהם.\n- לכל ספרה אחרת: נסמן ב־`last` את המספר האחרון שנכנס. אם הספרה היא `0`, נכנס הזוגי מבין `last+1` ו־`last+2`. אם היא `1`, נכנס האי־זוגי מביניהם.\nדוגמאות: `f6('10')` נותן `{3,4}`, ‏`f6('01')` נותן `{2,3}`, ‏`f6('0010')` נותן `{4,6,7,8}`, ‏`f6('')` נותן קבוצה ריקה.",
"level": 5,
"starter": "def f6(st):\n    ",
"solution": "def f6(st):\n    n=len(st)\n    liz=[]\n    for i, j in enumerate(st):\n        if i == 0:\n            if n%2 == int(j) :\n                liz.append(n)\n            else :\n                liz.append(n+1)\n            last = liz[-1]\n        else:\n            if last%2 == int(j):\n                liz.append(last+2)\n            else :\n                liz.append(last+1)\n            last = liz[-1]\n    return set(liz)\n",
"tests": [
{
"call": "f6('101')",
"expected": "{3, 4, 5}"
},
{
"call": "f6('10')",
"expected": "{3, 4}"
},
{
"call": "f6('01')",
"expected": "{2, 3}"
},
{
"call": "f6('1')",
"expected": "{1}"
},
{
"call": "f6('0')",
"expected": "{2}"
},
{
"call": "f6('')",
"expected": "set()"
},
{
"call": "f6('0101')",
"expected": "{4, 5, 6, 7}"
},
{
"call": "f6('0010')",
"expected": "{4, 6, 7, 8}"
},
{
"call": "f6('0010011')",
"expected": "{8, 10, 11, 12, 14, 15, 17}"
},
{
"call": "f6('1110110')",
"expected": "{7, 9, 11, 12, 13, 15, 16}"
},
{
"call": "f6('00101011')",
"expected": "{8, 10, 11, 12, 13, 14, 15, 17}"
}
],
"hints": [
"`enumerate(st)` נותן גם את המקום, כדי לזהות את הספרה הראשונה.",
"אם `last % 2 == int(j)` אז `last+1` הוא מהזוגיות הלא נכונה, ולכן נכנס `last+2`."
],
"explain": "זה הפתרון הרשמי (`Solution1`). בקובץ הדוגמאות נקראות `f5` בטעות."
},
{
"id": "dicts_x5",
"type": "code",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה ב7",
"text": "נייצג `tuple` של שלמים אי־שליליים על ידי מחרוזת של `0` ו־`1`: לכל מספר, אם הוא זוגי נצרף `0` ואם אי־זוגי נצרף `1`. למשל `(11, 32, 41, 51)` נותן `'1011'`, ו־`()` נותן `''`.\nכתבו פונקציה `f7(L)` המקבלת רשימה `L` שאיבריה הם `tuple`־ים ו/או קבוצות של `tuple`־ים, ומחזירה מילון `D`: הערכים הם ה־`tuple`־ים מ־`L`, והמפתח של כל אחד הוא `tuple` של שני איברים — המחרוזת המייצגת אותו, והאינדקס שלו ב־`L` (אם הוא בתוך קבוצה — האינדקס של הקבוצה). יש לכתוב ולהשתמש בפונקציית העזר `f7_1(tup, ind)` שמחזירה את המפתח.\nדוגמה: עבור `L1 = [(), (1,), (1, 2, 3), {(2, 3), (), (7,)}, set(), (4, 5)]` יוחזר `{('', 0): (), ('1', 1): (1,), ('101', 2): (1, 2, 3), ('01', 3): (2, 3), ('1', 3): (7,), ('', 3): (), ('01', 5): (4, 5)}`, ועבור `[]` יוחזר `{}`.",
"level": 5,
"starter": "def f7_1(tup, ind):\n    \n\ndef f7(L):\n    ",
"solution": "def f7_1(tup, ind):\n    kstr = ''\n    if len(tup) == 0:\n        return ('', ind)\n    else:\n        for n in tup:\n            kstr += str(n % 2)\n        return kstr, ind\n\ndef f7(L):\n    D = {}\n    if len(L) == 0:\n        return D\n    for ind,tup in enumerate(L):\n        if isinstance(tup, tuple):\n            D[f7_1(tup, ind)] = tup\n        elif isinstance(tup, set) and len(tup) != 0 :\n            for t in tup:\n                D[f7_1(t, ind)] = t\n    return D\n",
"tests": [
{
"call": "f7([])",
"expected": "{}"
},
{
"call": "f7([(), (1,), (1, 2, 3), {(2, 3), (), (7,)}, set(), (4, 5)])",
"expected": "{('', 0): (), ('1', 1): (1,), ('101', 2): (1, 2, 3), ('01', 3): (2, 3), ('1', 3): (7,), ('', 3): (), ('01', 5): (4, 5)}"
},
{
"call": "f7_1((11, 32, 41, 51), 0)",
"expected": "('1011', 0)"
}
],
"hints": [
"`enumerate(L)` נותן אינדקס ואיבר.",
"בודקים עם `isinstance(x, tuple)` ו־`isinstance(x, set)`.",
"ב־`f7_1`: `str(n % 2)` לכל מספר."
],
"explain": "זה הפתרון הרשמי. בקובץ הפתרון הפונקציה נקראת בטעות `f5_1` בתוך `f7`; כאן התיקון ל־`f7_1`."
},
{
"id": "dicts_x6",
"type": "code",
"src": "RevisionQuestions.py, שאלה 1",
"text": "כתבו פונקציה `pythagoreanTriples(n)` שמקבלת מספר חיובי `n` ומחזירה (עם `list comprehension`) רשימה של כל השלשות הפיתגוריות `(a, b, c)` שבהן `a**2 + b**2 == c**2` ו־`a < b < c < n`, לפי סדר הלולאות `a`, `b`, `c`.",
"level": 5,
"starter": "def pythagoreanTriples(n):\n    ",
"solution": "def pythagoreanTriples(n):\n    return [(a,b,c) for a in range(1,n) for b in range(a+1,n) for c in range(b+1,n) if a**2 + b**2 == c**2]\n",
"tests": [
{
"call": "pythagoreanTriples(55)",
"expected": "[(3, 4, 5), (5, 12, 13), (6, 8, 10), (7, 24, 25), (8, 15, 17), (9, 12, 15), (9, 40, 41), (10, 24, 26), (12, 16, 20), (12, 35, 37), (14, 48, 50), (15, 20, 25), (15, 36, 39), (16, 30, 34), (18, 24, 30), (20, 21, 29), (20, 48, 52), (21, 28, 35), (24, 32, 40), (24, 45, 51), (27, 36, 45), (28, 45, 53), (30, 40, 50)]"
}
],
"hints": [
"שלושה `for`: `b` מתחיל מ־`a+1` ו־`c` מתחיל מ־`b+1`."
]
},
{
"id": "hw5_1",
"type": "code",
"level": 5,
"src": "תרגיל 5, שאלה 1",
"text": "תרגיל 5\n\nעבור k שלם חיובי, נגדיר את ההיקף  ה-k-י של מטריצה ריבועית n*n \n\nלהיות מסלול שעובר בשורות: k-1, n-k ובעמודות k-1, n-k.\n\nכתבו את הפונקציה (periMatrix(n, k  אשר מקבלת שני מספרים שלמים  n ,k \n\nהמקיימים  (n+1)//2 >= k > 0 ויוצרת מטריצה בגודל n*n של אפסים, שבה לאורך מסלול ההיקף ה k-י \n\nיכתבו המספרים מ1  עד  (n-2*k+1)*4 (לפי סדר) ורק את המספר 1 במקרה הקצה .\n\nהמספרים יתחילו בפינה השמאלית העליונה וימשיכו עם כיוון השעון. \n\nהפונקציה תחזיר את המטריצה שיצרה.\n\n* הערה: אין צורך לבצע הדפסות בתוך הפונקציה. \nהטסט אחראי להדפסת המטריצה ע\"י קריאה לפונקציית העזר print_mat(matrix)\nשמדפיסה את המטריצה שנוצרה ע\"י (periMatrix(n, k\n\n* ראו דוגמאות:",
"starter": "# Write your code here:\ndef periMatrix(n, k):\n\n\n\n\n\n\n\n\n\n\n# Do not delete\ndef print_mat(matrix):\n for row in matrix:\n print(\" \".join(str(num).rjust(2) for num in row))\n",
"tests": [
{
"call": "print_mat(periMatrix(5, 1))",
"stdout": " 1  2  3  4  5\n16  0  0  0  6\n15  0  0  0  7\n14  0  0  0  8\n13 12 11 10  9"
},
{
"call": "print_mat(periMatrix(5, 2))",
"stdout": " 0  0  0  0  0\n 0  1  2  3  0\n 0  8  0  4  0\n 0  7  6  5  0\n 0  0  0  0  0"
},
{
"call": "print_mat(periMatrix(5, 3))",
"stdout": " 0  0  0  0  0\n 0  0  0  0  0\n 0  0  1  0  0\n 0  0  0  0  0\n 0  0  0  0  0"
},
{
"call": "print_mat(periMatrix(6, 1))",
"stdout": " 1  2  3  4  5  6\n20  0  0  0  0  7\n19  0  0  0  0  8\n18  0  0  0  0  9\n17  0  0  0  0 10\n16 15 14 13 12 11"
},
{
"call": "print_mat(periMatrix(6, 2))",
"stdout": " 0  0  0  0  0  0\n 0  1  2  3  4  0\n 0 12  0  0  5  0\n 0 11  0  0  6  0\n 0 10  9  8  7  0\n 0  0  0  0  0  0"
},
{
"call": "print_mat(periMatrix(6, 3))",
"stdout": " 0  0  0  0  0  0\n 0  0  0  0  0  0\n 0  0  1  2  0  0\n 0  0  4  3  0  0\n 0  0  0  0  0  0\n 0  0  0  0  0  0"
}
],
"solution": "def periMatrix(n, k):\n    mat = [[0] * n for _ in range(n)]\n    top = k - 1\n    bottom = n - k\n    if top == bottom:\n        mat[top][top] = 1\n        return mat\n    num = 1\n    for c in range(top, bottom):\n        mat[top][c] = num\n        num += 1\n    for r in range(top, bottom):\n        mat[r][bottom] = num\n        num += 1\n    for c in range(bottom, top, -1):\n        mat[bottom][c] = num\n        num += 1\n    for r in range(bottom, top, -1):\n        mat[r][top] = num\n        num += 1\n    return mat\n\n\n# Do not delete\ndef print_mat(matrix):\n    for row in matrix:\n        print(\" \".join(str(num).rjust(2) for num in row))\n",
"constraints": [
"(n+1)//2 >= k > 0",
"המספרים 1 עד (n-2*k+1)*4 לפי סדר, ורק 1 במקרה הקצה",
"מתחילים בפינה השמאלית העליונה, עם כיוון השעון",
"אין להדפיס בתוך הפונקציה; הפונקציה מחזירה את המטריצה",
"print_mat נתונה – Do not delete"
],
"hints": [
"מתחילים ממטריצה של אפסים: `[[0] * n for _ in range(n)]`.",
"השורה העליונה היא `k-1` והתחתונה `n-k`. אם הן שוות — רק `1` באמצע.",
"ארבע לולאות לפי כיוון השעון: ימינה, למטה, שמאלה, למעלה."
]
}
]
}
]
},
{
"id": "alias",
"title": "רשומות (`tuple`), שינוי במקום והעתקות",
"lecture": "הרצאה 4 · תרגיל 6 שאלה 3",
"heavy": true,
"goal": "לעבוד עם `tuple` (אריזה, פריקה, `singleton`), להבחין בין מתודה שמשנה במקום לבין פונקציה שמחזירה עותק, ולדעת מתי שני שמות מצביעים על אותו אובייקט: `aliasing`, `is`, העתקה רדודה ועמוקה, ופונקציות שמשנות את הארגומנט.",
"intro": {
"defs": [
{
"term": "רשומה (`tuple`)",
"def": "סדרה סדורה של ערכים מופרדים בפסיקים, שאי אפשר לשנות (המונח `immutable`): אי אפשר לשנות איבר, להוסיף או למחוק. אפשר ליצור עם סוגריים או בלי, ובהדפסה תמיד יש סוגריים.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"term": "רשומה עם איבר `mutable`",
"def": "אם בתוך `tuple` יש רשימה, אפשר לשנות את הרשימה עצמה (להוסיף ולמחוק ממנה), אבל אי אפשר להוציא את הרשימה מה־`tuple`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"term": "רשומה ריקה ו־`singleton`",
"def": "רשומה ריקה: `()`. רשומה עם איבר אחד צריכה פסיק אחרי האיבר: `'hello',` או `(2.3,)`. סוגריים בלבד סביב ערך אחד אינם יוצרים `tuple`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"term": "אריזה ופריקה (`packing` / `unpacking`)",
"def": "ההשמה `t = 45, 32, 'ety'` אורזת ערכים ל־`tuple`. הפעולה ההפוכה `x, y, z = t` פורקת, וצריך בצד שמאל בדיוק כמה משתנים כמו איברים. השמה מרובה `a, b = b, a + b` היא אריזה ואז פריקה.",
"src": "מצגת CS23-loops-2.4"
},
{
"term": "מתודות מול פונקציות",
"def": "המתודות `sort` ו־`reverse` משנות את הרשימה עצמה ומחזירות `None`. הפונקציות `sorted` ו־`reversed` לא משנות את המקור: ‏`sorted` מחזירה רשימה חדשה, ו־`reversed` מחזירה איטרטור. גם `append` ו־`extend` מחזירות `None`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"term": "כינוי (`Aliasing`)",
"def": "קשירה של שם נוסף לאותו אובייקט. אחרי `d = c` השמות `c` ו־`d` הם שני שמות של אותו אובייקט, ושינוי דרך אחד נראה גם דרך השני.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"term": "האופרטור `is`",
"def": "בודק אם שני השמות מצביעים על אותו אובייקט (אותו `id`). הביטוי `==` בודק רק אם הערכים שווים.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"term": "העתקה רדודה (`Shallow copy`)",
"def": "העתק של מבנה האוסף בלבד, לא של האיברים: שני האוספים חולקים את אותם איברים. דרכים: `L[:]`, ‏`L.copy()`, ‏`list(L)`, ‏`[i for i in L]`, ‏`L + []`, ‏`L * 1`, ‏`copy(L)` מהמודול `copy`.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"term": "העתקה עמוקה (`Deep copy`)",
"def": "כל הרכיבים שונים: גם האוסף הראשי וגם האיברים שבתוכו משוכפלים ולא משותפים. כותבים `from copy import deepcopy` ואז `f = deepcopy(c)`.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"term": "ארגומנטים `mutable`",
"def": "פרמטר של פונקציה מצביע על אותו אובייקט שהועבר. אובייקט המונח `immutable` (מספר, מחרוזת, `tuple`) לא ישתנה מחוץ לפונקציה. אובייקט mutable (רשימה) שמשנים בתוך הפונקציה — השינוי נראה גם בחוץ.",
"src": "מצגת CS23-functions-4.2"
},
{
"term": "ערך ברירת מחדל",
"def": "ערכי ברירת המחדל של פרמטרים מחושבים פעם אחת, כשמגדירים את הפונקציה. אם ברירת המחדל היא רשימה, היא נשמרת בין קריאות. כדי להימנע מזה כותבים `items = None` ובודקים בתוך הפונקציה.",
"src": "מצגת CS23-functions-4.2"
}
],
"pitfalls": [
{
"text": "השמה לאיבר של `tuple`, למשל `t[1] = 10`, נותנת `TypeError`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"text": "הביטוי `('x')` אינו `tuple` — צריך פסיק: `('x',)`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"text": "הפקודה `x = L.sort()` שמה ב־`x` את `None`, ו־`print([1, 2].append(3))` מדפיס `None`.",
"src": "מצגת CS23-Tuples-Lists-4.1"
},
{
"text": "ההשמה `K = L` לא מעתיקה: שני השמות מצביעים על אותה רשימה, ושינוי דרך `K` נראה ב־`L`.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"text": "העתקה רדודה `L[:]` חולקת את הרשימות הפנימיות: שינוי `L1[2][0]` משנה גם את `L`.",
"src": "מצגת CS23-aliasing-copying-4.3"
},
{
"text": "הביטוי `[[0] * 3] * 3` יוצר שלוש הפניות לאותה רשימה פנימית, ולכן `x[1][2] = 7` משנה את כל השורות.",
"src": "מצגת CS23-aliasing-copying-4.3"
}
]
},
"steps": [
{
"title": "רשומות: יצירה, `singleton`, אריזה ופריקה",
"goal": "ליצור `tuple`, לזהות `singleton`, ולפרוק ערכים למשתנים.",
"explain": "מה שיוצר `tuple` הוא הפסיק, לא הסוגריים. בפריקה צריך מספר משתנים שווה למספר האיברים. אפשר לשנות רשימה שבתוך `tuple`, אבל לא את ה־`tuple` עצמו.",
"exercises": [
{
"id": "alias_t1",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 1,
"code": "single1 = -1.6 ,\nsingle2 = (2.3 ,)\nsingle3 = 'hello',\nprint(single1)\nprint(single2)\nprint(len(single3))\nprint(len(single3[0]))\nempty = ()\nprint(len(empty))\nprint(empty)",
"hints": [
"`single3` הוא `tuple` עם איבר אחד: המחרוזת `'hello'`."
],
"answer": "(-1.6,)\n(2.3,)\n1\n5\n0\n()"
},
{
"id": "alias_t2",
"type": "match",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה הטיפוס? (אם יש שגיאה, כתבו את שם השגיאה)",
"level": 1,
"items": [
{
"prompt": "type(('x'))",
"answer": "str"
},
{
"prompt": "type(('x',))",
"answer": "tuple"
},
{
"prompt": "tuple(512)",
"answer": "TypeError"
}
],
"hints": [
"מספר אינו `container`, ולכן אי אפשר להפוך אותו ל־`tuple`."
]
},
{
"id": "alias_t3",
"type": "predict",
"src": "מצגת CS23-loops-2.4",
"text": "מה יודפס?",
"level": 1,
"code": "t = 45, 32, 'ety'\nx, y, z = t\nprint(x, y, z)\na, b, c, d = 11, 'a', [ -3], ( 2,)\nprint(a, b, c, d)",
"answer": "45 32 ety\n11 a [-3] (2,)"
},
{
"id": "alias_t4",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס?",
"level": 2,
"code": "a, b, *c = range(5)\nprint(a,b,c)\na, b, *c = \"Jerusalem\"\nprint(a,b,c)",
"hints": [
"`*c` אוסף לרשימה את כל מה שנשאר."
],
"answer": "0 1 [2, 3, 4]\nJ e ['r', 'u', 's', 'a', 'l', 'e', 'm']"
},
{
"id": "alias_t5",
"type": "predict",
"src": "מצגת CS23-refactoring-nested-for-3.1",
"text": "מה יודפס?",
"level": 2,
"code": "for a,b,c in (\"Hyi\",\"Bye\"):\n    print(a,b,c)\nfor a,b in \"hI bY\".split():\n    print(a,b)",
"answer": "H y i\nB y e\nh I\nb Y"
},
{
"id": "alias_t6",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס?",
"level": 2,
"code": "T = (1, 2, 'a', 'b', 3)\nsum = 0\nfor i in T:\n    if isinstance(i, int):\n        sum += i\nprint ('the sum is:', sum)",
"answer": "the sum is: 6"
},
{
"id": "alias_t7",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס? (הקוד נכשל בשורה האחרונה. כתבו גם את שורת השגיאה)",
"level": 3,
"code": "T = (1,['a', 3])\nT[1][0] = 100\nprint(T)\ndel T[1][1]\ndel T[1][0]\nT[1].append('moshe')\nprint(T)\ndel T[1]",
"expect_error": true,
"hints": [
"`T[1]` הוא רשימה, ואותה מותר לשנות.",
"למחוק איבר מה־`tuple` עצמו אסור."
],
"answer": "(1, [100, 3])\n(1, ['moshe'])\nTypeError: 'tuple' object doesn't support item deletion",
"accept": [
"(1, [100, 3])\n(1, ['moshe'])\nTypeError"
]
},
{
"id": "alias_t8",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס? (הקוד מהמצגת שמדפיס את האיברים של הרשימות והרשומות הפנימיות)",
"level": 3,
"code": "T=(1, 2, ['x', 'y'], ['a', 'b'], (22, 33))\nprint (\"printing inner tuples and lists elements:\")\nfor i in T:\n    if isinstance(i, (tuple, list)) :\n        for j in i:\n            print (j, end = ' ')",
"answer": "printing inner tuples and lists elements:\nx y a b 22 33"
}
]
},
{
"title": "מתודות שמשנות במקום מול פונקציות שמחזירות חדש",
"goal": "לדעת מה מחזירה כל פעולה, ומה קורה לרשימה המקורית.",
"explain": "המתודות `append`, `extend`, `sort` ו־`reverse` משנות את הרשימה ומחזירות `None`. הפונקציה `sorted` מחזירה רשימה חדשה. האופרטור `+=` על רשימה משנה אותה במקום ומקבל כל `iterable`, אבל `+` דורש שני צדדים מאותו טיפוס סדרה.",
"exercises": [
{
"id": "alias_m1",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס?",
"level": 1,
"code": "L1 = [1, 2]\nprint(L1.append(3))\nprint(L1)",
"answer": "None\n[1, 2, 3]"
},
{
"id": "alias_m2",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס?",
"level": 3,
"code": "Lst = [1, 2, 3]\nLst.append(Lst.append(()))\nprint(Lst)",
"hints": [
"קודם מתבצע ה־`append` הפנימי. מה הוא מחזיר?"
],
"explain": "`()` נוסף על ידי ה־`append` הפנימי, ו־`None` הוא הערך שה־`append` הפנימי החזיר.",
"answer": "[1, 2, 3, (), None]"
},
{
"id": "alias_m3",
"type": "predict",
"src": "מצגת CS23-Tuples-Lists-4.1",
"text": "מה יודפס? (כתבו גם את שורת השגיאה)",
"level": 3,
"code": "L6 = ['a', 2, 'bc', -3]\nprint(L6)\nL6.sort()",
"expect_error": true,
"hints": [
"בפייתון 3 אי אפשר למיין רשימה עם טיפוסים מעורבים."
],
"answer": "['a', 2, 'bc', -3]\nTypeError: '<' not supported between instances of 'int' and 'str'",
"accept": [
"['a', 2, 'bc', -3]\nTypeError"
]
},
{
"id": "alias_m4",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס? (האופרטור `+=` על רשימה עם `iterable` שונה)",
"level": 3,
"code": "s = [1, 2]\nt3 = \"Not Now\"\ns += t3\nprint(\"s:\", s)\ns = [1, 2]\nt4 = 'a',1, ('b', ),-2\ns += t4\nprint(\"s:\", s)\ns = [1, 2]\nt5 = range(10,101,25)\ns += t5\nprint(\"s:\", s)",
"hints": [
"`s += t` על רשימה הוא כמו `s.extend(t)`."
],
"answer": "s: [1, 2, 'N', 'o', 't', ' ', 'N', 'o', 'w']\ns: [1, 2, 'a', 1, ('b',), -2]\ns: [1, 2, 10, 35, 60, 85]"
},
{
"id": "alias_m5",
"type": "match",
"src": "מצגת CS23-functions-4.2",
"text": "מה הערך? (אם יש שגיאה, כתבו את שם השגיאה)",
"level": 3,
"items": [
{
"prompt": "s = 2,; t = 'a', 'b', (3,); s + t",
"answer": "(2, 'a', 'b', (3,))"
},
{
"prompt": "[1, 2] + {'a':1}",
"answer": "TypeError"
},
{
"prompt": "{1, 2} + {'a', 1}",
"answer": "TypeError"
}
],
"hints": [
"`+` משרשר רק שתי סדרות מאותו טיפוס. מילון וסט אינם סדרות."
]
}
]
},
{
"title": "כינוי (`Aliasing`), `is` ו־`==`",
"goal": "לזהות מתי שני שמות הם אותו אובייקט, ומה קורה כשמשנים אותו.",
"explain": "ההשמה `d = c` לא יוצרת אובייקט חדש — היא נותנת שם נוסף. אם האובייקט `mutable` ומשנים אותו במקום, השינוי נראה דרך שני השמות. הביטוי `+=` על מחרוזת יוצר מחרוזת חדשה, אבל על רשימה משנה את אותה רשימה.",
"exercises": [
{
"id": "alias_a1",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 1,
"code": "L = [1, 2]\nK = L\nK.append('iosi')\nprint(K, L)",
"answer": "[1, 2, 'iosi'] [1, 2, 'iosi']"
},
{
"id": "alias_a2",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 2,
"code": "a = 1000\nb = a\nprint(a is b)\nprint(a == b)\nc = [[1], {2, 4}]\nd = c\nprint(c is d)\nprint(c[0] is d[0])\nprint(c[1] is d[1])",
"answer": "True\nTrue\nTrue\nTrue\nTrue"
},
{
"id": "alias_a3",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 3,
"code": "st = 'Ety'\nlst = [1, 2]\nst1 = st\nlst1 = lst\nst += 'x'\nlst += [5]\nprint(\"st:\", st, \" st1:\", st1)\nprint(\"lst:\", lst, \" lst1\", lst1)",
"hints": [
"מחרוזת היא המונח `immutable`: `st += 'x'` יוצר מחרוזת חדשה ו־`st` מצביע עליה.",
"ברשימה `+=` משנה את אותו אובייקט."
],
"answer": "st: Etyx  st1: Ety\nlst: [1, 2, 5]  lst1 [1, 2, 5]"
},
{
"id": "alias_a4",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 2,
"code": "n = 2\nst = 'Iosi'\nlst = ['abc', (), -4.5, ('x', )]\nlst[1] = \"Moshe\"\nprint(lst)",
"answer": "['abc', 'Moshe', -4.5, ('x',)]"
}
]
},
{
"title": "העתקה רדודה מול עמוקה",
"goal": "לדעת מה משותף בין המקור לעותק בכל סוג העתקה.",
"explain": "בהעתקה רדודה יש רשימה ראשית חדשה, אבל האיברים בתוכה הם אותם אובייקטים. החלפת איבר בעותק לא משפיעה על המקור, אבל שינוי בתוך איבר `mutable` משותף כן משפיע. הביטוי `deepcopy` משכפל גם את האיברים.",
"exercises": [
{
"id": "alias_c1",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 2,
"code": "L = [1, 2, [3]]\nL1 = L[:]\nL1[2][0] = 'iosi'\nprint(L, L1)",
"answer": "[1, 2, ['iosi']] [1, 2, ['iosi']]"
},
{
"id": "alias_c2",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 2,
"code": "oldList = ['a', [22], ('b',)]\nnewList = oldList[:]\nprint(oldList is newList)\nprint(oldList[1] is newList[1])\nnewList[0] = 'z'\nnewList[1].append(33)\nprint(oldList)",
"answer": "False\nTrue\n['a', [22, 33], ('b',)]"
},
{
"id": "alias_c3",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 3,
"code": "from copy import copy\nc = [[300, 400], {\"Huji\":(21, -8), \"Tau\":range(48)}]\ne = copy(c)\ne[0] = 1000\nprint(c[0] is e[0])\nprint(c[1] is e[1])\nprint(c[0])",
"answer": "False\nTrue\n[300, 400]"
},
{
"id": "alias_c4",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 2,
"code": "from copy import deepcopy\nc = [[1], {2, 4}]\nf = deepcopy(c)\nprint(c is f)\nprint(c[0] is f[0])\nprint(c[1] is f[1])",
"answer": "False\nFalse\nFalse"
},
{
"id": "alias_c5",
"type": "predict",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "מה יודפס?",
"level": 3,
"code": "x = [[0] * 3] * 3\nx[1][2] = 7\nprint('x:', x)\ny = [[0,0,0], [0,0,0], [0,0,0]]\ny[1][2] = 7\nprint('y:', y)",
"hints": [
"ב־`x` שלוש השורות הן אותה רשימה."
],
"answer": "x: [[0, 0, 7], [0, 0, 7], [0, 0, 7]]\ny: [[0, 0, 0], [0, 0, 7], [0, 0, 0]]"
},
{
"id": "alias_c6",
"type": "multi",
"src": "מצגת CS23-aliasing-copying-4.3",
"text": "נתונה רשימה `oldList`. אילו מהפקודות יוצרות העתקה רדודה שלה (רשימה ראשית חדשה)? סמנו את כולן.",
"level": 3,
"options": [
{
"text": "newList = oldList[:]",
"correct": true,
"code": true
},
{
"text": "newList = oldList.copy()",
"correct": true,
"code": true
},
{
"text": "newList = list(oldList)",
"correct": true,
"code": true
},
{
"text": "newList = [i for i in oldList]",
"correct": true,
"code": true
},
{
"text": "newList = oldList * 1",
"correct": true,
"code": true
},
{
"text": "newList = oldList",
"correct": false,
"code": true
}
],
"hints": [
"השמה פשוטה היא כינוי, לא העתקה."
]
}
]
},
{
"title": "פונקציות שמשנות את הארגומנט",
"goal": "לדעת מתי פונקציה משנה את האובייקט שהועבר אליה, ולכתוב פונקציות לפי כללי העתקה.",
"explain": "הפרמטר מצביע על אותו אובייקט שהועבר. מתודה שמשנה במקום (כמו `append` או השמה `x[0] = 0`) משנה את המקור. השמה חדשה לפרמטר (`x = 0` או `L2 = []`) רק מקשרת את השם המקומי לאובייקט אחר.",
"exercises": [
{
"id": "alias_f1",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 2,
"code": "L1 = [7, 8, 9]\ndef f6():\n    L1.append(10)\n\nf6()\nprint(L1)\n\nL2 = [7, 8, 9]\ndef f7():\n    L2 = []\n    L2.append(10)\n    print(\"from f7():\", L2)\n\nf7()\nprint(L2)",
"hints": [
"ב־`f7` ההשמה `L2 = []` יוצרת משתנה מקומי."
],
"answer": "[7, 8, 9, 10]\nfrom f7(): [10]\n[7, 8, 9]"
},
{
"id": "alias_f2",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 3,
"code": "def set_zero(x):\n    if isinstance(x, list):\n        x[0] = 0\n    elif isinstance(x, (int, float)):\n        x = 0\n    print(\"Value of x, within the function:\", x)\n\na = [1000, 2000, 3000]\nset_zero(a)\nprint(\"Value printed after the call set(a): \", a)\nb = 300\nset_zero(b)\nprint(\"Value printed after the call set(b): \", b)",
"answer": "Value of x, within the function: [0, 2000, 3000]\nValue printed after the call set(a):  [0, 2000, 3000]\nValue of x, within the function: 0\nValue printed after the call set(b):  300"
},
{
"id": "alias_f3",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 4,
"code": "def f1 (aSeq):\n    if isinstance(aSeq, str):\n        aSeq += \", help\"\n    else:\n        aSeq += (100, )\n    return aSeq\n\nstr1 = \"python\"\ntup1 = (1, 2)\nlst1 = [1, 2]\nstr2 = f1(str1)\ntup2 = f1(tup1)\nlst2 = f1(lst1)\nprint ('str2, returned by f1 : ', str2 )\nprint ('global str1 : ', str1 )\nprint ('tup2, returned by f1 : ', tup2 )\nprint ('global tup1 : ', tup1 )\nprint( 'lst2, returned by f1 : ', lst2 )\nprint( 'global lst1 : ', lst1 )",
"hints": [
"ב־`tuple` ובמחרוזת `+=` יוצר אובייקט חדש.",
"ברשימה `+=` משנה במקום, ולכן `lst1` משתנה."
],
"answer": "str2, returned by f1 :  python, help\nglobal str1 :  python\ntup2, returned by f1 :  (1, 2, 100)\nglobal tup1 :  (1, 2)\nlst2, returned by f1 :  [1, 2, 100]\nglobal lst1 :  [1, 2, 100]"
},
{
"id": "alias_f4",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס? (ברירת מחדל `mutable`)",
"level": 4,
"code": "def foo(x, items = []):\n    items.append(x)\n    return items\n\nprint(foo(1))\nprint(foo(2))\nprint(foo(3))\n\ndef foox(x, items = None):\n    if items is None:\n        items = []\n    items.append(x)\n    return items\n\nprint(foox(3))\nprint(foox(5))",
"hints": [
"הרשימה `[]` של `foo` נוצרת פעם אחת, כשמגדירים את הפונקציה."
],
"answer": "[1]\n[1, 2]\n[1, 2, 3]\n[3]\n[5]"
},
{
"id": "hw6_3",
"type": "code",
"level": 4,
"src": "תרגיל 6, שאלה 3",
"text": "[טקסט השאלה מופיע בייצוא כתמונה; תמלול:]\nנתונות שתי הרשימות:\na=list(range(1,5))\ndeep=[[1,2,3],[4,5],[7,8,9]]\n\nכתבו את שלוש הפונקציות הבאות:\n\ndef newListLastfirst(L):\nהפונקציה מקבלת רשימה שטוחה כפרמטר, מעתיקה אותה בעותק רדוד ומשנה את העותק כך שבעותק, האיבר האחרון הופך להיות האיבר הראשון ברשימה. הפונקציה מחזירה את הרשימה החדשה ואינה משנה את הרשימה המקורית.\nלדוגמה, אם נזמן את הפונקציה ונעביר לה את הרשימה a הנ\"ל כפרמטר, הרשימה שתתקבל תהיה\n[4, 1, 2, 3]\nוהרשימה a תישאר:\n[1, 2, 3, 4]\n\ndef changeListLastfirst(L):\nהפונקציה מקבלת רשימה שטוחה כפרמטר, משנה את הרשימה שהתקבלה כפרמטר כך שהאיבר האחרון הופך להיות האיבר הראשון ברשימה. הפונקציה אינה מחזירה דבר.\nלדוגמה, אם נזמן את הפונקציה ונעביר לה את הרשימה a הנ\"ל כפרמטר, הרשימה a תשתנה ותהיה:\n[4, 1, 2, 3]\nשאלה למחשבה בלבד - מה יתקבל מהדפסת הערך המוחזר מהפונקציה הזו (שאינה מחזירה ערך)?\n\ndef newListAllLastFirst(L):\nהפונקציה מקבלת רשימה ובה תת רשימות ויוצרת עותק עמוק שלה. הרשימה משנה את העותק כך שבכל תת רשימה, האיבר האחרון הופך להיות האיבר הראשון. הפונקציה מחזירה את העותק.\nלדוגמה, אם נזמן את הפונקציה ונעביר לה את הרשימה deep הנ\"ל כפרמטר, הרשימה שתתקבל תהיה:\n[[3, 1, 2], [5, 4], [9, 7, 8]]\nהרשימה deep תישאר:\n[[1, 2, 3], [4, 5], [7, 8, 9]]",
"starter": "def newListLastfirst(L):\n \n\n\ndef changeListLastfirst(L):\n \n\n\ndef newListAllLastFirst(L):\n \n\n\n\n# Do not change the following lines:\na=list(range(1,5))\nprint(\"After shallow copy: \" , newListLastfirst(a))\nprint(\"Original list:\", a)\nprint(\"-\"*20)\nprint(\"Function does not return a value:\", changeListLastfirst(a))\nprint(\"Original list was changed by function:\",a)\nprint(\"-\"*20)\ndeep=[[1,2,3],[4,5],[7,8,9]]\nprint(\"Deep copied list was changed by function:\",newListAllLastFirst(deep))\nprint(\"Original list was not changed by function:\", deep) \n",
"tests": [
{
"stdin": [],
"stdout": "After shallow copy:  [4, 1, 2, 3]\nOriginal list: [1, 2, 3, 4]\n--------------------\nFunction does not return a value: None\nOriginal list was changed by function: [4, 1, 2, 3]\n--------------------\nDeep copied list was changed by function: [[3, 1, 2], [5, 4], [9, 7, 8]]\nOriginal list was not changed by function: [[1, 2, 3], [4, 5], [7, 8, 9]]"
}
],
"solution": "import copy\n\ndef newListLastfirst(L):\n    new_L = copy.copy(L)\n    new_L.insert(0, new_L.pop())\n    return new_L\n\n\ndef changeListLastfirst(L):\n    L.insert(0, L.pop())\n\n\ndef newListAllLastFirst(L):\n    new_L = copy.deepcopy(L)\n    for sub in new_L:\n        sub.insert(0, sub.pop())\n    return new_L\n\n\n\n# Do not change the following lines:\na=list(range(1,5))\nprint(\"After shallow copy: \" , newListLastfirst(a))\nprint(\"Original list:\", a)\nprint(\"-\"*20)\nprint(\"Function does not return a value:\", changeListLastfirst(a))\nprint(\"Original list was changed by function:\",a)\nprint(\"-\"*20)\ndeep=[[1,2,3],[4,5],[7,8,9]]\nprint(\"Deep copied list was changed by function:\",newListAllLastFirst(deep))\nprint(\"Original list was not changed by function:\", deep) \n",
"constraints": [
"newListLastfirst: עותק רדוד; האיבר האחרון הופך לראשון בעותק; לא משנה את המקורית; מחזירה את העותק",
"changeListLastfirst: משנה את הרשימה שהתקבלה; אינה מחזירה דבר",
"newListAllLastFirst: עותק עמוק; בכל תת-רשימה האחרון הופך לראשון; מחזירה את העותק",
"שורות ההדפסה בתבנית – Do not change the following lines"
],
"hints": [
"עותק רדוד: `copy.copy(L)` או `L[:]`. הביטוי `L.insert(0, L.pop())` מעביר את האחרון להתחלה.",
"הפונקציה השנייה משנה את `L` עצמה ולא מחזירה כלום, ולכן מודפס `None`.",
"בשלישית צריך `copy.deepcopy`, אחרת הרשימות הפנימיות של `deep` ישתנו."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לעקוב אחרי קוד שמערבב העתקות, כינויים וערכי ברירת מחדל.",
"explain": "בשאלות החזרה ביקשו למצוא ערכים שיגרמו לקוד להדפיס תוצאה מסוימת. כאן הקוד מופיע עם הערכים מהפתרון הרשמי. ציירו לעצמכם אילו שמות מצביעים על אילו אובייקטים.",
"exercises": [
{
"id": "alias_x1",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א3",
"text": "בשאלה ביקשו `lst1`, `lst2` ו־`x` כך שיודפס `['b', 'k']`. הנה הקוד עם הערכים מהפתרון. מה יודפס? (הוספנו הדפסה של `liz` בסוף)",
"level": 5,
"code": "from copy import deepcopy\nlst1 = list('abcd')\nlst2 = list('efgh')\nx = 'k'\nliz = [lst1, lst2]\nk = deepcopy(liz) + list(reversed(liz[:]))\nk[3][2] = x\nprint([k[0][1]] + [k[-1][-2]])\nprint(liz)",
"hints": [
"`k[0]` ו־`k[1]` הם עותקים עמוקים. הביטוי `k[2]` ו־`k[3]` הם `lst2` ו־`lst1` המקוריים (בסדר הפוך).",
"לכן `k[3][2] = x` משנה את `lst1` המקורית."
],
"answer": "['b', 'k']\n[['a', 'b', 'k', 'd'], ['e', 'f', 'g', 'h']]"
},
{
"id": "alias_x2",
"type": "predict",
"src": "שאלות כלליות 1 (שאלות חזרה), שאלה א4",
"text": "בשאלה ביקשו `x, y, z, t` כך שיודפסו `b` ו־`[1,2]`. הנה הקוד עם הערכים מהפתרון. מה יודפס?",
"level": 5,
"code": "x = 'a'\ny = 1\nz = 2\nt = 'b'\nL = []\ndef f3( t, L = [x], L1 = []):\n    L1 = [[L]]\n    t = [t]\n    L1.append(t)\n    return L1[len(L)]\n\nL = [y]\nprint( f3(t)[0][0])\nL.append(z)\nprint (L)",
"hints": [
"ברירת המחדל `L = [x]` מחושבת בהגדרה: זו רשימה באורך 1, והיא לא קשורה ל־`L` הגלובלי."
],
"answer": "b\n[1, 2]"
},
{
"id": "alias_x3",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס? (ברירות מחדל מחושבות בהגדרה)",
"level": 5,
"code": "x = 5\ndef moo(k = x):\n    return k\n\nx = 10\nprint(moo())\nx = 20\nprint(moo())\nprint(moo(11))\n\ndef f(x , y = (1, 2, 3)) :\n    y += (x, )\n    return y\n\nprint(f(1))\nprint(f(2))",
"hints": [
"`moo` זוכרת את הערך של `x` ברגע ההגדרה.",
"ב־`f` ברירת המחדל היא `tuple` — ‏`+=` יוצר `tuple` חדש ולא משנה את ברירת המחדל."
],
"answer": "5\n5\n11\n(1, 2, 3, 1)\n(1, 2, 3, 2)"
},
{
"id": "alias_x4",
"type": "predict",
"src": "מצגת CS23-functions-4.2",
"text": "מה יודפס?",
"level": 5,
"code": "x = 1\ny = 2\ndef f9(a = x + y, b = [3, 4], c = {'a', 'r'}, d = {11:22, 33:55}):\n    return a, b.append(5), c.add('cc'), d.update({'Iosi':'Lo ety'})\n\nprint(f9())\nprint(f9.__defaults__[1])\nprint(f9.__defaults__[3])",
"hints": [
"המתודות `append`, `add` ו־`update` מחזירות `None`, אבל משנות את ברירות המחדל."
],
"answer": "(3, None, None, None)\n[3, 4, 5]\n{11: 22, 33: 55, 'Iosi': 'Lo ety'}"
}
]
}
]
},
{
"id": "algo",
"heavy": true,
"title": "אלגוריתמים, חיפוש, מיון וסיבוכיות זמן ריצה",
"lecture": "הרצאה 5 · הרצאה 14 (חזרה) · קוויז 6 · תרגיל 6",
"goal": "לעקוב אחרי חיפוש לינארי ובינארי ואחרי מיונים פשוטים, ולקבוע סיבוכיות זמן ריצה (`O`, `Θ`, `Ω`) של לולאות, כולל לולאות מקוננות שתלויות זו בזו.",
"intro": {
"defs": [
{
"term": "אלגוריתם",
"def": "סדרת צעדים שנועדה לבצע משימה (בעיה חישובית). הוא פותר כל מופע של הבעיה, לכל קלט. תוכנית היא מימוש של האלגוריתם בשפת תכנות, ויכולים להיות כמה מימושים לאותו אלגוריתם.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "נכונות ויעילות",
"def": "על כל אלגוריתם שואלים: האם הוא מחזיר תשובה נכונה (`Correctness`), והאם הוא יעיל בשימוש במשאבים (`Efficiency`). בקורס מתמקדים בזמן.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "זמן ריצה",
"def": "מבטאים את זמן הריצה כפונקציה של גודל הקלט `n`. סופרים פעולות: חשבון, השוואות, השמות, גישה באינדקס, קריאה לפונקציה וחזרה ממנה. מניחים שכל פעולה בודדת לוקחת זמן קבוע (`c1`, `c2`, ...).",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "מקרה טוב, גרוע וממוצע",
"def": "בחיפוש לינארי: המקרה הטוב הוא כשהאיבר בהתחלה (לא תלוי בגודל הקלט), הגרוע כשהוא בסוף או לא קיים, והממוצע כשהוא \"איפשהו באמצע\".",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "סדר גודל (`order of growth`)",
"def": "משמיטים קבועים כפליים, קבועים חיבוריים ואיברים מסדר נמוך. למשל מ־`3x^2 + 20x + 5123` נשאר `x^2`.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "Θ (תטא)",
"def": "פונקציה היא `Θ(g(n))` אם יש קבועים `c1, c2, n0 > 0` כך ש־`c1*g(n) <= f(n) <= c2*g(n)` לכל `n >= n0`. כלומר חסומה מלמטה וגם מלמעלה באותו סדר גודל.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "חסם עליון (`O`)",
"def": "פונקציה היא `O(g(n))` אם יש `c, n0 > 0` כך ש־`f(n) <= c*g(n)` לכל `n >= n0`. בחיפוש לינארי: מקרה טוב `Θ(1)`, מקרה גרוע `Θ(n)`, ובכל המקרים `O(n)`.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "Ω (חסם תחתון)",
"def": "כשרוצים לציין רק חסם תחתון `g(n)` בלי חסם עליון: `c*g(n) <= f(n)` לכל `n >= n0`. זה ההפך הסימטרי של `O`.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "סיבוכיויות נפוצות",
"def": "מהטוב לרע: `O(1)` קבוע, `O(log n)` לוגריתמי, `O(√n)`, `O(n)` לינארי, `O(n log n)`, `O(n^k)` פולינומי, `O(c^n)` מעריכי, `O(n!)` עצרת.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"term": "חיפוש בינארי",
"def": "עובד רק על רשימה ממוינת. בודקים את האמצע, ומשליכים חצי מהטווח בכל צעד. סיבוכיות `O(log n)`: אם הרשימה גדלה פי 2, החיפוש מתארך רק בצעד אחד.",
"src": "הרצאה 14, Time Complexity.pdf"
},
{
"term": "לולאות מקוננות",
"def": "סוכמים את מספר האיטרציות של הלולאה הפנימית, ולא מכפילים אוטומטית. סדרה חשבונית `1+2+...+n` נותנת `Θ(n^2)`, סדרה הנדסית `n + n/2 + n/4 + ...` נותנת `Θ(n)`, וסדרה הרמונית `n/1 + n/2 + ... + 1` נותנת `Θ(n log n)`.",
"src": "מצגת nested_loops_complexity (הרצאה 5)"
}
],
"pitfalls": [
{
"text": "קבועים לא משנים את הסיבוכיות: לולאה עם `i += 3` (בערך `n/3` איטרציות) היא עדיין `O(n)`, ולולאה פנימית עם `j += 2` משאירה `O(n^2)`.",
"src": "מצגת CS23-Algorithms-5.1 (f5, f9)"
},
{
"text": "בסיס הלוגריתם לא משנה בכתיב `O`, כי הלוגריתמים בבסיסים שונים נבדלים רק בקבוע כפלי.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"text": "לא כל לולאה תלויה בגודל הקלט. פונקציה שמחזירה `Lst[-1]` או מגרילה מספר אחד היא `O(1)`.",
"src": "מצגת CS23-Algorithms-5.1 (f2, f3, f4)"
},
{
"text": "חיפוש בינארי עובד רק על רשימה ממוינת.",
"src": "מצגת CS23-Algorithms-5.1"
},
{
"text": "לולאה פנימית שמתחילה ב־`i` (או רצה עד `i`) היא עדיין `O(n^2)`: סך האיטרציות הוא `n(n-1)/2`, ושומרים רק את האיבר המוביל.",
"src": "הרצאה 14, Time Complexity.pdf"
},
{
"text": "לולאה פנימית עם `break` יכולה להפוך לולאה כפולה ל־`O(n)`: צריך לבדוק כמה פעמים היא באמת רצה.",
"src": "קוויז 6, שאלה 3"
}
]
},
"steps": [
{
"title": "חיפוש לינארי",
"goal": "לעקוב אחרי `linear_search` וגרסאותיו, ולזהות מקרה טוב וגרוע.",
"explain": "חיפוש לינארי עובר על האיברים אחד אחד. `linear_search` עוצר במופע הראשון, ו־`simple_linear_search` ממשיך עד הסוף ולכן מחזיר את המופע האחרון.",
"exercises": [
{
"id": "algo_l1",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס?",
"level": 1,
"code": "def linear_search(seq, obj):\n    ind = 0\n    while ind < len(seq):\n        if obj == seq[ind]:\n            return ind\n        else:\n            ind += 1\n    return None\n\nprint(linear_search([5, 1, 4, 2, 4, 4, 4], 4))",
"answer": "2"
},
{
"id": "algo_l3",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס? שים לב שהלולאה לא עוצרת כשמוצאים.",
"level": 2,
"code": "def simple_linear_search(seq, obj):\n    ind = 0\n    ans = None\n    while ind < len(seq):\n        if obj == seq[ind]:\n            ans = ind\n        ind += 1\n    return ans\n\nprint(simple_linear_search([2, 5, 2, 4, 2], 2))",
"hints": [
"ב־`ans` נשמר האינדקס של כל מופע, והאחרון דורס את הקודמים."
],
"answer": "4"
},
{
"id": "algo_l4",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס? (חיפוש עם זקיף, `sentinel`)",
"level": 3,
"code": "def sentinel_linear_search(seq, obj):\n    n = len(seq) - 1   # n is the index of the last element in seq\n    i = 0\n    last = seq[n]\n    seq[n] = obj\n    while seq[i] != obj:\n        i += 1\n    seq[n] = last\n    if i < n or seq[n] == obj:\n        return i\n    else :\n        return None\n\nprint(sentinel_linear_search([2, 1, 5, -66, 4], 4))",
"hints": [
"הזקיף הוא עותק של `obj` שמוצב במקום האחרון, כדי שהלולאה תמיד תעצור.",
"אחרי הלולאה מחזירים את האיבר האחרון המקורי ובודקים אם הוא עצמו `obj`."
],
"answer": "4"
},
{
"id": "algo_l5",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס? (חיפוש ברשימה ממוינת)",
"level": 2,
"code": "def naive_search_sorted(Lst, obj):\n    for i in range(len(Lst)):\n        if Lst[i] == obj:\n            return True\n        if Lst[i] > obj:\n            return False\n    return False\n\nprint(naive_search_sorted([1, 2, 4, 5, 7, 8, 9], 3))",
"hints": [
"הרשימה ממוינת, ולכן כשמגיעים לאיבר גדול מ־`obj` אפשר לעצור."
],
"answer": "False"
},
{
"id": "algo_l6",
"type": "match",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה הסיבוכיות של `linear_search` ברשימה באורך `n`?",
"level": 2,
"items": [
{
"prompt": "מקרה טוב (האיבר במקום 0)",
"answer": "Θ(1)",
"options": [
"Θ(1)",
"Θ(log n)",
"Θ(n)",
"Θ(n^2)"
]
},
{
"prompt": "מקרה גרוע (האיבר לא ברשימה)",
"answer": "Θ(n)",
"options": [
"Θ(1)",
"Θ(log n)",
"Θ(n)",
"Θ(n^2)"
]
},
{
"prompt": "כל המקרים",
"answer": "O(n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n^2)"
]
}
],
"explain": "כך מסוכם במצגת: מקרה טוב `Θ(1)`, מקרה גרוע `Θ(n)`, ולכן בכל המקרים `O(n)`."
}
]
},
{
"title": "חיפוש בינארי",
"goal": "לעקוב אחרי `left`, `right`, `mid` בחיפוש בינארי ולספור איטרציות.",
"explain": "בכל איטרציה מחשבים `mid = (left + right)//2`. אם האיבר קטן מ־`seq[mid]` מזיזים את `right` שמאלה, אחרת את `left` ימינה. מספר האיטרציות הוא בערך `log2(n)`.",
"exercises": [
{
"id": "algo_b1",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס?",
"level": 1,
"code": "def binarySearch(seq, obj):\n    left = 0             # left border\n    right = len(seq)-1   # right border\n    found = False\n    while left <= right and not found:\n        mid = (left + right)//2\n        if seq[mid] == obj:   # mid is the location of the obj\n            found = True\n        else:\n            if obj < seq[mid]:\n                right = mid - 1\n            else:\n                left = mid + 1\n    return found\n\nprint(binarySearch([1, 2, 4, 5, 7, 8, 9], 5))",
"answer": "True"
},
{
"id": "algo_b3",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס? עקוב אחרי `mid` בכל סיבוב.",
"level": 2,
"code": "def binarySearch1(seq, obj):\n    \"\"\"returns location of obj (if found) and prints N of iterations\"\"\"\n    left = 0              # left border\n    right = len(seq)-1    # right border\n    count = 0\n    while left <= right :\n        count += 1\n        mid = (left + right)//2   # middle of range\n        print(\"mid :\",seq[mid],\" position in seq:\",mid)\n        if seq[mid] == obj:   # mid is the location of the obj\n            print(count,\"/\",len(seq))\n            return seq[mid]\n        else:\n            if obj < seq[mid]:\n                right = mid - 1   # moving right border to the left\n            else:\n                left = mid + 1    # moving left border to the right\n    print(count)\n    return None\n\nbinarySearch1([1,2,4,6,18,22,26,38,41,47,59],18)",
"hints": [
"בסיבוב הראשון `left=0`, `right=10`, ולכן `mid=5`.",
"אחרי זה `18 < 22`, ולכן `right=4`."
],
"answer": "mid : 22  position in seq: 5\nmid : 4  position in seq: 2\nmid : 6  position in seq: 3\nmid : 18  position in seq: 4\n4 / 11"
},
{
"id": "algo_b4",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1 (על בסיס)",
"text": "מה יודפס? (האיבר לא ברשימה)",
"level": 3,
"code": "def binarySearch1(seq, obj):\n    \"\"\"returns location of obj (if found) and prints N of iterations\"\"\"\n    left = 0              # left border\n    right = len(seq)-1    # right border\n    count = 0\n    while left <= right :\n        count += 1\n        mid = (left + right)//2   # middle of range\n        print(\"mid :\",seq[mid],\" position in seq:\",mid)\n        if seq[mid] == obj:   # mid is the location of the obj\n            print(count,\"/\",len(seq))\n            return seq[mid]\n        else:\n            if obj < seq[mid]:\n                right = mid - 1   # moving right border to the left\n            else:\n                left = mid + 1    # moving left border to the right\n    print(count)\n    return None\n\nprint(binarySearch1([1,2,4,6,18,22,26,38,41,47,59],5))",
"answer": "mid : 22  position in seq: 5\nmid : 4  position in seq: 2\nmid : 6  position in seq: 3\n3\nNone"
},
{
"id": "algo_b5",
"type": "predict",
"src": "הרצאה 14, Time Complexity.pdf",
"text": "מה יודפס? בגרסה הזו מחזירים אינדקס, או `-1` אם לא נמצא.",
"level": 2,
"code": "def binary_search(liz, target):\n    left, right = 0, len(liz) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if liz[mid] == target:\n            return mid\n        elif liz[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([3, 8, 15, 21, 40, 52], 40), binary_search([3, 8, 15, 21, 40, 52], 4))",
"answer": "4 -1"
},
{
"id": "algo_b6",
"type": "value",
"src": "מצגת CS23-Algorithms-5.1",
"text": "המצגת מעריכה את מספר הצעדים בחיפוש בינארי ב־`log2(n)`. מה הערך של `log2(1024)`?",
"level": 2,
"code": "from math import log2\nlog2(1024)",
"setup": "from math import log2",
"accept": [
"10",
"10.0"
],
"answer": "10.0"
},
{
"id": "algo_b7",
"type": "choice",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה התנאי שחייב להתקיים כדי שחיפוש בינארי יעבוד?",
"level": 1,
"options": [
{
"text": "הרשימה ממוינת",
"correct": true,
"code": false
},
{
"text": "אורך הרשימה הוא חזקה של 2",
"correct": false,
"code": false
},
{
"text": "אין ברשימה איברים כפולים",
"correct": false,
"code": false
},
{
"text": "האיבר שמחפשים נמצא ברשימה",
"correct": false,
"code": false
}
]
}
]
},
{
"title": "מיונים פשוטים: `bubbleSort`, `selection_sort`, `insertion_sort`",
"goal": "לעקוב אחרי מיון שמשנה את הרשימה במקום, ולדעת שהוא `O(n^2)`.",
"explain": "שלושת המיונים משנים את הרשימה עצמה. ב־`bubbleSort` כל מעבר \"מבעבע\" את הגדול לסוף. ב־`selection_sort` כל מעבר מביא את הקטן ביותר לתחילת הסיפא. ב־`insertion_sort` כל איבר מוכנס למקומו בחלק שכבר ממוין.",
"exercises": [
{
"id": "algo_s1",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס?",
"level": 1,
"code": "def bubbleSort(Lst):\n    n = len(Lst)-1  # index of last element in Lst\n    for p in range(n, 0, -1):\n        for i in range(p):\n            if Lst[i] > Lst[i + 1]:\n                Lst[i], Lst[i + 1] = Lst[i + 1], Lst[i]  # swap\n    return Lst  # redundant because Lst is mutated\n\nL = [4, 1, 2, 6, 4, 3, 8, 0]\nprint(bubbleSort(L))",
"answer": "[0, 1, 2, 3, 4, 4, 6, 8]"
},
{
"id": "algo_s2",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1 (על בסיס)",
"text": "מה יודפס? (מעבר אחד בלבד של הלולאה החיצונית)",
"level": 3,
"code": "Lst = [4, 1, 2, 6, 4, 3, 8, 0]\nn = len(Lst)-1\nfor p in range(n, n-1, -1):\n    for i in range(p):\n        if Lst[i] > Lst[i + 1]:\n            Lst[i], Lst[i + 1] = Lst[i + 1], Lst[i]\nprint(Lst)",
"hints": [
"במעבר הראשון הגדול ביותר (`8`) מגיע לסוף.",
"כל השוואה מחליפה זוג שכנים אם הם בסדר הפוך."
],
"answer": "[1, 2, 4, 4, 3, 6, 0, 8]"
},
{
"id": "algo_s3",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה יודפס?",
"level": 1,
"code": "def selection_sort(Lst):\n    suff_start = 0\n    while suff_start != len(Lst):\n        for i in range(suff_start, len(Lst)):\n            if Lst[i] < Lst[suff_start]:\n                Lst[suff_start], Lst[i] = Lst[i], Lst[suff_start]  # swap\n        suff_start += 1\n    return Lst\n\nprint(selection_sort([3, 1, 5, 3, 6, 4, 1]))",
"answer": "[1, 1, 3, 3, 4, 5, 6]"
},
{
"id": "algo_s4",
"type": "predict",
"src": "selection_sort.py (הרצאה 5)",
"text": "מה יודפס? (הגרסה \"הטובה יותר\" מהקובץ)",
"level": 2,
"code": "def selection_sort(a):\n    for i in range(len(a)):\n        mi = i\n        for j in range(i + 1, len(a)):\n            if a[j] < a[mi]:\n                mi = j\n        if i != mi:\n            a[i], a[mi] = a[mi], a[i]\n    return a\n\nprint(selection_sort([3, 1, 5, 3, 6, 4, 1]))",
"answer": "[1, 1, 3, 3, 4, 5, 6]"
},
{
"id": "algo_s5",
"type": "predict",
"src": "insertion_sort_r.py (הרצאה 5)",
"text": "מה יודפס?",
"level": 2,
"code": "def insertion_sort( aList ):\n    for j in range( 1, len( aList ) ):\n        key = aList[j]\n        i = j\n        while i > 0 and key < aList[i - 1]:\n            aList[i] = aList[i - 1]\n            i = i - 1\n        aList[i] = key\n\nL = [5,2,4,6,1,3]\nprint( \"Original list:\", L )\ninsertion_sort(L)\nprint( \"Sorted list: \", L )",
"hints": [
"הפונקציה לא מחזירה כלום, אבל משנה את `L` עצמה."
],
"answer": "Original list: [5, 2, 4, 6, 1, 3]\nSorted list:  [1, 2, 3, 4, 5, 6]"
},
{
"id": "algo_s7",
"type": "code",
"src": "מצגת CS23-Algorithms-5.1",
"text": "כתוב את `bubbleSort(Lst)` כמו בהרצאה: ממיינת את הרשימה במקום (בהחלפת שכנים) ומחזירה אותה.",
"level": 3,
"starter": "def bubbleSort(Lst):\n    ",
"solution": "def bubbleSort(Lst):\n    n = len(Lst)-1  # index of last element in Lst\n    for p in range(n, 0, -1):\n        for i in range(p):\n            if Lst[i] > Lst[i + 1]:\n                Lst[i], Lst[i + 1] = Lst[i + 1], Lst[i]  # swap\n    return Lst  # redundant because Lst is mutated\n",
"forbidden": [
"sort",
"sorted"
],
"constraints": [
"בלי `sort` ובלי `sorted`"
],
"tests": [
{
"call": "bubbleSort([4, 1, 2, 6, 4, 3, 8, 0])",
"expected": "[0, 1, 2, 3, 4, 4, 6, 8]"
}
],
"hints": [
"לולאה חיצונית על `p` מ־`len(Lst)-1` עד 1.",
"לולאה פנימית על `i` ב־`range(p)`, והחלפה אם `Lst[i] > Lst[i + 1]`."
]
},
{
"id": "q6_4",
"level": 4,
"src": "קוויז 6 (סיבוכיות), שאלה 4",
"text": "שאלה 4\nמה זמן הריצה של הפונקציה הבאה\nעבור רשימה lst המכילה n מספרים ?",
"code": "def b_sort(lst):\n    for i in range(len(lst)-1):\n        for j in range(len(lst)-1-i):\n            if lst[j] > lst[j+1]:\n                lst[j], lst[j+1] = lst[j+1], lst[j]\n    return lst",
"hints": [
"הלולאה הפנימית רצה `n-1`, אחר כך `n-2`, וכן הלאה.",
"הסכום `1+2+...+(n-1)` הוא סדרה חשבונית."
],
"type": "choice",
"options": [
{
"text": "O( 2^n )",
"correct": false,
"code": true
},
{
"text": "O( n^1.5 )",
"correct": false,
"code": true
},
{
"text": "O( n*log( n ) )",
"correct": false,
"code": true
},
{
"text": "O( n^2 )",
"correct": true,
"code": true
},
{
"text": "O( n )",
"correct": false,
"code": true
}
]
}
]
},
{
"title": "ספירת פעולות ו־`O`, `Θ`, `Ω`",
"goal": "לספור פעולות בקוד קצר, ולהגיע מהנוסחה לסדר הגודל.",
"explain": "במצגת מסמנים כל סוג פעולה בקבוע: `c1` השמה, `c2` חשבון, `c3` השוואה. סופרים כמה פעמים כל שורה רצה, ואז משמיטים קבועים ואיברים מסדר נמוך.",
"exercises": [
{
"id": "algo_c1",
"type": "choice",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה סדר הגודל של `3x^2 + 20x + 5123`?",
"level": 1,
"options": [
{
"text": "x^2",
"correct": true,
"code": true
},
{
"text": "3x^2",
"correct": false,
"code": true
},
{
"text": "20x",
"correct": false,
"code": true
},
{
"text": "5123",
"correct": false,
"code": true
}
]
},
{
"id": "algo_c2",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1 (על בסיס)",
"text": "בפונקציה מהמצגת, כמה פעמים מתבצעת ההשוואה `a < 5`? הוספנו מונה כדי לבדוק.",
"level": 2,
"code": "count = 0\na = 0\nwhile True:\n    count += 1        # one more comparison a < 5\n    if not (a < 5):\n        break\n    a = a + 1\nprint(count)",
"hints": [
"ההשוואה נבדקת עבור `a = 0,1,2,3,4` וגם עבור `a = 5` שבה הלולאה נעצרת."
],
"explain": "לכן במצגת הסכום הוא `6c1 + 5c2 + 6c3`: ההשוואה מתבצעת 6 פעמים, ההוספה 5 פעמים.",
"answer": "6"
},
{
"id": "algo_c3",
"type": "choice",
"src": "מצגת CS23-Algorithms-5.1",
"text": "בפונקציה `f2` מהמצגת (`a = 0`, ואז `while a < 5: a = a + 1`), מה הסיבוכיות?",
"level": 2,
"code": "def f2():\n    a = 0\n    while a < 5 :\n        a = a + 1",
"options": [
{
"text": "O(1)",
"correct": true,
"code": true
},
{
"text": "O(n)",
"correct": false,
"code": true
},
{
"text": "O(log n)",
"correct": false,
"code": true
},
{
"text": "O(5n)",
"correct": false,
"code": true
}
],
"explain": "המספר 5 קבוע ולא תלוי בקלט, ולכן זו פונקציה בזמן קבוע."
},
{
"id": "algo_c4",
"type": "match",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה הסיבוכיות של כל פונקציה מהמצגת?",
"level": 3,
"items": [
{
"prompt": "def f3(Lst): return Lst[-1]",
"answer": "O(1)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "while i <= n: ... i *= 2   (f2)",
"answer": "O(log n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "while i <= n: ... i += 3   (f5)",
"answer": "O(n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "def sum_digits(n): while n > 0: sum += n % 10; n //= 10",
"answer": "O(log n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "for d in s: if d in digits: sum += int(d)   (sum_digits_in_string)",
"answer": "O(n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
}
],
"hints": [
"כפל או חלוקה בקבוע בכל צעד נותנים לוגריתם.",
"קפיצה בקבוע (`+= 3`) נותנת עדיין `O(n)`."
]
},
{
"id": "algo_c5",
"type": "predict",
"src": "מצגת CS23-Algorithms-5.1",
"text": "כמה פעמים יודפס `Hi`? (פונקציה `f2` מהמצגת, `n = 8`)",
"level": 2,
"code": "def f2(n):\n    i = 1\n    while i <= n:\n        print('Hi')\n        i *= 2\n\nf2(8)",
"hints": [
"ערכי `i` הם `1, 2, 4, 8`."
],
"answer": "Hi\nHi\nHi\nHi"
},
{
"id": "algo_c7",
"type": "multi",
"src": "מצגת CS23-Algorithms-5.1",
"text": "סמן את כל הטענות הנכונות לפי המצגת.",
"level": 3,
"options": [
{
"text": "`Θ(g(n))` אומר שהפונקציה חסומה מלמעלה וגם מלמטה ע\"י קבוע כפול `g(n)`, החל מ־`n0`.",
"correct": true,
"code": false
},
{
"text": "`Ω(g(n))` מציין רק חסם תחתון.",
"correct": true,
"code": false
},
{
"text": "`O(log2 n)` ו־`O(log10 n)` הן אותה סיבוכיות.",
"correct": true,
"code": false
},
{
"text": "`O(n)` ו־`O(n/3)` הן סיבוכיויות שונות.",
"correct": false,
"code": false
},
{
"text": "סיבוכיות מעריכית `O(2^n)` טובה יותר מ־`O(n^3)`.",
"correct": false,
"code": false
}
]
}
]
},
{
"title": "לולאות מקוננות",
"goal": "לסכום את מספר האיטרציות של הלולאה הפנימית, גם כשהיא תלויה בחיצונית.",
"explain": "בלולאות מקוננות סוכמים כמה פעמים רצה הלולאה הפנימית בכל סיבוב של החיצונית. אם הפנימית קבועה (`n`) מקבלים `n*n`. אם היא תלויה ב־`i`, צריך לזהות איזו סדרה מתקבלת.",
"exercises": [
{
"id": "algo_n1",
"type": "predict",
"src": "הרצאה 14, Time Complexity.pdf",
"text": "מה יודפס?",
"level": 1,
"code": "def print_combinations(n):\n    for i in range(n):\n        for j in range(i + 1, n):  # Notice how j's range depends on i\n            print(f\"({i}, {j})\")\n\nprint_combinations(3)",
"answer": "(0, 1)\n(0, 2)\n(1, 2)"
},
{
"id": "algo_n2",
"type": "predict",
"src": "הרצאה 14, Time Complexity.pdf (על בסיס)",
"text": "כמה שורות יודפסו עבור `n = 6`? הדפסנו רק את המונה.",
"level": 2,
"code": "count = 0\nn = 6\nfor i in range(n):\n    for j in range(i + 1, n):\n        count += 1\nprint(count, n*(n-1)//2)",
"explain": "זה בדיוק `n(n-1)/2`, ולכן הסיבוכיות `O(n^2)`.",
"answer": "15 15"
},
{
"id": "algo_n3",
"type": "predict",
"src": "הרצאה 14, Time Complexity.pdf",
"text": "מה יודפס?",
"level": 2,
"code": "def sum_upper_triangular(matrix):\n    n = len(matrix)  # Assuming a square matrix\n    sum = 0\n    for i in range(n):\n        for j in range(i, n):\n            sum += matrix[i][j]\n    return sum\n\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nprint(f\"Sum of upper triangular matrix: {sum_upper_triangular(matrix)}\")",
"answer": "Sum of upper triangular matrix: 26"
},
{
"id": "algo_n4",
"type": "predict",
"src": "הרצאה 14, complexity file example.py",
"text": "מה יודפס?",
"level": 2,
"code": "n= 3\nmatrix = [[0] * n for _ in range(n)]\nfor i in range(n):\n    for j in range(i+1): # Notice j depends on i\n        matrix[i][j] = 1 # Example operation\nfor row in matrix:\n    print(row)",
"answer": "[1, 0, 0]\n[1, 1, 0]\n[1, 1, 1]"
},
{
"id": "algo_n5",
"type": "match",
"src": "מצגת nested_loops_complexity (הרצאה 5)",
"text": "לכל לולאה מקוננת מהמצגת: איזו סדרה מתקבלת ומה הסיבוכיות?",
"level": 3,
"items": [
{
"prompt": "for i in range(1, n+1):\n    for j in range(i):",
"answer": "Θ(n^2)",
"options": [
"Θ(n)",
"Θ(n log n)",
"Θ(n^2)"
]
},
{
"prompt": "i = n\nwhile i > 0:\n    for j in range(i): ...\n    i //= 2",
"answer": "Θ(n)",
"options": [
"Θ(n)",
"Θ(n log n)",
"Θ(n^2)"
]
},
{
"prompt": "for i in range(1, n+1):\n    for j in range(i, n+1, i):",
"answer": "Θ(n log n)",
"options": [
"Θ(n)",
"Θ(n log n)",
"Θ(n^2)"
]
}
],
"hints": [
"הראשונה: `1 + 2 + ... + n`, סדרה חשבונית.",
"השנייה: `n + n/2 + n/4 + ... <= 2n`, סדרה הנדסית.",
"השלישית: `n/1 + n/2 + ... + 1`, סדרה הרמונית."
]
},
{
"id": "algo_n6",
"type": "match",
"src": "Simple Time Complexity.pdf (הרצאה 7)",
"text": "מה הסיבוכיות של כל קטע? (כל הקטעים מ־`Simple Time Complexity`)",
"level": 4,
"items": [
{
"prompt": "x = n\nwhile x > 0:\n    y = n\n    while y > 0:\n        y -= 1\n    x -= 1",
"answer": "O(n^2)",
"options": [
"O(n)",
"O(n log n)",
"O(n^2)",
"O((log n)^2)"
]
},
{
"prompt": "x = n\nwhile x > 0:\n    y = n\n    while y > 0:\n        y /= 2\n    x -= 1",
"answer": "O(n log n)",
"options": [
"O(n)",
"O(n log n)",
"O(n^2)",
"O((log n)^2)"
]
},
{
"prompt": "x = n\nwhile x > 0:\n    y = x\n    while y > 0:\n        y -= 1\n    x /= 2",
"answer": "O(n)",
"options": [
"O(n)",
"O(n log n)",
"O(n^2)",
"O((log n)^2)"
]
},
{
"prompt": "x = n\nwhile x > 0:\n    y = n\n    while y > 0:\n        y /= 2\n    x /= 2",
"answer": "O((log n)^2)",
"options": [
"O(n)",
"O(n log n)",
"O(n^2)",
"O((log n)^2)"
]
}
],
"hints": [
"בשלישי `y = x` ולא `y = n`: הלולאה הפנימית רצה `n`, אחר כך `n/2`, `n/4`...",
"ברביעי שתי הלולאות לוגריתמיות."
]
},
{
"id": "algo_n7",
"type": "match",
"src": "מצגת CS23-Algorithms-5.1",
"text": "מה הסיבוכיות? (פונקציות `f6`–`f11` מהמצגת)",
"level": 4,
"items": [
{
"prompt": "פונקציה `f6`: בחיצונית `i += 1`, בפנימית `j *= 2` (שתיהן עד `n`)",
"answer": "O(n log n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "פונקציה `f7`: בחיצונית `i += 2`, בפנימית `j *= 3`",
"answer": "O(n log n)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "פונקציה `f9`: בחיצונית `i += 1`, בפנימית `j += 2`",
"answer": "O(n^2)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
},
{
"prompt": "פונקציה `f11`: שלוש לולאות מקוננות, `i += 1`, `j += 2`, `k += 3`",
"answer": "O(n^3)",
"options": [
"O(1)",
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(n^3)"
]
}
]
},
{
"id": "q6_1",
"level": 4,
"src": "קוויז 6 (סיבוכיות), שאלה 1",
"text": "שאלה 1\nמה זמן הריצה של הפונקציה הבאה?",
"code": "def func( n ):\n    lst = [[0] * n for k in range( n )]\n    for i in range( len(lst) ):\n        lst[i][0] = 5\n    return lst",
"hints": [
"גם בניית הרשימה עולה: `[[0] * n for k in range(n)]` יוצרת `n*n` תאים."
],
"type": "choice",
"options": [
{
"text": "O( n^2 )",
"correct": true,
"code": true
},
{
"text": "O( n )",
"correct": false,
"code": true
},
{
"text": "O( log( n ) )",
"correct": false,
"code": true
},
{
"text": "O( n*log( n ) )",
"correct": false,
"code": true
},
{
"text": "O( 2^n )",
"correct": false,
"code": true
}
]
},
{
"id": "q6_2",
"level": 4,
"src": "קוויז 6 (סיבוכיות), שאלה 2",
"text": "שאלה 2\nמה זמן הריצה של הפונקציה הבאה?",
"code": "def func(n):\n    lst =[1]*(n*2)\n    sum = 0\n    for i in range(n*2):\n        lst[i] = n//2 +1\n    for i in range(len(lst)):\n        sum+=lst[i]\n    return sum",
"hints": [
"שתי לולאות אחת אחרי השנייה, לא אחת בתוך השנייה.",
"`2n + 2n` זה עדיין `O(n)`."
],
"type": "choice",
"options": [
{
"text": "O( n^2 )",
"correct": false,
"code": true
},
{
"text": "O( n^1.5 )",
"correct": false,
"code": true
},
{
"text": "O( n )",
"correct": true,
"code": true
},
{
"text": "O( n*log( n ) )",
"correct": false,
"code": true
},
{
"text": "O ( log( n ) )",
"correct": false,
"code": true
}
]
},
{
"id": "q6_3",
"level": 4,
"src": "קוויז 6 (סיבוכיות), שאלה 3",
"text": "שאלה 3\nמה זמן הריצה של הפונקציה הבאה?",
"code": "def func( n ):\n    for i in range( n ):\n        for j in range( n ):\n            if i>=2 :\n                break\n    return j",
"hints": [
"מתי מתבצע ה־`break`?",
"עבור `i=0` ו־`i=1` הלולאה הפנימית רצה עד הסוף. מ־`i=2` היא נעצרת מיד."
],
"type": "choice",
"options": [
{
"text": "O( n*log( n ) )",
"correct": false,
"code": true
},
{
"text": "O( n )",
"correct": true,
"code": true
},
{
"text": "O( n^2 )",
"correct": false,
"code": true
},
{
"text": "O( n^1.5 )",
"correct": false,
"code": true
},
{
"text": "O( log( n ) )",
"correct": false,
"code": true
}
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "שאלות הסיבוכיות הקשות מהקוויז ומהחזרה, ותרגיל 6 (ריבועי קסם).",
"explain": "כאן הלולאות פחות שגרתיות: קפיצה שמשתנה תוך כדי, שיפור סיבוכיות של קוד קיים, ואלגוריתם על מטריצה. תמיד שאל כמה פעמים כל לולאה רצה בפועל.",
"exercises": [
{
"id": "q6_5",
"level": 5,
"src": "קוויז 6 (סיבוכיות), שאלה 5",
"text": "שאלה 5\nמה זמן הריצה של הפונקציה הבאה?",
"code": "def f5(n):\n    result = 0\n    jump = 1\n    x = 0\n    while x < n:\n        result = result + x\n        if jump*jump < n:\n            jump = jump*2\n        x = x + jump\n    return result",
"hints": [
"`jump` מוכפל רק כל עוד `jump*jump < n`, כלומר עד בערך `√n`.",
"אחרי שהוא נעצר, כל צעד מקדם את `x` ב־`√n` בערך. כמה צעדים נדרשים כדי להגיע ל־`n`?"
],
"type": "choice",
"options": [
{
"text": "O( log ( n ) )",
"correct": false,
"code": true
},
{
"text": "O ( n*log( n ) )",
"correct": false,
"code": true
},
{
"text": "O( n^2 )",
"correct": false,
"code": true
},
{
"text": "O ( n^0.5 )",
"correct": true,
"code": true
},
{
"text": "O( n )",
"correct": false,
"code": true
}
]
},
{
"id": "algo_x1",
"type": "choice",
"src": "הרצאה 14, Time Complexity.pdf, דוגמה 12",
"text": "מה הסיבוכיות של `find_products` (כתלות ב־`limit`)? לפי ההסבר בקובץ הדוגמה.",
"level": 5,
"code": "def find_products(limit):\n    products = set()\n    for i in range(1, int(limit ** 0.5) + 1):\n        for j in range(i, limit // i + 1):\n            products.add(i * j)\n    return products",
"options": [
{
"text": "O(n log n)",
"correct": true,
"code": true
},
{
"text": "O(n^2)",
"correct": false,
"code": true
},
{
"text": "O(n)",
"correct": false,
"code": true
},
{
"text": "O(log n)",
"correct": false,
"code": true
}
],
"explain": "בקובץ `complexity file example`.`py`: הלולאה הפנימית רצה בערך `n/1 + n/2 + n/3 + ...`, כלומר `n` כפול סדרה הרמונית, ולכן `O(n log n)`."
},
{
"id": "algo_x2",
"type": "predict",
"src": "הרצאה 14, complexity file example.py",
"text": "כמה איטרציות פנימיות יש בסך הכול עבור `limit = 1000`? (הקוד מהקובץ, בלי הדפסת כל שורה)",
"level": 4,
"code": "limit = 1000\nproducts = set()\ncount_total =0\nfor i in range(1, int(limit ** 0.5) + 1):\n    for j in range(i, limit // i + 1):\n        count_total +=1\n        products.add(i * j)\nprint(count_total)",
"answer": "3550"
},
{
"id": "algo_x3",
"type": "code",
"src": "improving_time_complexity_example.txt (הרצאה 5)",
"text": "נתונות שתי רשימות `a1`, `a2` באורך `n`. כתוב פונקציה `func3(a1, a2)` שמחזירה רשימה `c` כך ש־`c[i]` הוא סכום המכפלות של `a1[i]` בכל איברי `a2`. הגרסה הישירה היא `O(n^2)`. כתוב גרסה ב־`O(n)`.",
"level": 5,
"starter": "def func3(a1, a2):\n    ",
"solution": "def func3(a1, a2):\n    total = sum(a2)\n    return [x * total for x in a1]\n",
"tests": [
{
"call": "func3([2, 5, 3, 4], [2, 3, 5, 7])",
"expected": "[34, 85, 51, 68]"
}
],
"hints": [
"`a1[i]*a2[0] + a1[i]*a2[1] + ...` שווה ל־`a1[i] * (a2[0] + a2[1] + ...)`.",
"חשב את `sum(a2)` פעם אחת, מחוץ ללולאה."
],
"explain": "זה פתרון `C` מהקובץ: סכום אחד ב־`O(n)` ואז מעבר אחד על `a1`."
},
{
"id": "algo_x4",
"type": "choice",
"src": "מצגת CS23-Recursion-7.1, Additionals, Example 1",
"text": "מה עושה הפונקציה ומה הסיבוכיות שלה?",
"level": 4,
"code": "def someMethod1(a):\n    temp = 0\n    for i in range(len(a)):\n        for j in range(i+1, len(a)):\n            if abs(a[j] - a[i]) > temp:\n                temp = abs(a[j] - a[i])\n    return temp",
"options": [
{
"text": "מוצאת את ההפרש הגדול ביותר בין שני ערכים ברשימה, `O(n^2)`. אפשר לשפר ל־`O(n)` עם מקסימום פחות מינימום.",
"correct": true,
"code": false
},
{
"text": "מוצאת את ההפרש הגדול ביותר בין שני ערכים ברשימה, `O(n)`",
"correct": false,
"code": false
},
{
"text": "מוצאת את ההפרש הגדול ביותר בין שני איברים שכנים, `O(n^2)`",
"correct": false,
"code": false
},
{
"text": "מוצאת את ההפרש הגדול ביותר בין שני ערכים ברשימה, `O(n log n)`",
"correct": false,
"code": false
}
]
},
{
"id": "algo_x5",
"type": "choice",
"src": "מצגת CS23-Recursion-7.1, Additionals, Example 3",
"text": "ברשימה `a` יש `n-1` שלמים שונים בין 1 ל־`n`. הפונקציה מחזירה את הערך החסר. האם הגרסה הזו משפרת את הסיבוכיות לעומת שתי לולאות מקוננות?",
"level": 5,
"code": "def someMethod3b(a):\n    for j in range(1, len(a) + 2):\n        if not (j in a):\n            return j",
"options": [
{
"text": "לא. הבדיקה `in` על רשימה היא `O(n)`, ולכן זו עדיין `O(n^2)`.",
"correct": true,
"code": false
},
{
"text": "כן. יש רק לולאה אחת, ולכן זו `O(n)`.",
"correct": false,
"code": false
},
{
"text": "כן. `in` היא `O(1)`, ולכן זו `O(n)`.",
"correct": false,
"code": false
},
{
"text": "לא. זו `O(n log n)`.",
"correct": false,
"code": false
}
]
},
{
"id": "algo_x6",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1, Additionals, Example 3 (על בסיס)",
"text": "מה יודפס? (הפתרון ב־`O(n)` מהמצגת)",
"level": 4,
"code": "def betterMethod3(a):\n    result = 0\n    n = len(a) + 1\n    sum = (n * (n + 1)) // 2\n    for i in range(len(a)) :\n        result += a[i]\n    return (sum - result)\n\nprint(betterMethod3([5, 1, 2, 6, 3]))",
"hints": [
"`n = 6`, והסכום של 1 עד 6 הוא `21`."
],
"answer": "4"
},
{
"id": "algo_x7",
"type": "match",
"src": "מצגת CS23-good-memories.6.1",
"text": "מה הסיבוכיות של כל פעולה? (`N` = אורך המבנה)",
"level": 4,
"items": [
{
"prompt": "x in lst   (רשימה)",
"answer": "O(N)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
},
{
"prompt": "x in s   (קבוצה)",
"answer": "O(1)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
},
{
"prompt": "lst[i]",
"answer": "O(1)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
},
{
"prompt": "lst.insert(i, ob)",
"answer": "O(N)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
},
{
"prompt": "lst.sort()",
"answer": "O(N log N)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
},
{
"prompt": "d[k]   (מילון)",
"answer": "O(1)",
"options": [
"O(1)",
"O(N)",
"O(N log N)"
]
}
]
},
{
"id": "algo_x8",
"type": "choice",
"src": "מצגת CS23-good-memories.6.1",
"text": "מה הסיבוכיות של הקוד שבונה רשימה של ערכים שונים?",
"level": 4,
"code": "mySeq = [1, 1, 2, 1, 3, 2, 5, 4]\nans = []\nfor i in mySeq:\n    if i not in ans:\n        ans.append(i)",
"options": [
{
"text": "O(n^2)",
"correct": true,
"code": true
},
{
"text": "O(n)",
"correct": false,
"code": true
},
{
"text": "O(n log n)",
"correct": false,
"code": true
},
{
"text": "O(1)",
"correct": false,
"code": true
}
],
"explain": "לפי המצגת: `O(n)` מהלולאה, וכפול `O(n)` מהבדיקה `not in` על רשימה. הפתרון המשופר הוא `set(mySeq)` ב־`O(n)`."
},
{
"id": "hw6_1",
"type": "code",
"level": 5,
"src": "תרגיל 6, שאלה 1",
"text": "שאלה 1\n\nריבוע קסם הוא מטריצה ריבועית (מסדר n x n), שמכילה את כל המספרים הטבעיים מ 1 ועד  n² \n\nבסדר כלשהו, כך שסכום המספרים בכל שורה, בכל עמודה ובשני האלכסונים הוא זהה. \n\nסכום זה מכונה \"קבוע הקסם\", שערכו:\n\n   n*( n² +1)/2\n\nישנם שלושה סוגים של ריבועי קסם:\n\n1.  odd - אם n הוא מספר אי-זוגי.\n\nsingle_even .2 -  אם   n = 4k + 2 , ( למשל 6, 10, 14 .. )\n\ndouble_even .3 - אם n = 4k , (למשל 4, 8, 12 .. )\n\n* כתבו פונקציה odd_ms( n ) ,  אשר מקבלת שלם אי זוגי n>=3 ,  ומחזירה ריבוע קסם.\n\nהפונקציה תחזיר רשימה דו-מימדית בעלת  רשימות פנימיות המכילות n שלמים בכל תת-רשימה. \n\nחובה להשתמש באלגוריתם siamese אשר מתואר ב: \n\nhttps://www.1728.org/magicsq1.htm\n\nhttps://en.wikipedia.org/wiki/Siamese_method",
"starter": "# Ex6 magic square - Q1: odd_ms\ndef odd_ms(n,start_num=1):\n \n\n\n\n\n\n\n\n# print matrix\ndef print_matrix(matrix):\n for row in matrix:\n print(\" \".join(str(cell).rjust(4) for cell in row))",
"tests": [
{
"call": "ms = odd_ms(5)\nprint_matrix(ms)",
"stdout": "  17   24    1    8   15\n  23    5    7   14   16\n   4    6   13   20   22\n  10   12   19   21    3\n  11   18   25    2    9"
},
{
"call": "ms = odd_ms(3)\nprint_matrix(ms)",
"stdout": "   8    1    6\n   3    5    7\n   4    9    2"
},
{
"call": "ms = odd_ms(17)\nprint_matrix(ms)",
"stdout": " 155  174  193  212  231  250  269  288    1   20   39   58   77   96  115  134  153\n 173  192  211  230  249  268  287   17   19   38   57   76   95  114  133  152  154\n 191  210  229  248  267  286   16   18   37   56   75   94  113  132  151  170  172\n 209  228  247  266  285   15   34   36   55   74   93  112  131  150  169  171  190\n 227  246  265  284   14   33   35   54   73   92  111  130  149  168  187  189  208\n 245  264  283   13   32   51   53   72   91  110  129  148  167  186  188  207  226\n 263  282   12   31   50   52   71   90  109  128  147  166  185  204  206  225  244\n 281   11   30   49   68   70   89  108  127  146  165  184  203  205  224  243  262\n  10   29   48   67   69   88  107  126  145  164  183  202  221  223  242  261  280\n  28   47   66   85   87  106  125  144  163  182  201  220  222  241  260  279    9\n  46   65   84   86  105  124  143  162  181  200  219  238  240  259  278    8   27\n  64   83  102  104  123  142  161  180  199  218  237  239  258  277    7   26   45\n  82  101  103  122  141  160  179  198  217  236  255  257  276    6   25   44   63\n 100  119  121  140  159  178  197  216  235  254  256  275    5   24   43   62   81\n 118  120  139  158  177  196  215  234  253  272  274    4   23   42   61   80   99\n 136  138  157  176  195  214  233  252  271  273    3   22   41   60   79   98  117\n 137  156  175  194  213  232  251  270  289    2   21   40   59   78   97  116  135"
},
{
"call": "ms = odd_ms(5)\nprint(sum(ms[0]), sum(ms[i][i] for i in range(5)))",
"stdout": "65 65"
}
],
"solution": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row = 0\n    col = n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        new_row = (row - 1) % n\n        new_col = (col + 1) % n\n        if matrix[new_row][new_col] != 0:\n            new_row = (row + 1) % n\n            new_col = col\n        row, col = new_row, new_col\n    return matrix\n\n\n# print matrix\ndef print_matrix(matrix):\n    for row in matrix:\n        print(\" \".join(str(cell).rjust(4) for cell in row))\n",
"constraints": [
"\"חובה להשתמש באלגוריתם siamese\"",
"n אי-זוגי, n>=3",
"מחזירה רשימה דו-מימדית n x n",
"print_matrix נתונה"
],
"hints": [
"מתחילים בשורה 0 ובעמודה האמצעית `n // 2`.",
"כל מספר הבא: שורה אחת למעלה ועמודה אחת ימינה (עם `% n`).",
"אם התא כבר תפוס, יורדים שורה אחת מתחת למקום הנוכחי."
]
},
{
"id": "hw6_2",
"type": "code",
"level": 5,
"src": "תרגיל 6, שאלה 2",
"text": "הגדרות - ריבוע קסם הוא מטריצה ריבועית (מסדר n x n), שמכילה את כל המספרים הטבעיים מ 1 ועד  n² \n\nבסדר כלשהו, כך שסכום המספרים בכל שורה, בכל עמודה ובשני האלכסונים הוא זהה. \n\nסכום זה מכונה \"קבוע הקסם\", שערכו:\n\n n*(n² +1)/2\n\n \n\nשאלה 2\n\n* כתבו פונקציה בולאנית is_magic_square(matrix) \n\nאשר מקבלת  רשימה דו-מימדית בעלת m רשימות פנימיות המכילות n שלמים שונים בין 1 ל n² , \n\nומחזירה True אם matrix מהווה ריבוע קסם ו False אחרת.",
"starter": "# Q3 :check if matrix is magic square\ndef is_magic_square(matrix):\n\n\n \n\n\n\n\n\n\n# print matrix (Do not delete)\ndef print_matrix(matrix):\n for row in matrix:\n print(\" \".join(str(cell).rjust(4) for cell in row)) ",
"tests": [
{
"call": "# Ex6 magic square - Q1: odd_ms\nms = odd_ms(7)\n#print_matrix(ms)\nprint( is_magic_square(ms) )",
"stdout": "True",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "ms = odd_ms(3)\nprint_matrix(ms)\nprint( is_magic_square(ms) )",
"stdout": "   8    1    6\n   3    5    7\n   4    9    2\nTrue",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "ms = [[7,7,7],[7,7,7],[7,7,7]]\nprint_matrix(ms)\nprint( is_magic_square(ms) )",
"stdout": "   7    7    7\n   7    7    7\n   7    7    7\nFalse",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "ms = odd_ms(11)\nprint_matrix(ms)\nprint( is_magic_square(ms) )",
"stdout": "  68   81   94  107  120    1   14   27   40   53   66\n  80   93  106  119   11   13   26   39   52   65   67\n  92  105  118   10   12   25   38   51   64   77   79\n 104  117    9   22   24   37   50   63   76   78   91\n 116    8   21   23   36   49   62   75   88   90  103\n   7   20   33   35   48   61   74   87   89  102  115\n  19   32   34   47   60   73   86   99  101  114    6\n  31   44   46   59   72   85   98  100  113    5   18\n  43   45   58   71   84   97  110  112    4   17   30\n  55   57   70   83   96  109  111    3   16   29   42\n  56   69   82   95  108  121    2   15   28   41   54\nTrue",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "ms = [[7,7,7],[7,7,8]]\nprint_matrix(ms)\nprint( is_magic_square(ms) )",
"stdout": "   7    7    7\n   7    7    8\nFalse",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "print( is_magic_square([[2,7,6],[9,5,1],[4,3,8]]) )",
"stdout": "True",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
},
{
"call": "print( is_magic_square([[1,2,3],[4,5,6],[7,8,9]]) )",
"stdout": "False",
"pre": "def odd_ms(n, start_num=1):\n    matrix = [[0] * n for _ in range(n)]\n    row, col = 0, n // 2\n    for num in range(start_num, start_num + n * n):\n        matrix[row][col] = num\n        nr, nc = (row - 1) % n, (col + 1) % n\n        if matrix[nr][nc] != 0:\n            nr, nc = (row + 1) % n, col\n        row, col = nr, nc\n    return matrix\n"
}
],
"solution": "def is_magic_square(matrix):\n    n = len(matrix)\n    for row in matrix:\n        if len(row) != n:\n            return False\n    numbers = []\n    for row in matrix:\n        numbers.extend(row)\n    if sorted(numbers) != list(range(1, n * n + 1)):\n        return False\n    target = n * (n * n + 1) // 2\n    for row in matrix:\n        if sum(row) != target:\n            return False\n    for c in range(n):\n        if sum(matrix[r][c] for r in range(n)) != target:\n            return False\n    if sum(matrix[i][i] for i in range(n)) != target:\n        return False\n    if sum(matrix[i][n - 1 - i] for i in range(n)) != target:\n        return False\n    return True\n\n\n# print matrix (Do not delete)\ndef print_matrix(matrix):\n    for row in matrix:\n        print(\" \".join(str(cell).rjust(4) for cell in row))\n",
"constraints": [
"True אם matrix ריבוע קסם, False אחרת",
"קבוע הקסם n*(n²+1)/2",
"הקלט: m רשימות פנימיות של n שלמים (ייתכן m != n – ראה טסט [[7,7,7],[7,7,8]])"
],
"hints": [
"בדוק קודם שכל שורה באורך `n` (ייתכן שהמטריצה לא ריבועית).",
"קבוע הקסם הוא `n*(n*n+1)//2`. בדוק שורות, עמודות ושני האלכסונים.",
"בדוק גם שהמספרים הם בדיוק `1` עד `n*n`."
]
}
]
}
]
},
{
"id": "errors",
"title": "שגיאות וחריגות",
"lecture": "הרצאה 6 (CS23-errors-3.4, Exceptions)",
"goal": "להבדיל בין שגיאת תחביר, חריגה ושגיאה לוגית, לזהות את סוג החריגה, ולעקוב אחרי `try`/`except`/`else`/`finally`, `raise` ו־`assert`.",
"intro": {
"defs": [
{
"term": "שני סוגי שגיאות",
"def": "פייתון רגישה לפחות לשני סוגים: שגיאות תחביר (`syntax errors`) וחריגות (`exceptions`). שגיאות לוגיות לא תמיד עוצרות את התוכנית, אבל לפעמים מובילות בסוף לחריגה.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "שגיאת תחביר",
"def": "פייתון לא מצליחה אפילו לעבד את ההוראה. למשל `if -12 print(\"All's good\")` נותן `SyntaxError: invalid syntax` כי חסרות נקודתיים. ההודעה מציינת שם קובץ, מספר שורה, ומסמנת ב־`^` איפה לחפש.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "חריגה (`exception`)",
"def": "הוראה תקינה תחבירית שגורמת לשגיאה בזמן הריצה (`runtime error`). חריגות לא בהכרח קטלניות, ואפשר לטפל בהן בתוכנית.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "הודעת שגיאה",
"def": "החלק הראשון מראה את ההקשר שבו קרתה החריגה (`stack traceback`). השורה האחרונה אומרת מה הבעיה, למשל `ZeroDivisionError`, `NameError`, `TypeError`.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "שגיאה לוגית",
"def": "התוכנית רצה אבל נותנת תוצאה שגויה. הטעות יכולה להיות באלגוריתם או במימוש שלו. שגיאה לוגית יכולה להוביל לחלוקה באפס או לאינדקס שגוי, ואז לחריגה.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "`try` / `except`",
"def": "אם אין חריגה, ה־`except` מדולג. אם יש חריגה מהסוג שכתוב ב־`except`, מתבצע הטיפול. אם הסוג לא מתאים, החריגה עוברת הלאה, ואם אף אחד לא תופס אותה זו `unhandled exception` והתוכנית נעצרת. אפשר כמה `except`, ומתבצע לכל היותר אחד. אפשר לתפוס כמה סוגים יחד בסוגריים: `except (RuntimeError, TypeError, NameError):`.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "אחרי הטיפול",
"def": "אחרי טיפול בחריגה הריצה ממשיכה בהוראה שאחרי בלוק ה־`except`, ולא חוזרת להוראה שגרמה לחריגה.",
"src": "Exceptions.pdf (הרצאה 6)"
},
{
"term": "`else` ו־`finally`",
"def": "בלוק `else` רץ רק אם לא הייתה חריגה. בלוק `finally` רץ תמיד, לא משנה מה קרה, ומשמש בדרך כלל לשחרור משאבים (\"ניקוי\").",
"src": "Exceptions.pdf (הרצאה 6)"
},
{
"term": "`raise`",
"def": "המתכנת יכול להעלות חריגה בעצמו, למשל `raise RuntimeError(\"num should be > 0\")`. אפשר להשתמש בכל חריגה של פייתון.",
"src": "מצגת CS23-errors-3.4"
},
{
"term": "`assert`",
"def": "התחביר: `assert condition [, \"msg\"]`. אם התנאי `False` נזרקת `AssertionError` (עם ההודעה, אם יש). זה עוצר את התוכנית, אלא אם יש `try`/`except`. זו דרך שיטתית לדבג: לבדוק שתנאים שאמורים להיות `True` באמת מתקיימים.",
"src": "מצגת CS23-errors-3.4"
}
],
"pitfalls": [
{
"text": "חסרות נקודתיים אחרי תנאי `if`: זו שגיאת תחביר, והתוכנית לא מתחילה לרוץ בכלל.",
"src": "מצגת CS23-errors-3.4"
},
{
"text": "`except` בלי שם של חריגה תופס הכול, ואז לא יודעים מה הייתה השגיאה. הוא גם עלול להסתיר באגים. צריך לציין את החריגה בשם.",
"src": "Exceptions.pdf (הרצאה 6)"
},
{
"text": "המשתנה מ־`except ValueError as v` לא קיים אחרי בלוק ה־`except`: שימוש בו אחר כך נותן `NameError`.",
"src": "Exceptions.pdf (הרצאה 6)"
},
{
"text": "חריגות נועדו לטפל בשגיאות, לא לנהל את הזרימה הרגילה של התוכנית (למשל לא לסיים לולאה ע\"י `IndexError`).",
"src": "Exceptions.pdf (הרצאה 6)"
},
{
"text": "תיקון באג בחלק אחד של התוכנית יכול ליצור תקלה בחלק אחר.",
"src": "מצגת CS23-errors-3.4"
}
]
},
"steps": [
{
"title": "סוגי שגיאות וחריגות מובנות",
"goal": "לזהות אם זו שגיאת תחביר, חריגה או שגיאה לוגית, ומה שם החריגה.",
"explain": "שגיאת תחביר נתפסת עוד לפני הריצה. חריגה קורית בזמן ריצה, ושמה מופיע בשורה האחרונה של ההודעה. כשכותבים מה יודפס, כותבים קודם את מה שהודפס לפני השגיאה ואז את שורת השגיאה.",
"exercises": [
{
"id": "errors_t1",
"type": "match",
"src": "מצגת CS23-errors-3.4",
"text": "איזו חריגה תיזרק בכל ביטוי?",
"level": 1,
"items": [
{
"prompt": "2 + (3/0)",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "ZeroDivisionError"
},
{
"prompt": "-6 - myVar / 12",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "NameError"
},
{
"prompt": "2 + '4'",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "TypeError"
}
],
"hints": [
"`myVar` לא הוגדר אף פעם.",
"אי אפשר לחבר `int` עם `str`."
]
},
{
"id": "errors_t2",
"type": "match",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "איזו חריגה תיזרק?",
"level": 2,
"items": [
{
"prompt": "int('iosi')",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "ValueError"
},
{
"prompt": "[1,2,3][3]",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "IndexError"
},
{
"prompt": "1/int('0')",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "ZeroDivisionError"
},
{
"prompt": "int('1.2')",
"options": [
"ZeroDivisionError",
"NameError",
"TypeError",
"ValueError",
"IndexError",
"AssertionError"
],
"raw": true,
"answer": "ValueError"
}
],
"hints": [
"`int` מצפה למחרוזת של מספר שלם, כמו `'8'` או `\"-1\"`."
]
},
{
"id": "errors_t3",
"type": "choice",
"src": "מצגת CS23-errors-3.4",
"text": "למה ההוראה `if -12 print(\"All's good\")` נכשלת?",
"level": 1,
"options": [
{
"text": "שגיאת תחביר: חסרות נקודתיים לפני `print`",
"correct": true,
"code": false
},
{
"text": "חריגה מסוג `ValueError` כי `-12` שלילי",
"correct": false,
"code": false
},
{
"text": "חריגה מסוג `TypeError` כי מספר אינו תנאי",
"correct": false,
"code": false
},
{
"text": "היא לא נכשלת, ומודפס `All's good`",
"correct": false,
"code": false
}
]
},
{
"id": "errors_t4",
"type": "predict",
"src": "מצגת CS23-errors-3.4 (על בסיס)",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 2,
"expect_error": true,
"code": "print('start')\nx = 2 + (3/0)\nprint('end')",
"hints": [
"`start` מודפס, ואז התוכנית נעצרת. `end` לא מודפס."
],
"answer": "start\nZeroDivisionError: division by zero",
"accept": [
"start\nZeroDivisionError"
]
},
{
"id": "errors_t5",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס כשהמשתמש מקליד `-4`? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 3,
"expect_error": true,
"code": "from math import sqrt\nnum = int(input(\"Pls enter an integer \"))\nprint(sqrt(num))",
"stdin": [
"-4"
],
"hints": [
"הקלט מודפס אחרי ההנחיה, כאילו המשתמש הקליד אותו.",
"`sqrt` של מספר שלילי זורקת `ValueError`."
],
"answer": "Pls enter an integer -4\nValueError: math domain error",
"accept": [
"Pls enter an integer -4\nValueError"
]
},
{
"id": "errors_t6",
"type": "multi",
"src": "מצגת CS23-errors-3.4",
"text": "סמן את כל הטענות הנכונות לפי המצגת.",
"level": 2,
"options": [
{
"text": "חריגה היא שגיאה שמתגלה בזמן הריצה.",
"correct": true,
"code": false
},
{
"text": "שגיאה לוגית תמיד עוצרת את התוכנית.",
"correct": false,
"code": false
},
{
"text": "שגיאה לוגית יכולה להוביל לחריגה, למשל לחלוקה באפס או לאינדקס שגוי.",
"correct": true,
"code": false
},
{
"text": "חריגות תמיד קטלניות ואי אפשר לטפל בהן.",
"correct": false,
"code": false
},
{
"text": "השורה האחרונה בהודעת השגיאה אומרת מה הבעיה.",
"correct": true,
"code": false
}
]
}
]
},
{
"title": "טיפול בחריגות: `try` / `except`",
"goal": "לעקוב לאן קופצת הריצה כשיש חריגה, ואיזה `except` מטפל בה.",
"explain": "בתוך `try` הריצה נעצרת בשורה שזרקה חריגה, וקופצת ל־`except` המתאים הראשון. אחרי הטיפול ממשיכים אחרי כל המבנה. אם שום `except` לא מתאים, החריגה עוברת החוצה.",
"exercises": [
{
"id": "errors_x1",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס כשהמשתמש מקליד `abc` ואחר כך `5`?",
"level": 1,
"code": "while True:\n    try:\n        x = int(input(\"Pls enter a number: \"))\n        break\n    except ValueError:\n        print(\"Sorry! That was no valid number. Try again...\")\nprint(\"Great , the user entered a number, we'r free !!\")",
"stdin": [
"abc",
"5"
],
"hints": [
"בפעם הראשונה `int` נכשל, ולכן ה־`break` לא מתבצע."
],
"answer": "Pls enter a number: abc\nSorry! That was no valid number. Try again...\nPls enter a number: 5\nGreat , the user entered a number, we'r free !!"
},
{
"id": "errors_x2",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס כשהמשתמש מקליד `-16`? (תפיסה של כל חריגה)",
"level": 2,
"code": "from math import sqrt\nnum = int(input(\"Pls enter an integer \"))\ntry:\n    print(sqrt(num))\nexcept:   # any exceptions\n    print(\"num value is < 0, using abs()\")\n    print(sqrt(abs(num)))",
"stdin": [
"-16"
],
"answer": "Pls enter an integer -16\nnum value is < 0, using abs()\n4.0"
},
{
"id": "errors_x3",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 3,
"expect_error": true,
"code": "try:\n    int('iosi')\nexcept ValueError as v:\n    print(\"v:\", v)\n    print(\"type(v):\",type(v))\n# but v is not available out of the except block\nprint(\"v after the except block:\",v)",
"hints": [
"בתוך ה־`except`, `v` הוא אובייקט החריגה.",
"מחוץ לבלוק, `v` כבר לא מוגדר."
],
"answer": "v: invalid literal for int() with base 10: 'iosi'\ntype(v): <class 'ValueError'>\nNameError: name 'v' is not defined",
"accept": [
"v: invalid literal for int() with base 10: 'iosi'\ntype(v): <class 'ValueError'>\nNameError"
]
},
{
"id": "errors_x4",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס כשהמשתמש מקליד `3.5`, אחר כך `seven`, ואחר כך `7`?",
"level": 2,
"code": "def get_int():\n    while True:\n        try:\n            number = int(input(\"Pls enter an integer - \"))\n            return number\n        except (ValueError):\n            print(\"Try again, with an integer this time\")\n\nn = get_int()\nprint(\"got:\", n)",
"stdin": [
"3.5",
"seven",
"7"
],
"hints": [
"`int(\"3.5\")` גם הוא `ValueError`."
],
"answer": "Pls enter an integer - 3.5\nTry again, with an integer this time\nPls enter an integer - seven\nTry again, with an integer this time\nPls enter an integer - 7\ngot: 7"
},
{
"id": "errors_x5",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? (כמה סעיפי `except`)",
"level": 3,
"code": "def multi_exceptions(lst, ind):\n    try:\n        return 1/int(lst[ind])\n    except ValueError :\n        print(\"Value Error\")\n    except(IndexError):\n        print(\"IndexError\")\n    except(ZeroDivisionError):\n        print(\"ZeroDivisionError\")\n    return \"end of multi errors sieve\"\n\nlst = [\"1.2\",\"1\",\"0\"]\nprint(multi_exceptions(lst, 0))\nprint(multi_exceptions(lst, 1))\nprint(multi_exceptions(lst, 2))\nprint(multi_exceptions(lst, 3))",
"hints": [
"`int(\"1.2\")` נכשל ב־`ValueError`.",
"כשיש `return` בתוך `try` והכול הצליח, השורה האחרונה של הפונקציה לא מגיעה.",
"אינדקס 3 לא קיים ברשימה."
],
"answer": "Value Error\nend of multi errors sieve\n1.0\nZeroDivisionError\nend of multi errors sieve\nIndexError\nend of multi errors sieve"
},
{
"id": "errors_x6",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? (שני סוגים באותו `except`)",
"level": 3,
"code": "def multi_exceptions(lst, ind):\n    try:\n        return 1/int(lst[ind])\n    except ValueError :\n        print(\"Value Error\")\n    except(IndexError,ZeroDivisionError):\n        print(\"IndexError or ZeroDivisionError\")\n    return \"end of multi\"\n\nlst = [\"1.2\",\"1\",\"0\"]\nprint(multi_exceptions(lst, 0))\nprint(multi_exceptions(lst, 1))\nprint(multi_exceptions(lst, 2))\nprint(multi_exceptions(lst, 3))",
"answer": "Value Error\nend of multi\n1.0\nIndexError or ZeroDivisionError\nend of multi\nIndexError or ZeroDivisionError\nend of multi"
},
{
"id": "errors_x7",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6) (על בסיס)",
"text": "מה יודפס? החריגה לא מתאימה ל־`except`. אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 3,
"expect_error": true,
"code": "try:\n    print('a')\n    x = 2 + '4'\n    print('b')\nexcept ValueError:\n    print('c')\nprint('d')",
"hints": [
"`2 + '4'` זורק `TypeError`, לא `ValueError`.",
"חריגה שאף אחד לא תופס עוצרת את התוכנית."
],
"answer": "a\nTypeError: unsupported operand type(s) for +: 'int' and 'str'",
"accept": [
"a\nTypeError"
]
}
]
},
{
"title": "`else` ו־`finally`",
"goal": "לדעת מתי רץ `else` (רק בלי חריגה) ומתי `finally` (תמיד).",
"explain": "סדר הבלוקים: `try`, אחר כך `except`, אחר כך `else`, ובסוף `finally`. בלוק `finally` רץ גם אם היה `return` בתוך `else`, וגם אם החריגה לא נתפסה.",
"exercises": [
{
"id": "errors_f1",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס כשהמשתמש מקליד `7`?",
"level": 2,
"code": "def get_int():\n    try:\n        # any statements\n        res = int(input(\"Enter an integer : \"))\n    except ValueError:\n        print(\"Value Error\")\n    else:\n        # no exception\n        res *= 2\n        return res\n    finally:\n        # it is allways done\n        print(\"Hello\")\n\nx = get_int()\nprint(\"got\", x)",
"stdin": [
"7"
],
"hints": [
"אין חריגה, ולכן `else` רץ ומחזיר `14`.",
"לפני שהערך חוזר, `finally` מדפיס `Hello`."
],
"answer": "Enter an integer : 7\nHello\ngot 14"
},
{
"id": "errors_f2",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס כשהמשתמש מקליד `x`?",
"level": 3,
"code": "def get_int():\n    try:\n        # any statements\n        res = int(input(\"Enter an integer : \"))\n    except ValueError:\n        print(\"Value Error\")\n    else:\n        # no exception\n        res *= 2\n        return res\n    finally:\n        # it is allways done\n        print(\"Hello\")\n\nx = get_int()\nprint(\"got\", x)",
"stdin": [
"x"
],
"hints": [
"יש חריגה, ולכן `else` לא רץ ואין `return`.",
"פונקציה שלא מחזירה כלום מחזירה `None`."
],
"answer": "Enter an integer : x\nValue Error\nHello\ngot None"
},
{
"id": "errors_f3",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס כשהמשתמש מקליד `abc`? (`try` עם `finally` בלי `except`) אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 3,
"expect_error": true,
"code": "def get_int():\n    try:\n        # some statements\n        res = int(input(\"Enter a number: \"))\n    finally:\n        # finally block is allways performed\n        print(\"must clean here\")\n\nx = get_int()\nprint('cola')",
"stdin": [
"abc"
],
"hints": [
"`finally` רץ לפני שהחריגה ממשיכה החוצה.",
"אין `except`, ולכן החריגה עוצרת את התוכנית ו־`cola` לא מודפס."
],
"answer": "Enter a number: abc\nmust clean here\nValueError: invalid literal for int() with base 10: 'abc'",
"accept": [
"Enter a number: abc\nmust clean here\nValueError"
]
},
{
"id": "errors_f4",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6) (על בסיס)",
"text": "מה יודפס כשהמשתמש מקליד `12`? (`try` עם `finally` בלי `except`)",
"level": 2,
"code": "def get_int():\n    try:\n        # some statements\n        res = int(input(\"Enter a number: \"))\n    finally:\n        # finally block is allways performed\n        print(\"must clean here\")\n\nx = get_int()\nprint('cola')",
"stdin": [
"12"
],
"answer": "Enter a number: 12\nmust clean here\ncola"
}
]
},
{
"title": "העלאת חריגה: `raise`",
"goal": "לעקוב אחרי חריגה שהמתכנת זורק, גם כשהיא עוברת דרך כמה פונקציות.",
"explain": "עם `raise` מעלים חריגה כשפונקציה לא יכולה לטפל במצב, וכדי שמי שקרא לה ידע. החריגה \"מתגלגלת\" במחסנית הקריאות עד שמישהו תופס אותה.",
"exercises": [
{
"id": "errors_r1",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס כשהמשתמש מקליד `-9`? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 2,
"expect_error": true,
"code": "from math import sqrt\nnum = int(input(\"Pls enter an integer \"))\n# signaling the error\nif num < 0 :\n    raise RuntimeError(\"num should be > 0\")\nelse:\n    print(sqrt(num))",
"stdin": [
"-9"
],
"answer": "Pls enter an integer -9\nRuntimeError: num should be > 0",
"accept": [
"Pls enter an integer -9\nRuntimeError"
]
},
{
"id": "errors_r2",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 2,
"expect_error": true,
"code": "def about_age(age):\n    if age < 0:\n        raise ValueError(\"Only positive ints are allowed\")\n    if age % 2 == 0:\n        print(\"age is even\")\n    else:\n        print(\"age is odd\")\n\nabout_age(-12)\nprint(\"pizza\")",
"answer": "ValueError: Only positive ints are allowed",
"accept": [
"ValueError"
]
},
{
"id": "errors_r3",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6) (על בסיס)",
"text": "מה יודפס?",
"level": 1,
"code": "def about_age(age):\n    if age < 0:\n        raise ValueError(\"Only positive ints are allowed\")\n    if age % 2 == 0:\n        print(\"age is even\")\n    else:\n        print(\"age is odd\")\n\nabout_age(13)\nprint(\"pizza\")",
"answer": "age is odd\npizza"
},
{
"id": "errors_r4",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? (`f1` קוראת ל־`f2` שזורקת חריגה)",
"level": 3,
"code": "def f1():\n    f2()\n\ndef f2():\n    raise ValueError\n\ntry:\n    f1()\nexcept ValueError :  #Exception:\n    print(\"caught outside any function\")\n\nprint(\"Ice cream\")",
"answer": "caught outside any function\nIce cream"
},
{
"id": "errors_r5",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? הפעם `f1` תופסת בעצמה.",
"level": 3,
"code": "def f1():\n    try:\n        f2()\n    except ValueError:\n        print(\"Value Error\")\n\ndef f2():\n    raise ValueError\n\ntry:\n    f1()\nexcept Exception:\n    print(\"caught outside any function\")\n\nprint(\"now Ice cream\")",
"hints": [
"החריגה נתפסת קודם ב־`f1`, ולכן לא מגיעה ל־`try` החיצוני."
],
"answer": "Value Error\nnow Ice cream"
},
{
"id": "errors_r6",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 3,
"expect_error": true,
"code": "def calc(n1, op, n2):\n    if op == \"*\":\n        return n1*n2\n    elif op == \"/\":\n        return n1/n2\n    elif op == \"+\":\n        return n1+n2\n    elif op == \"-\":\n        return n1-n2\n    else :\n        raise Exception(\"Unknown operation:\", op)\n\nprint(calc(3,\"*\",6))\ncalc(1,\"]\",6)",
"hints": [
"כשמעבירים ל־`Exception` שני ערכים, ההודעה מוצגת כ־`tuple`."
],
"answer": "18\nException: ('Unknown operation:', ']')",
"accept": [
"18\nException"
]
}
]
},
{
"title": "`assert`",
"goal": "לדעת מה קורה כשתנאי ה־`assert` שקרי, עם הודעה ובלי.",
"explain": "אם התנאי `True` לא קורה כלום. אם הוא `False` נזרקת `AssertionError`, ואם יש הודעה היא מופיעה אחרי הנקודתיים.",
"exercises": [
{
"id": "errors_a1",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 1,
"expect_error": true,
"code": "assert 5 > 2\nprint('ok')\nassert 2 > 5, 'comparison is wrong '",
"answer": "ok\nAssertionError: comparison is wrong",
"accept": [
"ok\nAssertionError"
]
},
{
"id": "errors_a2",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס?",
"level": 2,
"code": "# \"catch\" the exception\ntry:\n    assert 2 > 5\nexcept AssertionError:\n    print('Bad comparison')\nprint('Bye Now')",
"answer": "Bad comparison\nBye Now"
},
{
"id": "errors_a3",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 2,
"expect_error": true,
"code": "L = []\nassert (type(L) == tuple), 'L is not a tuple!'   # with error message",
"answer": "AssertionError: L is not a tuple!",
"accept": [
"AssertionError"
]
},
{
"id": "errors_a4",
"type": "predict",
"src": "מצגת CS23-errors-3.4",
"text": "מה יודפס כשהמשתמש מקליד `-3`? אם התוכנית נעצרת בשגיאה, כתוב בסוף את השורה האחרונה של הודעת השגיאה (סוג השגיאה וההודעה).",
"level": 2,
"expect_error": true,
"code": "num = int(input('Enter a positive number:'))\nassert num >= 0, 'Only positive numbers are allowed!'   # with error message\nprint(\"Done\")",
"stdin": [
"-3"
],
"answer": "Enter a positive number:-3\nAssertionError: Only positive numbers are allowed!",
"accept": [
"Enter a positive number:-3\nAssertionError"
]
},
{
"id": "errors_a5",
"type": "predict",
"src": "מצגת CS23-errors-3.4 (על בסיס)",
"text": "מה יודפס כשהמשתמש מקליד `8`?",
"level": 1,
"code": "num = int(input('Enter a positive number:'))\nassert num >= 0, 'Only positive numbers are allowed!'   # with error message\nprint(\"Done\")",
"stdin": [
"8"
],
"answer": "Enter a positive number:8\nDone"
}
]
},
{
"title": "ברמת מבחן",
"goal": "לכתוב קוד עם טיפול בחריגות, ולעקוב אחרי קוד שמשתמש בחריגה כדי לעצור.",
"explain": "בשאלות האלה צריך לעקוב בדיוק אחרי הזרימה: איפה נזרקה החריגה, מי תופס אותה, ומה רץ אחר כך. בכתיבת קוד: לתפוס את החריגה בשם, ולא `except` כללי.",
"exercises": [
{
"id": "errors_m1",
"type": "predict",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "מה יודפס? (דוגמה ל\"תכנות רע\" מהמצגת: הלולאה נעצרת רק בגלל חריגה)",
"level": 4,
"code": "def sum_list(lst):\n    ind = 0\n    res = 0\n    try:\n        while True:\n            res += lst[ind]\n            ind += 1\n    except IndexError:\n        return res\n\nprint(sum_list([1,2,3]))",
"explain": "זה עובד, אבל המצגת מסבירה שזה תכנות רע: חריגות נועדו לטפל בשגיאות, לא לנהל את הזרימה הרגילה.",
"answer": "6"
},
{
"id": "errors_m2",
"type": "code",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "כתוב פונקציה `get_int()` שמבקשת מהמשתמש מספר שלם עם ההנחיה `\"Pls enter an integer - \"`. אם הקלט אינו מספר שלם, היא מדפיסה `Try again, with an integer this time` ומבקשת שוב. כשמתקבל מספר שלם, היא מחזירה אותו. תפוס רק `ValueError`.",
"level": 4,
"starter": "def get_int():\n    ",
"solution": "def get_int():\n    while True:\n        try:\n            number = int(input(\"Pls enter an integer - \"))\n            return number\n        except (ValueError):\n            print(\"Try again, with an integer this time\")\n",
"tests": [
{
"call": "n = get_int()\nprint(\"got:\", n)",
"stdin": [
"abc",
"4"
],
"stdout": "Pls enter an integer - abc\nTry again, with an integer this time\nPls enter an integer - 4\ngot: 4"
},
{
"call": "n = get_int()\nprint(\"got:\", n)",
"stdin": [
"-12"
],
"stdout": "Pls enter an integer - -12\ngot: -12"
}
],
"hints": [
"לולאת `while True`, ובתוכה `try`.",
"בתוך ה־`try`: `return int(input(...))`. ב־`except ValueError`: הדפסה."
]
},
{
"id": "errors_m3",
"type": "code",
"src": "Exceptions.pdf (הרצאה 6)",
"text": "כתוב `multi_exceptions(lst, ind)` שמחזירה `1/int(lst[ind])`. אם יש `ValueError` היא מדפיסה `Value Error`. אם יש `IndexError` או `ZeroDivisionError` היא מדפיסה `IndexError or ZeroDivisionError`. בשני המקרים האלה היא מחזירה `\"end of multi\"`.",
"level": 5,
"starter": "def multi_exceptions(lst, ind):\n    ",
"solution": "def multi_exceptions(lst, ind):\n    try:\n        return 1/int(lst[ind])\n    except ValueError :\n        print(\"Value Error\")\n    except(IndexError,ZeroDivisionError):\n        print(\"IndexError or ZeroDivisionError\")\n    return \"end of multi\"\n",
"tests": [
{
"call": "lst = [\"1.2\",\"1\",\"0\"]\nprint(multi_exceptions(lst, 0))\nprint(multi_exceptions(lst, 1))\nprint(multi_exceptions(lst, 2))\nprint(multi_exceptions(lst, 3))",
"stdout": "Value Error\nend of multi\n1.0\nIndexError or ZeroDivisionError\nend of multi\nIndexError or ZeroDivisionError\nend of multi"
}
],
"hints": [
"אפשר לתפוס שני סוגים יחד: `except (IndexError, ZeroDivisionError):`.",
"ה־`return \"end of multi\"` נמצא אחרי כל המבנה."
]
},
{
"id": "errors_m4",
"type": "predict",
"src": "RevisionQuestions.py, שאלה 2",
"text": "מה יודפס? (גנרטור שעוצר כש־`next` זורק `StopIteration`)",
"level": 5,
"code": "def subSeqLengths(iterable):\n    try:\n        nxt = next(iterable)\n        while True:\n            current = 1\n            prev = nxt\n            nxt = next(iterable)\n            while(prev < nxt):\n                current += 1\n                prev = nxt\n                nxt = next(iterable)\n            yield current\n    except StopIteration:\n        yield current\n\nfor c in subSeqLengths(iter([1,2,4,2,3,4,5,6,-1,0,9,2])):\n    print(c)",
"hints": [
"הגנרטור מחזיר את האורך של כל רצף עולה.",
"כשהאיברים נגמרים, `next` זורק `StopIteration`, וה־`except` מחזיר את אורך הרצף האחרון."
],
"answer": "3\n5\n3\n1"
}
]
}
]
},
{
"id": "rec",
"title": "רקורסיה",
"lecture": "הרצאה 7 · likeTST · שאלות החזרה",
"heavy": true,
"goal": "לעקוב אחרי רקורסיה דרך מחסנית הקריאות, לכתוב פונקציה רקורסיבית עם מקרה בסיס וצעד רקורסיה (גם על רשימות ומספרים), ולהכיר רקורסיה כפולה, `memoization`, מיון מהיר, מיון מיזוג ו־`backtracking`.",
"intro": {
"defs": [
{
"term": "פונקציה רקורסיבית",
"def": "פונקציה שמבצעת קריאה לעצמה. לוקחים בעיה גדולה ומפרקים אותה לבעיה קטנה יותר מאותו סוג. כל בעיה נפתרת באותו אופן, חוץ מהבעיה בצורתה הפשוטה ביותר (מקרה הבסיס), שלה יש פתרון מיידי.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "מקרה בסיס (תנאי עצירה)",
"def": "תנאים ופרמטרים שעבורם התשובה מיידית, בלי קריאה רקורסיבית נוספת.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "צעד הרקורסיה",
"def": "קריאה רקורסיבית על בעיה קטנה יותר. הקטנת הבעיה חייבת להתכנס לעבר אחד ממקרי הבסיס.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "מחסנית הקריאות",
"def": "כל קריאה לפונקציה יוצרת `frame` חדש עם משתנים ופרמטרים משלה. הפונקציה הקוראת ממתינה במחסנית הקריאות. הפונקציה שבראש המחסנית היא זו שמטופלת עכשיו, וכשהיא מסתיימת ממשיכה זו שקראה לה.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "בלי מקרה בסיס",
"def": "הרקורסיה אינסופית. בשלב מסוים נגמר המקום במחסנית הקריאות ומתקבלת שגיאת `stack overflow` (בפייתון `RecursionError`).",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "סיבוכיות של רקורסיה",
"def": "סופרים כמה קריאות רקורסיביות יהיו, וכמה עולה כל קריאה. ב־`listLen` יש `n` קריאות, ובכל אחת סלייס `lst[1:]` שעולה `O(n)`, ולכן בסך הכול `O(n^2)`.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "רקורסיה כפולה",
"def": "פונקציה רקורסיבית שבה לצורך החישוב מבצעים יותר מקריאה רקורסיבית אחת, למשל `fibo(n-1) + fibo(n-2)`. אפשר לצייר אותה כעץ רקורסיה.",
"src": "רקורסיה - סיכום אסף"
},
{
"term": "המונח `Memoization`",
"def": "שומרים את התוצאות של תת־בעיות כדי לא לפתור אותן שוב. בפיבונאצ'י משתמשים במילון `already_computed`, והזמן יורד מאקספוננציאלי ל־`O(n)`.",
"src": "מצגת CS23-Recursion-7.1"
},
{
"term": "מיון מהיר (`quick_sort`)",
"def": "בוחרים ערך `pivot` (אצלנו האחרון), בונים רשימה של הקטנים ממנו ורשימה של הגדולים ממנו, ממיינים כל אחת ברקורסיה ומשרשרים עם ה־`pivot` באמצע. רשימה ריקה או באורך 1 כבר ממוינת. מקרה גרוע (רשימה ממוינת) `O(n^2)`, ממוצע `O(n log n)`. יוצר רשימה חדשה, לא `inplace`.",
"src": "אלגוריתמי מיון - סיכום אסף"
},
{
"term": "מיזוג ומיון מיזוג",
"def": "`merge` מקבלת שתי רשימות ממוינות ומחזירה רשימה ממוינת אחת ב־`O(n)`. `merge_sort` מחלקת לחצי, ממיינת כל חצי ברקורסיה וממזגת. עומק הרקורסיה `log n`, ובכל רמה מיזוג לינארי, ולכן `O(n log n)` גם במקרה הגרוע.",
"src": "אלגוריתמי מיון - סיכום אסף"
},
{
"term": "המונח `Backtracking`",
"def": "שיטת פתרון ברקורסיה, בדרך כלל לבעיה עם אילוצים: בונים פתרון חלקי, מרחיבים אותו, ואם הגענו למבוי סתום חוזרים אחורה ובוחרים אפשרות אחרת.",
"src": "מצגת CS23-המונח `Backtracking`-7.2"
},
{
"term": "מגדלי האנוי",
"def": "מעבירים את כל הדיסקיות מעמוד `A` לעמוד `C`: דיסקית אחת בכל פעם, ולעולם לא גדולה על קטנה. הפתרון הרקורסיבי: מעבירים `n-1` דיסקיות מ־`A` ל־`B`, דיסקית אחת מ־`A` ל־`C`, ואז `n-1` דיסקיות מ־`B` ל־`C`.",
"src": "מצגת CS1819-Recursion- merge sort and Hanoi"
}
],
"pitfalls": [
{
"text": "חובה מקרה בסיס, וצעד הרקורסיה חייב להתכנס אליו. אחרת הרקורסיה אינסופית.",
"src": "רקורסיה - סיכום אסף"
},
{
"text": "קריאה על בעיה שאינה קטנה יותר (למשל `sum_seq(n)` שקוראת ל־`sum_seq(n)`) לא מגיעה לעולם למקרה הבסיס.",
"src": "מצגת CS23-Recursion-7.1"
},
{
"text": "סלייס בכל קריאה (`lst[1:]`, `L[:mid]`) עולה `O(n)`. בחיפוש בינארי עם סלייס מאבדים את ה־`O(log n)`, ולכן עדיף לשלוח אינדקסים.",
"src": "רקורסיה - סיכום אסף"
},
{
"text": "ערך ברירת מחדל לא יכול להיות תלוי בפרמטר אחר (`right=len(L)-1` אסור). משתמשים ב־`right=None` ובודקים בתוך הפונקציה.",
"src": "רקורסיה - סיכום אסף"
},
{
"text": "פתרון רקורסיבי לבעיה פשוטה כמו עצרת תופס הרבה זיכרון במחסנית, ולכן הוא פחות יעיל מלולאה.",
"src": "רקורסיה - סיכום אסף"
},
{
"text": "`quick_sort` על רשימה שכבר ממוינת (כשה־`pivot` הוא האחרון) הוא המקרה הגרוע: `O(n^2)`.",
"src": "אלגוריתמי מיון - סיכום אסף"
}
]
},
"steps": [
{
"title": "פונקציה שקוראת לפונקציה, ומחסנית הקריאות",
"goal": "לעקוב אחרי סדר הקריאות וההחזרות, ולראות שכל קריאה ממתינה לזו שקראה.",
"explain": "כשפונקציה קוראת לפונקציה אחרת, היא עוצרת וממתינה לערך שיחזור. גם ברקורסיה: הקריאות נערמות במחסנית, ואז הערכים חוזרים מהקריאה האחרונה אל הראשונה.",
"exercises": [
{
"id": "rec_s1",
"type": "predict",
"src": "רקורסיה - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "def inc_list(L):\n    ret = []\n    for num in L:\n        ret.append( increment(num))\n    return ret\n\ndef increment(n):\n    return n + 1\n\nprint(inc_list([5,3,8,9]))",
"answer": "[6, 4, 9, 10]"
},
{
"id": "rec_s3",
"type": "predict",
"src": "מצגת Recursion-extra-7.101",
"text": "מה יודפס? (`A` קוראת לעותק של עצמה)",
"level": 2,
"code": "def A(n):\n    if n == 0:\n        return 100\n    return n + A(n - 1)\n\nprint(A(3))",
"hints": [
"`A(3)` מחזירה `3 + A(2)`, ו־`A(2)` מחזירה `2 + A(1)`.",
"מקרה הבסיס מחזיר `100`, לא `0`."
],
"answer": "106"
},
{
"id": "rec_s4",
"type": "predict",
"src": "countdown_py3.py (הרצאה 7)",
"text": "מה יודפס?",
"level": 2,
"code": "def count_down(n):\n    print( n )\n    if n > 0:\n        return count_down(n-1)\n    print(\"done!\")\n\ncount_down(3)",
"hints": [
"`done!` מודפס רק בקריאה שבה התנאי `n > 0` שקרי."
],
"answer": "3\n2\n1\n0\ndone!"
},
{
"id": "rec_s5",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס כשהמשתמש מקליד `Dana`, `Avi`, ואז שורה ריקה? (הנתונים נשמרים במחסנית הקריאות)",
"level": 3,
"code": "def reverse_user():\n    name = input(\"Enter name: \")\n    if name != '':\n        reverse_user()\n    print(name)\n\nreverse_user()",
"stdin": [
"Dana",
"Avi",
""
],
"hints": [
"כל קריאה מדפיסה את השם שלה רק אחרי שהקריאה הפנימית הסתיימה.",
"הקריאה האחרונה (עם השורה הריקה) מדפיסה שורה ריקה ראשונה."
],
"answer": "Enter name: Dana\nEnter name: Avi\nEnter name:\n\nAvi\nDana"
}
]
},
{
"title": "מקרה בסיס וצעד רקורסיה",
"goal": "לזהות מקרה בסיס וצעד, לחשב תוצאה של רקורסיה על מספרים, ולכתוב רקורסיה פשוטה.",
"explain": "בכל פונקציה רקורסיבית יש שני חלקים: מקרה בסיס שמחזיר תשובה מיד, וצעד שקורא לעצמו עם בעיה קטנה יותר. למשל `n! = n * (n-1)!` ו־`1! = 1`.",
"exercises": [
{
"id": "rec_b1",
"type": "value",
"src": "רקורסיה - סיכום אסף",
"text": "מה הערך?",
"level": 1,
"code": "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n-1)\n\nfactorial(5)",
"setup": "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n-1)\n",
"answer": "120"
},
{
"id": "rec_b2",
"type": "value",
"src": "רקורסיה - סיכום אסף",
"text": "מה הערך?",
"level": 1,
"code": "def power(b,n):\n    if n == 0:\n        return 1\n    return b * power(b,n-1)\n\npower(2,4)",
"setup": "def power(b,n):\n    if n == 0:\n        return 1\n    return b * power(b,n-1)\n",
"answer": "16"
},
{
"id": "rec_b4",
"type": "value",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה הערך?",
"level": 2,
"code": "def rec_count_digits(n):\n    if -9 <= n <= 9:\n        return 1\n    else:\n        return 1 + rec_count_digits(n // 10)\n\nrec_count_digits(1234)",
"setup": "def rec_count_digits(n):\n    if -9 <= n <= 9:\n        return 1\n    else:\n        return 1 + rec_count_digits(n // 10)",
"answer": "4"
},
{
"id": "rec_b5",
"type": "predict",
"src": "מצגת Recursion-extra-7.101",
"text": "מה יודפס?",
"level": 2,
"code": "def digits_sum(n):\n    if n == 0:\n        return 0\n    else:\n        return (n % 10) + digits_sum(int(n // 10))\n\nprint(digits_sum(1234))",
"answer": "10"
},
{
"id": "rec_b7",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס? (`gcd` של אוקלידס, גרסה רקורסיבית)",
"level": 3,
"code": "def gcd (x, y) :\n    print(\"called with\",x, y)\n    if y == 0:\n        return x\n    return gcd(y, x % y)\n\nprint(gcd(250,72))",
"hints": [
"`250 % 72` הוא `34`."
],
"answer": "called with 250 72\ncalled with 72 34\ncalled with 34 4\ncalled with 4 2\ncalled with 2 0\n2"
},
{
"id": "rec_b8",
"type": "multi",
"src": "מצגת CS23-Recursion-7.1",
"text": "סמן את כל הבעיות שמונעות מהפונקציה להסתיים כראוי (לפי \"`Common problems with Recursion`\").",
"level": 3,
"options": [
{
"text": "def sum_seq(n):\n    return sum_seq(n-1) + 1/n",
"correct": true,
"code": true
},
{
"text": "def sum_seq(n):\n    if n == 1: return 1\n    return sum_seq(n) + 1/n",
"correct": true,
"code": true
},
{
"text": "def sum_seq(n):\n    if n == 0:\n        return 0\n    return sum_seq(n-1) + 1/n",
"correct": false,
"code": true
}
],
"explain": "הראשונה בלי מקרה בסיס, והשנייה לא מקטינה את `n`. השלישית נכונה, אבל עם `n` גדול מאוד עלולה למלא את המחסנית."
},
{
"id": "rec_b9",
"type": "code",
"src": "רקורסיה - סיכום אסף (הפתרון: mult3_py3.py)",
"text": "כתוב פונקציה רקורסיבית `mult(a, b)` שמחשבת `a*b` עבור `b` שלם אי־שלילי, בלי להשתמש בכלל באופרטור `*`. מקרה הבסיס: `b=0`. הצעד: `a` כפול `b-1`, ועוד `a`.",
"level": 3,
"starter": "def mult(a, b):\n    ",
"solution": "def mult(a, b):\n    if b == 0:\n        return 0\n    rest = mult(a, b - 1)\n    value = a + rest\n    return value\n",
"tests": [
{
"call": "mult(3,4)",
"expected": "12"
},
{
"call": "mult(3,0)",
"expected": "0"
}
],
"constraints": [
"בלי האופרטור `*`",
"בלי לולאות"
],
"hints": [
"אם `b == 0` מחזירים `0`.",
"אחרת: `a + mult(a, b - 1)`."
]
}
]
},
{
"title": "רקורסיה על רשימות",
"goal": "לעבוד עם \"הראש\" `L[0]` ו\"הזנב\" `L[1:]`, ועם אינדקסים במקום סלייס.",
"explain": "ברשימות מקרה הבסיס הוא בדרך כלל רשימה ריקה (או באורך 1). הצעד מטפל ב־`L[0]` ושולח ברקורסיה את `L[1:]`. אפשר גם לשלוח אינדקסים, ואז לא משלמים על סלייס.",
"exercises": [
{
"id": "rec_l1",
"type": "predict",
"src": "רקורסיה - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "def listLen(lst):\n    if lst==[]:\n        return 0\n    return 1 + listLen(lst[1:])\nprint(listLen([5,2,10,17]))",
"answer": "4"
},
{
"id": "rec_l3",
"type": "value",
"src": "רקורסיה - סיכום אסף",
"text": "מה הערך? (רקורסיה בוליאנית)",
"level": 2,
"code": "def even_list(L):\n    if L == []:\n        return True\n    return L[0]%2 == 0 and even_list(L[1:])\n\neven_list([2, 8, 5, 4])",
"setup": "def even_list(L):\n    if L == []:\n        return True\n    return L[0]%2 == 0 and even_list(L[1:])",
"explain": "כש־`L[0]%2 == 0` שקרי, הקריאה שאחרי `and` לא מתבצעת בכלל (`short circuit`).",
"answer": "False"
},
{
"id": "rec_l4",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס?",
"level": 2,
"code": "def rec_max_seq(seq, i, j):\n    if i == j :\n        return seq[i]\n    else :\n        return max(seq[i], rec_max_seq(seq, i + 1, j))\n\nprint(rec_max_seq([4, 1, 2, 7, 2, 3, 4], 0, 6), rec_max_seq([4, 1, 2, 7, 2, 3, 4], 4, 6))",
"answer": "7 4"
},
{
"id": "rec_l5",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס? (הפונקציה משנה את הרשימה במקום)",
"level": 3,
"code": "def rec_reverse_slice(Lst, n, m):\n    if n < m :\n        Lst[n], Lst[m] = Lst[m], Lst[n]   # swap\n        rec_reverse_slice(Lst, n + 1, m - 1)\n\nL = [1, 2, 3, 4, 5, 6, 7, 8]\nrec_reverse_slice(L, 2, 5)\nprint(L)",
"answer": "[1, 2, 6, 5, 4, 3, 7, 8]"
},
{
"id": "rec_l6",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס?",
"level": 3,
"code": "def rec_linear_Search( seq, left, right, obj):\n    if right < left:\n        return -1\n    if seq[left] == obj:\n        return left\n    if seq[right] == obj:\n        return right\n    return rec_linear_Search(seq, left + 1, right - 1, obj)\n\nseq = [12, 34, 54, 2, 3]\nprint(rec_linear_Search(seq, 0, 4, 54), rec_linear_Search(seq, 0, 4, 7))",
"answer": "2 -1"
},
{
"id": "rec_l7",
"type": "choice",
"src": "רקורסיה - סיכום אסף",
"text": "מה סיבוכיות זמן הריצה של `listLen` ברשימה באורך `n`?",
"level": 3,
"options": [
{
"text": "O(log n)",
"correct": false,
"code": true
},
{
"text": "O(n)",
"correct": false,
"code": true
},
{
"text": "O(n log n)",
"correct": false,
"code": true
},
{
"text": "O(n^2)",
"correct": true,
"code": true
},
{
"text": "O(2^n)",
"correct": false,
"code": true
}
],
"hints": [
"כמה קריאות רקורסיביות יש?",
"כמה עולה `lst[1:]` בכל קריאה?"
]
},
{
"id": "rec_l8",
"type": "code",
"src": "רקורסיה - סיכום אסף (הפתרון: rec_with_lists_py3.py)",
"text": "כתוב פונקציה רקורסיבית `SumList(L)` שמקבלת רשימה של מספרים ומחזירה את סכומה.",
"level": 3,
"starter": "def SumList( L ):\n    ",
"solution": "def SumList( L ):\n    if len(L) == 0:\n        return 0\n    elif len(L) == 1:\n        return L[0]\n    else:\n        return L[0] + SumList( L[1:] )\n",
"forbidden": [
"sum"
],
"constraints": [
"בלי `sum`",
"בלי לולאות"
],
"tests": [
{
"call": "SumList([10,20,30,40])",
"expected": "100"
}
],
"hints": [
"מקרה בסיס: רשימה ריקה מחזירה `0`.",
"הצעד: `L[0] + SumList(L[1:])`."
]
},
{
"id": "rec_l9",
"type": "code",
"src": "מצגת CS23-Recursion-7.1",
"text": "כתוב פונקציה רקורסיבית `rec_max_seq(seq, i, j)` שמחזירה את הערך הגדול ביותר ב־`seq` בין האינדקסים `i` ו־`j` (כולל). הנח `0 <= i <= j < len(seq)`.",
"level": 4,
"starter": "def rec_max_seq(seq, i, j):\n    ",
"solution": "def rec_max_seq(seq, i, j):\n    if i == j :\n        return seq[i]\n    else :\n        return max(seq[i], rec_max_seq(seq, i + 1, j))\n",
"tests": [
{
"call": "rec_max_seq([4, 1, 2, 7, 2, 3, 4], 0, 6)",
"expected": "7"
},
{
"call": "rec_max_seq([4, 1, 2, 7, 2, 3, 4], 4, 6)",
"expected": "4"
}
],
"hints": [
"אם `i == j` יש איבר אחד, והוא המקסימום.",
"אחרת: המקסימום בין `seq[i]` לבין המקסימום של `i+1` עד `j`."
]
}
]
},
{
"title": "רקורסיה כפולה ו־`memoization`",
"goal": "לעקוב אחרי עץ רקורסיה, להבין למה פיבונאצ'י רקורסיבי איטי, ואיך מילון של תוצאות פותר את זה.",
"explain": "ברקורסיה כפולה כל קריאה מולידה שתי קריאות, ולכן אותן תת־בעיות מחושבות שוב ושוב. ב־`memoization` שומרים כל תוצאה במילון ובודקים אותו לפני שמחשבים.",
"exercises": [
{
"id": "rec_d1",
"type": "value",
"src": "רקורסיה - סיכום אסף",
"text": "מה הערך? (בגרסה של אסף `fibo(1)=0`, `fibo(2)=1`)",
"level": 1,
"code": "def fibo(n):\n    if n == 1:\n        return 0\n    elif n == 2:\n        return 1\n    else:\n        return fibo(n-1) + fibo(n-2)\n\nfibo(7)",
"setup": "def fibo(n):\n    if n == 1:\n        return 0\n    elif n == 2:\n        return 1\n    else:\n        return fibo(n-1) + fibo(n-2)\n",
"answer": "8"
},
{
"id": "rec_d3",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1 (על בסיס)",
"text": "כמה פעמים נקראת `fibo` כדי לחשב `fibo(6)`? הוספנו מונה גלובלי.",
"level": 3,
"code": "count = 0\ndef fibo(n):\n    global count\n    count += 1\n    if n == 1 or n == 2:\n        return 1\n    else:\n        return (fibo(n - 1) + fibo(n - 2))\n\nprint(fibo(6), count)",
"hints": [
"צייר את עץ הרקורסיה של `fibo(6)` כמו במצגת.",
"כל צומת בעץ היא קריאה אחת."
],
"answer": "8 15"
},
{
"id": "rec_d4",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס?",
"level": 2,
"code": "already_computed = {0:0, 1:1, 2:1}\n\ndef fib(n):\n    \"\"\"returns the fib(n)\"\"\"\n    if n in already_computed:\n        return already_computed[n]\n    answer = fib(n-1) + fib(n-2)\n    already_computed[n] = answer  # updating the dictionary\n    return answer\n\nprint(fib(10))\nprint(already_computed)",
"hints": [
"המילון מתמלא מלמטה למעלה: קודם `3`, אחר כך `4`, וכן הלאה."
],
"answer": "55\n{0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: 5, 6: 8, 7: 13, 8: 21, 9: 34, 10: 55}"
},
{
"id": "rec_d5",
"type": "predict",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה יודפס? (המספר `c` מראה איזו מארבע הקריאות רצה)",
"level": 4,
"code": "def power(c, x, n):\n    \"\"\"for ints x,n, returns x**n\"\"\"\n    print(\"c:\", c, \"n:\",n)\n    if n == 0 :\n        return 1\n    elif n % 2 == 0:\n        return power(1, x, n // 2) * power(2, x, n // 2)   # calls 1, 2\n    else:\n        return x * power(3, x, n // 2) * power(4, x, n // 2)   # calls 3, 4\n\nprint(power(0, 3, 3))",
"hints": [
"`n=3` אי־זוגי, ולכן קוראים לקריאות 3 ו־4 עם `n=1`.",
"כל קריאה עם `n=1` קוראת שוב לשתי קריאות עם `n=0`."
],
"answer": "c: 0 n: 3\nc: 3 n: 1\nc: 3 n: 0\nc: 4 n: 0\nc: 4 n: 1\nc: 3 n: 0\nc: 4 n: 0\n27"
},
{
"id": "rec_d6",
"type": "match",
"src": "מצגת CS23-Recursion-7.1",
"text": "מה סיבוכיות זמן הריצה?",
"level": 4,
"items": [
{
"prompt": "power(x, n): return x * power(x, n - 1)",
"answer": "O(n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "power עם temp = power(x, n // 2) וקריאה רקורסיבית אחת",
"answer": "O(log n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "rec_fib(n): return rec_fib(n-1) + rec_fib(n-2)",
"answer": "O(2^n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "fib עם המילון already_computed",
"answer": "O(n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
}
],
"hints": [
"ב־`power` עם `temp` הקריאה היא על `n // 2`, והתוצאה משמשת פעמיים בלי לקרוא שוב."
]
},
{
"id": "rec_d7",
"type": "predict",
"src": "רקורסיה - סיכום אסף",
"text": "מה יודפס? (רשימה מקוננת לרשימה שטוחה)",
"level": 3,
"code": "def flat(L):\n    if L == []:\n        return []\n    if type(L[0]) != list:\n        return [L[0]] + flat(L[1:])\n    else:\n        return flat(L[0]) + flat(L[1:])\n\nL=[10, [20, 30], [1,[-3,-2,[100, 200], -10]], 500]\nprint(flat(L))",
"answer": "[10, 20, 30, 1, -3, -2, 100, 200, -10, 500]"
},
{
"id": "rec_d8",
"type": "predict",
"src": "UnNestList_py3.py (הרצאה 7)",
"text": "מה יודפס?",
"level": 3,
"code": "def unnest(L):\n    if len(L)==0:\n        return []\n    else:\n        head = L[0]\n        tail = L[1:]\n        if isinstance(head,list):\n            return unnest(head) + unnest(tail)\n        else:\n            return [head] + unnest(tail)\n\nprint( unnest([2, [5 ,'g', ['b', ['w', 4 ,5], 8], 10]]) )",
"answer": "[2, 5, 'g', 'b', 'w', 4, 5, 8, 10]"
}
]
},
{
"title": "חיפוש בינארי רקורסיבי ומיונים רקורסיביים",
"goal": "לעקוב אחרי `binary_search` עם אינדקסים, `quick_sort`, `merge` ו־`merge_sort`, ולדעת את הסיבוכיות של כל אחד.",
"explain": "בחיפוש בינארי רקורסיבי שולחים את `left` ו־`right` ולא סלייס, כדי לשמור על `O(log n)`. ב־`quick_sort` מפרקים סביב `pivot`. ב־`merge_sort` מחלקים לחצי וממזגים.",
"exercises": [
{
"id": "rec_m1",
"type": "predict",
"src": "רקורסיה - סיכום אסף",
"text": "מה יודפס?",
"level": 2,
"code": "def binary_search(L, val, left=0, right=None):\n    if right is None:\n        right = len(L) - 1\n    if left > right:\n        return False\n    mid = (left + right) // 2\n    if L[mid] == val:\n        return True\n    elif val < L[mid]:\n        return binary_search(L, val, left, mid - 1)\n    else:\n        return binary_search(L, val, mid + 1, right)\n\nL = [1, 2, 4, 5, 6, 8, 9, 11, 15]\nprint(binary_search(L, 8), binary_search(L, 7))",
"answer": "True False"
},
{
"id": "rec_m3",
"type": "predict",
"src": "אלגוריתמי מיון - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "def quick_sort(L):\n    length = len(L)\n    if length <= 1:\n        return L\n    pivot = L[-1]\n    greater = []\n    lower = []\n    for i in range(len(L)-1):\n        item = L[i]\n        if item > pivot:\n            greater.append(item)\n        else:\n            lower.append(item)\n    return quick_sort(lower) + [pivot] + quick_sort(greater)\n\nprint(quick_sort([5,6,7,18,19,10,27,16,11,6,8,14,10,13]))",
"answer": "[5, 6, 6, 7, 8, 10, 10, 11, 13, 14, 16, 18, 19, 27]"
},
{
"id": "rec_m4",
"type": "predict",
"src": "אלגוריתמי מיון - סיכום אסף (על בסיס)",
"text": "מה יודפס? הוספנו הדפסה של כל קריאה.",
"level": 3,
"code": "def quick_sort(L):\n    print(L)\n    length = len(L)\n    if length <= 1:\n        return L\n    pivot = L[-1]\n    greater = []\n    lower = []\n    for i in range(len(L)-1):\n        item = L[i]\n        if item > pivot:\n            greater.append(item)\n        else:\n            lower.append(item)\n    return quick_sort(lower) + [pivot] + quick_sort(greater)\n\nquick_sort([3, 7, 1, 5])",
"hints": [
"ה־`pivot` הראשון הוא `5`. הקטנים: `[3, 1]`, הגדולים: `[7]`.",
"קודם מסתיימת כל הקריאה על `lower`, ורק אחר כך מתחילה הקריאה על `greater`."
],
"answer": "[3, 7, 1, 5]\n[3, 1]\n[]\n[3]\n[7]"
},
{
"id": "rec_m5",
"type": "predict",
"src": "מצגת CS1819-Recursion- merge sort and Hanoi",
"text": "מה יודפס? (`merge` שממלא רשימה קיימת)",
"level": 2,
"code": "def merge(b, c, a):   #a is list of length len(b) + len(c)\n    i, j, k = 0, 0, 0\n    while k < len(a):\n        if i < len(b) and (j >= len(c) or b[i] < c[j]):\n            a[k] = b[i]\n            i += 1\n            k += 1\n        else:\n            a[k] = c[j]\n            j += 1\n            k += 1\n\nx = [3, 5, 9]\ny = [1, 2, 7, 8, 17]\nz = [0]*(len(x)+len(y))\nmerge(x, y, z)\nprint(z)",
"answer": "[1, 2, 3, 5, 7, 8, 9, 17]"
},
{
"id": "rec_m6",
"type": "predict",
"src": "merge_sort.py (הרצאה 7)",
"text": "מה יודפס? עקוב אחרי סדר הקריאות.",
"level": 4,
"code": "def mergeSort(A):\n    print(\"Call sort on \",A)\n    if len(A)>1:\n        mid = len(A)//2\n        leftA = A[:mid]    # divide into 2 sub lists\n        rightA = A[mid:]\n        mergeSort(leftA)   # conquer (recursive call)\n        mergeSort(rightA)  # conquer (recursive call)\n        merge(leftA, rightA, A)   # combine (merge the 2 sub lists)\n\ndef merge(leftA, rightA, A):\n    i=0   # i,j are indexes on leftA,rightA\n    j=0\n    k=0   # index on A\n    while i < len(leftA) and j < len(rightA):\n        if leftA[i] < rightA[j]:\n            A[k]=leftA[i]\n            i=i+1\n        else:\n            A[k]=rightA[j]\n            j=j+1\n        k=k+1\n    while i < len(leftA):\n        A[k]=leftA[i]\n        i=i+1\n        k=k+1\n    while j < len(rightA):\n        A[k]=rightA[j]\n        j=j+1\n        k=k+1\n    print(\"Merging \",leftA,\" and\",rightA,\" into \",A)\n\nA = [38,27,43,3]\nmergeSort(A)\nprint(A)",
"hints": [
"קודם הקריאות מתפצלות עד רשימות באורך 1, משמאל לימין.",
"המיזוג של `[38]` ו־`[27]` קורה לפני הקריאה על `[43, 3]`."
],
"answer": "Call sort on  [38, 27, 43, 3]\nCall sort on  [38, 27]\nCall sort on  [38]\nCall sort on  [27]\nMerging  [38]  and [27]  into  [27, 38]\nCall sort on  [43, 3]\nCall sort on  [43]\nCall sort on  [3]\nMerging  [43]  and [3]  into  [3, 43]\nMerging  [27, 38]  and [3, 43]  into  [3, 27, 38, 43]\n[3, 27, 38, 43]"
},
{
"id": "rec_m7",
"type": "match",
"src": "מצגת CS1819-Recursion- merge sort and Hanoi / אלגוריתמי מיון - סיכום אסף",
"text": "מה הסיבוכיות?",
"level": 4,
"items": [
{
"prompt": "merge של שתי רשימות ממוינות באורך כולל n",
"answer": "O(n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "merge_sort, מקרה גרוע",
"answer": "O(n log n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "quick_sort, מקרה גרוע (רשימה ממוינת)",
"answer": "O(n^2)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "quick_sort, מקרה ממוצע",
"answer": "O(n log n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "T(n) = T(n/2) + O(1)   (חיפוש בינארי)",
"answer": "O(log n)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
},
{
"prompt": "T(n) = T(n-1) + O(n)   (מיון בחירה / בועות)",
"answer": "O(n^2)",
"options": [
"O(log n)",
"O(n)",
"O(n log n)",
"O(n^2)",
"O(2^n)"
]
}
]
},
{
"id": "rec_m8",
"type": "code",
"src": "אלגוריתמי מיון - סיכום אסף",
"text": "כתוב פונקציה `merge(left, right)` שמקבלת שתי רשימות ממוינות ומחזירה רשימה ממוינת חדשה עם כל הערכים משתיהן, בסיבוכיות לינארית.",
"level": 4,
"starter": "def merge(left, right):\n    ",
"solution": "def merge(left, right):\n    merged_list = []\n    i = 0\n    j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged_list.append(left[i])\n            i += 1\n        else:\n            merged_list.append(right[j])\n            j += 1\n    while i < len(left):\n        merged_list.append(left[i])\n        i += 1\n    while j < len(right):\n        merged_list.append(right[j])\n        j += 1\n    return merged_list\n",
"forbidden": [
"sort",
"sorted"
],
"constraints": [
"בלי `sort` ובלי `sorted`"
],
"tests": [
{
"call": "merge([3, 5, 9], [1, 2, 7, 8, 17])",
"expected": "[1, 2, 3, 5, 7, 8, 9, 17]"
},
{
"call": "merge([3, 5], [1, 4, 6])",
"expected": "[1, 3, 4, 5, 6]"
}
],
"hints": [
"שני אינדקסים `i`, `j`, אחד לכל רשימה.",
"בכל צעד מוסיפים את הקטן מבין `left[i]` ו־`right[j]` ומקדמים את האינדקס שלו.",
"בסוף מוסיפים את מה שנשאר באחת הרשימות."
]
}
]
},
{
"title": "`Backtracking` ומגדלי האנוי",
"goal": "לעקוב אחרי פונקציות שמייצרות את כל תתי־הקבוצות ואת כל התמורות, ולהכיר את הפתרון הרקורסיבי להאנוי.",
"explain": "ב־`backtracking` בונים פתרון חלקי ומרחיבים אותו. אחרי הקריאה הרקורסיבית מבטלים את השינוי (למשל `pop` או החלפה חוזרת), כדי לנסות את האפשרות הבאה.",
"exercises": [
{
"id": "rec_t1",
"type": "predict",
"src": "מצגת CS23-המונח `Backtracking`-7.2",
"text": "מה יודפס?",
"level": 2,
"code": "def sub_sets(lst):\n    if lst == []:\n        return [[]]\n    a = sub_sets(lst[1:])\n    return a + [[lst[0]] + i for i in a]\n\nfor j in sub_sets([1,2,3]):\n    print(j)",
"hints": [
"`sub_sets([3])` מחזירה `[[], [3]]`."
],
"answer": "[]\n[3]\n[2]\n[2, 3]\n[1]\n[1, 3]\n[1, 2]\n[1, 2, 3]"
},
{
"id": "rec_t2",
"type": "value",
"src": "מצגת CS23-המונח `Backtracking`-7.2 (על בסיס)",
"text": "כמה תתי־קבוצות מחזירה `sub_sets` לרשימה באורך 5?",
"level": 2,
"code": "len(sub_sets([1, 2, 3, 4, 5]))",
"setup": "def sub_sets(lst):\n    if lst == []:\n        return [[]]\n    a = sub_sets(lst[1:])\n    return a + [[lst[0]] + i for i in a]",
"answer": "32"
},
{
"id": "rec_t3",
"type": "predict",
"src": "מצגת CS23-המונח `Backtracking`-7.2",
"text": "מה יודפס? (תתי־קבוצות עם `backtracking`)",
"level": 3,
"code": "def all_subsets(lst):\n    _all_subsets_helper(lst,[],0)\n\ndef _all_subsets_helper(lst, sublist, start_ind):\n    if start_ind == len(lst):\n        print(sublist)\n        return\n    _all_subsets_helper(lst, sublist, start_ind + 1)\n    sublist.append(lst[start_ind])\n    _all_subsets_helper(lst, sublist, start_ind + 1)\n    sublist.pop()\n\nall_subsets([1,2,3])",
"hints": [
"קודם הענף שלא לוקח את האיבר, ואחר כך הענף שלוקח אותו.",
"`pop` מבטל את ה־`append` אחרי שהענף הסתיים."
],
"answer": "[]\n[3]\n[2]\n[2, 3]\n[1]\n[1, 3]\n[1, 2]\n[1, 2, 3]"
},
{
"id": "rec_t4",
"type": "predict",
"src": "מצגת CS23-המונח `Backtracking`-7.2",
"text": "מה יודפס?",
"level": 4,
"code": "def all_permutations(lst):\n    _all_perm_helper(lst,0)\n\ndef _all_perm_helper(lst, start):\n    if start >= len(lst)-1:\n        print(lst)\n        return\n    _all_perm_helper(lst, start+1)\n    for i in range (start+1, len(lst)):\n        lst[start], lst[i] = lst[i], lst[start]\n        _all_perm_helper(lst, start+1)\n        lst[start], lst[i] = lst[i], lst[start]\n\nall_permutations([1,2,3])",
"hints": [
"התמורה הראשונה היא הרשימה עצמה.",
"אחרי כל קריאה מחזירים את ההחלפה, ולכן הרשימה חוזרת למצבה הקודם."
],
"answer": "[1, 2, 3]\n[1, 3, 2]\n[2, 1, 3]\n[2, 3, 1]\n[3, 2, 1]\n[3, 1, 2]"
},
{
"id": "rec_t6",
"type": "choice",
"src": "מצגת CS1819-Recursion- merge sort and Hanoi",
"text": "מהו הפתרון הרקורסיבי להעברת `n` דיסקיות מעמוד `A` לעמוד `C`?",
"level": 2,
"options": [
{
"text": "מעבירים `n-1` דיסקיות מ־`A` ל־`B`, דיסקית אחת מ־`A` ל־`C`, ואז `n-1` דיסקיות מ־`B` ל־`C`",
"correct": true,
"code": false
},
{
"text": "מעבירים דיסקית אחת מ־`A` ל־`C`, ואז `n-1` דיסקיות מ־`A` ל־`C`",
"correct": false,
"code": false
},
{
"text": "מעבירים `n-1` דיסקיות מ־`A` ל־`C`, ואז דיסקית אחת מ־`A` ל־`B`",
"correct": false,
"code": false
},
{
"text": "מעבירים חצי מהדיסקיות ל־`B` וחצי ל־`C`, וממזגים",
"correct": false,
"code": false
}
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "רקורסיות \"מסתוריות\" מסיכום אסף, ושאלות הרקורסיה מ־`likeTST` עם הפתרונות הרשמיים.",
"explain": "במבחן מבקשים לעקוב אחרי רקורסיה לא מוכרת ולהסביר מה היא עושה, ולכתוב רקורסיה בלי לולאות. כתוב קודם את מקרה הבסיס, ואז שאל: מה הקריאה על הבעיה הקטנה מחזירה, ומה עושים איתה.",
"exercises": [
{
"id": "rec_x1",
"type": "predict",
"src": "רקורסיה - סיכום אסף, רקורסיה מסתורית 1",
"text": "מה יודפס? נסה להסביר במילים מה הפונקציה מחשבת.",
"level": 4,
"code": "def mystery_code(n):\n    return mystery_recursive(n, n-1)\n\ndef mystery_recursive(a, b):\n    if b<=0:\n        return 0\n    else:\n        c=mystery_recursive(a,b-1)\n        if a%b==0:\n            c+=b\n        return c\n\nprint(mystery_code(10))",
"hints": [
"`b` עובר על `n-1, n-2, ..., 1`.",
"מוסיפים את `b` רק כש־`a % b == 0`, כלומר כש־`b` מחלק את `a`."
],
"explain": "הפונקציה מחזירה את סכום המחלקים של `n` שקטנים מ־`n`: עבור 10 זה `1 + 2 + 5`.",
"answer": "8"
},
{
"id": "rec_x2",
"type": "predict",
"src": "רקורסיה - סיכום אסף, רקורסיה מסתורית 2",
"text": "מה יודפס?",
"level": 4,
"code": "def mystery(n):\n    if n == 1:\n        return 1\n    elif n % 2 == 0:\n        return mystery(n // 2)\n    else:\n        return mystery(n - 1) + 1\n\nprint(mystery(14), mystery(7))",
"hints": [
"מספר זוגי: מחלקים ב־2 בלי להוסיף. אי־זוגי: מורידים 1 ומוסיפים 1.",
"נסה לכתוב את 14 בבסיס 2."
],
"answer": "3 3"
},
{
"id": "rec_x3",
"type": "predict",
"src": "רקורסיה - סיכום אסף, רקורסיה מסתורית 3",
"text": "מה יודפס?",
"level": 4,
"code": "def mystery(lst):\n    if len(lst) <= 1:\n        return False\n    elif lst[0] in lst[1:]:\n        return True\n    else:\n        return mystery(lst[1:])\n\nprint(mystery([3,5,4,8,4,1]), mystery([3,5,4,8,1]))",
"explain": "הפונקציה בודקת אם יש ברשימה איבר שמופיע יותר מפעם אחת. הסיבוכיות `O(n^2)`: עד `n` קריאות, ובכל אחת `in` וסלייס ב־`O(n)`.",
"answer": "True False"
},
{
"id": "rec_x4",
"type": "predict",
"src": "רקורסיה - סיכום אסף, רקורסיה מסתורית 4",
"text": "מה יודפס?",
"level": 5,
"code": "def mystery (n, sign=1):\n    if n == 0:\n        return []\n    else:\n        return mystery(n - 1, -sign) + [sign * (2 ** (n - 1))]\n\nprint(mystery(5))",
"hints": [
"הסימן מתחלף בכל קריאה.",
"האיבר האחרון ברשימה נוסף בקריאה החיצונית ביותר, עם `sign=1`."
],
"answer": "[1, -2, 4, -8, 16]"
},
{
"id": "rec_x5",
"type": "predict",
"src": "RevisionQuestions.py, שאלה 6",
"text": "מה יודפס?",
"level": 4,
"code": "def harmonicLimit(limit, start = 1):\n    if limit < 1/start:\n        return 1\n    return 1 + harmonicLimit(limit - (1/start), start + 1)\n\nprint(harmonicLimit(2), harmonicLimit(3))",
"hints": [
"בכל קריאה מורידים מ־`limit` את `1/start`, ו־`start` גדל ב־1."
],
"answer": "4 11"
},
{
"id": "rec_x6",
"type": "code",
"src": "likeTST, שאלה 2",
"text": "כתוב פונקציה רקורסיבית `sum_evens(n, fn)` שמקבלת מספר שלם חיובי `n` ופונקציה `fn`, ומחזירה את סכום כל הערכים הזוגיים שהתקבלו מהפעלת `fn` על כל אחד מהמספרים מ־1 עד `n` (כולל). אין להשתמש בלולאות.",
"level": 5,
"starter": "def sum_evens(n, fn):\n    ",
"solution": "def sum_evens(n, fn):\n    if n == 1:\n        # is fn(1) even ?\n        return fn(1) if fn(1) % 2 == 0 else 0\n    else:\n        res = fn(n)\n        # add only evens to the final sum\n        return (res if res % 2 == 0 else 0) + sum_evens(n - 1, fn)\n",
"constraints": [
"בלי לולאות"
],
"tests": [
{
"call": "print(sum_evens(5, lambda x: x * x * x))",
"stdout": "72"
},
{
"call": "print(sum_evens(9, lambda x: x + 1))",
"stdout": "30"
},
{
"call": "print(sum_evens(5, lambda x: 2**x))",
"stdout": "62"
}
],
"hints": [
"מקרה הבסיס: `n == 1`. מחזירים את `fn(1)` אם הוא זוגי, אחרת `0`.",
"הצעד: מחשבים `res = fn(n)`, ומוסיפים אותו רק אם הוא זוגי, ועוד `sum_evens(n - 1, fn)`."
],
"solution_note": "הפתרון הרשמי מ־likeTST-Solutions"
},
{
"id": "rec_x7",
"type": "code",
"src": "likeTST, שאלה 3",
"text": "כתוב פונקציה רקורסיבית `time_s_up(n, k, d, curr_sum=0)` שמקבלת שני שלמים חיוביים `n`, `k` וספרה `d`. הפונקציה מחפשת את הספרה `d` בין הספרות של `n`, מימין לשמאל, וממשיכה כל עוד סכום הספרות שכבר נבדקו לא עובר את `k`. אם הסכום עובר את `k`, היא עוצרת, מדפיסה `Search stopped: Sum of digits checked exceeds` ואחריו `k`, ומחזירה `False`. אם היא מוצאת את `d` במסגרת המגבלה היא מחזירה `True`, אחרת `False`. אין להפוך את `n` למחרוזת, ואין להשתמש בלולאות.",
"level": 5,
"starter": "def time_s_up(n, k, d, curr_sum=0):\n    ",
"solution": "def time_s_up(n, k, d, curr_sum=0):\n    if n == 0:\n        # Base case: Reached the end of the number without finding 'd'\n        return False\n    digit = n % 10  # Extract the last digit\n    # Update the cumulative sum with the current digit\n    new_sum = curr_sum + digit\n    # Check if continuing search would exceed the limit 'k'\n    if new_sum > k:\n        print(\"Search stopped: Sum of digits checked exceeds\", k)\n        return False\n    if digit == d:\n        # Found the digit 'd'\n        return True\n    # Recursively check the remaining digits with the updated sum\n    return time_s_up(n // 10, k, d, new_sum)\n",
"forbidden": [
"str"
],
"constraints": [
"בלי `str` ובלי `slicing`",
"בלי לולאות"
],
"tests": [
{
"call": "print(time_s_up(12435, 7, 3))",
"stdout": "Search stopped: Sum of digits checked exceeds 7\nFalse"
},
{
"call": "print(time_s_up(19534, 15, 9))",
"stdout": "Search stopped: Sum of digits checked exceeds 15\nFalse"
},
{
"call": "print(time_s_up(28635, 10, 8))",
"stdout": "Search stopped: Sum of digits checked exceeds 10\nFalse"
},
{
"call": "print(time_s_up(45672, 30, 1))",
"stdout": "False"
},
{
"call": "print(time_s_up(87432, 3, 2))",
"stdout": "True"
}
],
"hints": [
"מקרה בסיס: `n == 0`, כלומר עברנו על כל הספרות ולא מצאנו.",
"הספרה הימנית היא `n % 10`, ושאר המספר הוא `n // 10`.",
"קודם בודקים אם הסכום החדש עובר את `k`, ורק אחר כך אם הספרה היא `d`."
],
"solution_note": "הפתרון הרשמי מ־likeTST-Solutions"
}
]
}
]
},
{
"id": "oop",
"title": "תכנות מונחה עצמים: מחלקות ומתודות קסם",
"lecture": "הרצאה 8 · דוגמאות OOP2 · שאלות חזרה",
"goal": "להגדיר מחלקה עם `__init__` ו־`self`, לכתוב מתודות שמשתמשות באובייקט אחר או מחזירות אובייקט חדש, ולממש מתודות קסם (`__str__`, `__repr__`, `__eq__`, `__lt__`, `__len__`, `__add__`, `__sub__`).",
"intro": {
"defs": [
{
"term": "מחלקה (`class`)",
"def": "מחלקה מאפשרת להגדיר טיפוס חדש בשפה. היא תבנית ליצירת אובייקטים מהטיפוס הזה, כמו בית חרושת לייצור אובייקטים.",
"src": "תכנות מונחה עצמים א - סיכום אסף"
},
{
"term": "אובייקט",
"def": "מעטפת אחת שמכילה משתנים ופונקציות. משתני האובייקט (`attributes`) מתארים את המצב שלו, והשיטות (`methods`) הן פונקציות שאפשר להפעיל עליו.",
"src": "תכנות מונחה עצמים א - סיכום אסף"
},
{
"term": "`__init__` ו־`self`",
"def": "`__init__` נותנת אתחול ראשוני לתכונות, ונקראת בכל פעם שיוצרים מופע חדש. `self` מייצג את האובייקט הספציפי בתוך המחלקה. כשמזמנים מתודה לא מעבירים את `self`: הוא עובר אוטומטית.",
"src": "תכנות מונחה עצמים א - סיכום אסף"
},
{
"term": "המונח `instantiation`",
"def": "הקריאה `Point()` יוצרת אובייקט ומפעילה את `__init__`. האובייקט שנוצר הוא מופע (`instance`) של המחלקה.",
"src": "תכנות מונחה עצמים א - סיכום אסף"
},
{
"term": "`__str__` ו־`__repr__`",
"def": "`print` ו־`str` ממירות אובייקט למחרוזת בעזרת `__str__`. כשמדפיסים רשימה של אובייקטים, כל אובייקט בה מוצג בעזרת `__repr__`.",
"src": "תכנות מונחה עצמים א - סיכום אסף; תכנות מונחה עצמים ב - סיכום אסף"
},
{
"term": "מתודות קסם (`magic methods`)",
"def": "מתודות כמו `__eq__` ו־`__str__` שפייתון מכירה. כשמממשים אותן קובעים איך האובייקט מתנהג עם פונקציות ואופרטורים: `==` קורא ל־`__eq__`, `<` ל־`__lt__`, `len` ל־`__len__`, `+` ל־`__add__`, `-` ל־`__sub__`.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
},
{
"term": "`__lt__` ומיון",
"def": "ברגע שמגדירים `__lt__` מגדירים יחס סדר על האובייקטים, ופייתון יודעת למיין רשימה שלהם עם `sorted`.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
},
{
"term": "משתני מחלקה",
"def": "תכונה ששייכת למחלקה כולה, וכל האובייקטים חולקים אותה. מגדירים אותה בתוך המחלקה ומחוץ למתודות, ופונים אליה עם שם המחלקה (`Clock.clock_counter`), גם בתוך המחלקה.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
},
{
"term": "תכונה פרטית",
"def": "כששם התכונה מתחיל ב־`__`, פנייה אליה מבחוץ נותנת `AttributeError`. מקובל לגשת לתכונות דרך מתודות `get` ו־`set`.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
}
],
"pitfalls": [
{
"text": "בלי `__str__` ההדפסה מראה רק כתובת זיכרון, משהו כמו `<__main__.Point object at 0x03280970>`.",
"src": "תכנות מונחה עצמים א - סיכום אסף"
},
{
"text": "בלי `__eq__` האופרטור `==` משווה כתובות, ולכן שתי נקודות עם אותם ערכים נותנות `False`.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
},
{
"text": "`__add__` צריכה ליצור ולהחזיר אובייקט חדש, ולא לשנות את `self`. מי שרוצה לשנות את `self` משתמש ב־`__iadd__` (`+=`) שמחזירה `self`.",
"src": "תכנות מונחה עצמים ב - סיכום אסף"
},
{
"text": "ערך ברירת מחדל שהוא רשימה (`center=[0,0]`) נוצר פעם אחת, ועלול להיות משותף לכמה אובייקטים אם משנים אותו במקום.",
"src": "Circle.py; review3_Rect.py (הרצאה 14)"
}
]
},
"steps": [
{
"title": "מחלקה, `__init__` ו־`self`",
"goal": "ליצור אובייקטים ולקרוא את התכונות שלהם.",
"explain": "כל קריאה כמו `Point(4, 2)` יוצרת אובייקט חדש ומריצה את `__init__`, שבה `self.x = x` שומר את הערך באובייקט. פרמטר שלא הועבר מקבל את ברירת המחדל.",
"exercises": [
{
"id": "oop_i1",
"type": "predict",
"src": "תכנות מונחה עצמים א - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "class Point:\n    \"\"\" Create a new Point, at coordinates x, y. \"\"\"\n    def __init__(self, x=0, y=0):\n        \"\"\" Create a new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def distance_from_origin(self):\n        \"\"\" Compute my distance from the origin \"\"\"\n        return ((self.x ** 2) + (self.y ** 2)) ** 0.5\n\n    def midway(self, target):\n        \"\"\" Return the midway point between self and target \"\"\"\n        mx = (self.x + target.x)/2\n        my = (self.y + target.y)/2\n        return Point(mx, my)\n\np = Point(4, 2)\nq = Point(6, 3)\nr = Point()  # r represents the origin (0, 0)\nprint( p.x, q.y, r.x )",
"answer": "4 3 0"
},
{
"id": "oop_i2",
"type": "predict",
"src": "תכנות מונחה עצמים א - סיכום אסף",
"text": "מה יודפס?",
"level": 2,
"code": "class Point:\n    \"\"\" Create a new Point, at coordinates x, y. \"\"\"\n    def __init__(self, x=0, y=0):\n        \"\"\" Create a new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def distance_from_origin(self):\n        \"\"\" Compute my distance from the origin \"\"\"\n        return ((self.x ** 2) + (self.y ** 2)) ** 0.5\n\n    def midway(self, target):\n        \"\"\" Return the midway point between self and target \"\"\"\n        mx = (self.x + target.x)/2\n        my = (self.y + target.y)/2\n        return Point(mx, my)\n\np1=Point(5,3)\np2=Point(7,4)\nprint(p1.distance_from_origin())\nprint(p2.distance_from_origin())\nprint(p1.midway(p2))",
"hints": [
"`midway` מחזירה נקודה חדשה, ו־`print` משתמשת ב־`__str__` שלה.",
"חילוק עם `/` נותן `float`."
],
"answer": "5.830951894845301\n8.06225774829855\n(6.0,3.5)"
},
{
"id": "oop_i3",
"type": "predict",
"src": "דוגמאות מחלקות, הרצאה 8: Point.py",
"text": "מה יודפס?",
"level": 2,
"code": "class Point:\n    \"\"\" Point, at coords x, y \"\"\"\n\n    def __init__(self, x=0.0, y=0.0):\n        \"\"\" new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):  # to string\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def dist_from_origin(self):\n        \"\"\" dist from origin \"\"\"\n        return((self.x**2) + (self.y** 2))** 0.5\n\n    def midpoint(self, other):\n        \"\"\"mid point between self and the other \"\"\"\n        midx = float(self.x + other.x)/2\n        midy = float(self.y + other.y)/2\n        return Point(midx, midy)\n\np = Point(3, 4)\nq = Point(5, 12)\nprint( \"p.dist_from_origin()\", p.dist_from_origin())\nr = p.midpoint(q)\nprint( 'r = ', r )\nprint( Point(3, 4).midpoint(Point(6, 8)) )",
"answer": "p.dist_from_origin() 5.0\nr =  (4.0,8.0)\n(4.5,6.0)"
},
{
"id": "oop_i4",
"type": "choice",
"src": "תכנות מונחה עצמים א - סיכום אסף",
"text": "מה יודפס בשורה `print(p1)` אם במחלקה `Point` אין `__str__`?",
"level": 2,
"options": [
{
"text": "משהו כמו `<__main__.Point object at 0x03280970>`",
"correct": true
},
{
"text": "`(5,3)`",
"correct": false
},
{
"text": "`Point(5, 3)`",
"correct": false
},
{
"text": "שגיאה `TypeError`",
"correct": false
}
]
},
{
"id": "oop_i5",
"type": "predict",
"src": "תכנות מונחה עצמים א - סיכום אסף (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "class Student:\n    \"\"\"Student representaion\"\"\"\n    def __init__(self, name, student_id):\n        self.name = name\n        self.s_id = student_id\n        self.course = {}\n    def enroll(self, courseNum, nz):\n        \"\"\"enrolls student in new course\"\"\"\n        if courseNum not in self.course:\n            self.course[courseNum] = [nz, -1]\n            return True\n        return False\n    def updateGrade(self, courseNum, newGrade):\n        if courseNum not in self.course:\n            return False\n        self.course[courseNum][1] = newGrade\n        return True\n    def average(self):\n        sm = 0\n        counter = 0\n        for c in self.course:\n            grade = self.course[c][1]\n            nz = self.course[c][0]\n            counter += nz\n            sm += nz*grade\n        return sm/counter\n\ns = Student('Dana', 123)\nprint(s.enroll(76639, 5))\nprint(s.enroll(76639, 4))\nprint(s.enroll(80131, 3))\ns.updateGrade(76639, 90)\nprint(s.updateGrade(1, 100))\ns.updateGrade(80131, 70)\nprint(s.course)\nprint(s.average())",
"hints": [
"`enroll` מחזירה `False` אם הקורס כבר רשום.",
"הממוצע משוקלל לפי נקודות הזכות (`nz`): `(5*90 + 3*70) / 8`."
],
"answer": "True\nFalse\nTrue\nFalse\n{76639: [5, 90], 80131: [3, 70]}\n82.5"
}
]
},
{
"title": "`__str__`, `__repr__` ומתודות שמשנות את האובייקט",
"goal": "לדעת מה מודפס, ומתי אובייקט משתנה במקום.",
"explain": "מתודה כמו `setRadius` או `grow` משנה את `self`, ולכן כל הדפסה אחריה מראה את הערכים החדשים. `print(obj)` משתמשת ב־`__str__`, ורשימה של אובייקטים מודפסת עם `__repr__`.",
"exercises": [
{
"id": "oop_s1",
"type": "predict",
"src": "דוגמאות מחלקות, הרצאה 8: Book.py",
"text": "מה יודפס?",
"level": 2,
"code": "class Book:\n\n    def __init__(self, title, author, pages):\n        \"\"\" init \"\"\"\n        print(\"A book is created\")\n        self.title = title\n        self.author = author\n        self.pages = pages\n\n    def __str__(self):\n        return \"Title:\" + self.title + \" author:\" + self.author \\\n               + \" pages: \" + str(self.pages)\n\n    def __len__(self):\n        return self.pages\n\n    def __del__(self):\n        print(\"A book is destroyed\")\n\nbook = Book(\"Think Python\", \"Allen Downey\", 240)\nprint(book)\nprint(len(book))\ndel book",
"hints": [
"`__init__` מדפיסה הודעה בעצמה.",
"`del book` מוחק את השם היחיד של האובייקט, ואז נקראת `__del__`."
],
"answer": "A book is created\nTitle:Think Python author:Allen Downey pages: 240\n240\nA book is destroyed"
},
{
"id": "oop_s2",
"type": "predict",
"src": "דוגמאות מחלקות, הרצאה 8: Circle.py",
"text": "מה יודפס?",
"level": 2,
"code": "class Circle:\n    pi = 3.141592\n    def __init__(self, center=[0,0], radius=1):\n        self.center = center\n        self.radius = radius\n\n    def __str__(self):\n        return str(self.center) + \" , \" + str(self.radius)\n\n    def setRadius(self, radius):  # update\n        self.radius = radius\n\n    def getRadius(self):\n        return self.radius\n\n    def setcenter(self, c):  # update\n        self.center = c  # c is an [x,y] list\n\n    def getcenter(self):\n        return self.center\n\n    def area(self):  #pi*r^2\n        return self.radius * self.radius * Circle.pi\n\n    def contains(self, point):\n        # is point contained in the circle\n        dx = point[0] - self.center[0]  # delta x\n        dy = point[1] - self.center[1]  # delta y\n        return (dx*dx + dy*dy)**0.5 < self.radius\n\n    def move(self, x, y):\n        self.center = [x, y]\n\nc = Circle()\nc.setRadius(5)\nprint(c)\nprint('c.getRadius()', c.getRadius())\nprint('c.getcenter()', c.getcenter())\nprint('c.area()', c.area())\nprint('c.contains([1,2])', c.contains([1,2]))\nc.move(8,9)\nprint( c)\nprint ('c.contains([1,2])', c.contains([1,2]))",
"hints": [
"`pi` הוא משתנה מחלקה: `Circle.pi`.",
"אחרי `move(8,9)` המרכז רחוק מ־`[1,2]` יותר מ־5."
],
"answer": "[0, 0] , 5\nc.getRadius() 5\nc.getcenter() [0, 0]\nc.area() 78.5398\nc.contains([1,2]) True\n[8, 9] , 5\nc.contains([1,2]) False"
},
{
"id": "oop_s3",
"type": "predict",
"src": "דוגמאות מחלקות, הרצאה 8: square.py",
"text": "מה יודפס? (המחלקה `Point` מ־`Point.py`)",
"level": 3,
"code": "class Point:\n    \"\"\" Point, at coords x, y \"\"\"\n\n    def __init__(self, x=0.0, y=0.0):\n        \"\"\" new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):  # to string\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def dist_from_origin(self):\n        \"\"\" dist from origin \"\"\"\n        return((self.x**2) + (self.y** 2))** 0.5\n\n    def midpoint(self, other):\n        \"\"\"mid point between self and the other \"\"\"\n        midx = float(self.x + other.x)/2\n        midy = float(self.y + other.y)/2\n        return Point(midx, midy)\n\nclass Square:\n    def __init__(self, ll, side):\n        if isinstance(ll, Point):\n            self.lowerleft = ll  # a Point object representing the lower left corner of the square\n            self.side = side\n        else:\n            print (\"first parameter must be a Point\")\n    def __str__(self):\n        return \"(\" + str(self.lowerleft) + \",\" + str(self.side) + \")\"\n    def area(self):\n        return self.side * self.side\n\n    def contains(self, point):\n        dx = point.x - self.lowerleft.x\n        dy = point.y - self.lowerleft.y\n        if dx < 0 or dx > self.side:\n            return False\n        if dy < 0 or dy > self.side:\n            return False\n        return True\n    def grow(self, growBy):\n        \"\"\" multiply side by growBy \"\"\"\n        self.side*=growBy\n\ns = Square(Point(4,5),10)\nprint(s)\nprint(s.area())\np1=Point(5,8)\np2=Point(5,26)\nprint(\"Point\",p1,s.contains(p1))\nprint(\"Point\",p2,s.contains(p2))\ns.grow(3)\nprint(s)",
"hints": [
"`str(self.lowerleft)` קורא ל־`__str__` של `Point`.",
"אחרי `grow(3)` הצלע 30."
],
"answer": "((4,5),10)\n100\nPoint (5,8) True\nPoint (5,26) False\n((4,5),30)"
},
{
"id": "oop_s4",
"type": "predict",
"src": "review3_Rect.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 3,
"code": "class Rect:\n    def __init__(self, ll=[0,0], ur=[0,0]):\n        self.ll = ll   # [x,y] lower left corner\n        self.ur = ur   # [x,y] upper right corner\n\n    def area(self):\n        return (self.ur[0]-self.ll[0])*(self.ur[1]-self.ll[1])\n\n    def perimeter(self):\n        return 2*(self.ur[0]-self.ll[0]) + 2*(self.ur[1]-self.ll[1])\n\n    def contains(self, point):\n        x = point[0]\n        y = point[1]\n        return (self.ll[0] <= x and self.ur[0] >= x\n                and self.ll[1] <= y and self.ur[1] >= y)\n\n    def onLineX(self, x):\n        return (self.ll[0] <= x and self.ur[0] >= x)\n\n    def __str__(self):\n        return \"Rectangle ll = %s , ur= %s\" % (self.ll, self.ur)\n\ndef listOnLineX(L,x_val):\n    Lin = []\n    for r in L:\n        if r.onLineX(x_val):\n            Lin.append(r)\n    return Lin\n\nr1 = Rect([1,1], [3,2.5])\nprint( r1.area() )\nprint( r1.perimeter() )\nprint( r1.contains([2,2.1]) )\nprint( r1.contains([2,0]) )\nr2 = Rect([2,2], [8,3.5])\nr3 = Rect([5,5], [7,8])\nLr = [r1,r2,r3]\nL2 = listOnLineX(Lr,3.0)\nfor r in L2:\n    print( r )",
"answer": "3.0\n7.0\nTrue\nFalse\nRectangle ll = [1, 1] , ur= [3, 2.5]\nRectangle ll = [2, 2] , ur= [8, 3.5]"
},
{
"id": "oop_s5",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס? (שים לב: `__str__` מול `__repr__`)",
"level": 3,
"code": "class Clock:\n    \"\"\"A python implemtation of a 24h clock\"\"\"\n    def __init__(self,hour=0,minute=0):\n        self.hour = hour\n        self.minute = minute\n    def __str__(self):\n        ret = \"\"\n        if self.hour < 10:\n            ret += \"0\"\n        ret += str(self.hour) + \":\"\n        if self.minute < 10:\n            ret += \"0\"\n        ret += str(self.minute)\n        return ret\n    def __repr__(self):\n        return str(self.hour).zfill(2) + \":\" + str(self.minute).zfill(2)\n    def tick(self):\n        \"\"\"one minute fw\"\"\"\n        if self.minute + 1 == 60:\n            self.hour = (self.hour + 1)%24\n        self.minute = (self.minute + 1)%60\n    def __len__(self):\n        return self.hour * 60 + self.minute\n    def __sub__(self,other):\n        return abs(len(self) - len(other))\n    def __lt__(self, other):\n        if self.hour < other.hour:\n            return True\n        if self.hour == other.hour:\n            return self.minute < other.minute\n        return False\n\nc2 = Clock(10,59)\nc2.tick()\nprint(c2)\nL = [Clock(16,45), Clock(7,2), Clock(0,32), Clock(20,56)]\nprint(sorted(L))",
"hints": [
"`tick` על 10:59 מעבירה את השעה.",
"הדפסת רשימה משתמשת ב־`__repr__`, ו־`sorted` משתמשת ב־`__lt__`."
],
"answer": "11:00\n[00:32, 07:02, 16:45, 20:56]"
},
{
"id": "oop_s6",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס? (משתנה מחלקה)",
"level": 3,
"code": "class Clock:\n    clock_counter = 0\n    def __init__(self,hour=0,minute=0):\n        self.hour = hour\n        self.minute = minute\n        Clock.clock_counter += 1\n\nc1 = Clock(5,6)\nc2 = Clock()\nprint(Clock.clock_counter)\nc3 = Clock(1, 1)\nprint(c1.clock_counter)",
"hints": [
"כל יצירה של שעון מעלה את המונה המשותף."
],
"answer": "2\n3"
}
]
},
{
"title": "מתודות קסם: `__eq__`, `__len__`, `__add__`, `__sub__`, `__lt__`",
"goal": "לדעת איזו מתודה נקראת בכל אופרטור, ומה היא מחזירה.",
"explain": "`a + b` הוא בעצם `a.__add__(b)`. מה שהמתודה מחזירה הוא הערך של הביטוי: אובייקט חדש, מספר או רשימה. אם המתודה לא מוגדרת, האופרטור נכשל או משתמש בברירת המחדל.",
"exercises": [
{
"id": "oop_m1",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס? (בלי `__eq__`)",
"level": 2,
"code": "class Point:\n    \"\"\" Create a new Point, at coordinates x, y. \"\"\"\n    def __init__(self, x=0, y=0):\n        \"\"\" Create a new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def distance_from_origin(self):\n        \"\"\" Compute my distance from the origin \"\"\"\n        return ((self.x ** 2) + (self.y ** 2)) ** 0.5\n\n    def midway(self, target):\n        \"\"\" Return the midway point between self and target \"\"\"\n        mx = (self.x + target.x)/2\n        my = (self.y + target.y)/2\n        return Point(mx, my)\n\np1=Point(5,3)\np2=Point(5,3)\nprint(p1 == p2)\nprint(p1 == p1)",
"hints": [
"בלי `__eq__` האופרטור `==` משווה כתובות."
],
"answer": "False\nTrue"
},
{
"id": "oop_m2",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס? (עם `__eq__`)",
"level": 2,
"code": "class Point:\n    \"\"\" Create a new Point, at coordinates x, y. \"\"\"\n    def __init__(self, x=0, y=0):\n        \"\"\" Create a new point at x, y \"\"\"\n        self.x = x\n        self.y = y\n\n    def __str__(self):\n        return \"(\"+ str(self.x) +\",\"+ str(self.y) +\")\"\n\n    def distance_from_origin(self):\n        \"\"\" Compute my distance from the origin \"\"\"\n        return ((self.x ** 2) + (self.y ** 2)) ** 0.5\n\n    def midway(self, target):\n        \"\"\" Return the midway point between self and target \"\"\"\n        mx = (self.x + target.x)/2\n        my = (self.y + target.y)/2\n        return Point(mx, my)\n\n    def __eq__(self, other):\n        return self.x==other.x and self.y==other.y\n\np1=Point(5,3)\np2=Point(5,3)\nprint(p1 == p2)\nprint(p1.midway(Point(5, 3)) == p2)",
"hints": [
"`midway` מחזירה `Point(5.0, 3.0)`, ו־`5.0 == 5` הוא `True`."
],
"answer": "True\nTrue"
},
{
"id": "oop_m3",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 2,
"code": "class Clock:\n    def __init__(self,hour=0,minute=0):\n        self.hour = hour\n        self.minute = minute\n\nc2 = Clock(11, 0)\nprint(len(c2))",
"expect_error": true,
"answer": "TypeError: object of type 'Clock' has no len()",
"accept": [
"TypeError"
]
},
{
"id": "oop_m4",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "class Clock:\n    \"\"\"A python implemtation of a 24h clock\"\"\"\n    def __init__(self,hour=0,minute=0):\n        self.hour = hour\n        self.minute = minute\n    def __str__(self):\n        ret = \"\"\n        if self.hour < 10:\n            ret += \"0\"\n        ret += str(self.hour) + \":\"\n        if self.minute < 10:\n            ret += \"0\"\n        ret += str(self.minute)\n        return ret\n    def __repr__(self):\n        return str(self.hour).zfill(2) + \":\" + str(self.minute).zfill(2)\n    def tick(self):\n        \"\"\"one minute fw\"\"\"\n        if self.minute + 1 == 60:\n            self.hour = (self.hour + 1)%24\n        self.minute = (self.minute + 1)%60\n    def __len__(self):\n        return self.hour * 60 + self.minute\n    def __sub__(self,other):\n        return abs(len(self) - len(other))\n    def __lt__(self, other):\n        if self.hour < other.hour:\n            return True\n        if self.hour == other.hour:\n            return self.minute < other.minute\n        return False\n\nc1 = Clock(16,45)\nc2 = Clock(7,2)\nprint(len(c1))\nprint(c1 - c2)\nprint(c2 - c1)\nprint(c1 < c2)",
"hints": [
"`__sub__` מחזירה מספר דקות, לא שעון.",
"`abs` דואגת שההפרש תמיד חיובי."
],
"answer": "1005\n583\n583\nFalse"
},
{
"id": "oop_m5",
"type": "predict",
"src": "דוגמאות מחלקות, הרצאה 8: Vector.py",
"text": "מה יודפס?",
"level": 2,
"code": "class Vector:\n\n    def __init__(self, co_data):\n        \"\"\" data: list of coef. \"\"\"\n        self.data = co_data\n\n    def __str__(self):\n        return str( self.data )\n\n    def __add__(self, other):\n        datan = []  # local var to __add__ method\n        for j in range(len(self.data)):\n            datan.append( self.data[j] + other.data[j] )\n        return Vector(datan)  # create/return a new Vector obj\n\n    def __sub__(self, other):\n        datan = []\n        for j in range(len(self.data)):\n            datan.append(self.data[j] - other.data[j])\n        return Vector(datan)\n\nv = Vector([1, 2, 3])\nu = Vector([3, 0, 2])\nprint(v)\nprint(u)\nprint( u + v )\nprint( u.__add__(v) )\nprint( u - v )",
"answer": "[1, 2, 3]\n[3, 0, 2]\n[4, 2, 5]\n[4, 2, 5]\n[2, -2, -1]"
},
{
"id": "oop_m6",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "מה יודפס?",
"level": 3,
"code": "class Clock:\n    def __init__(self, hour=0, minute=0):\n        self.__hour = hour\n        self.__minute = minute\n    def get_minute(self):\n        return self.__minute\n\nc1 = Clock(5, 6)\nprint(c1.get_minute())\nprint(c1._Clock__minute)",
"hints": [
"בתוך המחלקה מותר לגשת ל־`self.__minute`.",
"מבחוץ השם האמיתי הוא `_Clock__minute`."
],
"answer": "6\n6"
},
{
"id": "oop_m6b",
"type": "choice",
"src": "תכנות מונחה עצמים ב - סיכום אסף",
"text": "באותה מחלקה, מה יקרה בשורה `print(c1.__minute)` מחוץ למחלקה?",
"level": 3,
"options": [
{
"text": "תיזרק שגיאה `AttributeError`",
"correct": true
},
{
"text": "יודפס `6`",
"correct": false
},
{
"text": "יודפס `None`",
"correct": false
},
{
"text": "תיזרק שגיאה `NameError`",
"correct": false
}
],
"explain": "תכונה ששמה מתחיל ב־`__` היא פרטית. אבל גם זה לא חסין: `c1._Clock__minute` עובד."
},
{
"id": "oop_m7",
"type": "code",
"src": "דוגמאות מחלקות, הרצאה 8: Vector.py",
"text": "השלם את המחלקה `Vector`: `__init__` שומרת רשימת מקדמים ב־`self.data`, `__str__` מחזירה `str(self.data)`, ו־`__add__` ו־`__sub__` מחזירות וקטור חדש שבו כל מקדם הוא סכום (או הפרש) המקדמים המתאימים.",
"level": 4,
"starter": "class Vector:\n    def __init__(self, co_data):\n        ",
"solution": "class Vector:\n\n    def __init__(self, co_data):\n        \"\"\" data: list of coef. \"\"\"\n        self.data = co_data\n\n    def __str__(self):\n        return str( self.data )\n\n    def __add__(self, other):\n        datan = []  # local var to __add__ method\n        for j in range(len(self.data)):\n            datan.append( self.data[j] + other.data[j] )\n        return Vector(datan)  # create/return a new Vector obj\n\n    def __sub__(self, other):\n        datan = []\n        for j in range(len(self.data)):\n            datan.append(self.data[j] - other.data[j])\n        return Vector(datan)\n",
"tests": [
{
"call": "v = Vector([1, 2, 3])\nu = Vector([3, 0, 2])\nprint(v)\nprint( u + v )\nprint( u - v )",
"stdout": "[1, 2, 3]\n[4, 2, 5]\n[2, -2, -1]"
},
{
"call": "u = Vector([3, 0, 2])\nv = Vector([1, 2, 3])\nw = u + v\nprint(type(w).__name__, u)",
"stdout": "Vector [3, 0, 2]"
}
],
"hints": [
"`__add__` בונה רשימה חדשה בלולאה על האינדקסים.",
"בסוף `return Vector(datan)`, ולא את הרשימה עצמה.",
"`u` לא אמור להשתנות אחרי `u + v`."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לכתוב מחלקה שלמה עם מתודות קסם ולעקוב אחרי קוד שמשתמש בה.",
"explain": "בשאלת המחלקה משאלות החזרה צריך לממש כמה מתודות יחד ולוודא שכל אחת מחזירה את הטיפוס הנכון: מחרוזת ב־`__str__`, מספר ב־`__sub__`, ערך בוליאני ב־`__lt__`.",
"exercises": [
{
"id": "oop_x1",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 4,
"code": "class Clock:\n    def __init__(self, hours, minutes):\n        self.hours = hours\n        self.minutes = minutes\n\n    def __str__(self):\n        strH = str(self.hours)\n        if self.hours < 10:\n            strH = \"0\" + strH\n        strM = str(self.minutes)\n        if self.minutes < 10:\n            strM = \"0\" + strM\n        return f\"{strH}:{strM}\"\n\n    def __repr__(self):\n        return self.__str__()\n\n    def tick(self):\n        self.minutes += 1\n        if self.minutes >= 60:\n            self.hours = (self.hours + 1)%24\n            self.minutes %= 60\n\n    def minutesFromMidnight(self):\n        return self.hours * 60 + self.minutes\n\n    def __sub__(self, other):\n        return abs(self.minutesFromMidnight() - other.minutesFromMidnight())\n\n    def __lt__(self, other):\n        return self.hours < other.hours or (self.hours == other.hours and self.minutes < other.minutes)\n\nc1 = Clock(23,59)\nprint(c1)\nprint(c1.minutesFromMidnight())\nc1.tick()\nprint(c1)\nprint(c1.minutesFromMidnight())\nc2 = Clock(17,55)\nc3 = Clock(18,5)\nprint(c3 - c2)\nprint(c2 < c3)\ntime = [c3,c1,c2]\nprint(sorted(time))",
"hints": [
"`tick` על 23:59 עוברת ל־00:00.",
"`sorted` משתמשת ב־`__lt__`, והדפסת רשימה ב־`__repr__`, שמחזירה את `__str__`."
],
"answer": "23:59\n1439\n00:00\n0\n10\nTrue\n[00:00, 17:55, 18:05]"
},
{
"id": "oop_x2",
"type": "code",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "כתוב מחלקה `Clock` (שעון 24 שעות) עם:\n- `__init__(self, hours, minutes)`\n- `__str__` בפורמט `HH:MM` (עם 0 מוביל), ו־`__repr__` שמחזירה אותו דבר\n- `tick()` שמקדמת דקה אחת (אחרי 23:59 בא 00:00)\n- `minutesFromMidnight()`\n- `__sub__` שמחזירה את ההפרש המוחלט בדקות\n- `__lt__` שמשווה שני שעונים",
"level": 5,
"starter": "class Clock:\n    def __init__(self, hours, minutes):\n        ",
"solution": "class Clock:\n    def __init__(self, hours, minutes):\n        self.hours = hours\n        self.minutes = minutes\n\n    def __str__(self):\n        strH = str(self.hours)\n        if self.hours < 10:\n            strH = \"0\" + strH\n        strM = str(self.minutes)\n        if self.minutes < 10:\n            strM = \"0\" + strM\n        return f\"{strH}:{strM}\"\n\n    def __repr__(self):\n        return self.__str__()\n\n    def tick(self):\n        self.minutes += 1\n        if self.minutes >= 60:\n            self.hours = (self.hours + 1)%24\n            self.minutes %= 60\n\n    def minutesFromMidnight(self):\n        return self.hours * 60 + self.minutes\n\n    def __sub__(self, other):\n        return abs(self.minutesFromMidnight() - other.minutesFromMidnight())\n\n    def __lt__(self, other):\n        return self.hours < other.hours or (self.hours == other.hours and self.minutes < other.minutes)\n",
"tests": [
{
"call": "c1 = Clock(23,59)\nprint(c1)\nprint(c1.minutesFromMidnight())\nc1.tick()\nprint(c1)\nprint(c1.minutesFromMidnight())\nc2 = Clock(17,55)\nc3 = Clock(18,5)\nprint(c3 - c2)\nprint(c2 < c3)\ntime = [c3,c1,c2]\nprint(sorted(time))",
"stdout": "23:59\n1439\n00:00\n0\n10\nTrue\n[00:00, 17:55, 18:05]"
}
],
"hints": [
"ב־`__str__` הוסף `\"0\"` לפני שעה או דקה קטנות מ־10.",
"ב־`tick`: אחרי הוספת דקה, אם הגענו ל־60, מקדמים שעה עם `% 24` ומאפסים דקות.",
"`__lt__`: השעה קטנה, או שהשעה שווה והדקות קטנות."
]
},
{
"id": "oop_x3",
"type": "predict",
"src": "תכנות מונחה עצמים ב - סיכום אסף (על בסיס)",
"text": "מה יודפס?",
"level": 4,
"code": "class Clock:\n    \"\"\"A python implemtation of a 24h clock\"\"\"\n    def __init__(self,hour=0,minute=0):\n        self.hour = hour\n        self.minute = minute\n    def __str__(self):\n        ret = \"\"\n        if self.hour < 10:\n            ret += \"0\"\n        ret += str(self.hour) + \":\"\n        if self.minute < 10:\n            ret += \"0\"\n        ret += str(self.minute)\n        return ret\n    def __repr__(self):\n        return str(self.hour).zfill(2) + \":\" + str(self.minute).zfill(2)\n    def tick(self):\n        \"\"\"one minute fw\"\"\"\n        if self.minute + 1 == 60:\n            self.hour = (self.hour + 1)%24\n        self.minute = (self.minute + 1)%60\n    def __len__(self):\n        return self.hour * 60 + self.minute\n    def __sub__(self,other):\n        return abs(len(self) - len(other))\n    def __lt__(self, other):\n        if self.hour < other.hour:\n            return True\n        if self.hour == other.hour:\n            return self.minute < other.minute\n        return False\n\nc = Clock(23, 58)\nc.tick()\nprint(c)\nc.tick()\nprint(c)\nL = [Clock(0, 1), c, Clock(23, 59)]\nprint(sorted(L))\nprint(max(L) - min(L))",
"hints": [
"`max` ו־`min` משתמשות ב־`__lt__`.",
"אחרי שני `tick` השעון `c` מראה 00:00."
],
"answer": "23:59\n00:00\n[00:00, 00:01, 23:59]\n1439"
}
]
}
]
},
{
"id": "trees",
"title": "עצים: עץ בינארי, סריקות, עץ חיפוש ועץ כללי",
"lecture": "הרצאה 9 · likeTST · שאלות חזרה",
"heavy": true,
"goal": "לבנות עץ עם `TreeNode`, לכתוב בדיוק מה ידפיסו הסריקות (`pre_order`, `in_order`, `post_order`, `BFS`), ולכתוב פונקציות רקורסיביות על עצים, כולל עץ חיפוש בינארי ועץ כללי.",
"intro": {
"defs": [
{
"term": "צומת `TreeNode` בעץ בינארי",
"def": "לכל צומת יש `data` (הערך), `left` (תת העץ השמאלי) ו־`right` (תת העץ הימני). תת עץ ריק הוא `None`. עלה הוא צומת ששני הבנים שלו `None`.",
"src": "Trees_examples1.py (הרצאה 9)"
},
{
"term": "סריקות לעומק (`Depth First`)",
"def": "ב־`pre_order` מדפיסים קודם את השורש ואז שמאל וימין. ב־`in_order` קודם שמאל, אז השורש, אז ימין. ב־`post_order` קודם שמאל וימין, ובסוף השורש.",
"src": "Trees_examples1.py (הרצאה 9)"
},
{
"term": "גובה `t_height`",
"def": "גובה של עץ ריק הוא `-1`, גובה של עלה הוא `0`, ובכל צומת אחר: `1 + max` של גובהי שני תתי העצים.",
"src": "Trees_examples1.py (הרצאה 9)"
},
{
"term": "עץ חיפוש בינארי (`BST`)",
"def": "ב־`binary_insert`: אם הערך בשורש גדול מהערך החדש, הצומת החדש הולך לתת העץ השמאלי, אחרת לימני. לכן סריקת `in_order` של עץ חיפוש מדפיסה את הערכים ממוינים.",
"src": "binary_search_tree_simple.py (הרצאה 9)"
},
{
"term": "חיפוש בעץ חיפוש",
"def": "ב־`search`: אם השורש `None` החיפוש נכשל. אם הערך בשורש שווה למפתח, מצאנו. אם הערך בשורש קטן מהמפתח ממשיכים ימינה, אחרת שמאלה.",
"src": "BST_jup_example.py (הרצאה 9)"
},
{
"term": "סריקה לרוחב (`BFS`)",
"def": "סריקה רמה אחר רמה בעזרת תור: מוציאים מתחילת הרשימה (`q.pop(0)`), מדפיסים, ומוסיפים לסוף את הבן השמאלי ואחריו הימני.",
"src": "BFS_.py (הרצאה 9)"
},
{
"term": "עץ כללי (`General Tree`)",
"def": "לכל צומת יש `data` ורשימת בנים `children`, ומספר הבנים יכול להיות כל מספר. `add_child` מוסיפה בן לסוף הרשימה.",
"src": "General Trees and friends (הרצאה 9)"
},
{
"term": "סריקות בעץ כללי",
"def": "ב־`PreOrder` מבקרים בשורש ואז בכל תת עץ לפי הסדר. ב־`PostOrder` מבקרים בצומת אחרי כל הבנים שלו. ב־`InOrder` סורקים את החצי השמאלי של הבנים, מבקרים בצומת, ואז את החצי הימני.",
"src": "General Trees and friends (הרצאה 9)"
}
],
"pitfalls": [
{
"text": "יש בחומר שתי מוסכמות לגובה: ב־`t_height` עלה הוא בגובה `0`, וב־`find_height` של עץ כללי עלה הוא בגובה `1`. משתמשים במה שהשאלה מגדירה.",
"src": "Trees_examples1.py (הרצאה 9); General Trees and friends (הרצאה 9)"
},
{
"text": "אותה קבוצת מפתחות יכולה לבנות עצי חיפוש בגבהים שונים לגמרי, לפי סדר ההכנסה.",
"src": "_עצי חיפוש בינאריים - פרק 13 - שאלת דוגמה (הרצאה 9)"
},
{
"text": "בתנאי `if t:` הצומת `None` נחשב שקר, ולכן הרקורסיה נעצרת בתת עץ ריק. בלי בדיקה כזאת `t.left` על `None` זורק `AttributeError`.",
"src": "Trees_examples1.py (הרצאה 9)"
}
]
},
"steps": [
{
"title": "בניית עץ עם `TreeNode`",
"goal": "לקרוא עץ שנבנה בשורה אחת ולדעת מי הבנים של כל צומת.",
"explain": "בונים עץ מבפנים החוצה: `TreeNode(3, TreeNode(4), TreeNode(9))` הוא צומת 3 עם בן שמאלי 4 ובן ימני 9. הפרמטרים `left` ו־`right` הם `None` כברירת מחדל.",
"exercises": [
{
"id": "trees_b1",
"type": "value",
"src": "Trees_examples1.py (הרצאה 9) (על בסיס)",
"text": "מה הערך?",
"level": 1,
"setup": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\nt.left.right.data",
"hints": [
"`t.left` הוא הצומת 3. מי הבן הימני שלו?"
],
"answer": "9"
},
{
"id": "trees_b2",
"type": "match",
"src": "Trees_examples1.py (הרצאה 9) (על בסיס)",
"text": "מה הערך של כל ביטוי? (העץ `t` מהדוגמה)",
"level": 1,
"setup": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"items": [
{
"prompt": "t.data",
"answer": "8"
},
{
"prompt": "t.right.left.data",
"answer": "1"
},
{
"prompt": "t.left.left.left",
"answer": "None"
},
{
"prompt": "t.right.right.data",
"answer": "6"
}
]
},
{
"id": "trees_b3",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9) (על בסיס)",
"text": "מה יודפס? (שים לב ל־`__repr__`)",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nprint(TreeNode(3, TreeNode(4)))",
"hints": [
"`__repr__` מדפיסה גם את `left` וגם את `right`, ותת עץ ריק מודפס כ־`None`."
],
"answer": "TreeNode(3, TreeNode(4, None,None),None)"
},
{
"id": "trees_b4",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef count_nodes(t):\n    if not t :  #t==None\n        return 0\n    return 1 + count_nodes(t.left) + count_nodes(t.right)\n\ndef count_leaves(t):\n    if not t:  # if t==None:\n        return 0\n    if t.left==None and t.right==None:\n        return 1\n    return count_leaves(t.left) + count_leaves(t.right)\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\nprint( 'count_nodes:', count_nodes(t) )\nprint( 'count_leaves:', count_leaves(t) )",
"hints": [
"ספור את כל הצמתים בעץ.",
"עלים הם הצמתים בלי בנים: 4, 9, 1, 6."
],
"answer": "count_nodes: 7\ncount_leaves: 4"
}
]
},
{
"title": "סריקות `pre_order`, `in_order`, `post_order`",
"goal": "לכתוב בדיוק את סדר ההדפסה של כל סריקה.",
"explain": "שלוש הסריקות שונות רק במקום של שורת ההדפסה: לפני שתי הקריאות, ביניהן, או אחריהן. עובדים לאט: בכל צומת שואלים \"עכשיו מדפיסים או יורדים?\".",
"exercises": [
{
"id": "trees_t1",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef pre_order(t):\n    if t:\n        print (t.data , end =\" \")\n        pre_order(t.left)\n        pre_order(t.right)\n\ndef in_order(t):\n    if t:\n        in_order(t.left)\n        print (t.data , end =\" \")\n        in_order(t.right)\n\ndef post_order(t):\n    if t:  # if t != None:\n        post_order(t.left)\n        post_order(t.right)\n        print (t.data , end =\" \")\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\npre_order(t)",
"hints": [
"קודם השורש 8, אחר כך כל תת העץ השמאלי, ואז כל הימני."
],
"answer": "8 3 4 9 5 1 6"
},
{
"id": "trees_t2",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef pre_order(t):\n    if t:\n        print (t.data , end =\" \")\n        pre_order(t.left)\n        pre_order(t.right)\n\ndef in_order(t):\n    if t:\n        in_order(t.left)\n        print (t.data , end =\" \")\n        in_order(t.right)\n\ndef post_order(t):\n    if t:  # if t != None:\n        post_order(t.left)\n        post_order(t.right)\n        print (t.data , end =\" \")\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\nin_order(t)",
"hints": [
"יורדים שמאלה עד הסוף: הראשון שמודפס הוא 4."
],
"answer": "4 3 9 8 1 5 6"
},
{
"id": "trees_t3",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef pre_order(t):\n    if t:\n        print (t.data , end =\" \")\n        pre_order(t.left)\n        pre_order(t.right)\n\ndef in_order(t):\n    if t:\n        in_order(t.left)\n        print (t.data , end =\" \")\n        in_order(t.right)\n\ndef post_order(t):\n    if t:  # if t != None:\n        post_order(t.left)\n        post_order(t.right)\n        print (t.data , end =\" \")\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\npost_order(t)",
"hints": [
"השורש 8 מודפס אחרון.",
"צומת מודפס רק אחרי ששני תתי העצים שלו הודפסו."
],
"answer": "4 9 3 1 6 5 8"
},
{
"id": "trees_t4",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9) (על בסיס)",
"text": "מה יודפס? (עץ אחר, אותן סריקות)",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef pre_order(t):\n    if t:\n        print (t.data , end =\" \")\n        pre_order(t.left)\n        pre_order(t.right)\n\ndef in_order(t):\n    if t:\n        in_order(t.left)\n        print (t.data , end =\" \")\n        in_order(t.right)\n\ndef post_order(t):\n    if t:  # if t != None:\n        post_order(t.left)\n        post_order(t.right)\n        print (t.data , end =\" \")\nt = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\npre_order(t)\nprint()\nin_order(t)\nprint()\npost_order(t)",
"hints": [
"העץ נלקח מ־`RevisionQuestions`: 1 בשורש, 2 משמאל עם הבנים 4 ו־5, ו־3 מימין."
],
"answer": "1 2 4 5 3\n4 2 5 1 3\n4 5 2 3 1"
},
{
"id": "trees_t5",
"type": "match",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "איזו סריקה מדפיסה כל רצף? (העץ `t` עם 8 בשורש)",
"level": 3,
"setup": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"items": [
{
"prompt": "8 3 4 9 5 1 6",
"answer": "pre_order",
"options": [
"pre_order",
"in_order",
"post_order"
]
},
{
"prompt": "4 3 9 8 1 5 6",
"answer": "in_order",
"options": [
"pre_order",
"in_order",
"post_order"
]
},
{
"prompt": "4 9 3 1 6 5 8",
"answer": "post_order",
"options": [
"pre_order",
"in_order",
"post_order"
]
}
],
"hints": [
"איפה מופיע השורש 8: בהתחלה, באמצע או בסוף?"
]
}
]
},
{
"title": "פונקציות רקורסיביות על עץ בינארי",
"goal": "לכתוב פונקציה רקורסיבית שסופרת או מחשבת משהו על העץ.",
"explain": "כל פונקציה כזאת בנויה אותו דבר: מקרה בסיס לעץ ריק (`None`), לפעמים מקרה בסיס לעלה, ואז צירוף של התשובות משני תתי העצים.",
"exercises": [
{
"id": "trees_r1",
"type": "predict",
"src": "Trees_examples1.py (הרצאה 9) (על בסיס)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef t_height(t):\n    if t==None:\n        return -1\n    if t.left==None and t.right==None:\n        return 0\n    return 1 + max( t_height(t.left), t_height(t.right) )\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\nprint(t_height(t))\nprint(t_height(t.left.left))\nprint(t_height(None))",
"hints": [
"עלה בגובה 0, עץ ריק בגובה `-1`."
],
"answer": "2\n0\n-1"
},
{
"id": "trees_r2",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\ndef getLevelWidth(root, level):\n    \"\"\"returns width of a level in the tree\"\"\"\n    if root is None:\n        return 0\n    if level == 0:\n        return 1\n    return getLevelWidth(root.left, level - 1) + getLevelWidth(root.right, level - 1)\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\nprint(\"level 2: \", getLevelWidth(root,2))\nprint(getLevelWidth(root,1))\nprint(getLevelWidth(root,3))",
"hints": [
"בכל ירידה רמה אחת למטה, `level` קטן ב־1. כשמגיעים ל־0 סופרים צומת אחד."
],
"answer": "level 2:  2\n2\n0"
},
{
"id": "trees_r3",
"type": "code",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "כתוב את הפונקציה `count_leaves(t)` שמחזירה את מספר העלים בעץ בינארי שבנוי מ־`TreeNode`. עלה הוא צומת ששני הבנים שלו `None`.",
"level": 3,
"starter": "def count_leaves(t):\n    ",
"solution": "def count_leaves(t):\n    if not t:\n        return 0\n    if t.left==None and t.right==None:\n        return 1\n    return count_leaves(t.left) + count_leaves(t.right)\n",
"tests": [
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"call": "count_leaves(t)",
"expected": "4"
},
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"call": "count_leaves(t.left)",
"expected": "2"
},
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\n",
"call": "count_leaves(None)",
"expected": "0"
}
],
"hints": [
"מקרה בסיס ראשון: עץ ריק, אין עלים.",
"מקרה בסיס שני: הצומת עצמו עלה.",
"אחרת: סכום העלים בשמאל ובימין."
]
},
{
"id": "trees_r4",
"type": "code",
"src": "Trees_examples1.py (הרצאה 9)",
"text": "כתוב את הפונקציה `t_height(t)` שמחזירה את גובה העץ: `-1` לעץ ריק, `0` לעלה, ו־`1` ועוד הגובה הגדול מבין שני תתי העצים בכל מקרה אחר.",
"level": 3,
"starter": "def t_height(t):\n    ",
"solution": "def t_height(t):\n    if t==None:\n        return -1\n    if t.left==None and t.right==None:\n        return 0\n    return 1 + max( t_height(t.left), t_height(t.right) )\n",
"tests": [
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"call": "t_height(t)",
"expected": "2"
},
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\n",
"call": "t_height(t.right.left)",
"expected": "0"
},
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\n",
"call": "t_height(None)",
"expected": "-1"
},
{
"pre": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\n",
"call": "t_height(TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3)))",
"expected": "2"
}
],
"hints": [
"שני מקרי בסיס: `None` ועלה.",
"בשאר המקרים: `1 + max(...)` על שני הבנים."
]
},
{
"id": "trees_r5",
"type": "code",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "כתוב פונקציה `getLevelWidth(root, level)` שמקבלת שורש של עץ בינארי (צמתים עם `value`, `left`, `right`) ומספר רמה, ומחזירה את הרוחב של הרמה: כמה צמתים יש בה. השורש ברמה 0.",
"level": 4,
"starter": "def getLevelWidth(root, level):\n    ",
"solution": "def getLevelWidth(root, level):\n    \"\"\"returns width of a level in the tree\"\"\"\n    if root is None:\n        return 0\n    if level == 0:\n        return 1\n    return getLevelWidth(root.left, level - 1) + getLevelWidth(root.right, level - 1)\n",
"tests": [
{
"pre": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\n",
"call": "getLevelWidth(root, 2)",
"expected": "2"
},
{
"pre": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\n",
"call": "getLevelWidth(root, 0)",
"expected": "1"
},
{
"pre": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\n",
"call": "getLevelWidth(root, 1)",
"expected": "2"
},
{
"pre": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\n",
"call": "getLevelWidth(root, 3)",
"expected": "0"
}
],
"hints": [
"עץ ריק: רוחב 0.",
"אם `level == 0` הצומת הנוכחי הוא הרמה המבוקשת.",
"אחרת: סכום הרוחב של שני הבנים ברמה `level - 1`."
]
}
]
},
{
"title": "עץ חיפוש בינארי: הכנסה וחיפוש",
"goal": "לצייר עץ חיפוש לפי סדר הכנסה, ולעקוב אחרי `insert` ו־`search`.",
"explain": "מכניסים תמיד לעלה חדש: יורדים מהשורש שמאלה אם הערך החדש קטן, וימינה אחרת. סריקת `in_order` של עץ חיפוש תמיד ממוינת, אבל `pre_order` תלויה בצורת העץ.",
"exercises": [
{
"id": "trees_s1",
"type": "predict",
"src": "binary_search_tree_simple.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class Node:\n    def __init__(self, val):\n        self.l_child = None\n        self.r_child = None\n        self.data = val\n\ndef binary_insert(root, node):\n    if root is None:\n        root = node\n    else:\n        if root.data > node.data:\n            if root.l_child is None:\n                root.l_child = node\n            else:\n                binary_insert(root.l_child, node)\n        else:\n            if root.r_child is None:\n                root.r_child = node\n            else:\n                binary_insert(root.r_child, node)\n\ndef in_order_print(root):\n    if not root:\n        return\n    in_order_print(root.l_child)\n    print( root.data )\n    in_order_print(root.r_child)\n\ndef pre_order_print(root):\n    if not root:\n        return\n    print( root.data )\n    pre_order_print(root.l_child)\n    pre_order_print(root.r_child)\nTree = Node(3)  # The tree root\nbinary_insert(Tree, Node(7))\nbinary_insert(Tree, Node(1))\nbinary_insert(Tree, Node(5))\nprint( \"in order:\" )\nin_order_print(Tree)",
"hints": [
"סריקת `in_order` של עץ חיפוש מדפיסה את הערכים ממוינים."
],
"answer": "in order:\n1\n3\n5\n7"
},
{
"id": "trees_s2",
"type": "predict",
"src": "binary_search_tree_simple.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 3,
"code": "class Node:\n    def __init__(self, val):\n        self.l_child = None\n        self.r_child = None\n        self.data = val\n\ndef binary_insert(root, node):\n    if root is None:\n        root = node\n    else:\n        if root.data > node.data:\n            if root.l_child is None:\n                root.l_child = node\n            else:\n                binary_insert(root.l_child, node)\n        else:\n            if root.r_child is None:\n                root.r_child = node\n            else:\n                binary_insert(root.r_child, node)\n\ndef in_order_print(root):\n    if not root:\n        return\n    in_order_print(root.l_child)\n    print( root.data )\n    in_order_print(root.r_child)\n\ndef pre_order_print(root):\n    if not root:\n        return\n    print( root.data )\n    pre_order_print(root.l_child)\n    pre_order_print(root.r_child)\nTree = Node(3)  # The tree root\nbinary_insert(Tree, Node(7))\nbinary_insert(Tree, Node(1))\nbinary_insert(Tree, Node(5))\nprint( \"pre order\" )\npre_order_print(Tree)",
"hints": [
"צייר את העץ: 3 בשורש, 1 משמאל, 7 מימין, ו־5 משמאל ל־7."
],
"answer": "pre order\n3\n1\n7\n5"
},
{
"id": "trees_s3",
"type": "predict",
"src": "BST_jup_example.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class Node:\n    def __init__(self, key):\n        self.val = key\n        self.left = None\n        self.right = None\n\ndef inorder(root):\n    if root is not None:\n        inorder(root.left)\n        print(root.val, end = ' ')\n        inorder(root.right)\n\ndef insert(node, key):\n    if node is None:\n        return Node(key)\n    if key < node.val:\n        node.left = insert(node.left, key)\n    elif key > node.val:\n        node.right = insert(node.right, key)\n    return node\n\ndef search(root, key):\n    if root == None:  # search failed\n        return None\n    if root.val == key:  # Found!\n        return root\n    if root.val < key:\n        return search(root.right, key)\n    return search(root.left, key)\nr = Node(8)\nr = insert(r, 3)\nr = insert(r, 10)\nr = insert(r, 1)\nr = insert(r, 6)\nr = insert(r, 4)\nr = insert(r, 7)\nr = insert(r, 14)\nr = insert(r, 13)\ninorder(r)",
"answer": "1 3 4 6 7 8 10 13 14"
},
{
"id": "trees_s4",
"type": "predict",
"src": "BST_jup_example.py (הרצאה 9) (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "class Node:\n    def __init__(self, key):\n        self.val = key\n        self.left = None\n        self.right = None\n\ndef inorder(root):\n    if root is not None:\n        inorder(root.left)\n        print(root.val, end = ' ')\n        inorder(root.right)\n\ndef insert(node, key):\n    if node is None:\n        return Node(key)\n    if key < node.val:\n        node.left = insert(node.left, key)\n    elif key > node.val:\n        node.right = insert(node.right, key)\n    return node\n\ndef search(root, key):\n    if root == None:  # search failed\n        return None\n    if root.val == key:  # Found!\n        return root\n    if root.val < key:\n        return search(root.right, key)\n    return search(root.left, key)\nroot = None\nroot = insert(root, 50)\ninsert(root, 30)\ninsert(root, 20)\ninsert(root, 40)\ninsert(root, 70)\ninsert(root, 60)\ninsert(root, 80)\nfor key in [60, 65]:\n    node1 = search(root, key)\n    if node1 == None:\n        print(key, \"not found\")\n    else:\n        print(key, \"found\")",
"hints": [
"בחיפוש של 65: מ־50 ימינה ל־70, משם שמאלה ל־60, משם ימינה ל־`None`."
],
"answer": "60 found\n65 not found"
},
{
"id": "trees_s6",
"type": "choice",
"src": "binary_search_tree_simple.py (הרצאה 9)",
"text": "נכניס לעץ חיפוש ריק את המספרים לפי הסדר `1, 3, 5, 7` בעזרת `binary_insert`. איך ייראה העץ?",
"level": 3,
"options": [
{
"text": "שרשרת: כל צומת הוא הבן הימני של הקודם, והגובה 3",
"correct": true
},
{
"text": "עץ מאוזן: 3 בשורש, 1 משמאל, 5 מימין ו־7 מימין ל־5",
"correct": false
},
{
"text": "שרשרת: כל צומת הוא הבן השמאלי של הקודם",
"correct": false
},
{
"text": "אי אפשר לבנות עץ חיפוש מרשימה ממוינת",
"correct": false
}
],
"hints": [
"כל מספר חדש גדול מכל מי שכבר בעץ, אז הוא תמיד הולך ימינה."
],
"explain": "זו הסיבה שאותם מפתחות יכולים לתת עצים בגבהים שונים: הסדר קובע את הצורה."
}
]
},
{
"title": "סריקה לרוחב (`BFS`) ורוחב של רמות",
"goal": "לעקוב אחרי התור ב־`BFS` ולחשב רוחב של כל רמה.",
"explain": "ב־`BFS` יש תור (רשימה). מוציאים מההתחלה ומכניסים לסוף, ולכן מקבלים את הצמתים רמה אחר רמה, משמאל לימין.",
"exercises": [
{
"id": "trees_f1",
"type": "predict",
"src": "BFS_.py (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef bfs(t):\n    if t is None:\n        return\n    q = []  # queue\n    q.append(t)\n    while q:\n        current = q.pop(0)\n        print(current.data, end =\" \")\n        if current.left is not None:\n            q.append(current.left)\n        if current.right is not None:\n            q.append(current.right)\nt = TreeNode(8 ,TreeNode(3, TreeNode(4), TreeNode(9)), TreeNode(5,TreeNode(1),TreeNode(6)))\nbfs(t)",
"hints": [
"רמה 0: 8. רמה 1: 3 5. רמה 2: 4 9 1 6."
],
"answer": "8 3 5 4 9 1 6"
},
{
"id": "trees_f2",
"type": "predict",
"src": "BFS_.py (הרצאה 9) (על בסיס)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n\n    def __repr__(self):\n        return f'TreeNode({self.data}, {self.left},{self.right})'\ndef bfs(t):\n    if t is None:\n        return\n    q = []  # queue\n    q.append(t)\n    while q:\n        current = q.pop(0)\n        print(current.data, end =\" \")\n        if current.left is not None:\n            q.append(current.left)\n        if current.right is not None:\n            q.append(current.right)\nt = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\nbfs(t)",
"answer": "1 2 3 4 5"
},
{
"id": "trees_f3",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 4,
"code": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\ndef getLevelWidth(root, level):\n    \"\"\"returns width of a level in the tree\"\"\"\n    if root is None:\n        return 0\n    if level == 0:\n        return 1\n    return getLevelWidth(root.left, level - 1) + getLevelWidth(root.right, level - 1)\ndef height(root):\n    \"\"\"return height of tree.\"\"\"\n    if root is None:\n        return -1\n    return 1 + max(height(root.left),height(root.right))\ndef getTreeLevelsWidth(root):\n    \"\"\"returns a generator with the width of every level of the tree from root to leaf\"\"\"\n    for level in range(height(root)+1):\n        yield getLevelWidth(root, level)\n\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\nprint(\"max\", max(getTreeLevelsWidth(root)))\nprint(list(getTreeLevelsWidth(root)))",
"hints": [
"גובה העץ 2, ולכן הלולאה עוברת על הרמות 0, 1, 2."
],
"answer": "max 2\n[1, 2, 2]"
},
{
"id": "trees_f4",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס? (גרסה עם תור ו־`Counter`)",
"level": 5,
"code": "class TreeNode:\n    def __init__(self, value, left = None, right = None):\n        self.value = value\n        self.left = left\n        self.right = right\nfrom collections import Counter\n\ndef getTreeLevelWidth2(root):\n    q = []\n    res = []\n    q.append((0,root))\n    i = 1\n    while q:\n        n = q.pop(0)\n        res.append(n[0])\n        if n[1].left != None:\n            q.append((i, n[1].left))\n        if n[1].right != None:\n            q.append((i, n[1].right))\n        i += 1\n    d = Counter(res)\n    yield from [d[level] for level in sorted(d)]\n\nroot = TreeNode(1,TreeNode(2,TreeNode(4),TreeNode(5)),TreeNode(3))\nprint(\"v2\", list(getTreeLevelWidth2(root)))",
"hints": [
"עקוב אחרי התור: כל איבר בו הוא זוג (מספר, צומת). רשום מה נכנס בכל סיבוב.",
"בסוף רשום את `res`, וספור כמה פעמים מופיע כל מספר. `Counter` עושה בדיוק את זה."
],
"explain": "`yield from` מניב את איברי הרשימה אחד אחד, ו־`list` אוספת אותם חזרה לרשימה.",
"answer": "v2 [1, 2, 2]"
}
]
},
{
"title": "עץ כללי: `children`",
"goal": "לסרוק עץ כללי ולחשב גובה, מספר צמתים ועלים.",
"explain": "בעץ כללי אין `left` ו־`right`, אלא לולאה על `node.children`. אותן סריקות, רק שעוברים על כל הבנים לפי הסדר.",
"exercises": [
{
"id": "trees_g1",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef pre_order_traversal(node):\n    if node is None:\n        return\n    print(node.data, end=' ')\n    for child in node.children:\n        pre_order_traversal(child)\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nroot.add_child(child1)\nroot.add_child(child2)\nchild1.add_child(TreeNode('child1.1'))\nchild1.add_child(TreeNode('child1.2'))\nchild2.add_child(TreeNode('child2.1'))\nprint(\"Pre-order traversal of the tree:\")\npre_order_traversal(root)",
"answer": "Pre-order traversal of the tree:\nroot child1 child1.1 child1.2 child2 child2.1"
},
{
"id": "trees_g2",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef post_order_traversal(node):\n    if node is None:\n        return\n    for child in node.children:\n        post_order_traversal(child)\n    print(node.data, end = ' ')\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nchild3 = TreeNode('child3')\nroot.add_child(child1)\nroot.add_child(child2)\nroot.add_child(child3)\nchild1.add_child(TreeNode('child1.1'))\nchild1.add_child(TreeNode('child1.2'))\nchild2.add_child(TreeNode('child2.1'))\npost_order_traversal(root)",
"hints": [
"כל צומת מודפס אחרי כל הבנים שלו."
],
"answer": "child1.1 child1.2 child1 child2.1 child2 child3 root"
},
{
"id": "trees_g3",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 4,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef in_order_traversal(node):\n    if node is None:\n        return\n    mid = len(node.children) // 2\n    for child in node.children[:mid]:\n        in_order_traversal(child)\n    print(node.data, end = ' ')\n    for child in node.children[mid:]:\n        in_order_traversal(child)\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nchild3 = TreeNode('child3')\nroot.add_child(child1)\nroot.add_child(child2)\nroot.add_child(child3)\nchild1.add_child(TreeNode('child1.1'))\nchild1.add_child(TreeNode('child1.2'))\nchild2.add_child(TreeNode('child2.1'))\nin_order_traversal(root)",
"hints": [
"לשורש יש 3 בנים, ולכן `mid = 1`: קודם רק `child1`, אחר כך השורש, ואז `child2` ו־`child3`.",
"אותו כלל בכל צומת: ל־`child1` יש 2 בנים, אז `mid = 1`."
],
"answer": "child1.1 child1 child1.2 root child2 child2.1 child3"
},
{
"id": "trees_g4",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef find_height(node):\n    if not node.children:\n        return 1  # Leaf node\n    heights = [find_height(child) for child in node.children]\n    return max(heights) + 1\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nroot.add_child(child1)\nroot.add_child(child2)\nchild1.add_child(TreeNode('child1.1'))\nchild2.add_child(TreeNode('child2.1'))\nchild2.add_child(TreeNode('child2.2'))\nchild2.children[0].add_child(TreeNode('child2.1.1'))\nprint(\"Height of the tree:\", find_height(root))",
"hints": [
"כאן עלה בגובה 1, לא 0."
],
"answer": "Height of the tree: 4"
},
{
"id": "trees_g5",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 2,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef count_nodes(node):\n    if node is None:\n        return 0\n    count = 1\n    for child in node.children:\n        count += count_nodes(child)\n    return count\n\ndef count_leaves(node):\n    if node is None:\n        return 0\n    if not node.children:\n        return 1\n    count = 0\n    for child in node.children:\n        count += count_leaves(child)\n    return count\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nroot.add_child(child1)\nroot.add_child(child2)\nchild1.add_child(TreeNode('child1.1'))\nchild2.add_child(TreeNode('child2.1'))\nchild2.add_child(TreeNode('child2.2'))\nprint(\"Number of nodes in the tree:\", count_nodes(root))\nprint(\"Number of leaves in the tree:\", count_leaves(root))",
"answer": "Number of nodes in the tree: 6\nNumber of leaves in the tree: 3"
},
{
"id": "trees_g6",
"type": "predict",
"src": "General Trees and friends (הרצאה 9)",
"text": "מה יודפס?",
"level": 3,
"code": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\ndef are_identical(tree1, tree2):\n    if tree1 is None and tree2 is None:\n        return True\n    if tree1 is None or tree2 is None:\n        return False\n    if tree1.data != tree2.data:\n        return False\n    if len(tree1.children) != len(tree2.children):\n        return False\n    for child1, child2 in zip(tree1.children, tree2.children):\n        if not are_identical(child1, child2):\n            return False\n    return True\nroot1 = TreeNode('root')\nroot1.add_child(TreeNode('child'))\nroot2 = TreeNode('root')\nroot2.add_child(TreeNode('child'))\nprint(\"The trees are identical:\", are_identical(root1, root2))\nroot3 = TreeNode('root')\nroot3.add_child(TreeNode('different_child'))\nprint(\"The first and 3rd trees are identical:\", are_identical(root1, root3))\nprint(root1 == root2)",
"hints": [
"השורה האחרונה משתמשת ב־`==` על אובייקטים בלי `__eq__`."
],
"explain": "בלי `__eq__` האופרטור `==` משווה כתובות, ולכן צריך פונקציה כמו `are_identical`.",
"answer": "The trees are identical: True\nThe first and 3rd trees are identical: False\nFalse"
},
{
"id": "trees_g7",
"type": "code",
"src": "General Trees and friends (הרצאה 9)",
"text": "כתוב את הפונקציה `find_height(node)` לעץ כללי: גובה של עלה הוא `1`, ולכל צומת אחר זה `1` ועוד הגובה הגדול ביותר מבין הבנים שלו.",
"level": 4,
"starter": "def find_height(node):\n    ",
"solution": "def find_height(node):\n    if not node.children:\n        return 1  # Leaf node\n    heights = [find_height(child) for child in node.children]\n    return max(heights) + 1\n",
"tests": [
{
"pre": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nroot.add_child(child1)\nroot.add_child(child2)\nchild1.add_child(TreeNode('child1.1'))\nchild2.add_child(TreeNode('child2.1'))\nchild2.add_child(TreeNode('child2.2'))\nchild2.children[0].add_child(TreeNode('child2.1.1'))\n",
"call": "find_height(root)",
"expected": "4"
},
{
"pre": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\nroot = TreeNode('root')\n",
"call": "find_height(root)",
"expected": "1"
},
{
"pre": "class TreeNode:\n    def __init__(self, data):\n        self.data = data\n        self.children = []\n\n    def add_child(self, child):\n        self.children.append(child)\n\n    def __repr__(self):\n        return f\"{self.__class__.__name__}({self.data})\"\nroot = TreeNode('root')\nchild1 = TreeNode('child1')\nchild2 = TreeNode('child2')\nchild3 = TreeNode('child3')\nroot.add_child(child1)\nroot.add_child(child2)\nroot.add_child(child3)\nchild1.add_child(TreeNode('child1.1'))\nchild1.add_child(TreeNode('child1.2'))\nchild2.add_child(TreeNode('child2.1'))\n",
"call": "find_height(root)",
"expected": "3"
}
],
"hints": [
"עלה: `not node.children`.",
"אחרת: רשימת גבהים של כל הבנים, ואז `max(...) + 1`."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור את שאלות העצים מ־`likeTST`.",
"explain": "בשאלות האלה מנצלים את התכונה של עץ החיפוש כדי לא לעבור על כל העץ, או משלימים חלקים חסרים בפונקציה רקורסיבית על עץ כללי.",
"exercises": [
{
"id": "trees_x1",
"type": "code",
"src": "likeTST, שאלה 1",
"text": "נתונה המחלקה `BSTree` של עץ חיפוש בינארי (שדות `data`, `left`, `right`). כתוב פונקציה `almost(t, x)` שמקבלת קדקוד `t` של עץ חיפוש בינארי שבקדקודיו מספרים, ומספר `x`. הפונקציה מחזירה את הערך הגדול ביותר בעץ שהוא קטן מ־`x`. אם אין כזה היא מחזירה 0.\n\nדוגמה: `t = BSTree(5, BSTree(3, BSTree(1), BSTree(3.5)), BSTree(8, BSTree(5.5), BSTree(9)))`",
"level": 5,
"starter": "def almost(t, x):\n    ",
"solution": "def almost(t, x):\n    # Return the largest data label in t that is less than x,\n    # or 0 if none exists.\n    if t is None:\n        return 0\n    elif t.data >= x:\n        return almost(t.left, x)\n    y = almost(t.right, x)\n    if y:\n        return y\n    return t.data\n",
"tests": [
{
"pre": "class BSTree:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n    def __repr__(self):\n        return f'BSTree({self.data}, {self.left},{self.right})'\nt = BSTree(5, BSTree(3, BSTree(1), BSTree(3.5)), BSTree(8, BSTree(5.5), BSTree(9)))\n",
"call": "almost(t, 5)",
"expected": "3.5"
},
{
"pre": "class BSTree:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n    def __repr__(self):\n        return f'BSTree({self.data}, {self.left},{self.right})'\nt = BSTree(5, BSTree(3, BSTree(1), BSTree(3.5)), BSTree(8, BSTree(5.5), BSTree(9)))\n",
"call": "almost(t, 5.1)",
"expected": "5"
},
{
"pre": "class BSTree:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n    def __repr__(self):\n        return f'BSTree({self.data}, {self.left},{self.right})'\nt = BSTree(5, BSTree(3, BSTree(1), BSTree(3.5)), BSTree(8, BSTree(5.5), BSTree(9)))\n",
"call": "almost(t, 6)",
"expected": "5.5"
},
{
"pre": "class BSTree:\n    def __init__(self, data, left = None, right = None):\n        self.data = data\n        self.left = left\n        self.right = right\n    def __repr__(self):\n        return f'BSTree({self.data}, {self.left},{self.right})'\nt = BSTree(5, BSTree(3, BSTree(1), BSTree(3.5)), BSTree(8, BSTree(5.5), BSTree(9)))\n",
"call": "almost(t.right, 5)",
"expected": "0"
}
],
"hints": [
"אם `t.data >= x` אז כל תת העץ הימני גדול מדי. מחפשים רק בשמאלי.",
"אחרת `t.data` הוא מועמד, אבל אולי יש בתת העץ הימני ערך גדול ממנו שעדיין קטן מ־`x`.",
"קרא קודם `almost(t.right, x)`. אם הוא החזיר משהו (לא 0) מחזירים אותו, אחרת את `t.data`."
],
"explain": "זה הפתרון הרשמי: יורדים רק במסלול אחד בעץ, כמו בחיפוש."
},
{
"id": "trees_x2",
"type": "choice",
"src": "likeTST, שאלה 6",
"text": "עץ מטיפוס `H`: הערך של כל עלה הוא 1, והערך של כל קדקוד פנימי הוא מספר העלים של הצאצאים שלו. בעץ יש `label`, `branches` (רשימת בנים) ו־`is_leaf()`. מה צריך להיות במקום (1)?",
"level": 5,
"code": "def is_H(t):\n    if t.is_leaf():\n        return t.label == 1\n    if len(t.branches) != 2:\n        return False\n    return (t.label == ..(1).. and ..(2)..)",
"options": [
{
"text": "sum([b.label for b in t.branches])",
"correct": true,
"code": true
},
{
"text": "len(t.branches)",
"correct": false,
"code": true
},
{
"text": "2",
"correct": false,
"code": true
},
{
"text": "is_H(t.branches[0]) + is_H(t.branches[1])",
"correct": false,
"code": true
}
],
"hints": [
"הערך של בן פנימי כבר שווה למספר העלים מתחתיו. אז מספר העלים מתחת ל־`t` הוא סכום הערכים של הבנים."
]
},
{
"id": "trees_x3",
"type": "choice",
"src": "likeTST, שאלה 6",
"text": "באותה פונקציה `is_H`, מה צריך להיות במקום (2)?",
"level": 5,
"code": "def is_H(t):\n    if t.is_leaf():\n        return t.label == 1\n    if len(t.branches) != 2:\n        return False\n    return (t.label == ..(1).. and ..(2)..)",
"options": [
{
"text": "is_H(t.branches[0]) and is_H(t.branches[1])",
"correct": true,
"code": true
},
{
"text": "is_H(t.branches[0]) or is_H(t.branches[1])",
"correct": false,
"code": true
},
{
"text": "t.branches[0].label == 1",
"correct": false,
"code": true
},
{
"text": "is_H(t)",
"correct": false,
"code": true
}
],
"hints": [
"גם כל תת עץ חייב להיות מטיפוס `H`, למשל `Tree(3,[Tree(3, [Tree(1), Tree(1)]), Tree(1)])` מחזיר `False`."
]
},
{
"id": "trees_x4",
"type": "multi",
"src": "likeTST, שאלה 6",
"text": "אילו קריאות מחזירות `True` לפי הגדרת עץ מטיפוס `H`?",
"level": 4,
"options": [
{
"text": "is_H(Tree(1))",
"correct": true,
"code": true
},
{
"text": "is_H(Tree(2, [Tree(1), Tree(1)]))",
"correct": true,
"code": true
},
{
"text": "is_H(Tree(3, [Tree(1), Tree(2)]))",
"correct": false,
"code": true
},
{
"text": "is_H(Tree(3, [Tree(1), Tree(1)]))",
"correct": false,
"code": true
},
{
"text": "is_H(Tree(3,[Tree(3, [Tree(1), Tree(1)]), Tree(1)]))",
"correct": false,
"code": true
}
],
"hints": [
"בדוק כל קדקוד: עלה חייב להיות 1, ופנימי חייב להיות סכום הבנים."
]
}
]
}
]
},
{
"id": "iter",
"title": "איטרטורים וגנרטורים",
"lecture": "הרצאה 10 · likeTST · שאלות חזרה",
"heavy": true,
"goal": "לעקוב אחרי `iter` ו־`next` עד `StopIteration`, לכתוב מחלקת איטרטור, ולכתוב גנרטור עם `yield` ו־`yield from`, כולל גנרטור אינסופי.",
"intro": {
"defs": [
{
"term": "איטרטור",
"def": "זרם של מידע שעוברים עליו פריט אחד בכל פעם. `next` מחזירה את הפריט הבא, ואחרי הפריט האחרון נזרקת השגיאה `StopIteration`. היתרון הגדול הוא בזיכרון: הפריטים נוצרים רק כשמבקשים אותם.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "הפונקציה `iter` והמונח `iterable`",
"def": "הפונקציה `iter` מקבלת אובייקט ומחזירה לו איטרטור, או זורקת `TypeError` אם אי אפשר לעבור עליו. אובייקט נקרא `iterable` אם אפשר לקבל ממנו איטרטור. כל המכלים (`str`, `list`, `tuple`, `set`, `dict`) הם `iterable`.",
"src": "מצגת CS23-iterators-4.4"
},
{
"term": "מחלקת איטרטור",
"def": "מחלקה עם `__iter__` שמחזירה `self`, ועם `__next__` שמחזירה את הערך הבא, או זורקת `StopIteration` כשנגמרו הערכים (`raise StopIteration`).",
"src": "summary of iterator n generator.py (הרצאה 10)"
},
{
"term": "`enumerate` ו־`zip`",
"def": "הביטוי `enumerate` מחזיר איטרטור של זוגות (אינדקס, איבר), ואפשר לקבוע `start`. הביטוי `zip` מחזיר איטרטור של `tuple`ים, שה־`i` שלו מכיל את האיבר ה־`i` מכל אחד מהאוספים, ונעצר באוסף הקצר ביותר.",
"src": "מצגת CS23-iterators-4.4"
},
{
"term": "ביטוי גנרטור (`genexp`)",
"def": "תחביר כמו `list comprehension` בתוך סוגריים עגולים. אין `tuple comprehension`: מה שמתקבל הוא אובייקט מסוג `generator`, והוא יכול להתרוקן כמו איטרטור.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "גנרטור ו־`yield`",
"def": "פונקציה שיש בה `yield`. כשמגיעים ל־`yield` הערך נמסר, אבל מצב הפונקציה קופא. בפעם הבאה שמבקשים ערך, הריצה ממשיכה בדיוק מהנקודה שבה נעצרה.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`return` בגנרטור",
"def": "כשמגיעים ל־`return` הגנרטור מסתיים. הוא לא מניב את הערך שאחרי `return`; הקריאה ל־`next` זורקת `StopIteration`.",
"src": "מצגת Generator expressions and Generators"
},
{
"term": "`yield from`",
"def": "`yield from range(5,10)` שקול ללולאה `for i in range(5,10): yield i`. אפשר גם `yield from` של גנרטור אחר.",
"src": "yield from example.py (הרצאה 10)"
}
],
"pitfalls": [
{
"text": "גנרטור ואיטרטור מתרוקנים: `list(g)` בפעם השנייה מחזיר `[]`.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"text": "קריאה לפונקציית גנרטור לא מריצה את הקוד שלה. היא רק יוצרת אובייקט גנרטור, והערכים מגיעים ב־`next`.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"text": "לא ממירים גנרטור אינסופי לרשימה ולא עוברים עליו ב־`for` בלי `break`: זו לולאה אינסופית.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"text": "`next` על גנרטור שהתרוקן זורק `StopIteration`.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
}
]
},
"steps": [
{
"title": "`iter`, `next` ו־`StopIteration`",
"goal": "לדעת מה מחזיר כל `next`, ומתי נזרקת שגיאה.",
"explain": "איטרטור הוא כמו כרטיסייה: כל `next` מנקב נסיעה אחת. כשהנסיעות נגמרות מקבלים `StopIteration`, וצריך ליצור איטרטור חדש עם `iter`.",
"exercises": [
{
"id": "iter_n1",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 1,
"code": "L = [1, 2, 3]\nit = iter(L)\nprint(next(it))\nprint(next(it))",
"answer": "1\n2"
},
{
"id": "iter_n2",
"type": "predict",
"src": "מצגת CS23-iterators-4.4 (על בסיס)",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 2,
"code": "s = 'iosi'\nitush = iter(s)\nprint(next(itush))\nprint(next(itush))\nprint(next(itush))\nprint(next(itush))\nprint(next(itush))",
"expect_error": true,
"hints": [
"במחרוזת 4 תווים, והקריאה החמישית כבר אחרי הסוף."
],
"answer": "i\no\ns\ni\nStopIteration",
"accept": [
"i\no\ns\ni\nStopIteration"
]
},
{
"id": "iter_n3",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 2,
"code": "itNumber = iter(1234)",
"expect_error": true,
"hints": [
"מספר הוא לא `iterable`."
],
"answer": "TypeError: 'int' object is not iterable",
"accept": [
"TypeError"
]
},
{
"id": "iter_n4",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 2,
"code": "def f1(x):\n    return x*2\n\nitFun = iter(f1(\"Tofi\"))\nprint(next(itFun))\nprint(next(itFun))",
"hints": [
"`f1(\"Tofi\")` מחזירה מחרוזת. על מה בעצם יוצרים איטרטור?"
],
"answer": "T\no"
},
{
"id": "iter_n5",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 2,
"code": "dikt = {\"hi\":45, (\"pas3$\",):[11,-2]}\nit2dikt = iter(dikt)\nprint(next(it2dikt))\nprint(next(it2dikt))",
"hints": [
"איטרטור על מילון עובר על המפתחות."
],
"answer": "hi\n('pas3$',)"
},
{
"id": "iter_n6",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף (על בסיס)",
"text": "מה יודפס? שים לב: הגנרטור מתרוקן.",
"level": 3,
"code": "g = (i**2 for i in range(1,10))\nprint(type(g))\nprint(next(g))\nprint(next(g))\nprint(list(g))\nprint(list(g))",
"hints": [
"`list(g)` לוקחת את כל מה שנשאר, מ־9 והלאה.",
"בפעם השנייה לא נשאר כלום."
],
"answer": "<class 'generator'>\n1\n4\n[9, 16, 25, 36, 49, 64, 81]\n[]"
}
]
},
{
"title": "איטרטורים מקצועיים: `enumerate` ו־`zip`",
"goal": "לחשב מה יוצא מ־`enumerate` ו־`zip`, כולל איטרטור שכבר התרוקן.",
"explain": "`enumerate` ו־`zip` הם איטרטורים. כדי לראות את כל הערכים בבת אחת עוטפים ב־`list`, `tuple`, `set` או `dict`. אחרי שעברנו עליהם, הם ריקים.",
"exercises": [
{
"id": "iter_z1",
"type": "match",
"src": "מצגת CS23-iterators-4.4",
"text": "מה הערך של כל ביטוי?",
"level": 1,
"setup": "seasons = ['Spring', 'Summer', 'Fall', 'Winter']",
"items": [
{
"prompt": "list(enumerate(seasons))",
"answer": "[(0, 'Spring'), (1, 'Summer'), (2, 'Fall'), (3, 'Winter')]"
},
{
"prompt": "list(enumerate(seasons, start = 10))[0]",
"answer": "(10, 'Spring')"
},
{
"prompt": "dict(enumerate('abcd', 23))",
"answer": "{23: 'a', 24: 'b', 25: 'c', 26: 'd'}"
}
]
},
{
"id": "iter_z2",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 2,
"code": "for i in enumerate({'x' : 1, (1, 2) : 2, 'ww' : 3}):\n    print (i)",
"answer": "(0, 'x')\n(1, (1, 2))\n(2, 'ww')"
},
{
"id": "iter_z3",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 2,
"code": "x = [1, 2, 3]\ny = ['a', 'b']\nz = zip(x, y)\nprint(list(z))\na = zip([1, 3, 2, 4])\nprint(list(a))",
"hints": [
"`zip` נעצר ברשימה הקצרה.",
"עם אוסף אחד מקבלים `tuple`ים של איבר אחד."
],
"answer": "[(1, 'a'), (2, 'b')]\n[(1,), (3,), (2,), (4,)]"
},
{
"id": "iter_z4",
"type": "value",
"src": "מצגת CS23-iterators-4.4",
"text": "מה הערך?",
"level": 2,
"code": "d1 = {1:2, 3:5}\nd2 = {'a':1, 'b':4, 22:'k'}\nlist(zip(d1, d2))",
"setup": "d1 = {1:2, 3:5}\nd2 = {'a':1, 'b':4, 22:'k'}",
"answer": "[(1, 'a'), (3, 'b')]"
},
{
"id": "iter_z5",
"type": "predict",
"src": "מצגת CS23-iterators-4.4",
"text": "מה יודפס?",
"level": 4,
"code": "x = [1, 2, 3]\ny = ['a', 'b', 'c']\nz = zip(x, y)\nv = zip(x, y, list(z))\nprint(list(v))\nv = zip(x, y, z)\nprint(list(v))",
"hints": [
"`list(z)` יוצרת רשימה של 3 זוגות, וזה האוסף השלישי של `v`.",
"אחרי `list(z)` האיטרטור `z` ריק, ו־`zip` עם אוסף ריק נותן רשימה ריקה."
],
"answer": "[(1, 'a', (1, 'a')), (2, 'b', (2, 'b')), (3, 'c', (3, 'c'))]\n[]"
}
]
},
{
"title": "מחלקות איטרטור: `__iter__` ו־`__next__`",
"goal": "לעקוב אחרי מחלקה שמממשת איטרטור, סופי ואינסופי.",
"explain": "`for` קורא בעצמו ל־`iter` ואחר כך ל־`next` שוב ושוב, ועוצר כשנזרקת `StopIteration`. לכן מחלקה עם `__iter__` ו־`__next__` עובדת בלולאה.",
"exercises": [
{
"id": "iter_c1",
"type": "predict",
"src": "summary of iterator n generator.py (הרצאה 10)",
"text": "מה יודפס?",
"level": 2,
"code": "class SquaresIterator:\n    def __init__(self, n):\n        self.n = n\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.i >= self.n:\n            raise StopIteration\n        val = self.i ** 2\n        self.i += 1\n        return val\n\nfor x in SquaresIterator(5):\n    print(x)",
"answer": "0\n1\n4\n9\n16"
},
{
"id": "iter_c2",
"type": "predict",
"src": "summary of iterator n generator.py (הרצאה 10) (על בסיס)",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 3,
"code": "class SquaresIterator:\n    def __init__(self, n):\n        self.n = n\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.i >= self.n:\n            raise StopIteration\n        val = self.i ** 2\n        self.i += 1\n        return val\n\nit = SquaresIterator(2)\nprint(next(it))\nprint(next(it))\nprint(next(it))",
"expect_error": true,
"answer": "0\n1\nStopIteration",
"accept": [
"0\n1\nStopIteration"
]
},
{
"id": "iter_c3",
"type": "predict",
"src": "summary of iterator n generator.py (הרצאה 10) (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "class InfiniteSquares:\n    def __init__(self):\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        val = self.i ** 2\n        self.i += 1\n        return val\n\nsq = InfiniteSquares()\nfor x in sq:\n    if x > 30:\n        break\n    print(x, end=\" \")\nprint()\nprint(next(sq))",
"hints": [
"האיטרטור לא מתאפס אחרי `break`: הוא זוכר את `self.i`.",
"הערך שגרם ל־`break` כבר נלקח מהאיטרטור."
],
"answer": "0 1 4 9 16 25\n49"
},
{
"id": "iter_c4",
"type": "choice",
"src": "summary of iterator n generator.py (הרצאה 10)",
"text": "למה ב־`SquaresIterator` המתודה `__iter__` מחזירה `self`?",
"level": 3,
"options": [
{
"text": "כי האובייקט עצמו הוא האיטרטור: יש לו `__next__`, ו־`for` צריך לקבל איטרטור מ־`iter`",
"correct": true
},
{
"text": "כי בלי זה `__init__` לא תיקרא",
"correct": false
},
{
"text": "כי `__iter__` חייבת להחזיר רשימה של כל הערכים",
"correct": false
},
{
"text": "כי כך הערכים מתאפסים בכל לולאה חדשה",
"correct": false
}
]
},
{
"id": "iter_c5",
"type": "code",
"src": "summary of iterator n generator.py (הרצאה 10)",
"text": "כתוב מחלקה `SquaresIterator` שמקבלת `n` ומשמשת איטרטור של הריבועים `0, 1, 4, ...` עד `(n-1)**2`. כשנגמרים הערכים היא זורקת `StopIteration`.",
"level": 4,
"starter": "class SquaresIterator:\n    def __init__(self, n):\n        ",
"solution": "class SquaresIterator:\n    def __init__(self, n):\n        self.n = n\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.i >= self.n:\n            raise StopIteration\n        val = self.i ** 2\n        self.i += 1\n        return val\n",
"tests": [
{
"call": "list(SquaresIterator(5))",
"expected": "[0, 1, 4, 9, 16]"
},
{
"call": "list(SquaresIterator(0))",
"expected": "[]"
},
{
"call": "for x in SquaresIterator(5):\n    print(x)",
"stdout": "0\n1\n4\n9\n16"
}
],
"hints": [
"שמור את `n` ומונה `i` שמתחיל ב־0.",
"`__iter__` מחזירה `self`.",
"`__next__`: אם `self.i >= self.n` אז `raise StopIteration`, אחרת מחזירים `self.i ** 2` ומקדמים את `i`."
]
}
]
},
{
"title": "גנרטורים עם `yield`",
"goal": "לעקוב אחרי גנרטור: איפה הוא עוצר ומאיפה הוא ממשיך.",
"explain": "כל `next` מריץ את הגנרטור מהמקום שבו עצר ועד ה־`yield` הבא. המשתנים המקומיים נשמרים בין הקריאות. כשהקוד נגמר, או כשמגיעים ל־`return`, נזרקת `StopIteration`.",
"exercises": [
{
"id": "iter_y1",
"type": "predict",
"src": "summary of iterator n generator.py (הרצאה 10)",
"text": "מה יודפס?",
"level": 1,
"code": "def squares_gen(n):\n    for i in range(n):\n        yield i * i\n\nfor x in squares_gen(4):\n    print(x)",
"answer": "0\n1\n4\n9"
},
{
"id": "iter_y2",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 2,
"code": "def count_to_four (n):\n    yield n\n    a = n + 1\n    yield a\n    a += 2\n    yield a\n\ng = count_to_four(1)\nprint(next(g))\nprint(next(g))\nprint(next(g))\nprint(next(g))",
"expect_error": true,
"hints": [
"עקוב אחרי `a`: הוא נשמר בין הקריאות.",
"אחרי שלושה `yield` הקוד נגמר."
],
"answer": "1\n2\n4\nStopIteration",
"accept": [
"1\n2\n4\nStopIteration"
]
},
{
"id": "iter_y3",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף (על בסיס)",
"text": "מה יודפס?",
"level": 2,
"code": "def count_to_four (n):\n    yield n\n    a = n + 1\n    yield a\n    a += 2\n    yield a\n\nprint(list(count_to_four(10)))",
"answer": "[10, 11, 13]"
},
{
"id": "iter_y4",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס?",
"level": 2,
"code": "def fibo(a=0,b=1):\n    while True:\n        yield a\n        a, b = b, a+b\n\nf = fibo()\nfor i in range(6):\n    print(next(f), end=\" \")",
"answer": "0 1 1 2 3 5"
},
{
"id": "iter_y5",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 3,
"code": "def f():\n    yield 1\n    return 7\n    yield 2 # this yield is never reached\n\ng = f()\nprint(next(g))\nprint(next(g))",
"expect_error": true,
"hints": [
"`return` מסיים את הגנרטור. הוא לא מניב את 7."
],
"explain": "לפי המצגת, הערך 7 מוצמד לשגיאה `StopIteration` שנזרקת כשהגנרטור נגמר, ולכן הוא מופיע בשורת השגיאה.",
"answer": "1\nStopIteration: 7",
"accept": [
"1\nStopIteration"
]
},
{
"id": "iter_y6",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס?",
"level": 3,
"code": "def gen_ints(n):\n    for i in range(n):\n        yield i\n\nx, y, z = gen_ints(3)\nprint(x, y, z)\nx, *y = gen_ints(3)\nprint(x, y)",
"hints": [
"פירוק (`unpacking`) \"לוחץ\" על `next` בשבילנו.",
"עם `*y` כל מה שנשאר נאסף לרשימה."
],
"answer": "0 1 2\n0 [1, 2]"
},
{
"id": "iter_y7",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס?",
"level": 3,
"code": "def dedupl(items):\n    seen = set()\n    for item in items:\n        if item not in seen:\n            yield item\n            seen.add(item)\n\na = [1, 5, 2, 1, 9, 1, 5, 10]\ndedy = dedupl(a)\nprint(next(dedy, 'hi'))\nprint(list(dedy))",
"hints": [
"הערך הראשון כבר נלקח ב־`next`, ו־`list` מקבלת רק את מה שנשאר."
],
"answer": "1\n[5, 2, 9, 10]"
},
{
"id": "iter_y8",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס? שים לב לסדר של ההדפסות מתוך הגנרטור.",
"level": 4,
"code": "def is_prime(num):\n    for divisor in range(2, int(num ** 0.5) + 1):\n        if num % divisor == 0:\n            return False\n    return True\n\ndef primes_up_to(n):\n    print(\"starting generator\")\n    for num in range(2, n+1):\n        print(\"checking\", num)\n        if is_prime(num):\n            yield num\n\np_iter = primes_up_to(10)\nprint(\"created\")\nprint(next(p_iter,'sof'))\nprint(next(p_iter,'sof'))\nprint(next(p_iter,'sof'))",
"hints": [
"יצירת הגנרטור לא מדפיסה כלום: הקוד רץ רק ב־`next` הראשון.",
"כל `next` ממשיך עד ה־`yield` הבא, ובדרך מדפיס את כל ה־`checking`."
],
"answer": "created\nstarting generator\nchecking 2\n2\nchecking 3\n3\nchecking 4\nchecking 5\n5"
},
{
"id": "iter_y9",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס?",
"level": 4,
"code": "def my_range(n):\n    for i in range(n):\n        yield i\n\ndef iCreate():\n    r = my_range(5)\n    print(\"iCreate\", next(r))\n    return r\n\ndef iCall():\n    r = iCreate()\n    for i in r:\n        print(\"iCall\", i)\n\niCall()",
"hints": [
"`iCreate` לוקחת את 0 לפני שהיא מחזירה את הגנרטור."
],
"answer": "iCreate 0\niCall 1\niCall 2\niCall 3\niCall 4"
}
]
},
{
"title": "`yield from` וגנרטור שקורא לגנרטור",
"goal": "להבין ש־`yield from` מניב את כל הערכים של אוסף או גנרטור אחר.",
"explain": "`yield from X` הוא קיצור ללולאה `for i in X: yield i`. הלולאה `while True: print(next(g))` בקבצי הקורס נגמרת בשגיאה `StopIteration` כשהגנרטור מתרוקן.",
"exercises": [
{
"id": "iter_f1",
"type": "predict",
"src": "yield from example.py (הרצאה 10)",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 2,
"code": "def gen2():\n    yield 1\n    yield 2\n    yield from range(5,10)\n\ngo2 = gen2()\nwhile True:\n    print(next(go2))",
"expect_error": true,
"answer": "1\n2\n5\n6\n7\n8\n9\nStopIteration",
"accept": [
"1\n2\n5\n6\n7\n8\n9\nStopIteration"
]
},
{
"id": "iter_f2",
"type": "predict",
"src": "yield from example.py (הרצאה 10) (על בסיס)",
"text": "מה יודפס?",
"level": 3,
"code": "def gen3():\n    yield 1\n    yield 2\n    yield 3\n\ndef gen4():\n    yield from gen3()\n    yield 4\n    yield 44\n\nprint(list(gen4()))",
"answer": "[1, 2, 3, 4, 44]"
},
{
"id": "iter_f3",
"type": "predict",
"src": "מצגת Generator expressions and Generators",
"text": "מה יודפס?",
"level": 3,
"code": "def my_range(n):\n    for i in range(n):\n        yield i\n\ndef someRange(n):\n    for i in my_range(n):\n        yield i\n\nprint(list(someRange(5)))",
"answer": "[0, 1, 2, 3, 4]"
},
{
"id": "iter_f4",
"type": "code",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "כתוב גנרטור `getNumFactors(n)` שמניב את כל המחלקים של `n`, מהקטן לגדול.",
"level": 3,
"starter": "def getNumFactors(n):\n    ",
"solution": "def getNumFactors(n):\n    for i in range(1,n+1):\n        if n%i == 0:\n            yield i\n",
"tests": [
{
"call": "list(getNumFactors(24))",
"expected": "[1, 2, 3, 4, 6, 8, 12, 24]"
},
{
"call": "type(getNumFactors(24)).__name__",
"expected": "'generator'"
}
],
"hints": [
"לולאה על `range(1, n+1)`.",
"במקום להוסיף לרשימה, `yield i` כש־`n % i == 0`."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לפתור את שאלות הגנרטורים מ־`likeTST` ומשאלות החזרה.",
"explain": "שאלות מבחן משלבות גנרטור אינסופי עם `next`, `list comprehension` ו־`filter`. עקוב בזהירות: גנרטור שמועבר לפונקציה ממשיך מהמקום שבו עצר בקריאה הקודמת.",
"exercises": [
{
"id": "iter_x1",
"type": "choice",
"src": "likeTST, שאלה 4",
"text": "השלם את הגנרטור `dice(it)` שמקבל אוסף `it` של מספרים בין 1 ל־6, ומחזיר איטרטור אינסופי שפולט את איברי `it` לפי הסדר ובצורה מחזורית. לדוגמה, אחרי `d = dice((1,2))` הקריאות `next(d)` נותנות 1, 2, 1, 2... מה נכון במקומות (1) ו־(2)?",
"level": 4,
"code": "def dice(it):\n    it=list(it)\n    while True:\n        for i in ..(1)..:\n            ..(2)..",
"options": [
{
"text": "(1) it   (2) yield i",
"correct": true,
"code": true
},
{
"text": "(1) it   (2) return i",
"correct": false,
"code": true
},
{
"text": "(1) range(len(it))   (2) yield i",
"correct": false,
"code": true
},
{
"text": "(1) it   (2) yield it",
"correct": false,
"code": true
}
],
"hints": [
"`return` היה מסיים את הגנרטור אחרי ערך אחד.",
"עם `range(len(it))` היו יוצאים אינדקסים ולא הערכים."
]
},
{
"id": "iter_x2",
"type": "code",
"src": "likeTST, שאלה 4",
"text": "כתוב גנרטור `dice(it)` שמקבל אוסף `it` שאיבריו מספרים בין 1 ל־6. הגנרטור מחזיר איטרטור אינסופי שפולט את איברי `it` לפי הסדר ובצורה מחזורית.\n\nדוגמה: `d = dice((1,2))`, ואז `next(d)` ארבע פעמים נותן 1, 2, 1, 2.",
"level": 4,
"starter": "def dice(it):\n    ",
"solution": "def dice(it):\n    it=list(it)\n    while True:\n        for i in it:\n            yield i\n",
"tests": [
{
"call": "d = dice((1,2))\nprint(next(d))\nprint(next(d))\nprint(next(d))\nprint(next(d))",
"stdout": "1\n2\n1\n2"
}
],
"hints": [
"אם `it` הוא איטרטור, אפשר לעבור עליו רק פעם אחת. לכן הפתרון הרשמי מתחיל ב־`it=list(it)`.",
"לולאה אינסופית `while True`, ובתוכה `for` על האיברים."
]
},
{
"id": "iter_x3",
"type": "choice",
"src": "likeTST, שאלה 5",
"text": "הפונקציה `trow(n, dice)` מקבלת `n` ואת הגנרטור `dice`, ומחזירה את סכום הנקודות ב־`n` זריקות. אם באחת הזריקות יצא 1, התוצאה היא 1. מה נכון במקומות (1), (2), (3)?",
"level": 5,
"code": "def trow(n, dice):\n    rolls = ..(1)..\n    if ..(2)..:\n        return 1\n    ..(3)..",
"options": [
{
"text": "(1) [next(dice) for _ in range(n)]   (2) 1 in rolls   (3) return sum(rolls)",
"correct": true,
"code": true
},
{
"text": "(1) list(dice)   (2) 1 in rolls   (3) return sum(rolls)",
"correct": false,
"code": true
},
{
"text": "(1) [next(dice) for _ in range(n)]   (2) rolls == 1   (3) return sum(rolls)",
"correct": false,
"code": true
},
{
"text": "(1) [dice for _ in range(n)]   (2) 1 in rolls   (3) return sum(rolls)",
"correct": false,
"code": true
}
],
"hints": [
"`dice` אינסופי: `list(dice)` לא תיגמר לעולם.",
"`rolls` היא רשימה, ושואלים אם 1 נמצא בתוכה."
]
},
{
"id": "iter_x4",
"type": "predict",
"src": "likeTST, שאלה 5",
"text": "מה יודפס? (הפתרון הרשמי של `dice` ו־`trow`, עם הדוגמה מהשאלה)",
"level": 5,
"code": "def dice(it):\n    it=list(it)\n    while True:\n        for i in it:\n            yield i\n\ndef trow(n, dice):\n    rolls = [next(dice) for _ in range(n)]\n    if 1 in rolls :\n        return 1\n    return sum(rolls)\n\nd = dice([6, 6, 6, 6, 6, 1])\nprint(trow(5, d))\nprint(trow(5, d))\nprint(trow(5, d))\nprint(trow(10, dice([2, 4, 3])))",
"hints": [
"אותו `d` עובר לשלוש הקריאות, והוא ממשיך מהמקום שבו עצר.",
"הקריאה הראשונה לוקחת 6,6,6,6,6. השנייה מתחילה ב־1."
],
"answer": "30\n1\n1\n29"
},
{
"id": "iter_x5",
"type": "code",
"src": "likeTST, שאלה 5",
"text": "כתוב פונקציה `trow(n, dice)` שמקבלת שלם חיובי `n` ואת הגנרטור `dice`, ומחזירה את סכום הנקודות ב־`n` זריקות (`n` קריאות ל־`next`). אם באחת הזריקות יצא 1, התוצאה היא 1. הגנרטור `dice` מהשאלה הקודמת כבר מוגדר.",
"level": 5,
"starter": "def trow(n, dice):\n    ",
"solution": "def trow(n, dice):\n    rolls = [next(dice) for _ in range(n)]\n    if 1 in rolls :\n        return 1\n    return sum(rolls)\n",
"tests": [
{
"pre": "def dice(it):\n    it=list(it)\n    while True:\n        for i in it:\n            yield i\n",
"call": "d = dice([6, 6, 6, 6, 6, 1])\nprint(trow(5, d))\nprint(trow(5, d))\nprint(trow(5, d))",
"stdout": "30\n1\n1"
},
{
"pre": "def dice(it):\n    it=list(it)\n    while True:\n        for i in it:\n            yield i\n",
"call": "print(trow(10, dice([2, 4, 3])))",
"stdout": "29"
}
],
"hints": [
"אסוף `n` זריקות לרשימה עם `list comprehension` ו־`next(dice)`.",
"אחר כך בדוק `1 in rolls`."
]
},
{
"id": "iter_x6",
"type": "predict",
"src": "More Examples1 (הרצאה 14)",
"text": "מה יודפס?",
"level": 4,
"code": "def gen_fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\nprint((lambda t: [next(t) for _ in range(10)])(gen_fib()))\nprint(next(filter(lambda n: n > 2024, gen_fib())))",
"hints": [
"`filter` על גנרטור אינסופי לא נתקע, כי היא איטרטור: `next` לוקח רק את הערך הראשון שעובר את התנאי."
],
"answer": "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n2584"
},
{
"id": "iter_x7",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 5,
"code": "def subSeqLengths(iterable):\n    try:\n        nxt = next(iterable)\n        while True:\n            current = 1\n            prev = nxt\n            nxt = next(iterable)\n            while(prev < nxt):\n                current += 1\n                prev = nxt\n                nxt = next(iterable)\n            yield current\n    except StopIteration:\n        yield current\n\nfor c in subSeqLengths(iter([1,2,4,2,3,4,5,6,-1,0,9,2])):\n    print(c)",
"hints": [
"הגנרטור מניב את האורך של כל רצף עולה: 1,2,4 ואז 2,3,4,5,6 וכך הלאה.",
"כשהקלט נגמר, `next` זורק `StopIteration`, ה־`except` תופס אותה ומניב את האורך של הרצף האחרון."
],
"answer": "3\n5\n3\n1"
},
{
"id": "iter_x8",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14) (על בסיס)",
"text": "מה יודפס?",
"level": 5,
"code": "def subSeqLengths(iterable):\n    try:\n        nxt = next(iterable)\n        while True:\n            current = 1\n            prev = nxt\n            nxt = next(iterable)\n            while(prev < nxt):\n                current += 1\n                prev = nxt\n                nxt = next(iterable)\n            yield current\n    except StopIteration:\n        yield current\n\nprint(list(subSeqLengths(iter([5, 4, 3, 7, 8]))))",
"answer": "[1, 1, 3]"
}
]
}
]
},
{
"id": "func",
"title": "פונקציות כאובייקטים, `lambda`, `map`/`filter`, מיון עם `key` וקבצים",
"lecture": "הרצאה 11 · More Examples1",
"goal": "להעביר פונקציה כפרמטר, לכתוב `lambda`, לחשב מה מחזירים `map`, `filter` ו־`sorted` עם `key`, ולהבין קוד שקורא וכותב קבצים.",
"intro": {
"defs": [
{
"term": "פונקציות כאובייקטים",
"def": "בפייתון כל דבר הוא אובייקט, גם פונקציות. פונקציה היא אובייקט מסוג `function`, ולכן אפשר להציב אותה במשתנה ולהעביר אותה כפרמטר.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`lambda`",
"def": "פונקציה אנונימית, בלי שם. התחביר: `lambda <vars> : <expression>`. היא חייבת להיכתב בשורה אחת, ומתאימה לפונקציה קצרה וחד פעמית.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`key` במיון",
"def": "ל־`sort` ול־`sorted` יש פרמטר `key` שמקבל פונקציה. הפונקציה מופעלת על כל איבר, והמיון נעשה לפי התוצאות. מפתח שהוא `tuple` נותן מיון ראשי ומשני.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "מיון יציב",
"def": "בפייתון מובטח מיון יציב: איברים שההשוואה ביניהם יוצאת שווה שומרים על הסדר היחסי שלהם.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`map`",
"def": "מקבלת פונקציה ו־`iterable` ומחזירה איטרטור שבו כל פריט הוא תוצאת הפונקציה על איבר. עם כמה `iterables` הפונקציה מקבלת כמה פרמטרים, והמעבר נעצר ב־`iterable` הקצר ביותר.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`filter`",
"def": "מקבלת פונקציה בוליאנית ו־`iterable`, ומחזירה איטרטור של הפריטים שהפונקציה החזירה עליהם `True`. אם הפונקציה היא `None`, נשארים רק הפריטים שהערך הבוליאני שלהם `True`.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"term": "`reduce`",
"def": "`reduce(func, seq)` מפעילה את `func` שוב ושוב על איברי הסדרה לפי הסדר, ומחזירה ערך אחד. למשל על `(1, 2, 7, 6)` עם חיבור היא מחשבת `(((1 + 2) + 7) + 6)`.",
"src": "מצגת Anonymous functions, and functional programming"
},
{
"term": "`open`",
"def": "`open(name[, mode])` רק פותחת צינור בין התוכנית לקובץ, לא קוראת אותו. `mode` הוא `'r'` לקריאה (ברירת המחדל), `'w'` לכתיבה (דורס תוכן קיים, ויוצר קובץ אם אין) ו־`'a'` להוספה בסוף.",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף"
},
{
"term": "קריאה מקובץ",
"def": "`read(n)` קוראת `n` תווים, ו־`read()` בלי פרמטר את כל השאר. יש סמן שזוכר איפה עצרנו, ובסוף הקובץ מתקבלת מחרוזת ריקה. `readlines` מחזירה רשימת שורות, ובסוף כל שורה נשאר `'\\n'`.",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף"
},
{
"term": "כתיבה לקובץ",
"def": "`write` כותבת מחרוזת ומחזירה כמה תווים נכתבו. `writelines` כותבת רשימת מחרוזות ברצף, בלי להוסיף ירידות שורה. בסוף סוגרים עם `close`.",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף"
}
],
"pitfalls": [
{
"text": "לא קוראים למשתנה בשם של פונקציה מובנית: אחרי `max = 99` הקריאה `max([1,2,3])` נותנת `TypeError: 'int' object is not callable`. `del max` מחזיר את המצב.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"text": "`map` ו־`filter` מחזירות איטרטור. כדי לראות את כל הערכים צריך `list(...)`, ואחרי מעבר אחד הן ריקות.",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף"
},
{
"text": "פתיחה לקריאה של קובץ שלא קיים נותנת שגיאה, ופתיחה עם `'w'` מוחקת את התוכן הקיים.",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף"
},
{
"text": "בנתיב של `Windows` התו `\\` בתוך מחרוזת רגילה יכול להתפרש כ־`escape sequence`. מכפילים אותו או כותבים `r\"...\"`.",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף"
}
]
},
"steps": [
{
"title": "פונקציה כפרמטר",
"goal": "לעקוב אחרי פונקציה שמקבלת פונקציה אחרת ומפעילה אותה.",
"explain": "כשכותבים `f` בלי סוגריים זו הפונקציה עצמה. כשכותבים `f(x)` מפעילים אותה. פונקציה שמקבלת `f` כפרמטר יכולה להפעיל אותה על כל איבר.",
"exercises": [
{
"id": "func_o1",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס? אם יש שגיאה, כתוב גם את שורת השגיאה האחרונה.",
"level": 1,
"code": "max = 99\nprint(max([1,2,3]))",
"expect_error": true,
"answer": "TypeError: 'int' object is not callable",
"accept": [
"TypeError"
]
},
{
"id": "func_o2",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "max = 99\ndel max\nprint(max([1,2,3]))",
"answer": "3"
},
{
"id": "func_o3",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס?",
"level": 2,
"code": "def mySqrt(n):\n    return (abs(n))**0.5\n\ndef calcList(L, f):\n    result = []\n    for item in L:\n        result.append(f(item))\n    return result\n\nprint(calcList([100,-25,-16],mySqrt))\nprint(calcList([100,-25,-16],abs))\nprint(calcList([\"cat\",\"no\",\"fine\"], len))",
"answer": "[10.0, 5.0, 4.0]\n[100, 25, 16]\n[3, 2, 4]"
},
{
"id": "func_o4",
"type": "predict",
"src": "higher_order_functions_passinf functions as arguments.py",
"text": "מה יודפס?",
"level": 2,
"code": "def square(x):\n    return x ** 2\n\ndef double(x):\n    return x * 2\n\ndef apply(L, func):\n    result = []\n    for x in L:\n        result.append(func(x))\n    return result\n\nL = [1, 2, 3, 4]\nprint(apply(L, square))\nprint(apply(L, double))",
"answer": "[1, 4, 9, 16]\n[2, 4, 6, 8]"
},
{
"id": "func_o5",
"type": "predict",
"src": "higher_order_functions_passinf functions as arguments.py",
"text": "מה יודפס?",
"level": 3,
"code": "def calculate(L, func):\n    sm = 0\n    for subL in L:\n        sm += func(subL)\n    return sm\n\nL = [[4, 5, 2], [10, 20, 30, 40, 50], [9]]\nprint(calculate(L, len))\nprint(calculate(L, sum))\nprint(calculate(L, max))\nprint(calculate(L, min))",
"hints": [
"`calculate(L, max)` מחברת את המקסימום של כל תת רשימה."
],
"answer": "9\n170\n64\n21"
},
{
"id": "func_o6",
"type": "predict",
"src": "More Examples1 (הרצאה 14)",
"text": "מה יודפס?",
"level": 3,
"code": "def f2(a, b, c, d):\n    a(b)\n    a(c + d)\n\nf2(print, 'hi', 'apple',' banana')",
"hints": [
"`print` עוברת לפרמטר `a`.",
"`c + d` הוא שרשור של מחרוזות."
],
"answer": "hi\napple banana"
}
]
},
{
"title": "פונקציות `lambda`",
"goal": "לחשב ערך של `lambda`, כולל `lambda` שמוחזרת מפונקציה.",
"explain": "`lambda x : x ** 2 + 5` שקולה לפונקציה עם `return x**2+5`, רק בלי שם. אפשר להפעיל אותה מיד עם סוגריים, או לשמור אותה במשתנה.",
"exercises": [
{
"id": "func_l1",
"type": "value",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה הערך?",
"level": 1,
"code": "f = lambda x : x ** 2 + 5\nf(3)",
"setup": "f = lambda x : x ** 2 + 5",
"answer": "14"
},
{
"id": "func_l2",
"type": "value",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה הערך?",
"level": 2,
"code": "(lambda x : x / (lambda y, z : y * z)(2, 3))(1)",
"hints": [
"קודם הפנימית: `2 * 3`."
],
"answer": "0.16666666666666666"
},
{
"id": "func_l3",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס?",
"level": 2,
"code": "a, b, c = 5, 13, 11.5\nif (lambda x, y: x/y > a )(b, c) :\n    print(\"ok\")\nelse: print(\"no\")",
"answer": "no"
},
{
"id": "func_l4",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס?",
"level": 3,
"code": "def f12(x, y):\n    return lambda a, b: a * x + b / y\n\nz = f12(2, 3)\nprint(z(10, 20))\nprint(z(-5, -15))",
"hints": [
"`z` היא פונקציה שזוכרת `x = 2` ו־`y = 3`."
],
"answer": "26.666666666666668\n-15.0"
},
{
"id": "func_l5",
"type": "value",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה הערך?",
"level": 2,
"code": "lamby = lambda x, y: x ** y - y / 2\nlamby(2, 3)",
"setup": "lamby = lambda x, y: x ** y - y / 2",
"answer": "6.5"
}
]
},
{
"title": "`map`, `filter` ו־`reduce`",
"goal": "לחשב את התוצאה של `map`, `filter` ו־`reduce` עם `lambda`.",
"explain": "`map` מפעילה פונקציה על כל איבר, `filter` משאירה רק את מי שהפונקציה החזירה עליו ערך אמת, ו־`reduce` מצמצמת את כל הסדרה לערך אחד.",
"exercises": [
{
"id": "func_m1",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס?",
"level": 1,
"code": "numbers = [1, 2, 3, 4]\nsquared = list(map(lambda x: x ** 2, numbers))\nprint(squared)\nprint(list(filter(lambda x: x > 10 and x % 2 == 0, [2, 15, 8, 22, 4, 30, 7])))",
"answer": "[1, 4, 9, 16]\n[22, 30]"
},
{
"id": "func_m2",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה יודפס?",
"level": 2,
"code": "def add(a, b):\n    return a + b\n\nprint(list(map(add, [1, 2, 3, 4], [10, 20])))",
"hints": [
"עם שני `iterables`, `map` נעצרת בקצר."
],
"answer": "[11, 22]"
},
{
"id": "func_m3",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס?",
"level": 2,
"code": "fibos = [0, 1, 1, 2, 3, 5, 8, 13, 21]\nodd_fibos = list(filter(lambda x : x % 2 == 1, fibos))\nprint(odd_fibos)\neven_fibos = list(filter(lambda x : x % 2 == 0, fibos))\nprint(even_fibos)",
"answer": "[1, 1, 3, 5, 13, 21]\n[0, 2, 8]"
},
{
"id": "func_m4",
"type": "match",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה הערך של כל ביטוי?",
"level": 3,
"setup": "from functools import reduce\nns = (1, 3, 2, 4)\nms = [11, 22, 33]",
"items": [
{
"prompt": "list(map(lambda x : x * 1.5 // 2, ns))",
"answer": "[0.0, 2.0, 1.0, 3.0]"
},
{
"prompt": "list(map(lambda x, y : (x, y/2), ms, ns))",
"answer": "[(11, 0.5), (22, 1.5), (33, 1.0)]"
},
{
"prompt": "list(map(lambda x : [x.upper(), len(x)], ('iosi', 'mario')))",
"answer": "[['IOSI', 4], ['MARIO', 5]]"
},
{
"prompt": "list(map(lambda x : 2 * x, {2:11, 3:33}))",
"answer": "[4, 6]"
}
],
"hints": [
"`map` על מילון עוברת על המפתחות."
]
},
{
"id": "func_m5",
"type": "match",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה הערך של כל ביטוי? (`from functools import reduce`)",
"level": 3,
"setup": "from functools import reduce",
"items": [
{
"prompt": "reduce(lambda x, y : x + y, (1, 2, 7, 6))",
"answer": "16"
},
{
"prompt": "reduce(lambda x, y : x // y, (48, 2, 3, 2))",
"answer": "4"
},
{
"prompt": "reduce(lambda x, y : x, range(4))",
"answer": "0"
},
{
"prompt": "reduce(lambda a, b : a if (a > b) else b, [4, 1, 25, 12, 13, 5])",
"answer": "25"
}
]
},
{
"id": "func_m6",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס? (פונקציה שלא מחזירה כלום)",
"level": 3,
"code": "def xx(x):\n    x**2 # returns None\n\nns = (1, 3, 2, 4)\nres0 = map(xx, ns)\nprint(list(res0))\nprint(list(res0))",
"hints": [
"בלי `return` הפונקציה מחזירה `None`.",
"`map` היא איטרטור, והוא כבר התרוקן."
],
"answer": "[None, None, None, None]\n[]"
},
{
"id": "func_m7",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס?",
"level": 4,
"code": "threes_minus_1 = filter((lambda x : x if ((x - 1) % 3 == 0) else None), range(2, 20))\nprint(list(threes_minus_1))\nfrom functools import reduce\nwords = ('iosi', 'samy-ha-banay', 'mario', 'Esterhazy')\nprint(reduce(lambda a, x : a + len(x), words, 0))",
"hints": [
"`filter` בודקת את הערך הבוליאני של מה שה־`lambda` מחזירה: מספר שונה מ־0 הוא אמת, `None` הוא שקר.",
"ב־`reduce` עם 0 בסוף, `a` מתחיל מ־0 ו־`x` הוא כל מילה."
],
"answer": "[4, 7, 10, 13, 16, 19]\n31"
}
]
},
{
"title": "מיון עם `key`",
"goal": "לחשב את הסדר ש־`sorted` ו־`sort` נותנות עם `key`, כולל מיון ראשי ומשני.",
"explain": "עם `key` ממיינים לפי התוצאה של הפונקציה על כל איבר, אבל ברשימה נשארים האיברים המקוריים. כשיש תיקו, הסדר המקורי נשמר (מיון יציב).",
"exercises": [
{
"id": "func_s1",
"type": "match",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה הערך של כל ביטוי?",
"level": 2,
"setup": "L = ['This','is','a','test','from','Andrew']",
"items": [
{
"prompt": "sorted(L)",
"answer": "['Andrew', 'This', 'a', 'from', 'is', 'test']"
},
{
"prompt": "sorted(L, key = str.lower)",
"answer": "['a', 'Andrew', 'from', 'is', 'test', 'This']"
},
{
"prompt": "sorted(L, key = len)",
"answer": "['a', 'is', 'This', 'test', 'from', 'Andrew']"
}
],
"hints": [
"במיון רגיל אותיות גדולות באות לפני קטנות.",
"ב־`key = len` יש תיקו בין מילים באותו אורך, והן נשארות בסדר המקורי."
]
},
{
"id": "func_s2",
"type": "predict",
"src": "sort key.py (הרצאה 11)",
"text": "מה יודפס?",
"level": 2,
"code": "words = [\"apple\", \"banana\", \"cherry\", \"kiwi\"]\nwords.sort(key=len)\nprint(words)\nnames = [\"Ziv\", \"adam\", \"Ben\", \"david\"]\nsorted_names = sorted(names,key=str.lower)\nprint(sorted_names)",
"answer": "['kiwi', 'apple', 'banana', 'cherry']\n['adam', 'Ben', 'david', 'Ziv']"
},
{
"id": "func_s3",
"type": "value",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה הערך?",
"level": 3,
"code": "nums = [98, 106, 56, 34, 74, 50, 678]\nsorted(nums, key = lambda num: num%10)",
"setup": "nums = [98, 106, 56, 34, 74, 50, 678]",
"hints": [
"ממיינים לפי ספרת האחדות. 34 ו־74 שתיהן 4, והסדר ביניהן נשמר."
],
"answer": "[50, 34, 74, 106, 56, 98, 678]"
},
{
"id": "func_s4",
"type": "match",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה הערך של כל ביטוי?",
"level": 3,
"setup": "student_tuples = [('john','A',15),('jane','B',12),('dave','B',10)]\nfrom operator import itemgetter",
"items": [
{
"prompt": "sorted(student_tuples, key=itemgetter(2))",
"answer": "[('dave', 'B', 10), ('jane', 'B', 12), ('john', 'A', 15)]"
},
{
"prompt": "sorted(student_tuples, key=itemgetter(1,2))",
"answer": "[('john', 'A', 15), ('dave', 'B', 10), ('jane', 'B', 12)]"
}
]
},
{
"id": "func_s5",
"type": "predict",
"src": "More Examples1 (הרצאה 14)",
"text": "מה יודפס?",
"level": 3,
"code": "records = [('iosi', 27), ('ety', 29), ('moshiko', 25), ('Luisiana', 24)]\nprint(sorted(records, key = lambda x: len(x[0])))\nprint(max(records, key = lambda x: x[1]))",
"answer": "[('ety', 29), ('iosi', 27), ('moshiko', 25), ('Luisiana', 24)]\n('ety', 29)"
},
{
"id": "func_s6",
"type": "value",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף",
"text": "מה הערך?",
"level": 4,
"code": "names = [\"Alice\", \"Bob\", \"Andrew\", \"Charlie\", \"Angela\"]\nsorted(names,key=lambda name:(len(name),name[-1]))",
"setup": "names = [\"Alice\", \"Bob\", \"Andrew\", \"Charlie\", \"Angela\"]",
"hints": [
"קודם לפי אורך. בתיקו באורך, לפי האות האחרונה."
],
"answer": "['Bob', 'Alice', 'Angela', 'Andrew', 'Charlie']"
},
{
"id": "func_s7",
"type": "predict",
"src": "sort key.py (הרצאה 11)",
"text": "מה יודפס?",
"level": 4,
"code": "students = [\n    {\"name\": \"Ziv\", \"grade\": 90},\n    {\"name\": \"Adam\", \"grade\": 85},\n    {\"name\": \"Ben\", \"grade\": 90},\n    {\"name\": \"Dana\", \"grade\": 85}\n]\nstudents.sort(key=lambda s: (s[\"grade\"], s[\"name\"]),reverse=True)\nprint([s[\"name\"] for s in students])",
"hints": [
"`reverse=True` הופך את כל ה־`tuple`: גם הציון וגם השם בסדר יורד."
],
"answer": "['Ziv', 'Ben', 'Dana', 'Adam']"
}
]
},
{
"title": "קריאה וכתיבה לקבצים",
"goal": "להבין מה עושה כל פקודת קובץ: `open`, `read`, `readlines`, `write`, `close`.",
"explain": "יש לקובץ סמן: כל קריאה מתחילה איפה שהקודמת נגמרה. במצב `'w'` התוכן הקודם נמחק, ובמצב `'a'` כותבים בסוף. השאלות כאן הן על הבנת הקוד, בלי להריץ קבצים אמיתיים.",
"exercises": [
{
"id": "func_f1",
"type": "match",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף",
"text": "נניח שבקובץ `test.txt` כתוב בדיוק `hello world.` הקוד:\n```\nf = open(r\"C:\\Users\\asafr\\dir1\\test.txt\",\"r\")\nf.read(5)\nf.read(5)\nf.read()\nf.read()\n```\nמה מחזירה כל קריאה, לפי הסדר?",
"level": 2,
"setup": "import io\nf = io.StringIO(\"hello world.\")\nr1 = f.read(5)\nr2 = f.read(5)\nr3 = f.read()\nr4 = f.read()",
"items": [
{
"prompt": "הקריאה הראשונה: f.read(5)",
"answer": "'hello'"
},
{
"prompt": "הקריאה השנייה: f.read(5)",
"answer": "' worl'"
},
{
"prompt": "הקריאה השלישית: f.read()",
"answer": "'d.'"
},
{
"prompt": "הקריאה הרביעית: f.read()",
"answer": "''"
}
],
"hints": [
"הסמן ממשיך מהמקום שבו הקריאה הקודמת נגמרה.",
"בסוף הקובץ `read` מחזירה מחרוזת ריקה."
]
},
{
"id": "func_f2",
"type": "choice",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף",
"text": "מה ההבדל בין פתיחה עם `'w'` לפתיחה עם `'a'`?",
"level": 1,
"options": [
{
"text": "עם `'w'` התוכן הקיים נמחק, ועם `'a'` הכתיבה מתווספת בסוף התוכן הקיים",
"correct": true
},
{
"text": "עם `'a'` התוכן הקיים נמחק, ועם `'w'` הכתיבה מתווספת בסוף",
"correct": false
},
{
"text": "אין הבדל, שניהם כותבים בסוף",
"correct": false
},
{
"text": "עם `'w'` אי אפשר ליצור קובץ חדש",
"correct": false
}
]
},
{
"id": "func_f3",
"type": "value",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף (על בסיס f11w.py)",
"text": "הפקודה `f.write(\"hello Tali\\n\")` מחזירה מספר. מה הוא?",
"level": 2,
"code": "f=open(\"text_new.txt\",\"a\")\nf.write(\"hello Tali\\n\")",
"setup": "import io\nf = io.StringIO()",
"hints": [
"`write` מחזירה כמה תווים נכתבו, ו־`\\n` הוא תו אחד."
],
"answer": "11"
},
{
"id": "func_f4",
"type": "choice",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף",
"text": "בקובץ יש שתי שורות: `a` ואחריה `b`, וכל שורה מסתיימת בירידת שורה. מה מחזירה `f.readlines()`?",
"level": 2,
"options": [
{
"text": "['a\\n', 'b\\n']",
"correct": true,
"code": true
},
{
"text": "['a', 'b']",
"correct": false,
"code": true
},
{
"text": "'a\\nb\\n'",
"correct": false,
"code": true
},
{
"text": "['a b']",
"correct": false,
"code": true
}
],
"hints": [
"`readlines` משאירה את `\\n` בסוף כל שורה."
]
},
{
"id": "func_f5",
"type": "choice",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף",
"text": "אחרי `f.writelines(['abc', 'def'])` וסגירת הקובץ, מה יהיה כתוב בקובץ החדש?",
"level": 3,
"options": [
{
"text": "שורה אחת: `abcdef`",
"correct": true
},
{
"text": "שתי שורות: `abc` ואחריה `def`",
"correct": false
},
{
"text": "הטקסט `['abc', 'def']`",
"correct": false
},
{
"text": "שום דבר, כי `writelines` דורשת `\\n` בסוף כל מחרוזת",
"correct": false
}
],
"explain": "`writelines` לא מוסיפה ירידות שורה, למרות השם. שורה נפרדת מתקבלת רק אם בסוף המחרוזת יש `\\n`."
},
{
"id": "func_f6",
"type": "choice",
"src": "f11read_lines_t.py (הרצאה 11)",
"text": "מה עושה הקוד הבא?",
"level": 3,
"code": "f=open(\"twinkle.txt\",\"r\")\nfor line1 in f:\n    L = line1.split()\n    if len(L)>0:\n        if L[0][0] == 'T':\n            print( L[:3] )\n            print(line1[:10] )\nf.close()",
"options": [
{
"text": "לכל שורה לא ריקה שהמילה הראשונה בה מתחילה ב־`T`: מדפיס רשימה של 3 המילים הראשונות, ואת 10 התווים הראשונים של השורה",
"correct": true
},
{
"text": "מדפיס את 3 השורות הראשונות של הקובץ",
"correct": false
},
{
"text": "לכל שורה שיש בה האות `T` מדפיס את כל השורה",
"correct": false
},
{
"text": "קורס, כי אי אפשר לעבור על קובץ בלולאת `for`",
"correct": false
}
],
"hints": [
"`for line1 in f` עובר על הקובץ שורה אחרי שורה.",
"`L[0][0]` הוא התו הראשון של המילה הראשונה."
]
},
{
"id": "func_f7",
"type": "choice",
"src": "סיכום שיעור 11 - קריאה וכתיבה לקבצים - אסף",
"text": "למה כדאי לכתוב `r\"C:\\Users\\asafr\\dir1\\test.txt\"` עם `r` לפני המחרוזת?",
"level": 3,
"options": [
{
"text": "כדי שהתו `\\` לא יתפרש כ־`escape sequence`",
"correct": true
},
{
"text": "כדי לפתוח את הקובץ לקריאה",
"correct": false
},
{
"text": "כדי שהקובץ ייסגר אוטומטית",
"correct": false
},
{
"text": "כדי לקרוא את הקובץ כרשימה של שורות",
"correct": false
}
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לכתוב פונקציות שמקבלות פונקציה כפרמטר.",
"explain": "בשאלות האלה הפונקציה שמתקבלת יכולה להיות מובנית (`len`, `sum`, `min`) או `lambda`. מפעילים אותה על כל איבר ומצרפים את התוצאות.",
"exercises": [
{
"id": "func_x1",
"type": "code",
"src": "higher_order_functions_passinf functions as arguments.py",
"text": "כתוב פונקציה `calculate(L, func)` שמקבלת רשימה של רשימות `L` ופונקציה `func`, מפעילה את `func` על כל תת רשימה, ומחזירה את סכום התוצאות.",
"level": 4,
"starter": "def calculate(L, func):\n    ",
"solution": "def calculate(L, func):\n    sm = 0\n    for subL in L:\n        sm += func(subL)\n    return sm\n",
"tests": [
{
"pre": "L = [[4, 5, 2], [10, 20, 30, 40, 50], [9]]",
"call": "calculate(L, len)",
"expected": "9"
},
{
"pre": "L = [[4, 5, 2], [10, 20, 30, 40, 50], [9]]",
"call": "calculate(L, sum)",
"expected": "170"
},
{
"pre": "L = [[4, 5, 2], [10, 20, 30, 40, 50], [9]]",
"call": "calculate(L, max)",
"expected": "64"
},
{
"pre": "L = [[4, 5, 2], [10, 20, 30, 40, 50], [9]]",
"call": "calculate(L, min)",
"expected": "21"
}
],
"hints": [
"משתנה סכום שמתחיל ב־0.",
"בלולאה: `sm += func(subL)`."
]
},
{
"id": "func_x2",
"type": "code",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף, תרגיל",
"text": "כתוב פונקציה `findMax(L, f)` שמקבלת רשימה של רשימות מספרים `L` ופונקציה `f` (למשל `min`). הפונקציה מפעילה את `f` על כל תת רשימה ומחזירה את הערך הגדול ביותר מבין התוצאות.\n\nדוגמה: עבור `L=[[150, 200, 123],[650, 100, 130],[120, 140, 90, 300],[10, 500, 275]]` הקריאה `findMax(L, min)` מחזירה `123`.",
"level": 4,
"starter": "def findMax(L, f):\n    ",
"solution": "def findMax(L, f):\n    vals = []\n    for sub in L:\n        vals.append(f(sub))\n    return max(vals)\n",
"tests": [
{
"pre": "L=[[150, 200, 123],[650, 100, 130],[120, 140, 90, 300],[10, 500, 275]]",
"call": "findMax(L, min)",
"expected": "123"
}
],
"hints": [
"אסוף את `f(sub)` לכל תת רשימה.",
"החזר את המקסימום של מה שאספת."
]
},
{
"id": "func_x3",
"type": "predict",
"src": "פונקציות כאובייקטים ואיטרטורים - סיכום אסף (על בסיס)",
"text": "מה יודפס?",
"level": 4,
"code": "def calculate_average(*grades):\n    if not grades:\n        return 0\n    total = sum(grades)\n    return total / len(grades)\n\nprint(calculate_average(90, 80, 100))\nprint(calculate_average())\nL = [1,2,3,4]\nx, y, *z = L\nprint(z)",
"hints": [
"בתוך הפונקציה `grades` הוא `tuple`.",
"ב־`x, y, *z` כל מה שנשאר נאסף לרשימה."
],
"answer": "90.0\n0\n[3, 4]"
},
{
"id": "func_x4",
"type": "predict",
"src": "מצגת Anonymous functions, and functional programming",
"text": "מה יודפס?",
"level": 5,
"code": "fifths_plus_2 = filter((lambda x : x if ((x + 2) % 5 == 0) else None), range(1, 20))\nprint(list(fifths_plus_2))",
"hints": [
"ה־`lambda` מחזירה את `x` עצמו או `None`, ו־`filter` בודקת את הערך הבוליאני.",
"אילו `x` בין 1 ל־19 מקיימים `(x + 2) % 5 == 0`?"
],
"answer": "[3, 8, 13, 18]"
}
]
}
]
},
{
"id": "numpy",
"title": "`numpy`: מערכים, חיתוך, סינון וחישובים",
"lecture": "שיעור numpy",
"goal": "ליצור מערך `ndarray`, לדעת את `shape` ו־`ndim` שלו, לחתוך ולסנן אותו, ולחשב פעולות על כל האיברים בבת אחת (כולל `axis`).",
"intro": {
"defs": [
{
"term": "`ndarray`",
"def": "המבנה הבסיסי של `numpy`. יוצרים אותו מרשימה עם `np.array(lst)`. רשימה רגילה נותנת מערך חד ממדי (וקטור), ורשימה של רשימות נותנת מערך דו ממדי (מטריצה).",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"term": "תכונות של מערך",
"def": "`ndim` מספר הממדים, `shape` הגודל בכל ממד (שורות, עמודות) והוא `tuple`, `size` מספר האיברים, ו־`dtype` טיפוס האיברים.",
"src": "numpyLesson.py (שיעור numpy); lesson10_numpy_examples25.py (שיעור numpy)"
},
{
"term": "יצירת מערכים",
"def": "`np.arange` כמו `range` אבל מותר גם צעד עשרוני. `np.linspace(a, b, k)` נותן `k` ערכים במרחקים שווים מ־`a` עד `b` כולל. `np.zeros`, `np.ones` ו־`np.eye` יוצרים מערך של אפסים, אחדים, ומטריצת יחידה.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"term": "חיתוך בסגנון `numpy`",
"def": "במקום `arr2[2][0]` כותבים `arr2[2, 0]`. אפשר לחתוך בכל ממד בנפרד: `arr2[1:3, 2:]`. רשימת אינדקסים בוחרת שורות לא רצופות: `arr2[[0, 2, 3]]`.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"term": "פעולות על כל האיברים",
"def": "פעולה בין מערך למספר (`arr + 1`, `arr * 2`) או בין שני מערכים באותו גודל מתבצעת על כל איבר בנפרד, בלי לולאה. `A * B` הוא כפל איבר איבר, ו־`A @ B` הוא כפל מטריצות.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"term": "סינון לפי תנאי",
"def": "`arr2 > 0` נותן מערך של `True`/`False` באותה צורה. `arr2[arr2 > 0]` מחזיר רק את האיברים שעומדים בתנאי. משלבים תנאים עם `&` (וגם), `|` (או), `~` (לא). `np.where(cond, a, b)` בוחר לכל מקום ערך לפי התנאי.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"term": "`axis`",
"def": "`arr.sum(axis = 0)` מסכם לאורך הממד ה־0, כלומר סכום של כל עמודה. `arr.sum(axis = 1)` נותן סכום של כל שורה. אותו דבר ב־`mean`, `max`, `min` ועוד.",
"src": "numpyLesson.py (שיעור numpy)"
}
],
"pitfalls": [
{
"text": "חיתוך של מערך הוא `view` ולא העתקה: שינוי של `arr2 = arr1[2:5]` משנה גם את `arr1`. כדי לקבל העתקה כותבים `.copy()`.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"text": "גם `transpose` מחזיר `view` של המקור.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"text": "`arr.sort()` ממיין במקום, ו־`np.sort(arr)` מחזיר מערך חדש ממוין ולא משנה את המקור.",
"src": "numpyLesson.py (שיעור numpy)"
},
{
"text": "`max(temp2020)` של פייתון על רשימה של רשימות מחזיר שורה שלמה, ולא את הטמפרטורה הגבוהה ביותר. בשביל זה צריך `numpy`.",
"src": "lesson10_numpy_examples25.py (שיעור numpy)"
}
]
},
"steps": [
{
"title": "יצירת מערך ותכונות",
"goal": "לדעת מה ה־`shape`, `ndim`, `size` של מערך.",
"explain": "ב־`shape` המספר הראשון הוא מספר השורות והשני מספר העמודות. במערך חד ממדי ה־`shape` הוא `tuple` עם מספר אחד.",
"exercises": [
{
"id": "numpy_a1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 1,
"code": "import numpy as np\nlst = [5, 8, -3, 0]\narr1 = np.array(lst)\nprint(arr1)\nprint(type(arr1))",
"answer": "[ 5  8 -3  0]\n<class 'numpy.ndarray'>"
},
{
"id": "numpy_a2",
"type": "match",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה הערך של כל ביטוי?",
"level": 1,
"setup": "import numpy as np\narr1 = np.array([5, 8, -3, 0])\narr2 = np.array([[0, 2.6], [3, 4], [-5, 9]])",
"items": [
{
"prompt": "arr1.ndim",
"answer": "1"
},
{
"prompt": "arr2.ndim",
"answer": "2"
},
{
"prompt": "arr1.shape",
"answer": "(4,)"
},
{
"prompt": "arr2.shape",
"answer": "(3, 2)"
},
{
"prompt": "arr2.size",
"answer": "6"
}
]
},
{
"id": "numpy_a3",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס? (שים לב: יש מספר אחד עשרוני)",
"level": 2,
"code": "import numpy as np\nlst = [[0, 2.6], [3, 4], [-5, 9]]\narr2 = np.array(lst)\nprint(arr2)\nprint(arr2.dtype)",
"hints": [
"אם איבר אחד הוא `float`, כל המערך הופך ל־`float`."
],
"answer": "[[ 0.   2.6]\n [ 3.   4. ]\n [-5.   9. ]]\nfloat64"
},
{
"id": "numpy_a4",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\nb=np.array([[2,3,4],[10,34,0],[-1,5,2],[3,7,9]])\nprint(\"Dimensions = \", b.ndim)\nprint(\"Shape = \", b.shape)\nprint(type(b.shape))\nprint(\"Size = \", b.size)",
"answer": "Dimensions =  2\nShape =  (4, 3)\n<class 'tuple'>\nSize =  12"
}
]
},
{
"title": "`arange`, `linspace`, `zeros`, `ones`, `eye`, `reshape`",
"goal": "לכתוב מה יוצר כל אחד מהם.",
"explain": "`np.arange(start, stop, step)` לא כולל את `stop`, בדיוק כמו `range`. ב־`np.linspace(start, stop, k)` הקצה כלול, ו־`k` הוא מספר הערכים. `reshape` מסדר את אותם ערכים מחדש בצורה אחרת.",
"exercises": [
{
"id": "numpy_c1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 1,
"code": "import numpy as np\nprint(np.arange(5))\nprint(np.arange(-3, 3))\nprint(np.arange(2, 10, 3))",
"answer": "[0 1 2 3 4]\n[-3 -2 -1  0  1  2]\n[2 5 8]"
},
{
"id": "numpy_c2",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\nprint(np.arange(-2.5, 2.5, 0.5))\nprint(np.linspace(0, 2, 5))",
"hints": [
"ב־`linspace` עם 5 ערכים מ־0 עד 2 יש 4 קפיצות שוות."
],
"answer": "[-2.5 -2.  -1.5 -1.  -0.5  0.   0.5  1.   1.5  2. ]\n[0.  0.5 1.  1.5 2. ]"
},
{
"id": "numpy_c3",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\nprint(np.zeros(5))\nprint(np.ones((3, 1)))\nprint(np.eye(3))",
"hints": [
"הביטויים `np.zeros` ו־`np.ones` נותנים `float`.",
"`np.ones((3, 1))` הוא 3 שורות ועמודה אחת."
],
"answer": "[0. 0. 0. 0. 0.]\n[[1.]\n [1.]\n [1.]]\n[[1. 0. 0.]\n [0. 1. 0.]\n [0. 0. 1.]]"
},
{
"id": "numpy_c4",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\nh= np.arange( 20 )\nhh=h.reshape(4,5)\nprint(hh)\nprint(np.arange( 10, 30, 5 ))",
"answer": "[[ 0  1  2  3  4]\n [ 5  6  7  8  9]\n [10 11 12 13 14]\n [15 16 17 18 19]]\n[10 15 20 25]"
},
{
"id": "numpy_c5",
"type": "value",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה הערך? (כמה איברים יש במערך)",
"level": 3,
"code": "import numpy as np\nd=np.arange( 0, 2, 0.3 )\nd.size",
"setup": "import numpy as np\nd=np.arange( 0, 2, 0.3 )",
"hints": [
"0, 0.3, 0.6, ... ועוצרים לפני 2."
],
"answer": "7"
}
]
},
{
"title": "אינדקסים וחיתוך",
"goal": "לחתוך מערך דו ממדי בשורות ובעמודות.",
"explain": "ב־`arr2[r, c]` החלק הראשון בוחר שורות והשני עמודות. `:` לבד אומר \"הכול\". רשימת אינדקסים בוחרת שורות לפי הסדר שבה.",
"exercises": [
{
"id": "numpy_i1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 1,
"code": "import numpy as np\narr1 = np.array([5, 8, -3, 0])\nprint(arr1[1])\nprint(arr1[1:4])\narr2 = np.array([[0, 2], [3, 4], [-5, 9]])\nprint(arr2[2][0])\nprint(arr2[2, 0])",
"answer": "8\n[ 8 -3  0]\n-5\n-5"
},
{
"id": "numpy_i2",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\narr2 = np.array([[0, 7, 8, 2],\n                 [3, 4, 5, 1],\n                 [-5, 9, 6, 3]] )\nprint(arr2[1:3, 2:])\nprint(arr2[1:3, 2])",
"hints": [
"שורות 1 ו־2, ומעמודה 2 עד הסוף.",
"כשבוחרים עמודה אחת (בלי `:`) מקבלים מערך חד ממדי."
],
"answer": "[[5 1]\n [6 3]]\n[5 6]"
},
{
"id": "numpy_i3",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\nb=np.array([[2,3,4],[10,34,0],[-1,5,2],[3,7,9]])\nprint(b[1,:])\nprint(b[1,:2])\nprint(b[:,0])",
"answer": "[10 34  0]\n[10 34]\n[ 2 10 -1  3]"
},
{
"id": "numpy_i4",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\narr2 = np.array([[0, 7, 8, 2],\n                 [3, 4, 5, 1],\n                 [6, 9, 1, -3],\n                 [7, 5, 3, 3],\n                 [-5, 9, 6, 3]])\nprint(arr2[[3, 0, 2]])",
"hints": [
"רשימת אינדקסים בוחרת שורות, לפי הסדר שברשימה."
],
"answer": "[[ 7  5  3  3]\n [ 0  7  8  2]\n [ 6  9  1 -3]]"
},
{
"id": "numpy_i5",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס? (שתי רשימות אינדקסים)",
"level": 4,
"code": "import numpy as np\narr2 = np.array([[0, 7, 8, 2],\n                 [3, 4, 5, 1],\n                 [6, 9, 1, -3],\n                 [7, 5, 3, 3],\n                 [-5, 9, 6, 3]])\nprint(arr2[[1, 0, 2], [1, 0, 0]])",
"hints": [
"עם שתי רשימות, כל זוג מקומות `(שורה, עמודה)` נותן איבר אחד: `(1,1)`, `(0,0)`, `(2,0)`."
],
"answer": "[4 0 6]"
},
{
"id": "numpy_i6",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס? (חיתוך בסגנון רשימות)",
"level": 4,
"code": "import numpy as np\narr2 = np.array([[0, 2], [3, 4], [-5, 9]])\nprint(arr2[1:][1:])",
"hints": [
"`arr2[1:]` הוא מערך של שתי השורות האחרונות. אחר כך `[1:]` חותך שוב שורות, לא עמודות."
],
"answer": "[[-5  9]]"
}
]
},
{
"title": "פעולות על כל האיברים וכפל מטריצות",
"goal": "לחשב פעולה בין מערך למספר ובין שני מערכים.",
"explain": "במקום לולאה שמוסיפה 1 לכל איבר, כותבים `arr + 1`. בין שני מערכים באותו גודל הפעולה נעשית איבר מול איבר. `@` הוא כפל מטריצות כמו באלגברה לינארית.",
"exercises": [
{
"id": "numpy_o1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 1,
"code": "import numpy as np\narr = np.array([5, 3, 4])\nprint(arr + 1)\nprint(arr * 2)\nprint(arr / 2)",
"answer": "[6 4 5]\n[10  6  8]\n[2.5 1.5 2. ]"
},
{
"id": "numpy_o2",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\narr = np.array([5, 3, 4])\nprint(arr ** 2)\nprint(arr // 2)\nprint(arr % 2)\narr1 = np.array([5, 3, 4])\narr2 = np.array([1, 2, 3])\nprint(arr1 ** arr2)",
"answer": "[25  9 16]\n[2 1 2]\n[1 1 0]\n[ 5  9 64]"
},
{
"id": "numpy_o3",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\na=np.array([6,2,44,10])\nc=np.arange( 10, 30, 5 )\nprint(c-a)\nprint(c//a)\nprint(c % a)",
"hints": [
"`c` הוא `[10 15 20 25]`."
],
"answer": "[  4  13 -24  15]\n[1 7 0 2]\n[ 4  1 20  5]"
},
{
"id": "numpy_o4",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 4,
"code": "import numpy as np\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [9, 10]])\nprint(A * B)\nprint(A @ B)",
"hints": [
"`A * B` איבר מול איבר.",
"ב־`A @ B` האיבר בשורה 0 עמודה 0 הוא `1*5 + 2*9`."
],
"answer": "[[ 5 12]\n [27 40]]\n[[23 26]\n [51 58]]"
}
]
},
{
"title": "סינון לפי תנאי ו־`np.where`",
"goal": "לסנן איברים לפי תנאי ולשנות רק אותם.",
"explain": "תנאי על מערך נותן מערך בוליאני. כשמשתמשים בו כאינדקס מקבלים רק את האיברים שבהם `True`, כמערך חד ממדי. אפשר גם להציב: `arr2[arr2 % 2 == 0] = 999`.",
"exercises": [
{
"id": "numpy_b1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\narr2 = np.array([[7, 2],\n                 [3, 4],\n                 [-5, 9]])\npositive = arr2 > 0\nprint(positive)\nprint(arr2[positive])",
"answer": "[[ True  True]\n [ True  True]\n [False  True]]\n[7 2 3 4 9]"
},
{
"id": "numpy_b2",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\narr2 = np.array([[0, 2],\n                 [3, -4],\n                 [14, 9]] )\nprint(arr2[arr2 % 2 == 0])\nprint(arr2[(arr2 % 2 == 0) & (arr2 > 0)])",
"answer": "[ 0  2 -4 14]\n[ 2 14]"
},
{
"id": "numpy_b3",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\narr = np.array([[7, 2],\n                [3, -4],\n                [-5, 9]])\nprint(np.where(arr > 0, 999, 1))\nprint(np.where(arr > 0, 999, arr))",
"answer": "[[999 999]\n [999   1]\n [  1 999]]\n[[999 999]\n [999  -4]\n [ -5 999]]"
},
{
"id": "numpy_b4",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\nnums=np.array([[5,7,10,12],[-7,-8,2, 13],[100,-88, 3, 67]])\nnegative=nums < 0\nnums[negative]=-1\nprint(nums)\nA = np.array([[5,7,10,12],[-7,-8,2, 13],[100,-88, 3, 67]])\nprint(A[ (A>5) & (A<20) ])",
"answer": "[[  5   7  10  12]\n [ -1  -1   2  13]\n [100  -1   3  67]]\n[ 7 10 12 13]"
},
{
"id": "numpy_b5",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\narr2 = np.array([[0, 2],\n                 [3, -4],\n                 [14, 9]] )\neven = arr2 % 2 == 0\nprint(even.sum())\narr1 = np.array([5, 3, -10, 4])\narr2 = np.array([2, -2, 11, 1])\nprint(arr1 + arr2 == 1)",
"hints": [
"`True` נספר כ־1 בסכום."
],
"answer": "4\n[False  True  True False]"
},
{
"id": "numpy_b6",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\narr1 = np.array([True, False, True])\narr2 = np.array([False, True, True])\nprint(arr1 & arr2)\nprint(arr1 | arr2)\nprint(arr1.any())\nprint(arr1.all())",
"answer": "[False False  True]\n[ True  True  True]\nTrue\nFalse"
}
]
},
{
"title": "חישובים סטטיסטיים ו־`axis`",
"goal": "לחשב `sum`, `mean`, `max`, `argmax`, `cumsum` עם `axis` ובלי.",
"explain": "בלי `axis` החישוב על כל המערך. `axis = 0` נותן תוצאה לכל עמודה, ו־`axis = 1` לכל שורה. `argmax` בלי `axis` מחזיר מקום במערך \"שטוח\", שורה אחרי שורה.",
"exercises": [
{
"id": "numpy_s1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 2,
"code": "import numpy as np\narr = np.array([[7, 2],\n                [3, -4],\n                [-5, 9]])\nprint(arr.sum())\nprint(arr.max())\nprint(arr.sum(axis = 0))\nprint(arr.sum(axis = 1))",
"answer": "12\n9\n[5 7]\n[ 9 -1  4]"
},
{
"id": "numpy_s2",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\nx = np.array([[1,3],[6,2],[2,5]])\nprint(x.mean())\nprint(x.mean(0))\nprint(x.mean(1))\nprint(x.max(), x.argmax())",
"hints": [
"`x.argmax()` סופר את המקומות שורה אחרי שורה: 0,1 בשורה הראשונה, 2,3 בשנייה."
],
"answer": "3.1666666666666665\n[3.         3.33333333]\n[2.  4.  3.5]\n6 2"
},
{
"id": "numpy_s3",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 3,
"code": "import numpy as np\narr = np.array([[7, 2],\n                [3, 9],\n                [-5, 9]])\nprint(arr.argmax())\nprint(arr.argmin(axis = 1))\narr = np.array([1, 1, 2, 3, 5, 8, 13])\nprint(arr.cumsum())",
"hints": [
"כשיש שני מקסימומים, `argmax` מחזיר את הראשון."
],
"answer": "3\n[1 0 0]\n[ 1  2  4  7 12 20 33]"
},
{
"id": "numpy_s4",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 4,
"code": "import numpy as np\narr = np.array([[0, 1, 2],\n                [3, 4, 5],\n                [6, 7, 8]])\nprint(arr.cumsum(axis = 0))\nprint(arr.cumprod(axis = 1))",
"answer": "[[ 0  1  2]\n [ 3  5  7]\n [ 9 12 15]]\n[[  0   0   0]\n [  3  12  60]\n [  6  42 336]]"
},
{
"id": "numpy_s5",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 4,
"code": "import numpy as np\narr = np.array([[7, 2, 9],\n                [3, -4, 6],\n                [-5, 9, -7]])\narr.sort(axis = 0)\nprint(arr)\narr = np.array([13, 5, 8, 3, 1, 2, 1])\nsortedArr = np.sort(arr)\nprint(sortedArr)\nprint(arr)",
"hints": [
"`axis = 0` ממיין כל עמודה בנפרד.",
"`np.sort` לא משנה את `arr`."
],
"answer": "[[-5 -4 -7]\n [ 3  2  6]\n [ 7  9  9]]\n[ 1  1  2  3  5  8 13]\n[13  5  8  3  1  2  1]"
}
]
},
{
"title": "ברמת מבחן",
"goal": "המשתנה `view` מול `copy`, ושילוב של כמה פעולות.",
"explain": "חיתוך ו־`transpose` לא מעתיקים את הנתונים. כל שינוי דרכם משנה את המערך המקורי, אלא אם כתבנו `.copy()`.",
"exercises": [
{
"id": "numpy_x1",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 4,
"code": "import numpy as np\narr1 = np.array([6, 2, 44, 10, 83, 7])\narr2 = arr1[2:5]\narr2[0] = 999\nprint(arr1)\narr1 = np.array([6, 2, 44, 10, 83, 7])\narr2 = arr1[2:5].copy()\narr2[0] = 999\nprint(arr1)",
"hints": [
"בלי `.copy()` החיתוך הוא `view`."
],
"answer": "[  6   2 999  10  83   7]\n[ 6  2 44 10 83  7]"
},
{
"id": "numpy_x2",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 5,
"code": "import numpy as np\narr = np.array([[7, 2],\n                [3, -4],\n                [-5, 9]])\narrT = arr.transpose()\narrT[0, 0] = 999\nprint(arr)\nprint(arrT.shape)",
"answer": "[[999   2]\n [  3  -4]\n [ -5   9]]\n(2, 3)"
},
{
"id": "numpy_x3",
"type": "predict",
"src": "numpyLesson.py (שיעור numpy) (על בסיס)",
"text": "מה יודפס?",
"level": 5,
"code": "import numpy as np\narr = np.array([6, 2, 44, 10])\narr[2:4] = 5\nprint(arr)\narr = np.array([[7, 2],\n                [3, 4],\n                [-5, 9]])\narr[0] = 99\nprint(arr)\narr2 = np.array([[0, 2],\n                 [3, -4],\n                 [14, 9]] )\narr2[arr2 % 2 == 0] = 999\nprint(arr2)",
"hints": [
"הצבה של מספר אחד לחיתוך מציבה אותו בכל המקומות."
],
"answer": "[6 2 5 5]\n[[99 99]\n [ 3  4]\n [-5  9]]\n[[999 999]\n [  3 999]\n [999   9]]"
},
{
"id": "numpy_x4",
"type": "predict",
"src": "lesson10_numpy_examples25.py (שיעור numpy)",
"text": "מה יודפס?",
"level": 5,
"code": "import numpy as np\ntemp2000 = [ [25.33, 26.64, 26.82, 29.5],\n             [26.07, 39.48, 22.28, 25.98],\n             [24.93, 35.53, 27.48, 23.15] ]\nprint(max(temp2000))\ntemp2000Arr = np.array(temp2000)\nprint(temp2000Arr.max())\nprint(temp2000Arr.max(axis= 0))\nprint(temp2000Arr.argmax())",
"hints": [
"`max` של פייתון משווה את הרשימות כמו מחרוזות: לפי האיבר הראשון.",
"`argmax` סופר שורה אחרי שורה, 4 איברים בכל שורה."
],
"answer": "[26.07, 39.48, 22.28, 25.98]\n39.48\n[26.07 39.48 27.48 29.5 ]\n5"
}
]
}
]
},
{
"id": "pandas",
"title": "הספרייה `pandas`: טבלאות נתונים (`DataFrame`)",
"lecture": "הרצאה 13 (שיעור pandas)",
"goal": "לקרוא טבלה ל־`DataFrame`, לבחור עמודות ושורות עם `iloc` ו־`loc`, לסנן לפי תנאי, למיין, לקבץ עם `groupby` ולחשב סטטיסטיקות.",
"intro": {
"defs": [
{
"term": "`DataFrame`",
"def": "טבלה של `pandas`: יש לה שמות עמודות (`df.columns`) ותוויות שורות (`df.index`). יוצרים אותה מקובץ עם `pd.read_csv(\"penguins.csv\")`, או ממילון של רשימות עם `pd.DataFrame(myDict)`.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "תכונות בסיסיות",
"def": "`df.shape` הוא `tuple` של (מספר שורות, מספר עמודות), ו־`len(df)` הוא מספר השורות (התצפיות). `df.head()` ו־`df.tail()` מציגות את השורות הראשונות והאחרונות.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "בחירת עמודות",
"def": "`df['island']` או `df.island` מחזירים עמודה אחת. `df[['island', 'body_mass_g']]` מחזיר טבלה עם כמה עמודות, בסדר שכתבנו.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "`iloc` ו־`loc`",
"def": "`iloc` בוחר לפי מיקום מספרי, כמו חיתוך רגיל (הקצה לא כלול). `loc` בוחר לפי תוויות של שורות ושמות של עמודות, ובחיתוך עם `loc` הקצה כן כלול.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "סינון",
"def": "`df[df.island == 'Biscoe']` משאיר רק שורות שעומדות בתנאי. משלבים תנאים עם `&`, `|`, `~`, כל תנאי בסוגריים. `isin` בודק שייכות לרשימה.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "מיון וקיבוץ",
"def": "`df.sort_values(by = [...])` ממיין לפי עמודה אחת או יותר, עם `ascending`. `df.groupby('island')` מחלק לקבוצות, ו־`size()` נותן כמה שורות יש בכל קבוצה.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"term": "סטטיסטיקות",
"def": "על עמודה: `mean`, `min`, `max`, `sum`, `std`, `count` (סופר ערכים שאינם חסרים) ו־`value_counts` (כמה פעמים כל ערך מופיע).",
"src": "pandas_lesson.py (הרצאה 13)"
}
],
"pitfalls": [
{
"text": "בקובץ `penguins.csv` יש תאים `NA`. `pandas` קוראת אותם כערך חסר (`NaN`), ולכן `count` של העמודה קטן ממספר השורות.",
"src": "penguins.csv (הרצאה 13)"
},
{
"text": "שינוי כמו `drop` מחזיר טבלה חדשה. כדי לשנות את `df` עצמה כותבים `inplace = True`.",
"src": "pandas_lesson.py (הרצאה 13)"
},
{
"text": "ב־`iloc[2:5]` שורה 5 לא נכללת, אבל ב־`loc[2:5, ...]` שורה 5 כן נכללת.",
"src": "pandas_lesson.py (הרצאה 13)"
}
]
},
"steps": [
{
"title": "יצירת `DataFrame` ותכונות",
"goal": "ליצור טבלה ממילון, ולדעת את הגודל והעמודות של טבלה.",
"explain": "במילון של רשימות, כל מפתח הופך לשם עמודה וכל רשימה לערכי העמודה. תוויות השורות מתחילות ב־0. בהמשך הפרק עובדים עם `penguins.csv` מהקורס.",
"exercises": [
{
"id": "pandas_d1",
"type": "predict",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה יודפס?",
"level": 1,
"code": "import pandas as pd\nmyDict = {'A' : [1, 2, 3],\n          'B' : [4, 5, 6],\n          'C' : [7, 8, 9]}\ndf = pd.DataFrame(myDict)\nprint(df)",
"answer": "   A  B  C\n0  1  4  7\n1  2  5  8\n2  3  6  9"
},
{
"id": "pandas_d2",
"type": "predict",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה יודפס?",
"level": 2,
"code": "import pandas as pd\nmyDict = {'A' : [1, 2, 3],\n          'B' : [4, 5, 6],\n          'C' : [7, 8, 9]}\ndf = pd.DataFrame(myDict)\nprint(df.to_dict(orient = 'list'))\nprint(df.to_dict())",
"hints": [
"בלי `orient` כל עמודה הופכת למילון מתווית שורה לערך."
],
"answer": "{'A': [1, 2, 3], 'B': [4, 5, 6], 'C': [7, 8, 9]}\n{'A': {0: 1, 1: 2, 2: 3}, 'B': {0: 4, 1: 5, 2: 6}, 'C': {0: 7, 1: 8, 2: 9}}"
},
{
"id": "pandas_d3",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13); penguins.csv (הרצאה 13)",
"text": "זה התוכן של `penguins.csv`:\n```\nspecies,island,body_mass_g,body_mass_g_old,sex,year\nAdelie,Torgersen,3750,3660,male,2007\nAdelie,Torgersen,3800,3900,female,2007\nAdelie,Biscoe,3400,3550,female,2007\nNA,Biscoe,3600,3500,male,2008\nAdelie,Dream,3900,3880,male,2008\nAdelie,Dream,3325,3310,female,2008\nGentoo,Biscoe,4500,4530,male,2009\nGentoo,Biscoe,5700,5720,NA,2009\nChinstrap,Dream,3500,3600,female,2009\nChinstrap,Dream,3900,3870,male,2009\n```\nאחרי `df = pd.read_csv(\"penguins.csv\")`, מה הערך של כל ביטוי?",
"level": 2,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "len(df)",
"raw": true,
"answer": "10"
},
{
"prompt": "df.shape",
"raw": true,
"answer": "(10, 6)"
},
{
"prompt": "df.columns[1]",
"raw": true,
"answer": "island"
},
{
"prompt": "df.loc[2, 'island']",
"raw": true,
"answer": "Biscoe"
}
],
"hints": [
"שורת הכותרת היא לא שורת נתונים."
]
},
{
"id": "pandas_d4",
"type": "choice",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה מחזיר `df[['body_mass_g', 'island']]`?",
"level": 2,
"options": [
{
"text": "טבלה עם שתי העמודות, קודם `body_mass_g` ואחריה `island`",
"correct": true
},
{
"text": "טבלה עם שתי העמודות בסדר שבו הן מופיעות בקובץ",
"correct": false
},
{
"text": "רק העמודה `island`",
"correct": false
},
{
"text": "שגיאה, כי צריך סוגריים מרובעים אחד",
"correct": false
}
]
}
]
},
{
"title": "בחירה עם `iloc` ו־`loc`",
"goal": "לבחור שורות ועמודות לפי מיקום או לפי שם.",
"explain": "`iloc` עובד רק עם מספרים, כמו רשימות. `loc` עובד עם תוויות ושמות עמודות, וחיתוך שלו כולל את שני הקצוות.",
"exercises": [
{
"id": "pandas_l1",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך? (הטבלה `penguins.csv` מהשלב הקודם; התשובה כרשימה)",
"level": 2,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df.iloc[2:5, 1]  (כרשימה)",
"raw": true,
"answer": "['Biscoe', 'Biscoe', 'Dream']"
},
{
"prompt": "df.loc[2:5, 'island']  (כרשימה)",
"raw": true,
"answer": "['Biscoe', 'Biscoe', 'Dream', 'Dream']"
},
{
"prompt": "df.loc[2, ['island', 'sex']]  (כרשימה)",
"raw": true,
"answer": "['Biscoe', 'female']"
}
],
"hints": [
"ב־`iloc[2:5]` השורות 2, 3, 4.",
"ב־`loc[2:5]` השורות 2 עד 5 כולל."
]
},
{
"id": "pandas_l2",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך של כל ביטוי?",
"level": 3,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df.iloc[2:5, 1:4].shape",
"raw": true,
"answer": "(3, 3)"
},
{
"prompt": "df.loc[[1,5,3,2], 'island':'sex'].shape",
"raw": true,
"answer": "(4, 4)"
},
{
"prompt": "list(df.loc[[1,5,3,2], 'island':'sex'].columns)",
"raw": true,
"answer": "['island', 'body_mass_g', 'body_mass_g_old', 'sex']"
}
],
"hints": [
"`'island':'sex'` ב־`loc` כולל את `island`, את `sex`, וכל מה שביניהן."
]
}
]
},
{
"title": "סינון ומיון",
"goal": "לסנן שורות לפי תנאי ולמיין לפי עמודה.",
"explain": "תנאי על עמודה נותן `True`/`False` לכל שורה, ו־`df[...]` משאיר רק את שורות ה־`True`. כמו ב־`numpy`, מחברים תנאים עם `&` ו־`|`.",
"exercises": [
{
"id": "pandas_f1",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך של כל ביטוי? (הטבלה `penguins.csv`)",
"level": 2,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df[df.island == 'Biscoe'].body_mass_g  (כרשימה)",
"raw": true,
"answer": "[3400, 3600, 4500, 5700]"
},
{
"prompt": "len(df[df.island != 'Biscoe'])",
"raw": true,
"answer": "6"
},
{
"prompt": "len(df[df.species.isin(['Adelie', 'Gentoo'])])",
"raw": true,
"answer": "7"
}
],
"hints": [
"השורה שבה `species` הוא `NA` לא עומדת בתנאי של `isin`."
]
},
{
"id": "pandas_f2",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "כמה שורות יש בכל תוצאה?",
"level": 3,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df[(df.island == 'Biscoe') & (df.sex == 'male')]",
"raw": true,
"answer": "2"
},
{
"prompt": "df[(df.island == 'Biscoe') | (df.sex == 'male')]",
"raw": true,
"answer": "7"
},
{
"prompt": "df[~(df.sex == 'female')]",
"raw": true,
"answer": "6"
}
],
"hints": [
"האופרטור `~` הופך את התנאי. השורה עם `sex` חסר גם היא \"לא `female`\"."
]
},
{
"id": "pandas_f3",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך? (הטבלה `penguins.csv`)",
"level": 3,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df.loc[df.body_mass_g < 3700, 'island']  (כרשימה)",
"raw": true,
"answer": "['Biscoe', 'Biscoe', 'Dream', 'Dream']"
},
{
"prompt": "df.sort_values(by = ['body_mass_g']).index  (כרשימה)",
"raw": true,
"answer": "[5, 2, 8, 3, 0, 1, 9, 4, 6, 7]"
},
{
"prompt": "df.sort_values(by = ['body_mass_g'], ascending = False).iloc[0]['species']",
"raw": true,
"answer": "Gentoo"
}
],
"hints": [
"המיון לא משנה את תוויות השורות, רק את הסדר שלהן."
]
}
]
},
{
"title": "קיבוץ וסטטיסטיקות",
"goal": "לחשב ממוצע, מקסימום וספירה, גם לכל קבוצה.",
"explain": "`groupby` מחלק את הטבלה לפי ערך בעמודה. אחרי זה אפשר לחשב על כל קבוצה: `size()` לספירה, או `.body_mass_g.mean()` לממוצע של עמודה בכל קבוצה.",
"exercises": [
{
"id": "pandas_g1",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך של כל ביטוי? (הטבלה `penguins.csv`)",
"level": 2,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df['body_mass_g'].max()",
"raw": true,
"answer": "5700"
},
{
"prompt": "df['body_mass_g'].min()",
"raw": true,
"answer": "3325"
},
{
"prompt": "df['body_mass_g'].mean()",
"raw": true,
"answer": "3937.5"
},
{
"prompt": "df['sex'].count()",
"raw": true,
"answer": "9"
}
],
"hints": [
"`count` לא סופר ערכים חסרים."
]
},
{
"id": "pandas_g2",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך של כל ביטוי?",
"level": 3,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\n",
"items": [
{
"prompt": "df.groupby('island').size()['Biscoe']",
"raw": true,
"answer": "4"
},
{
"prompt": "df.groupby('island').size()['Torgersen']",
"raw": true,
"answer": "2"
},
{
"prompt": "df['sex'].value_counts()['male']",
"raw": true,
"answer": "5"
},
{
"prompt": "df.groupby('island').body_mass_g.mean()['Dream']",
"raw": true,
"answer": "3656.25"
}
]
},
{
"id": "pandas_g3",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה הערך של כל ביטוי?",
"level": 4,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\nislandGroups = df.groupby('island')\nBiscoe = islandGroups.get_group('Biscoe')\n",
"items": [
{
"prompt": "Biscoe.body_mass_g.max()",
"raw": true,
"answer": "5700"
},
{
"prompt": "Biscoe.body_mass_g.mean()",
"raw": true,
"answer": "4300.0"
},
{
"prompt": "len(df.groupby(['island','year']).get_group(('Biscoe',2007)))",
"raw": true,
"answer": "1"
}
],
"hints": [
"הקבוצה `Biscoe` היא 4 שורות: 3400, 3600, 4500, 5700."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "לעקוב אחרי שינויים בטבלה: הוספת עמודות, עדכון לפי תנאי ומחיקה.",
"explain": "הצבה ל־`df['year']` יוצרת עמודה חדשה או מחליפה קיימת. `df.loc[cond, col] = value` משנה רק את השורות שעומדות בתנאי. סדר הפקודות חשוב: כל פקודה רואה את הטבלה אחרי הקודמות.",
"exercises": [
{
"id": "pandas_x1",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "הקוד:\n```\nimport pandas as pd\ndf = pd.read_csv(\"penguins.csv\")\ndf.at[0,\"body_mass_g\"] = 1000\ndf.loc[df.island == \"Biscoe\", \"body_mass_g\"] = 1300\ndf[\"mass_cats\"] = \"E\"\ndf.loc[df.body_mass_g <= 4000, \"mass_cats\"] = \"D\"\ndf.loc[df.body_mass_g <= 3000, \"mass_cats\"] = \"C\"\ndf.loc[df.body_mass_g <= 2000, \"mass_cats\"] = \"B\"\ndf.loc[df.body_mass_g <= 1000, \"mass_cats\"] = \"A\"\n```\nמה הערך של כל ביטוי בסוף?",
"level": 5,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\ndf.at[0,\"body_mass_g\"] = 1000\ndf.loc[df.island == \"Biscoe\", \"body_mass_g\"] = 1300\ndf[\"mass_cats\"] = \"E\"\ndf.loc[df.body_mass_g <= 4000, \"mass_cats\"] = \"D\"\ndf.loc[df.body_mass_g <= 3000, \"mass_cats\"] = \"C\"\ndf.loc[df.body_mass_g <= 2000, \"mass_cats\"] = \"B\"\ndf.loc[df.body_mass_g <= 1000, \"mass_cats\"] = \"A\"\n",
"items": [
{
"prompt": "df.loc[0, 'mass_cats']",
"raw": true,
"answer": "A"
},
{
"prompt": "df.loc[6, 'mass_cats']",
"raw": true,
"answer": "B"
},
{
"prompt": "df.loc[1, 'mass_cats']",
"raw": true,
"answer": "D"
},
{
"prompt": "df['mass_cats'].value_counts()['B']",
"raw": true,
"answer": "4"
}
],
"hints": [
"כל השורות של `Biscoe` קיבלו 1300.",
"כל תנאי מאוחר יותר דורס את הקודם, ולכן הערך הקטן ביותר מנצח."
]
},
{
"id": "pandas_x2",
"type": "match",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "הקוד:\n```\nimport pandas as pd\ndf = pd.read_csv(\"penguins.csv\")\ndf['year'] = 2022\ndf.loc[df.island == \"Biscoe\", \"year\"] += 10\nnewDF = df.drop(columns = 'species')\nnewDF2 = df.drop(index = [1, 2, 3, 4])\n```\nמה הערך של כל ביטוי?",
"level": 5,
"setup": "import pandas as pd, io\nCSV = 'species,island,body_mass_g,body_mass_g_old,sex,year\\nAdelie,Torgersen,3750,3660,male,2007\\nAdelie,Torgersen,3800,3900,female,2007\\nAdelie,Biscoe,3400,3550,female,2007\\nNA,Biscoe,3600,3500,male,2008\\nAdelie,Dream,3900,3880,male,2008\\nAdelie,Dream,3325,3310,female,2008\\nGentoo,Biscoe,4500,4530,male,2009\\nGentoo,Biscoe,5700,5720,NA,2009\\nChinstrap,Dream,3500,3600,female,2009\\nChinstrap,Dream,3900,3870,male,2009\\n'\ndf = pd.read_csv(io.StringIO(CSV))\ndf['year'] = 2022\ndf.loc[df.island == \"Biscoe\", \"year\"] += 10\nnewDF = df.drop(columns = 'species')\nnewDF2 = df.drop(index = [1, 2, 3, 4])\n",
"items": [
{
"prompt": "df['year'].sum()",
"raw": true,
"answer": "20260"
},
{
"prompt": "df.shape",
"raw": true,
"answer": "(10, 6)"
},
{
"prompt": "newDF.shape",
"raw": true,
"answer": "(10, 5)"
},
{
"prompt": "list(newDF2.index)",
"raw": true,
"answer": "[0, 5, 6, 7, 8, 9]"
}
],
"hints": [
"`drop` בלי `inplace = True` לא משנה את `df`.",
"ב־`Biscoe` יש 4 שורות, וכל אחת קיבלה 2032."
]
},
{
"id": "pandas_x3",
"type": "choice",
"src": "pandas_lesson.py (הרצאה 13)",
"text": "מה ההבדל בין `newDF = df.drop(columns = 'species')` לבין `df.drop(columns = 'species', inplace = True)`?",
"level": 4,
"options": [
{
"text": "הראשון מחזיר טבלה חדשה בלי העמודה ו־`df` לא משתנה; השני מוחק את העמודה מ־`df` עצמה",
"correct": true
},
{
"text": "אין הבדל, בשניהם `df` משתנה",
"correct": false
},
{
"text": "הראשון מוחק שורה בשם `species`, והשני עמודה",
"correct": false
},
{
"text": "השני מחזיר עותק של `df` עם העמודה",
"correct": false
}
]
}
]
}
]
},
{
"id": "review",
"title": "חזרה למבחן: שאלות משולבות",
"lecture": "הרצאה 14 · שאלות כלליות 1 · likeTST · RevisionQuestions · More Examples1",
"goal": "לפתור שאלות ברמת מבחן שמשלבות כמה נושאים: מעקב אחרי קוד (\"אילו ערכים יגרמו להדפסה\"), רקורסיה בלי לולאות, פונקציות שמקבלות פונקציות, מילונים וקבוצות, ומחלקות עם מתודות קסם.",
"intro": {
"defs": [
{
"term": "שאלות \"אילו ערכים\"",
"def": "בחלק א של שאלות החזרה נותנים קוד עם סימני שאלה ופלט רצוי, ושואלים אילו ערכים יגרמו לקוד להדפיס אותו. לפעמים יש יותר מתשובה אחת נכונה.",
"src": "שאלות כלליות 1 (הרצאה 14)"
},
{
"term": "רקורסיה בלי לולאות",
"def": "בשאלות `likeTST` אסור להשתמש בלולאות (ולפעמים גם לא במחרוזות). את מה שהלולאה הייתה סופרת מעבירים כפרמטר, למשל `curr_sum=0`, או מקטינים את `n` בכל קריאה.",
"src": "likeTST, שאלה 3"
},
{
"term": "פונקציה כפרמטר",
"def": "פונקציה היא אובייקט, ולכן אפשר להעביר אותה לפונקציה אחרת, כולל `lambda`. למשל `create_dict(liz, fn)` מפעילה את `fn` על כל איבר.",
"src": "More Examples1 (הרצאה 14)"
}
],
"pitfalls": [
{
"text": "ערך ברירת מחדל של פרמטר (כמו `L = [x]` ב־`f3`) מחושב פעם אחת, כשהפונקציה מוגדרת, ולא בכל קריאה. שאלה א4 בנויה על זה.",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א4"
},
{
"text": "בקובץ הפתרון של שאלה ב7 הפונקציה נקראת `f5_1` במקום `f7_1`. זו טעות הקלדה בקובץ.",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה ב7"
},
{
"text": "ב־`class A` של `More Examples1` המתודה `__truediv__` משתמשת במשתנה הגלובלי `t` ולא בפרמטר `scalar`.",
"src": "More Examples1 (הרצאה 14)"
}
]
},
"steps": [
{
"title": "חלק א: אילו ערכים יגרמו להדפסה",
"goal": "למצוא ערכים שיגרמו לקוד להדפיס פלט נתון.",
"explain": "עובדים מהסוף להתחלה: מה צריך להיות בשורת ההדפסה כדי לקבל את הפלט? ואז בודקים כל אפשרות במעקב. בכל שאלה כאן סמן את כל האפשרויות שמדפיסות בדיוק את הפלט.",
"exercises": [
{
"id": "review_a1",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א1",
"text": "עבור אילו ערכים של `x, y, z` הקוד ידפיס את הרשימה `[6, 'g', 4, 'i', 2, 'h']`?",
"level": 4,
"code": "a = \"English cake\"\nx = ?\ny = ?\nz = ?\nliz = list(range(6, 0, -1))\nliz[x : y : z] = a[x : y : z]\nprint (liz)",
"options": [
{
"text": "x = 6, y = 0, z = -2",
"code": true,
"correct": true
},
{
"text": "x = 5, y = 0, z = -2",
"code": true,
"correct": false
},
{
"text": "x = 6, y = 0, z = 2",
"code": true,
"correct": false
},
{
"text": "x = 0, y = 6, z = 2",
"code": true,
"correct": false
}
],
"hints": [
"`liz` היא `[6, 5, 4, 3, 2, 1]`. התווים `'g'`, `'i'`, `'h'` הם במקומות 6, 4, 2 של `\"English cake\"`.",
"השמה לחיתוך עם צעד חייבת לקבל בדיוק אותו מספר איברים."
]
},
{
"id": "review_a2",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א2",
"text": "עבור אילו ערכים של `t, n` הקוד ידפיס את המחרוזת `'ios'`? (השורה האחרונה היא ביטוי, ונחשב שמודפס הערך שלו)",
"level": 4,
"code": "t = ?\nn = ?\nls = {x : y for x in list(t) for y in sorted(range(n)) if y < n}\n\"\".join(ls)",
"options": [
{
"text": "t = 'iosi', n = 5",
"code": true,
"correct": true
},
{
"text": "t = 'ios', n = 1",
"code": true,
"correct": true
},
{
"text": "t = 'iosi', n = 0",
"code": true,
"correct": false
},
{
"text": "t = 'sio', n = 5",
"code": true,
"correct": false
}
],
"hints": [
"`join` על מילון מחברת את המפתחות.",
"במילון כל מפתח מופיע פעם אחת, לפי סדר ההכנסה הראשונה.",
"אם `range(n)` ריק, אף מפתח לא נכנס."
]
},
{
"id": "review_a3",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א3",
"text": "מה יכולים להיות `lst1`, `lst2` ו־`x` כך שהקוד ידפיס `['b', 'k']`?",
"level": 5,
"code": "from copy import deepcopy\nlst1 = [?]\nlst2 = [?]\nx = ?\nliz = [lst1, lst2]\nk = deepcopy(liz) + list(reversed(liz[:]))\nk[3][2] = x\nprint([k[0][1]] + [k[-1][-2]])",
"options": [
{
"text": "lst1 = list('abcd'), lst2 = list('efgh'), x = 'k'",
"code": true,
"correct": true
},
{
"text": "lst1 = list('abcd'), lst2 = list('efgh'), x = 'b'",
"code": true,
"correct": false
},
{
"text": "lst1 = list('efgh'), lst2 = list('abcd'), x = 'k'",
"code": true,
"correct": false
},
{
"text": "lst1 = list('xbyz'), lst2 = list('pqrs'), x = 'k'",
"code": true,
"correct": true
}
],
"hints": [
"`k` היא רשימה של 4 רשימות: שתי העתקות עמוקות, ואחריהן `lst2` ו־`lst1` עצמן בסדר הפוך.",
"`k[3]` הוא `lst1` עצמו, ו־`k[-1]` גם הוא `lst1`."
]
},
{
"id": "review_a4",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א4",
"text": "מה יכולים להיות `x, y, z, t` כך שהקוד ידפיס את שתי השורות `b` ו־`[1, 2]`?",
"level": 5,
"code": "x = ?\ny = ?\nz = ?\nt = ?\nL = []\ndef f3( t, L = [x], L1 = []):\n    L1 = [[L]]\n    t = [t]\n    L1.append(t)\n    return L1[len(L)]\n\nL = [y]\nprint( f3(t)[0][0])\nL.append(z)\nprint (L)",
"options": [
{
"text": "x = 'a', y = 1, z = 2, t = 'b'",
"code": true,
"correct": true
},
{
"text": "x = 'b', y = 1, z = 2, t = 'a'",
"code": true,
"correct": false
},
{
"text": "x = 'a', y = 2, z = 1, t = 'b'",
"code": true,
"correct": false
},
{
"text": "x = 'a', y = 1, z = 2, t = 'bc'",
"code": true,
"correct": true
}
],
"hints": [
"ברירת המחדל `L = [x]` היא רשימה באורך 1, ולכן `L1[len(L)]` הוא `L1[1]`, כלומר `[t]`.",
"אז `f3(t)[0]` הוא `t` עצמו, ו־`[0]` נוסף לוקח את התו הראשון שלו."
]
},
{
"id": "review_a5",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א5",
"text": "מה יכולה להיות המחרוזת `s` כדי שהקוד ידפיס `{1: ('3', 4)}`?",
"level": 4,
"code": "s= ?\nld=[{i:(j, int(j)+1)} for i,j in enumerate(reversed( list(s))) if 0 <=int(j)<=4 ]\nprint(ld[1])",
"options": [
{
"text": "s = '331'",
"code": true,
"correct": true
},
{
"text": "s = '133'",
"code": true,
"correct": true
},
{
"text": "s = '391'",
"code": true,
"correct": false
},
{
"text": "s = '3'",
"code": true,
"correct": false
}
],
"hints": [
"המחרוזת נסרקת הפוך, והאינדקס `i` הוא המיקום בסריקה ההפוכה.",
"ספרה גדולה מ־4 לא נכנסת, אבל האינדקס שלה \"נבלע\"."
]
},
{
"id": "review_a6",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א6",
"text": "מה יכולים להיות `x, y` כך שהקוד ידפיס `6`?",
"level": 4,
"code": "def a(x):\n    return x + 2\n\ndef c(y):\n    x = a(y)\n    return a(x - y)\n\nx = ?\ny = ?\nprint (c(a(x)) + y)",
"options": [
{
"text": "x = 1, y = 2",
"code": true,
"correct": true
},
{
"text": "x = 100, y = 2",
"code": true,
"correct": true
},
{
"text": "x = 1, y = 4",
"code": true,
"correct": false
},
{
"text": "x = 2, y = 1",
"code": true,
"correct": false
}
],
"hints": [
"חשב את `c(w)` לכל `w`: `x - y` בתוך `c` הוא תמיד 2."
]
},
{
"id": "review_a7",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א7",
"text": "מה יכולים להיות `x, y` (כאשר `x != y`) כך שהקוד ידפיס `2`?",
"level": 5,
"code": "x = ?\ny = ?\nz = 0\nfor i in range(10, -2, -2):\n    val = (i // x) % y\n    z += val\nprint(z)",
"options": [
{
"text": "x = 7, y = 10",
"code": true,
"correct": true
},
{
"text": "x = 10, y = 7",
"code": true,
"correct": false
},
{
"text": "x = 5, y = 10",
"code": true,
"correct": false
},
{
"text": "x = 11, y = 3",
"code": true,
"correct": false
}
],
"hints": [
"`i` עובר על 10, 8, 6, 4, 2, 0.",
"עם `x = 7`: `i // 7` נותן 1 רק עבור 10 ו־8."
]
},
{
"id": "review_a8",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א8",
"text": "מה יכולה להיות הרשימה `b`, שאיבריה שלושה מספרים שלמים שונים, כדי שהקוד ידפיס `[(0, 6)]`?",
"level": 4,
"code": "a = [2, 3, 4]\nb = [?]\nd = [(y - x, y + x) for x, y in reversed(list(zip(a, b))) if abs(x - y) <= 2]\nprint(d)",
"options": [
{
"text": "b = [5, 3, 1]",
"code": true,
"correct": true
},
{
"text": "b = [1, 3, 5]",
"code": true,
"correct": false
},
{
"text": "b = [3, 7, 9]",
"code": true,
"correct": false
},
{
"text": "b = [10, 3, 20]",
"code": true,
"correct": true
}
],
"hints": [
"`(0, 6)` אומר `y - x == 0` ו־`y + x == 6`, כלומר `x = y = 3`.",
"רק הזוג האמצעי (3 עם `b[1]`) צריך לעבור את התנאי `abs(x - y) <= 2`."
]
},
{
"id": "review_a9",
"type": "multi",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א9",
"text": "מה יכולים להיות `x, y` כך שהקוד ידפיס `-2`?",
"level": 4,
"code": "def r(x):\n    y = q(q(x))\n    return q(x) - y\n\ndef q(x):\n    return x + 2\n\ndef p(y):\n    x = 5\n    return r(q(y) + x)\n\ny = ?\nx = ?\nprint (p(q(x)))",
"options": [
{
"text": "x = 0, y = 0",
"code": true,
"correct": true
},
{
"text": "x = 17, y = 3",
"code": true,
"correct": true
},
{
"text": "x = 1.5, y = 'hi'",
"code": true,
"correct": false
},
{
"text": "x = 'a', y = 1",
"code": true,
"correct": false
}
],
"hints": [
"חשב את `r(w)` לכל מספר `w`: `q(w) - q(q(w))`.",
"בפתרון הרשמי כתוב: כל ערך תקין תחבירית מתאים. אבל `q(x)` צריך לעבוד, כלומר `x + 2` חוקי."
]
}
]
},
{
"title": "רקורסיה בלי לולאות",
"goal": "לכתוב פונקציה רקורסיבית לפי הדרישות של `likeTST`.",
"explain": "בכל קריאה מטפלים באיבר אחד (`fn(n)` או הספרה `n % 10`) וקוראים לרקורסיה על השאר (`n - 1` או `n // 10`). מה שצריך לזכור בין הקריאות עובר כפרמטר.",
"exercises": [
{
"id": "review_r1",
"type": "predict",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "מה יודפס?",
"level": 4,
"code": "def harmonicLimit(limit, start = 1):\n    if limit < 1/start:\n        return 1\n    return 1 + harmonicLimit(limit - (1/start), start + 1)\n\nprint(harmonicLimit(2))\nprint(harmonicLimit(3))",
"hints": [
"כל קריאה מורידה מ־`limit` את `1/start` ומגדילה את `start`.",
"1 + 1/2 + 1/3 + 1/4 עובר את 2."
],
"answer": "4\n11"
},
{
"id": "review_r2",
"type": "code",
"src": "likeTST, שאלה 2",
"text": "כתוב פונקציה רקורסיבית `sum_evens(n, fn)` שמקבלת מספר שלם חיובי `n` ופונקציה `fn`, ומחזירה את סכום כל הערכים הזוגיים שהתקבלו מהפעלת `fn` על כל אחד מהמספרים מ־1 עד `n` (כולל). אין להשתמש בלולאות.",
"level": 5,
"starter": "def sum_evens(n, fn):\n    ",
"solution": "def sum_evens(n, fn):\n    if n == 1:\n        # is fn(1) even ?\n        return fn(1) if fn(1) % 2 == 0 else 0\n    else:\n        res = fn(n)\n        # add only evens to the final sum\n        return (res if res % 2 == 0 else 0) + sum_evens(n - 1, fn)\n",
"constraints": [
"בלי לולאות"
],
"tests": [
{
"call": "print(sum_evens(5, lambda x: x * x * x))",
"stdout": "72"
},
{
"call": "print(sum_evens(9, lambda x: x + 1))",
"stdout": "30"
},
{
"call": "print(sum_evens(5, lambda x: 2**x))",
"stdout": "62"
}
],
"hints": [
"מקרה בסיס: `n == 1`. מחזירים `fn(1)` אם הוא זוגי, אחרת 0.",
"צעד: `res = fn(n)`, ומוסיפים אותו רק אם הוא זוגי לתוצאה של `sum_evens(n - 1, fn)`."
]
},
{
"id": "review_r3",
"type": "code",
"src": "likeTST, שאלה 3",
"text": "כתוב פונקציה רקורסיבית `time_s_up(n, k, d, curr_sum=0)` שמקבלת שלמים חיוביים `n, k` וספרה `d`. הפונקציה מחפשת את `d` בין הספרות של `n`, מימין לשמאל, וממשיכה כל עוד סכום הספרות שנבדקו לא עובר את `k`. אם הסכום עובר את `k` היא עוצרת, מדפיסה הודעה ומחזירה `False`. אם מצאה את `d` היא מחזירה `True`, אחרת `False`. אסור להפוך את `n` למחרוזת ואסור להשתמש בלולאות.",
"level": 5,
"starter": "def time_s_up(n, k, d, curr_sum=0):\n    ",
"solution": "def time_s_up(n, k, d, curr_sum=0):\n    if n == 0:\n        return False\n    digit = n % 10\n    new_sum = curr_sum + digit\n    if new_sum > k:\n        print(\"Search stopped: Sum of digits checked exceeds\", k)\n        return False\n    if digit == d:\n        return True\n    return time_s_up(n // 10, k, d, new_sum)\n",
"forbidden": [
"str"
],
"constraints": [
"בלי לולאות",
"בלי `str`"
],
"tests": [
{
"call": "time_s_up(12435, 7, 3)",
"expected": "False"
},
{
"call": "time_s_up(19534, 15, 9)",
"expected": "False"
},
{
"call": "time_s_up(28635, 10, 8)",
"expected": "False"
},
{
"call": "time_s_up(45672, 30, 1)",
"expected": "False"
},
{
"call": "time_s_up(87432, 3, 2)",
"expected": "True"
}
],
"hints": [
"הספרה הימנית היא `n % 10`, והשאר הוא `n // 10`.",
"קודם מחשבים `new_sum = curr_sum + digit` ובודקים אם עבר את `k`. רק אחר כך בודקים אם `digit == d`.",
"מקרה בסיס: `n == 0`, נגמרו הספרות."
]
},
{
"id": "review_r4",
"type": "predict",
"src": "likeTST, שאלה 3",
"text": "מה יודפס? (הפתרון הרשמי)",
"level": 4,
"code": "def time_s_up(n, k, d, curr_sum=0):\n    if n == 0:\n        return False\n    digit = n % 10\n    new_sum = curr_sum + digit\n    if new_sum > k:\n        print(\"Search stopped: Sum of digits checked exceeds\", k)\n        return False\n    if digit == d:\n        return True\n    return time_s_up(n // 10, k, d, new_sum)\n\nprint(time_s_up(12435, 7, 3))\nprint(time_s_up(87432, 3, 2))",
"hints": [
"ב־12435 הספרות מימין: 5, 3... הסכום 5 ואז 8."
],
"answer": "Search stopped: Sum of digits checked exceeds 7\nFalse\nTrue"
}
]
},
{
"title": "פונקציות, מילונים וקבוצות",
"goal": "לבנות מילון או קבוצה לפי כלל, כולל פונקציה שמתקבלת כפרמטר.",
"explain": "בשאלות האלה עוברים על האוסף פעם אחת (לרוב עם `enumerate`), ולכל איבר מחשבים מפתח לפי הכלל. כדאי לבדוק את הפתרון על הדוגמאות שבשאלה.",
"exercises": [
{
"id": "review_d1",
"type": "code",
"src": "More Examples1 (הרצאה 14)",
"text": "כתוב פונקציה `create_dict(liz, fn)` שמקבלת רשימה `liz` ופונקציה `fn`, ומחזירה מילון של תתי רשימות (כערכים) שיחד מכילות את כל איברי `liz`. המפתח של כל תת רשימה הוא הערך ש־`fn` מחזירה על כל אחד מאיבריה.",
"level": 4,
"starter": "def create_dict(liz, fn):\n    ",
"solution": "def create_dict(liz, fn):\n    my_dict = {}\n    for x in liz:\n        key = fn(x)\n        if key in my_dict:\n            my_dict[key].append(x)\n        else:\n            my_dict[key] = [x]\n    return my_dict\n",
"tests": [
{
"call": "create_dict([11, 27, 18, 46], lambda x: x // 10)",
"expected": "{1: [11, 18], 2: [27], 4: [46]}"
},
{
"call": "create_dict(range(-2, 4), lambda x: x * x)",
"expected": "{4: [-2, 2], 1: [-1, 1], 0: [0], 9:[3]}"
}
],
"hints": [
"לכל `x`: `key = fn(x)`.",
"אם המפתח כבר במילון מוסיפים לרשימה שלו, אחרת יוצרים רשימה חדשה `[x]`."
]
},
{
"id": "review_d2",
"type": "code",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה ב6",
"text": "כתוב פונקציה `f6(st)` שמקבלת מחרוזת של 0 ו־1, ומחזירה קבוצה של מספרים שלמים. עוברים על המחרוזת משמאל לימין. לספרה הראשונה: אם היא 0 נכנס המספר הזוגי מבין `len(st)` ו־`len(st)+1`, ואם היא 1 נכנס האי זוגי מביניהם. לכל ספרה אחרת: נסמן ב־`last` את המספר האחרון שנכנס. אם הספרה 0 נכנס הזוגי מבין `last+1` ו־`last+2`, ואם היא 1 נכנס האי זוגי מביניהם.\n\nדוגמאות: `f6('101')` מחזירה `{3, 4, 5}`, `f6('01')` מחזירה `{2, 3}`, `f6('')` מחזירה קבוצה ריקה.",
"level": 5,
"starter": "def f6(st):\n    ",
"solution": "def f6(st):\n    n=len(st)\n    liz=[]\n    for i, j in enumerate(st):\n        if i == 0:  # 1st digit from the string\n            if n%2 == int(j) :\n                liz.append(n)\n            else :\n                liz.append(n+1)\n            last = liz[-1]\n        else:  # the other digits from the string\n            if last%2 == int(j):\n                liz.append(last+2)\n            else :\n                liz.append(last+1)\n            last = liz[-1]\n    return set(liz)\n",
"tests": [
{
"call": "f6('101')",
"expected": "{3, 4, 5}"
},
{
"call": "f6('10')",
"expected": "{3, 4}"
},
{
"call": "f6('01')",
"expected": "{2, 3}"
},
{
"call": "f6('1')",
"expected": "{1}"
},
{
"call": "f6('0')",
"expected": "{2}"
},
{
"call": "f6('')",
"expected": "set()"
},
{
"call": "f6('0101')",
"expected": "{4, 5, 6, 7}"
},
{
"call": "f6('0010')",
"expected": "{4, 6, 7, 8}"
},
{
"call": "f6('0010011')",
"expected": "{8, 10, 11, 12, 14, 15, 17}"
},
{
"call": "f6('1110110')",
"expected": "{7, 9, 11, 12, 13, 15, 16}"
},
{
"call": "f6('00101011')",
"expected": "{8, 10, 11, 12, 13, 14, 15, 17}"
}
],
"hints": [
"\"הזוגי מבין `n` ו־`n+1`\": אם `n % 2 == 0` זה `n`, אחרת `n+1`. אותו דבר לאי זוגי עם `n % 2 == 1`.",
"אפשר לכתוב את שני המקרים יחד: אם `n % 2 == int(j)` נכנס `n`, אחרת `n+1`.",
"אחרי הספרה הראשונה: אם `last % 2 == int(j)` נכנס `last+2`, אחרת `last+1`."
],
"explain": "בקובץ הדוגמאות הפונקציה נקראת `f5`, ויש שם פעמיים `'101'`. הדוגמה השנייה (`{4,6,7}`) מתאימה בעצם למחרוזת `'001'`."
},
{
"id": "review_d3",
"type": "code",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה ב7",
"text": "נייצג `tuple` של מספרים שלמים אי שליליים על ידי מחרוזת של 0 ו־1: לכל מספר ב־`tuple`, אם הוא זוגי מצרפים `0` ואם הוא אי זוגי מצרפים `1`, משמאל לימין. למשל `(11, 32, 41, 51)` הופך ל־`'1011'`, ו־`()` הופך למחרוזת ריקה.\n\nכתוב פונקציה `f7(L)` שמקבלת רשימה `L` שאיבריה הם `tuple`ים ו/או קבוצות (`set`) שאיבריהן `tuple`ים. הפונקציה מחזירה מילון `D` שהערכים שלו הם ה־`tuple`ים מ־`L`. המפתח של כל `tuple` הוא `tuple` של שני איברים: המחרוזת של 0 ו־1 שמייצגת אותו, והאינדקס שלו ב־`L` (אם הוא בתוך קבוצה, האינדקס של הקבוצה ב־`L`).\n\nכתוב גם פונקציית עזר `f7_1(tup, ind)` שמחזירה את המפתח של `tup`, והשתמש בה בתוך `f7`.\n\nדוגמה: `f7([])` מחזירה `{}`, ועבור `L1 = [(), (1,), (1, 2, 3), {(2, 3), (), (7,)}, set(), (4, 5)]` מתקבל `{('', 0): (), ('1', 1): (1,), ('101', 2): (1, 2, 3), ('01', 3): (2, 3), ('1', 3): (7,), ('', 3): (), ('01', 5): (4, 5)}`.",
"level": 5,
"starter": "def f7(L):\n    \n\ndef f7_1(tup, ind):\n    ",
"solution": "def f7(L):\n    D = {}\n    if len(L) == 0:\n        return D\n    for ind,tup in enumerate(L):\n        if isinstance(tup, tuple):\n            D[f7_1(tup, ind)] = tup\n        elif isinstance(tup, set) and len(tup) != 0 :\n            for t in tup:\n                D[f7_1(t, ind)] = t\n    return D\n\ndef f7_1(tup, ind):\n    kstr = ''\n    if len(tup) == 0:\n        return ('', ind)\n    else:\n        for n in tup:\n            kstr += str(n % 2)\n        return kstr, ind\n",
"tests": [
{
"call": "f7([])",
"expected": "{}"
},
{
"call": "f7([(), (1,), (1, 2, 3), {(2, 3), (), (7,)}, set(), (4, 5)])",
"expected": "{('', 0): (), ('1', 1): (1,), ('101', 2): (1, 2, 3), ('01', 3): (2, 3), ('1', 3): (7,), ('', 3): (), ('01', 5): (4, 5)}"
},
{
"call": "f7_1((11, 32, 41, 51), 4)",
"expected": "('1011', 4)"
},
{
"call": "f7_1((), 0)",
"expected": "('', 0)"
}
],
"hints": [
"עבור על `L` עם `enumerate` כדי לקבל גם את האינדקס.",
"בדוק עם `isinstance(tup, tuple)` או `isinstance(tup, set)`. בקבוצה עוברים על כל `tuple` שבתוכה עם אותו אינדקס.",
"ב־`f7_1`: לכל מספר מוסיפים `str(n % 2)`."
]
}
]
},
{
"title": "ברמת מבחן",
"goal": "שאלות מעקב קשות: `list comprehension` מקונן ומחלקה עם מתודות קסם.",
"explain": "במחלקה עם מתודות קסם בודקים בדיוק מה כל מתודה מחזירה ואם היא משנה את `self`. כאן `__mul__` משנה את `self.data` במקום, וזה משפיע על כל מה שבא אחריה.",
"exercises": [
{
"id": "review_x1",
"type": "code",
"src": "RevisionQuestions.py (הרצאה 14)",
"text": "כתוב פונקציה `pythagoreanTriples(n)` שמקבלת מספר חיובי `n` ומחזירה רשימה של כל השלשות הפיתגוריות `(a, b, c)` כך ש־`a**2 + b**2 == c**2` ו־`a < b < c < n`, ממוינות לפי `a`, אחר כך `b`, אחר כך `c`. כתוב אותה בשורה אחת עם `list comprehension`.",
"level": 4,
"starter": "def pythagoreanTriples(n):\n    return ",
"solution": "def pythagoreanTriples(n):\n    return [(a,b,c) for a in range(1,n) for b in range(a+1,n) for c in range(b+1,n) if a**2 + b**2 == c**2]\n",
"tests": [
{
"call": "pythagoreanTriples(14)",
"expected": "[(3, 4, 5), (5, 12, 13), (6, 8, 10)]"
},
{
"call": "pythagoreanTriples(5)",
"expected": "[]"
},
{
"call": "pythagoreanTriples(55)",
"expected": "[(3, 4, 5), (5, 12, 13), (6, 8, 10), (7, 24, 25), (8, 15, 17), (9, 12, 15), (9, 40, 41), (10, 24, 26), (12, 16, 20), (12, 35, 37), (14, 48, 50), (15, 20, 25), (15, 36, 39), (16, 30, 34), (18, 24, 30), (20, 21, 29), (20, 48, 52), (21, 28, 35), (24, 32, 40), (24, 45, 51), (27, 36, 45), (28, 45, 53), (30, 40, 50)]"
}
],
"hints": [
"שלוש לולאות `for` בתוך ה־`comprehension`: `b` מתחיל מ־`a+1`, ו־`c` מתחיל מ־`b+1`.",
"התנאי בסוף: `if a**2 + b**2 == c**2`."
]
},
{
"id": "review_x2",
"type": "predict",
"src": "More Examples1 (הרצאה 14)",
"text": "מה יודפס? (המחלקה `A` מ־`More Examples1`. כל שורה מדפיסה את הביטוי שבקובץ)",
"level": 5,
"code": "class A:\n    def __init__(self,data):\n        self.data=list(data)\n\n    def __mul__(self, scalar):\n        for i in range(len(self.data)):\n            self.data[i] *= scalar\n        return self.data\n\n    def __add__(self,other):\n        return self.data + other.data\n\n    def __eq__(self,other):\n        return self.data == other.data\n\n    def __sub__(self,other):\n        res = []\n        for i in range(len(self.data)):\n            res.append(self.data[i]-other.data[i])\n        return res # new list\n\n    def __truediv__(self,scalar):\n        res=[]\n        for i in self.data:\n            res.append(i/t)\n        return res # new list\n\n    def __repr__(self):\n        return f\"{self.data}\"\n\nx=A([1,2])\ny=A([3,4])\nz=A([2,4])\nv=A([1,2])\nt=3\nprint(x+y)\nprint(x*t)\nprint(x/3)\nprint(x*t)\nprint(x==v)\nprint(x-y)\nprint(y)\nprint(x)",
"hints": [
"`__mul__` משנה את `self.data` עצמו ומחזיר אותו. אחרי `x*t` הרשימה של `x` כבר `[3, 6]`.",
"`x/3` מחלק ב־`t` הגלובלי, שהוא גם 3.",
"אחרי `x*t` בפעם השנייה `x` כבר לא שווה ל־`v`."
],
"answer": "[1, 2, 3, 4]\n[3, 6]\n[1.0, 2.0]\n[9, 18]\nFalse\n[6, 14]\n[3, 4]\n[9, 18]"
},
{
"id": "review_x3",
"type": "match",
"src": "More Examples1 (הרצאה 14)",
"text": "אחרי השורות `x+y`, `x*t`, `x/3`, `x*t` שבקובץ, מה הערך של כל ביטוי?",
"level": 5,
"setup": "class A:\n    def __init__(self,data):\n        self.data=list(data)\n\n    def __mul__(self, scalar):\n        for i in range(len(self.data)):\n            self.data[i] *= scalar\n        return self.data\n\n    def __add__(self,other):\n        return self.data + other.data\n\n    def __eq__(self,other):\n        return self.data == other.data\n\n    def __sub__(self,other):\n        res = []\n        for i in range(len(self.data)):\n            res.append(self.data[i]-other.data[i])\n        return res # new list\n\n    def __truediv__(self,scalar):\n        res=[]\n        for i in self.data:\n            res.append(i/t)\n        return res # new list\n\n    def __repr__(self):\n        return f\"{self.data}\"\n\nx=A([1,2])\ny=A([3,4])\nz=A([2,4])\nv=A([1,2])\nt=3\nx+y\nx*t\nx/3\nx*t\n",
"items": [
{
"prompt": "x.data",
"answer": "[9, 18]"
},
{
"prompt": "v.data",
"answer": "[1, 2]"
},
{
"prompt": "x == v",
"answer": "False"
},
{
"prompt": "z - x",
"answer": "[-7, -14]"
}
],
"hints": [
"כל `x*t` כופל את `x.data` ב־3 במקום."
]
},
{
"id": "review_x4",
"type": "predict",
"src": "שאלות כלליות 1 (הרצאה 14), שאלה א4",
"text": "מה יודפס? (הערכים מהפתרון הרשמי)",
"level": 5,
"code": "x = 'a'\ny = 1\nz = 2\nt = 'b'\nL = []\ndef f3( t, L = [x], L1 = []):\n    L1 = [[L]]\n    t = [t]\n    L1.append(t)\n    return L1[len(L)]\n\nL = [y]\nprint( f3(t)[0][0])\nL.append(z)\nprint (L)\nprint(f3('xyz'))",
"hints": [
"`L` שבתוך `f3` הוא ברירת המחדל `[x]`, לא ה־`L` הגלובלי.",
"השורה האחרונה מדפיסה את כל `L1[1]`, כלומר `[t]`."
],
"answer": "b\n[1, 2]\n['xyz']"
}
]
}
]
}
]
};
