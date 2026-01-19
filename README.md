
# Project Vacations - Full Stack App (TypeScript, React, Node.js, MySQL2)

פרויקט ניהול חופשות למשתמשים ומנהלים, כולל הרשמה, התחברות, מעקב אחרי חופשות, הוספה/עריכה/מחיקה (למנהל בלבד), גרפים ודו"חות.

---

## 📦 טכנולוגיות
- Frontend: React + TypeScript
- Backend: Node.js + Express + TypeScript
- Database: MySQL (עם mysql2)
- Styles: CSS / Bootstrap
- גרפים: Recharts
- Auth: JWT + bcrypt
- תמונות: multer

---

## 📁 מבנה הפרויקט

```
Project-Vacations-main/
│
├── Backend/
│   ├── src/
│   │   ├── 1-assets/             # תמונות וקבצים סטטיים
│   │   ├── 2-utils/              # קונפיגורציה, גישה למסד (dal.ts)
│   │   ├── 3-middleware/         # בדיקות הרשאות, שגיאות
│   │   ├── 4-models/             # מבני נתונים וטעויות
│   │   ├── 5-services/           # לוגיקה עסקית
│   │   └── 6-controllers/        # ניהול נתיבי API
│   └── .env                      # משתני סביבה
│
├── Frontend/
│   ├── src/
│   │   ├── Components/           # קומפוננטות React
│   │   └── index.tsx            # נקודת כניסה
│   └── public/
│
└── README.md
```

---

## ⚙️ התקנה והרצה מקומית

### 1. בסיס נתונים (MySQL)
- צרי בסיס נתונים בשם `vacations`
- ודאי שיש לך משתמש וסיסמה מתאימים
- בטבלת `users`, `vacations`, `followers` – צרי מינימום 12 חופשות

### 2. הפעלת ה־Backend

```bash
cd Backend
npm install
npm start
```

(אם אין nodemon, התקיני עם `npm install -g nodemon`)

### 3. הפעלת ה־Frontend

```bash
cd Frontend
npm install
npm start
```

---

## 🌐 קישורים

- דף כניסה: `/login`
- דף רישום: `/register`
- דף חופשות: `/vacations`
- דף ניהול (Admin): `/admin`
- דף גרפים: `/chart`

---

## ✨ Extra

- ניתן להוריד דו"ח CSV עם יעד וכמות עוקבים
- הממשק משתנה לפי תפקיד המשתמש
- כולל עיצוב רספונסיבי וכפתורי פילטר חכמים

---

בהצלחה! 🚀


---

## 🐳 הרצה עם Docker

### 1. ודא ש-Docker מותקן

- https://www.docker.com/products/docker-desktop/

### 2. הפעלת הפרויקט

```bash
docker-compose up --build
```

### 3. הרצה

- backend: http://localhost:4000
- MySQL: נגיש בפורט 3306 עם משתמש root וסיסמה password

📌 ודא שקובץ `.env` שלך תואם:
```
DB_HOST=db
DB_USER=root
DB_PASSWORD=password
DB_NAME=vacations
```

---



### 🎨 Frontend (React)

ה־Frontend ירוץ אוטומטית על פורט 3000 עם NGINX:
- http://localhost:3000

---

## 🖥️ גישה מהירה לכל החלקים

| רכיב | URL |
|------|-----|
| ממשק משתמש (React) | http://localhost:3000 |
| שרת API (Node.js) | http://localhost:4000 |
| מסד נתונים (MySQL) | פורט 3306 (ללא UI) |

