import { useState, useEffect, useRef, useCallback } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import {
  Users, UserPlus, Search, Settings, LogOut, Bell, Moon, Sun,
  Download, Upload, Printer, QrCode, Shield, Activity, Globe,
  ChevronDown, ChevronRight, Filter, Eye, Edit, Trash2,
  BarChart2, PieChart as PieIcon, TrendingUp, MapPin, Home,
  FileText, Database, Key, Menu, X, Check, AlertCircle,
  Camera, Phone, Mail, Calendar, BookOpen, Award, Layers,
  RefreshCw, Lock, Unlock, ArrowUp, ArrowDown, MoreVertical,
  Star, Zap, Clock, Hash, Copy, Share2, CreditCard, User
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  en: {
    appName: "MQW Data Management System",
    dashboard: "Dashboard", registration: "Registration", records: "Records",
    analytics: "Analytics", settings: "Settings", logout: "Logout",
    totalRecords: "Total Records", todayReg: "Today's Registrations",
    weeklyReg: "Weekly Registrations", monthlyReg: "Monthly Registrations",
    maleCount: "Male", femaleCount: "Female", avgFamily: "Avg. Family Size",
    searchPlaceholder: "Search by name, ID, phone, document...",
    addNew: "Add New Record", export: "Export", filter: "Filter",
    name: "Full Name", age: "Age", gender: "Gender", phone: "Phone",
    email: "Email", location: "Location", district: "District",
    region: "Region", dob: "Date of Birth", status: "Marital Status",
    occupation: "Occupation", education: "Education", familySize: "Family Size",
    nationalId: "National ID", passport: "Passport No.", address: "Address",
    emergency: "Emergency Contact", notes: "Notes", save: "Save Record",
    cancel: "Cancel", edit: "Edit", delete: "Delete", print: "Print",
    viewProfile: "View Profile", generateCard: "ID Card",
    language: "Language", theme: "Theme", darkMode: "Dark Mode",
    lightMode: "Light Mode", welcome: "Welcome back,",
    recentActivity: "Recent Activity", quickStats: "Quick Stats",
    male: "Male", female: "Female", other: "Other",
    single: "Single", married: "Married", divorced: "Divorced", widowed: "Widowed",
    login: "Login", password: "Password", pin: "PIN Login",
    enterPin: "Enter 4-digit PIN", loginBtn: "Sign In",
    adminRole: "Administrator", userRole: "Staff User",
    activityLog: "Activity Log", backup: "Backup", notifications: "Notifications",
    profile: "Profile", idCard: "ID Card", qrCode: "QR Code",
    downloadPNG: "Download PNG", downloadPDF: "Download PDF",
    printCard: "Print Card", close: "Close",
    recordCreated: "Record created successfully",
    confirmDelete: "Are you sure you want to delete this record?",
    country: "Country", photo: "Profile Photo",
    orgName: "Organization Name", colorScheme: "Color Scheme",
    backupNow: "Backup Now", restoreBackup: "Restore Backup",
    lastBackup: "Last Backup",
  },
  so: {
    appName: "Nidaamka Maareynta Xogta MQW",
    dashboard: "Xaashida", registration: "Diiwaan-gelinta", records: "Diiwaannada",
    analytics: "Falanqaynta", settings: "Goobaha", logout: "Ka Bax",
    totalRecords: "Wadarta Diiwaannada", todayReg: "Diiwaan-gelinta Maanta",
    weeklyReg: "Usbuucii", monthlyReg: "Bishii", maleCount: "Lab", femaleCount: "Dheddig",
    avgFamily: "Xejm Qoyska Dhex-dhexaad", searchPlaceholder: "Raadi magac, aqoon, taleefan...",
    addNew: "Ku Dar Diiwaanka Cusub", export: "Dhoofin", filter: "Shaandhayn",
    name: "Magaca Buuxa", age: "Da'da", gender: "Jinsiga", phone: "Taleefanka",
    email: "Iimaylka", location: "Goobta", district: "Degmada",
    region: "Gobolka", dob: "Taariikhda Dhalashada", status: "Xaaladda Aroosta",
    occupation: "Shaqada", education: "Waxbarashada", familySize: "Tirada Qoyska",
    nationalId: "Aqoonsiga Qaranka", passport: "Lambarka Pasaboorka", address: "Cinwaanka",
    emergency: "Xiriirka Xaaladaha Deg-Deg", notes: "Xusuusinta", save: "Kaydi Diiwaanka",
    cancel: "Jooji", edit: "Wax Ka Beddel", delete: "Tirtir", print: "Daabac",
    viewProfile: "Arag Xogta", generateCard: "Kaadhka Aqoonsiga",
    language: "Luqadda", theme: "Muuqaalka", darkMode: "Mugdiga", lightMode: "Iftiinka",
    welcome: "Ku soo dhawoow,", recentActivity: "Dhaqdhaqaaqa Dhawaan",
    quickStats: "Xogta Deg-Deg", male: "Lab", female: "Dheddig", other: "Kale",
    single: "Guursan Waayo", married: "Guuran", divorced: "Furay", widowed: "Carmal/Armal",
    login: "Gal", password: "Furaha Sirta", pin: "Gelitaanka PIN",
    enterPin: "Geli PIN 4 Astaame ah", loginBtn: "Soo Gal",
    adminRole: "Maamulaha", userRole: "Xogta Shaqaalaha",
    activityLog: "Diiwaanka Dhaqdhaqaaqa", backup: "Kaydinta", notifications: "Ogeysiisyada",
    profile: "Xogta Shakhsiga", idCard: "Kaadhka Aqoonsiga", qrCode: "Lambarka QR",
    downloadPNG: "Soo Deji PNG", downloadPDF: "Soo Deji PDF",
    printCard: "Daabac Kaadhka", close: "Xir",
    recordCreated: "Diiwaanka si guul leh ayaa loo abuuray",
    confirmDelete: "Ma hubtaa inaad tirtireyso diiwaankan?",
    country: "Dalka", photo: "Sawirka Shakhsiga",
    orgName: "Magaca Hay'adda", colorScheme: "Midabka Nidaamka",
    backupNow: "Kaydi Hadda", restoreBackup: "Soo Ceeli Kaydinta",
    lastBackup: "Kaydintii Ugu Dambeysay",
  },
  ar: {
    appName: "نظام إدارة البيانات MQW",
    dashboard: "لوحة التحكم", registration: "التسجيل", records: "السجلات",
    analytics: "التحليلات", settings: "الإعدادات", logout: "تسجيل الخروج",
    totalRecords: "إجمالي السجلات", todayReg: "تسجيلات اليوم",
    weeklyReg: "تسجيلات الأسبوع", monthlyReg: "تسجيلات الشهر",
    maleCount: "ذكور", femaleCount: "إناث", avgFamily: "متوسط حجم الأسرة",
    searchPlaceholder: "البحث بالاسم أو الهوية أو الهاتف...",
    addNew: "إضافة سجل جديد", export: "تصدير", filter: "تصفية",
    name: "الاسم الكامل", age: "العمر", gender: "الجنس", phone: "الهاتف",
    email: "البريد الإلكتروني", location: "الموقع", district: "المنطقة",
    region: "الإقليم", dob: "تاريخ الميلاد", status: "الحالة الاجتماعية",
    occupation: "المهنة", education: "التعليم", familySize: "حجم الأسرة",
    nationalId: "رقم الهوية الوطنية", passport: "رقم جواز السفر", address: "العنوان",
    emergency: "جهة اتصال الطوارئ", notes: "ملاحظات", save: "حفظ السجل",
    cancel: "إلغاء", edit: "تعديل", delete: "حذف", print: "طباعة",
    viewProfile: "عرض الملف", generateCard: "بطاقة الهوية",
    language: "اللغة", theme: "المظهر", darkMode: "الوضع الداكن", lightMode: "الوضع الفاتح",
    welcome: "مرحباً بعودتك،", recentActivity: "النشاط الأخير", quickStats: "إحصائيات سريعة",
    male: "ذكر", female: "أنثى", other: "آخر",
    single: "أعزب", married: "متزوج", divorced: "مطلق", widowed: "أرمل",
    login: "تسجيل الدخول", password: "كلمة المرور", pin: "تسجيل الدخول بـ PIN",
    enterPin: "أدخل رمز PIN من 4 أرقام", loginBtn: "دخول",
    adminRole: "مدير النظام", userRole: "موظف",
    activityLog: "سجل النشاط", backup: "النسخ الاحتياطي", notifications: "الإشعارات",
    profile: "الملف الشخصي", idCard: "بطاقة الهوية", qrCode: "رمز QR",
    downloadPNG: "تحميل PNG", downloadPDF: "تحميل PDF",
    printCard: "طباعة البطاقة", close: "إغلاق",
    recordCreated: "تم إنشاء السجل بنجاح",
    confirmDelete: "هل أنت متأكد من حذف هذا السجل؟",
    country: "البلد", photo: "صورة الملف الشخصي",
    orgName: "اسم المنظمة", colorScheme: "نظام الألوان",
    backupNow: "نسخ احتياطي الآن", restoreBackup: "استعادة النسخة",
    lastBackup: "آخر نسخة احتياطية",
  }
};

const COLOR_SCHEMES = {
  blue:   { primary: "#2563eb", secondary: "#1d4ed8", accent: "#60a5fa", light: "#dbeafe" },
  green:  { primary: "#059669", secondary: "#047857", accent: "#34d399", light: "#d1fae5" },
  purple: { primary: "#7c3aed", secondary: "#6d28d9", accent: "#a78bfa", light: "#ede9fe" },
  teal:   { primary: "#0d9488", secondary: "#0f766e", accent: "#2dd4bf", light: "#ccfbf1" },
  orange: { primary: "#ea580c", secondary: "#c2410c", accent: "#fb923c", light: "#fed7aa" },
};

const SAMPLE_PERSONS = [
  { id: "MQW-000001", name: "Abdi Hassan Mohamed", age: 34, gender: "Male", phone: "+252 61 234 5678", email: "abdi@example.com", location: "Mogadishu", district: "Hodan", region: "Banaadir", country: "Somalia", dob: "1990-03-15", status: "Married", occupation: "Teacher", education: "Bachelor's", familySize: 5, nationalId: "SO-123456", passport: "A1234567", address: "Street 5, House 12", emergency: "Fadumo Hassan +252612345679", notes: "Active member", regDate: "2024-01-10", photo: null, verified: true },
  { id: "MQW-000002", name: "Faadumo Ali Warsame", age: 28, gender: "Female", phone: "+252 61 876 5432", email: "faadumo@example.com", location: "Hargeisa", district: "Ahmed Dhagah", region: "Woqooyi Galbeed", country: "Somalia", dob: "1996-07-22", status: "Single", occupation: "Nurse", education: "Diploma", familySize: 3, nationalId: "SO-234567", passport: "B2345678", address: "Block 3, Road 7", emergency: "Ali Warsame +252618765431", notes: "", regDate: "2024-02-14", photo: null, verified: true },
  { id: "MQW-000003", name: "Mohamed Abdirahman Jama", age: 45, gender: "Male", phone: "+252 61 111 2233", email: "m.jama@example.com", location: "Kismayo", district: "Central", region: "Jubaland", country: "Somalia", dob: "1979-11-08", status: "Married", occupation: "Engineer", education: "Master's", familySize: 7, nationalId: "SO-345678", passport: "C3456789", address: "Port Area, Bldg 4", emergency: "Halimo Jama +252611112234", notes: "Senior record", regDate: "2024-03-01", photo: null, verified: false },
  { id: "MQW-000004", name: "Hodan Osman Nuur", age: 22, gender: "Female", phone: "+252 61 555 6677", email: "hodan@example.com", location: "Baidoa", district: "Baidoa Central", region: "South West", country: "Somalia", dob: "2002-05-30", status: "Single", occupation: "Student", education: "Secondary", familySize: 6, nationalId: "SO-456789", passport: "", address: "University Road", emergency: "Osman Nuur +252615556678", notes: "", regDate: "2024-03-20", photo: null, verified: true },
  { id: "MQW-000005", name: "Khalid Ibrahim Farah", age: 39, gender: "Male", phone: "+252 61 999 0011", email: "khalid@example.com", location: "Mogadishu", district: "Wadajir", region: "Banaadir", country: "Somalia", dob: "1985-09-12", status: "Divorced", occupation: "Business Owner", education: "Bachelor's", familySize: 4, nationalId: "SO-567890", passport: "D4567890", address: "Market Street 22", emergency: "Maryam Ibrahim +252619990012", notes: "Business record", regDate: "2024-04-05", photo: null, verified: true },
  { id: "MQW-000006", name: "Amina Yusuf Hassan", age: 31, gender: "Female", phone: "+252 61 333 4455", email: "amina@example.com", location: "Garowe", district: "Garowe Central", region: "Nugaal", country: "Somalia", dob: "1993-01-18", status: "Married", occupation: "Accountant", education: "Bachelor's", familySize: 5, nationalId: "SO-678901", passport: "E5678901", address: "New Town Block 8", emergency: "Yusuf Hassan +252613334456", notes: "", regDate: "2024-04-18", photo: null, verified: true },
];

const ACTIVITY_LOG = [
  { id: 1, action: "Record Created", user: "Admin", target: "MQW-000006 - Amina Yusuf Hassan", time: "2 mins ago", type: "create" },
  { id: 2, action: "Record Updated", user: "Staff01", target: "MQW-000003 - Mohamed Abdirahman", time: "15 mins ago", type: "update" },
  { id: 3, action: "Export PDF", user: "Admin", target: "Monthly Report - April 2024", time: "1 hour ago", type: "export" },
  { id: 4, action: "Login", user: "Staff01", target: "Device: Chrome / Windows", time: "2 hours ago", type: "login" },
  { id: 5, action: "Record Deleted", user: "Admin", target: "MQW-000007 (test entry)", time: "3 hours ago", type: "delete" },
  { id: 6, action: "Backup Created", user: "System", target: "Auto Backup - 04/18/2024", time: "6 hours ago", type: "backup" },
];

const MONTHLY_DATA = [
  { month: "Jan", registrations: 42, male: 25, female: 17 },
  { month: "Feb", registrations: 58, male: 30, female: 28 },
  { month: "Mar", registrations: 73, male: 40, female: 33 },
  { month: "Apr", registrations: 61, male: 34, female: 27 },
  { month: "May", registrations: 89, male: 51, female: 38 },
  { month: "Jun", registrations: 94, male: 55, female: 39 },
];

const REGION_DATA = [
  { name: "Banaadir", value: 145, color: "#2563eb" },
  { name: "Woqooyi Galbeed", value: 89, color: "#059669" },
  { name: "Jubaland", value: 67, color: "#7c3aed" },
  { name: "South West", value: 54, color: "#ea580c" },
  { name: "Nugaal", value: 38, color: "#0d9488" },
];

const STATUS_DATA = [
  { name: "Married", value: 210, color: "#2563eb" },
  { name: "Single", value: 156, color: "#059669" },
  { name: "Divorced", value: 45, color: "#ea580c" },
  { name: "Widowed", value: 32, color: "#7c3aed" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const generateId = () => `MQW-${String(Math.floor(Math.random() * 900000) + 100000)}`;

const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-GB") : "—";

const getInitials = (name) => name?.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase() || "??";

const avatarColors = ["#2563eb","#059669","#7c3aed","#0d9488","#ea580c","#dc2626","#0891b2"];
const getAvatarColor = (id) => avatarColors[id?.charCodeAt(4) % avatarColors.length] || "#2563eb";

// Simple QR-like SVG pattern
const MiniQR = ({ value, size = 80 }) => {
  const hash = (value || "").split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const cells = Array.from({ length: 7 * 7 }, (_, i) => ((hash * (i + 1) * 31) % 7) < 3);
  const cell = size / 7;
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <rect width={size} height={size} fill="white" rx="4" />
      {cells.map((on, i) => on && (
        <rect key={i} x={(i % 7) * cell + 1} y={Math.floor(i / 7) * cell + 1}
          width={cell - 1} height={cell - 1} fill="#1a1a2e" rx="1" />
      ))}
      <rect x={1} y={1} width={cell * 2} height={cell * 2} fill="none" stroke="#1a1a2e" strokeWidth="2" />
      <rect x={size - cell * 2 - 1} y={1} width={cell * 2} height={cell * 2} fill="none" stroke="#1a1a2e" strokeWidth="2" />
      <rect x={1} y={size - cell * 2 - 1} width={cell * 2} height={cell * 2} fill="none" stroke="#1a1a2e" strokeWidth="2" />
    </svg>
  );
};

// ─── ID CARD COMPONENT ────────────────────────────────────────────────────────
const IDCard = ({ person, scheme, orgName }) => {
  const col = COLOR_SCHEMES[scheme] || COLOR_SCHEMES.blue;
  return (
    <div style={{
      width: 320, height: 200, borderRadius: 12, overflow: "hidden",
      boxShadow: "0 8px 32px rgba(0,0,0,0.25)", fontFamily: "'Segoe UI', sans-serif",
      background: `linear-gradient(135deg, ${col.primary} 0%, ${col.secondary} 60%, #1a1a2e 100%)`,
      color: "white", position: "relative", flexShrink: 0
    }}>
      {/* decorative circles */}
      <div style={{ position: "absolute", width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.07)", top: -40, right: -30 }} />
      <div style={{ position: "absolute", width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.05)", bottom: -20, left: 20 }} />
      {/* header bar */}
      <div style={{ background: "rgba(255,255,255,0.12)", padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: "blur(4px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: col.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>M</div>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>{orgName || "MQW Organization"}</span>
        </div>
        <span style={{ fontSize: 9, opacity: 0.8, letterSpacing: 1 }}>MEMBER CARD</span>
      </div>
      {/* body */}
      <div style={{ display: "flex", padding: "12px 14px", gap: 12, alignItems: "flex-start" }}>
        {/* avatar */}
        <div style={{ width: 64, height: 64, borderRadius: 8, background: getAvatarColor(person.id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, border: "2px solid rgba(255,255,255,0.3)", flexShrink: 0 }}>
          {getInitials(person.name)}
        </div>
        {/* info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2, marginBottom: 4, textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>{person.name}</div>
          <div style={{ fontSize: 10, opacity: 0.85, marginBottom: 2 }}>ID: <strong>{person.id}</strong></div>
          <div style={{ fontSize: 10, opacity: 0.85, marginBottom: 2 }}>{person.occupation}</div>
          <div style={{ fontSize: 10, opacity: 0.85 }}>{person.location}, {person.country}</div>
        </div>
        {/* QR */}
        <div style={{ flexShrink: 0 }}><MiniQR value={person.id} size={60} /></div>
      </div>
      {/* footer */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.25)", padding: "5px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 9, opacity: 0.7 }}>REG: {formatDate(person.regDate)}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {person.verified && <Check size={10} style={{ color: col.accent }} />}
          <span style={{ fontSize: 9, opacity: 0.7 }}>{person.verified ? "VERIFIED" : "PENDING"}</span>
        </div>
        <span style={{ fontSize: 9, opacity: 0.7 }}>{person.nationalId}</span>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [loginMode, setLoginMode] = useState("password"); // "password" | "pin"
  const [pinDigits, setPinDigits] = useState(["", "", "", ""]);
  const [pinAttempts, setPinAttempts] = useState(0);
  const [pinLocked, setPinLocked] = useState(false);
  const [lockTimer, setLockTimer] = useState(0);
  const [loginEmail, setLoginEmail] = useState("admin@mqw.org");
  const [loginPass, setLoginPass] = useState("admin123");
  const [loginError, setLoginError] = useState("");
  const [currentUser] = useState({ name: "Ahmed Omar", role: "admin", email: "admin@mqw.org" });

  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("en");
  const [scheme, setScheme] = useState("blue");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const [persons, setPersons] = useState(SAMPLE_PERSONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGender, setFilterGender] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("regDate");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const [showForm, setShowForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);
  const [viewPerson, setViewPerson] = useState(null);
  const [showIDCard, setShowIDCard] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  const [orgName, setOrgName] = useState("MQW Organization");
  const [notifOpen, setNotifOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "", age: "", gender: "Male", phone: "", email: "", dob: "",
    location: "", district: "", region: "", country: "Somalia",
    status: "Single", occupation: "", education: "Secondary",
    familySize: "", nationalId: "", passport: "", address: "",
    emergency: "", notes: "", verified: false
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const col = COLOR_SCHEMES[scheme] || COLOR_SCHEMES.blue;
  const isRTL = lang === "ar";

  // Theme
  const bg = dark ? "#0f1117" : "#f0f4f8";
  const card = dark ? "#1a1f2e" : "#ffffff";
  const cardBorder = dark ? "#2a2f45" : "#e2e8f0";
  const text = dark ? "#e2e8f0" : "#1a202c";
  const textMuted = dark ? "#8892a4" : "#718096";
  const sidebarBg = dark ? "#131720" : "#1e293b";
  const inputBg = dark ? "#252b3b" : "#f7fafc";
  const inputBorder = dark ? "#3a4255" : "#cbd5e0";

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Lock timer
  useEffect(() => {
    if (pinLocked && lockTimer > 0) {
      const t = setTimeout(() => setLockTimer(v => v - 1), 1000);
      return () => clearTimeout(t);
    } else if (lockTimer === 0 && pinLocked) {
      setPinLocked(false);
      setPinAttempts(0);
    }
  }, [pinLocked, lockTimer]);

  const handleLogin = () => {
    if (loginEmail === "admin@mqw.org" && loginPass === "admin123") {
      setAuthed(true);
    } else {
      setLoginError("Invalid credentials. Try admin@mqw.org / admin123");
    }
  };

  const handlePinInput = (idx, val) => {
    if (pinLocked) return;
    const next = [...pinDigits];
    next[idx] = val.replace(/\D/, "").slice(-1);
    setPinDigits(next);
    if (next.every(d => d !== "") ) {
      const pin = next.join("");
      if (pin === "1234") {
        setAuthed(true);
      } else {
        const attempts = pinAttempts + 1;
        setPinAttempts(attempts);
        if (attempts >= 3) {
          setPinLocked(true);
          setLockTimer(30);
          setPinDigits(["","","",""]);
          setLoginError("Too many attempts. Locked for 30 seconds.");
        } else {
          setPinDigits(["","","",""]);
          setLoginError(`Wrong PIN. ${3 - attempts} attempts left.`);
        }
      }
    }
  };

  const resetForm = () => setFormData({
    name: "", age: "", gender: "Male", phone: "", email: "", dob: "",
    location: "", district: "", region: "", country: "Somalia",
    status: "Single", occupation: "", education: "Secondary",
    familySize: "", nationalId: "", passport: "", address: "",
    emergency: "", notes: "", verified: false
  });

  const openAdd = () => { resetForm(); setEditingPerson(null); setShowForm(true); };
  const openEdit = (p) => { setFormData({ ...p }); setEditingPerson(p.id); setShowForm(true); };

  const saveRecord = () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      showToast("Name and Phone are required", "error"); return;
    }
    if (editingPerson) {
      setPersons(ps => ps.map(p => p.id === editingPerson ? { ...p, ...formData } : p));
      showToast("Record updated successfully");
    } else {
      const newP = { ...formData, id: generateId(), regDate: new Date().toISOString().slice(0, 10) };
      setPersons(ps => [newP, ...ps]);
      showToast(t.recordCreated);
    }
    setShowForm(false);
  };

  const deleteRecord = (id) => {
    setPersons(ps => ps.filter(p => p.id !== id));
    setDeleteConfirm(null);
    setViewPerson(null);
    showToast("Record deleted", "warning");
  };

  // Filtered / sorted persons
  const filtered = persons.filter(p => {
    const q = searchQuery.toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) ||
      p.phone.includes(q) || p.nationalId?.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q);
    const matchG = filterGender === "all" || p.gender === filterGender;
    const matchS = filterStatus === "all" || p.status === filterStatus;
    return matchQ && matchG && matchS;
  }).sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "name-desc") return b.name.localeCompare(a.name);
    if (sortBy === "age") return a.age - b.age;
    if (sortBy === "family") return b.familySize - a.familySize;
    return new Date(b.regDate) - new Date(a.regDate);
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const stats = {
    total: persons.length,
    male: persons.filter(p => p.gender === "Male").length,
    female: persons.filter(p => p.gender === "Female").length,
    today: persons.filter(p => p.regDate === new Date().toISOString().slice(0, 10)).length,
    weekly: persons.filter(p => {
      const d = new Date(p.regDate); const now = new Date();
      return (now - d) / 86400000 <= 7;
    }).length,
    monthly: persons.filter(p => {
      const d = new Date(p.regDate); const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length,
    avgFamily: (persons.reduce((s, p) => s + (parseInt(p.familySize) || 0), 0) / (persons.length || 1)).toFixed(1),
  };

  // ─── RENDER ────────────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, #0f1117 0%, #1a1f2e 50%, ${col.secondary}33 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', system-ui, sans-serif", padding: 16 }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${col.primary}, ${col.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: `0 0 40px ${col.primary}66` }}>
              <Database size={36} color="white" />
            </div>
            <h1 style={{ color: "white", fontSize: 22, fontWeight: 800, margin: 0 }}>MQW DMS</h1>
            <p style={{ color: "#8892a4", fontSize: 13, margin: "4px 0 0" }}>Data Management System</p>
          </div>

          <div style={{ background: "#1a1f2e", borderRadius: 20, padding: 32, border: "1px solid #2a2f45", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
            {/* Lang picker */}
            <div style={{ display: "flex", gap: 6, marginBottom: 24, justifyContent: "center" }}>
              {["en","so","ar"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{ padding: "4px 12px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: lang === l ? col.primary : "#252b3b", color: lang === l ? "white" : "#8892a4", transition: "all 0.2s" }}>
                  {l === "en" ? "EN" : l === "so" ? "SO" : "AR"}
                </button>
              ))}
            </div>

            {/* Mode tabs */}
            <div style={{ display: "flex", background: "#252b3b", borderRadius: 10, padding: 4, marginBottom: 24 }}>
              {["password","pin"].map(m => (
                <button key={m} onClick={() => { setLoginMode(m); setLoginError(""); setPinDigits(["","","",""]); }} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: loginMode === m ? col.primary : "transparent", color: loginMode === m ? "white" : "#8892a4", transition: "all 0.2s" }}>
                  {m === "password" ? t.password : t.pin}
                </button>
              ))}
            </div>

            {loginMode === "password" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <input value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="Email" style={{ background: "#252b3b", border: "1px solid #3a4255", borderRadius: 10, padding: "12px 14px", color: "white", fontSize: 14, outline: "none" }} />
                <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder={t.password} style={{ background: "#252b3b", border: "1px solid #3a4255", borderRadius: 10, padding: "12px 14px", color: "white", fontSize: 14, outline: "none" }} onKeyDown={e => e.key === "Enter" && handleLogin()} />
                {loginError && <div style={{ color: "#f87171", fontSize: 13, textAlign: "center" }}>{loginError}</div>}
                <button onClick={handleLogin} style={{ background: `linear-gradient(135deg, ${col.primary}, ${col.secondary})`, color: "white", border: "none", borderRadius: 10, padding: "12px", fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 4, boxShadow: `0 4px 20px ${col.primary}66` }}>
                  {t.loginBtn}
                </button>
                <p style={{ color: "#8892a4", fontSize: 12, textAlign: "center", margin: 0 }}>admin@mqw.org / admin123 · or PIN: 1234</p>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <p style={{ color: "#8892a4", fontSize: 13, marginBottom: 20 }}>{t.enterPin}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 20 }}>
                  {pinDigits.map((d, i) => (
                    <input key={i} id={`pin-${i}`} maxLength={1} value={d ? "●" : ""} readOnly
                      style={{ width: 52, height: 52, textAlign: "center", fontSize: 22, background: "#252b3b", border: `2px solid ${d ? col.primary : "#3a4255"}`, borderRadius: 12, color: "white", outline: "none" }} />
                  ))}
                </div>
                {/* numpad */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, maxWidth: 240, margin: "0 auto" }}>
                  {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((k, i) => (
                    <button key={i} disabled={pinLocked || k === ""} onClick={() => {
                      if (k === "⌫") {
                        const last = [...pinDigits];
                        for (let j = 3; j >= 0; j--) { if (last[j] !== "") { last[j] = ""; setPinDigits(last); break; } }
                      } else if (k !== "") {
                        const first = pinDigits.findIndex(d => d === "");
                        if (first !== -1) handlePinInput(first, String(k));
                      }
                    }} style={{ padding: "14px", borderRadius: 10, border: "none", background: k === "" ? "transparent" : "#252b3b", color: "white", fontSize: 18, fontWeight: 600, cursor: k === "" || pinLocked ? "default" : "pointer", opacity: k === "" ? 0 : 1, transition: "background 0.15s" }}>
                      {k}
                    </button>
                  ))}
                </div>
                {pinLocked && <div style={{ color: "#f87171", fontSize: 13, marginTop: 12 }}>Locked — {lockTimer}s</div>}
                {loginError && !pinLocked && <div style={{ color: "#f87171", fontSize: 13, marginTop: 12 }}>{loginError}</div>}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── AUTHENTICATED LAYOUT ──────────────────────────────────────────────────
  const navItems = [
    { id: "dashboard", icon: Home, label: t.dashboard },
    { id: "records", icon: Users, label: t.records },
    { id: "registration", icon: UserPlus, label: t.registration },
    { id: "analytics", icon: BarChart2, label: t.analytics },
    { id: "activity", icon: Activity, label: t.activityLog },
    { id: "settings", icon: Settings, label: t.settings },
  ];

  const sidebarW = sidebarOpen ? 220 : 64;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ display: "flex", minHeight: "100vh", background: bg, fontFamily: "'Segoe UI', system-ui, sans-serif", color: text, position: "relative" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 20, right: isRTL ? "auto" : 20, left: isRTL ? 20 : "auto", zIndex: 9999, background: toast.type === "error" ? "#dc2626" : toast.type === "warning" ? "#d97706" : "#059669", color: "white", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 600, boxShadow: "0 4px 20px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 8, animation: "slideIn 0.3s ease" }}>
          {toast.type === "error" ? <AlertCircle size={16} /> : <Check size={16} />} {toast.msg}
        </div>
      )}

      {/* Sidebar */}
      <div style={{ width: sidebarW, background: sidebarBg, display: "flex", flexDirection: "column", transition: "width 0.3s ease", overflow: "hidden", zIndex: 100, flexShrink: 0, boxShadow: "2px 0 20px rgba(0,0,0,0.3)" }}>
        {/* Logo area */}
        <div style={{ padding: "18px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${col.primary}, ${col.secondary})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Database size={18} color="white" />
          </div>
          {sidebarOpen && <div>
            <div style={{ color: "white", fontWeight: 800, fontSize: 13, lineHeight: 1.2 }}>MQW DMS</div>
            <div style={{ color: col.accent, fontSize: 10, opacity: 0.8 }}>v2.0 Enterprise</div>
          </div>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {navItems.map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => { setPage(id); setMobileSidebar(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: sidebarOpen ? "10px 12px" : "10px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 4, background: page === id ? `${col.primary}22` : "transparent", color: page === id ? col.accent : "rgba(255,255,255,0.6)", fontWeight: page === id ? 700 : 500, fontSize: 13, transition: "all 0.2s", justifyContent: sidebarOpen ? "flex-start" : "center", borderLeft: page === id ? `3px solid ${col.primary}` : "3px solid transparent" }}>
              <Icon size={18} style={{ flexShrink: 0 }} />
              {sidebarOpen && <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button onClick={() => setSidebarOpen(v => !v)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "flex-end" : "center", padding: "8px 12px", borderRadius: 10, border: "none", cursor: "pointer", background: "transparent", color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>
            {sidebarOpen ? <ChevronDown size={16} style={{ transform: "rotate(90deg)" }} /> : <ChevronRight size={16} />}
          </button>
          <button onClick={() => setAuthed(false)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: sidebarOpen ? "10px 12px" : "10px", borderRadius: 10, border: "none", cursor: "pointer", background: "transparent", color: "#f87171", fontWeight: 600, fontSize: 13, justifyContent: sidebarOpen ? "flex-start" : "center" }}>
            <LogOut size={18} style={{ flexShrink: 0 }} />
            {sidebarOpen && <span>{t.logout}</span>}
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: card, borderBottom: `1px solid ${cardBorder}`, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: text }}>{navItems.find(n => n.id === page)?.label}</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Lang */}
            <div style={{ display: "flex", background: inputBg, borderRadius: 8, border: `1px solid ${inputBorder}`, overflow: "hidden" }}>
              {["en","so","ar"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{ padding: "5px 10px", border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, background: lang === l ? col.primary : "transparent", color: lang === l ? "white" : textMuted, transition: "all 0.2s" }}>{l.toUpperCase()}</button>
              ))}
            </div>
            {/* Theme */}
            <button onClick={() => setDark(v => !v)} style={{ padding: 8, borderRadius: 8, border: `1px solid ${inputBorder}`, background: inputBg, color: text, cursor: "pointer", display: "flex", alignItems: "center" }}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            {/* Notifs */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setNotifOpen(v => !v)} style={{ padding: 8, borderRadius: 8, border: `1px solid ${inputBorder}`, background: inputBg, color: text, cursor: "pointer", display: "flex", alignItems: "center", position: "relative" }}>
                <Bell size={16} />
                <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: "#ef4444", borderRadius: "50%", border: `2px solid ${card}` }} />
              </button>
              {notifOpen && (
                <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: 280, background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", zIndex: 200, overflow: "hidden" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 14 }}>Notifications</div>
                  {[
                    { msg: "New record added: Amina Yusuf Hassan", time: "2m ago", color: "#059669" },
                    { msg: "Auto backup completed successfully", time: "6h ago", color: col.primary },
                    { msg: "Login from new device detected", time: "1d ago", color: "#d97706" },
                  ].map((n, i) => (
                    <div key={i} style={{ padding: "10px 16px", borderBottom: `1px solid ${cardBorder}`, display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.color, marginTop: 5, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 13, color: text }}>{n.msg}</div>
                        <div style={{ fontSize: 11, color: textMuted }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* User */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: inputBg, borderRadius: 10, border: `1px solid ${inputBorder}` }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: col.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white" }}>AO</div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: text }}>Ahmed Omar</div>
                <div style={{ fontSize: 10, color: col.accent }}>Administrator</div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, overflow: "auto", padding: 20 }}>

          {/* ─── DASHBOARD ── */}
          {page === "dashboard" && (
            <div>
              {/* Greeting */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 800, color: text }}>{t.welcome} Ahmed 👋</h3>
                <p style={{ margin: 0, color: textMuted, fontSize: 14 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
              </div>

              {/* KPI Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
                {[
                  { label: t.totalRecords, value: stats.total, icon: Users, color: col.primary, bg: `${col.primary}22` },
                  { label: t.todayReg, value: stats.today, icon: Calendar, color: "#059669", bg: "#05966922" },
                  { label: t.weeklyReg, value: stats.weekly, icon: TrendingUp, color: "#7c3aed", bg: "#7c3aed22" },
                  { label: t.monthlyReg, value: stats.monthly, icon: BarChart2, color: "#ea580c", bg: "#ea580c22" },
                  { label: t.maleCount, value: stats.male, icon: User, color: "#0d9488", bg: "#0d948822" },
                  { label: t.femaleCount, value: stats.female, icon: User, color: "#db2777", bg: "#db277722" },
                  { label: t.avgFamily, value: stats.avgFamily, icon: Home, color: "#d97706", bg: "#d9770622" },
                  { label: "Verified", value: persons.filter(p => p.verified).length, icon: Shield, color: "#4f46e5", bg: "#4f46e522" },
                ].map((k, i) => (
                  <div key={i} style={{ background: card, borderRadius: 14, padding: 16, border: `1px solid ${cardBorder}`, position: "relative", overflow: "hidden", transition: "transform 0.2s", cursor: "default" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: k.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                      <k.icon size={20} color={k.color} />
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: text, lineHeight: 1 }}>{k.value}</div>
                    <div style={{ fontSize: 12, color: textMuted, marginTop: 4 }}>{k.label}</div>
                    <div style={{ position: "absolute", bottom: -10, right: -10, width: 60, height: 60, borderRadius: "50%", background: k.bg, opacity: 0.5 }} />
                  </div>
                ))}
              </div>

              {/* Charts row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                {/* Monthly line */}
                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Monthly Registrations</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={MONTHLY_DATA}>
                      <defs>
                        <linearGradient id="cg1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={col.primary} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={col.primary} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#2a2f45" : "#e2e8f0"} />
                      <XAxis dataKey="month" tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 8, color: text, fontSize: 12 }} />
                      <Area type="monotone" dataKey="registrations" stroke={col.primary} fill="url(#cg1)" strokeWidth={2} dot={{ r: 3, fill: col.primary }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Gender bar */}
                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Gender Distribution</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={MONTHLY_DATA} barSize={14} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#2a2f45" : "#e2e8f0"} />
                      <XAxis dataKey="month" tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 8, color: text, fontSize: 12 }} />
                      <Bar dataKey="male" fill={col.primary} radius={[4, 4, 0, 0]} name="Male" />
                      <Bar dataKey="female" fill="#db2777" radius={[4, 4, 0, 0]} name="Female" />
                      <Legend wrapperStyle={{ fontSize: 12, color: textMuted }} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Activity + Recent */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>{t.recentActivity}</h4>
                  {ACTIVITY_LOG.slice(0, 5).map(a => (
                    <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${cardBorder}` }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: a.type === "create" ? "#05966922" : a.type === "delete" ? "#dc262622" : a.type === "login" ? `${col.primary}22` : "#d9770622", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {a.type === "create" ? <UserPlus size={14} color="#059669" /> : a.type === "delete" ? <Trash2 size={14} color="#dc2626" /> : a.type === "login" ? <Key size={14} color={col.primary} /> : <RefreshCw size={14} color="#d97706" />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.action}</div>
                        <div style={{ fontSize: 11, color: textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.target}</div>
                      </div>
                      <div style={{ fontSize: 11, color: textMuted, flexShrink: 0 }}>{a.time}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Recent Registrations</h4>
                  {persons.slice(0, 5).map(p => (
                    <div key={p.id} onClick={() => { setViewPerson(p); setPage("records"); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${cardBorder}`, cursor: "pointer" }}
                      onMouseEnter={e => e.currentTarget.style.background = inputBg}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: getAvatarColor(p.id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white", flexShrink: 0 }}>
                        {getInitials(p.name)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: textMuted }}>{p.id} · {p.location}</div>
                      </div>
                      <div style={{ fontSize: 11, color: textMuted }}>{formatDate(p.regDate)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── RECORDS ── */}
          {page === "records" && !viewPerson && (
            <div>
              {/* Toolbar */}
              <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
                <div style={{ flex: "1 1 240px", position: "relative" }}>
                  <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: textMuted }} />
                  <input value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }} placeholder={t.searchPlaceholder} style={{ width: "100%", paddingLeft: 36, paddingRight: 12, paddingTop: 10, paddingBottom: 10, background: card, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                </div>
                <select value={filterGender} onChange={e => { setFilterGender(e.target.value); setCurrentPage(1); }} style={{ padding: "9px 12px", background: card, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", cursor: "pointer" }}>
                  <option value="all">All Genders</option>
                  <option value="Male">{t.male}</option>
                  <option value="Female">{t.female}</option>
                </select>
                <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setCurrentPage(1); }} style={{ padding: "9px 12px", background: card, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", cursor: "pointer" }}>
                  <option value="all">All Status</option>
                  {["Single","Married","Divorced","Widowed"].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "9px 12px", background: card, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", cursor: "pointer" }}>
                  <option value="regDate">Latest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                  <option value="age">By Age</option>
                  <option value="family">Family Size</option>
                </select>
                <button onClick={openAdd} style={{ padding: "9px 16px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                  <UserPlus size={15} /> {t.addNew}
                </button>
                <button style={{ padding: "9px 14px", background: card, color: text, border: `1px solid ${inputBorder}`, borderRadius: 10, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <Download size={15} /> {t.export}
                </button>
              </div>

              <div style={{ fontSize: 13, color: textMuted, marginBottom: 12 }}>{filtered.length} records found</div>

              {/* Table */}
              <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
                    <thead>
                      <tr style={{ background: dark ? "#252b3b" : "#f7fafc", borderBottom: `1px solid ${cardBorder}` }}>
                        {["#", "Person", "ID", "Phone", "Location", "Status", "Reg. Date", "Actions"].map(h => (
                          <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: textMuted, textTransform: "uppercase", letterSpacing: 0.5, whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.map((p, idx) => (
                        <tr key={p.id} style={{ borderBottom: `1px solid ${cardBorder}`, transition: "background 0.15s" }}
                          onMouseEnter={e => e.currentTarget.style.background = dark ? "#252b3b55" : "#f7fafc"}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <td style={{ padding: "12px 14px", fontSize: 13, color: textMuted }}>{(currentPage - 1) * perPage + idx + 1}</td>
                          <td style={{ padding: "12px 14px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div style={{ width: 36, height: 36, borderRadius: 10, background: getAvatarColor(p.id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white", flexShrink: 0 }}>
                                {getInitials(p.name)}
                              </div>
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 600, color: text }}>{p.name}</div>
                                <div style={{ fontSize: 11, color: textMuted }}>{p.occupation} · {p.gender}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: "12px 14px", fontSize: 12, color: col.accent, fontWeight: 600 }}>{p.id}</td>
                          <td style={{ padding: "12px 14px", fontSize: 13, color: text }}>{p.phone}</td>
                          <td style={{ padding: "12px 14px", fontSize: 13, color: text }}>{p.location}</td>
                          <td style={{ padding: "12px 14px" }}>
                            <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: p.status === "Married" ? `${col.primary}22` : p.status === "Single" ? "#05966922" : "#d9770622", color: p.status === "Married" ? col.accent : p.status === "Single" ? "#34d399" : "#fbbf24" }}>{p.status}</span>
                          </td>
                          <td style={{ padding: "12px 14px", fontSize: 12, color: textMuted }}>{formatDate(p.regDate)}</td>
                          <td style={{ padding: "12px 14px" }}>
                            <div style={{ display: "flex", gap: 4 }}>
                              {[
                                { icon: Eye, action: () => setViewPerson(p), title: "View" },
                                { icon: Edit, action: () => openEdit(p), title: "Edit" },
                                { icon: CreditCard, action: () => setShowIDCard(p), title: "ID Card" },
                                { icon: Trash2, action: () => setDeleteConfirm(p), title: "Delete", danger: true },
                              ].map(({ icon: Icon, action, title, danger }) => (
                                <button key={title} onClick={action} title={title} style={{ width: 30, height: 30, borderRadius: 7, border: "none", cursor: "pointer", background: danger ? "#dc262615" : inputBg, color: danger ? "#dc2626" : textMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                  <Icon size={13} />
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {paginated.length === 0 && (
                        <tr><td colSpan={8} style={{ padding: 40, textAlign: "center", color: textMuted, fontSize: 14 }}>No records found</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {/* Pagination */}
                {totalPages > 1 && (
                  <div style={{ padding: "12px 16px", borderTop: `1px solid ${cardBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 13, color: textMuted }}>Page {currentPage} of {totalPages}</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button disabled={currentPage === 1} onClick={() => setCurrentPage(v => v - 1)} style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${inputBorder}`, background: card, color: text, cursor: currentPage === 1 ? "default" : "pointer", opacity: currentPage === 1 ? 0.4 : 1, fontSize: 13 }}>Prev</button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => setCurrentPage(p)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: p === currentPage ? col.primary : card, color: p === currentPage ? "white" : text, cursor: "pointer", fontSize: 13, fontWeight: p === currentPage ? 700 : 400, border: p === currentPage ? "none" : `1px solid ${inputBorder}` }}>{p}</button>
                      ))}
                      <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(v => v + 1)} style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${inputBorder}`, background: card, color: text, cursor: currentPage === totalPages ? "default" : "pointer", opacity: currentPage === totalPages ? 0.4 : 1, fontSize: 13 }}>Next</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── PROFILE VIEW ── */}
          {page === "records" && viewPerson && (
            <div>
              <button onClick={() => setViewPerson(null)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: card, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, cursor: "pointer", marginBottom: 20 }}>
                <ChevronRight size={14} style={{ transform: "rotate(180deg)" }} /> Back to Records
              </button>
              <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20 }}>
                {/* Left card */}
                <div style={{ background: card, borderRadius: 16, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                  <div style={{ background: `linear-gradient(135deg, ${col.primary}33, ${col.secondary}22)`, padding: "28px 20px 20px", textAlign: "center", borderBottom: `1px solid ${cardBorder}` }}>
                    <div style={{ width: 80, height: 80, borderRadius: 20, background: getAvatarColor(viewPerson.id), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, color: "white", margin: "0 auto 12px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
                      {getInitials(viewPerson.name)}
                    </div>
                    <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 800, color: text }}>{viewPerson.name}</h3>
                    <div style={{ fontSize: 12, color: col.accent, fontWeight: 600, marginBottom: 8 }}>{viewPerson.id}</div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", background: viewPerson.verified ? "#05966922" : "#d9770622", borderRadius: 20, fontSize: 11, color: viewPerson.verified ? "#34d399" : "#fbbf24" }}>
                      {viewPerson.verified ? <Check size={10} /> : <AlertCircle size={10} />}
                      {viewPerson.verified ? "Verified" : "Pending Verification"}
                    </div>
                  </div>
                  <div style={{ padding: 20 }}>
                    <MiniQR value={viewPerson.id} size={100} />
                    <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                      {[
                        { label: "Phone", value: viewPerson.phone },
                        { label: "Location", value: `${viewPerson.location}, ${viewPerson.region}` },
                        { label: "Occupation", value: viewPerson.occupation },
                        { label: "Registered", value: formatDate(viewPerson.regDate) },
                      ].map(({ label, value }) => (
                        <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                          <span style={{ fontSize: 12, color: textMuted }}>{label}</span>
                          <span style={{ fontSize: 12, color: text, fontWeight: 600, textAlign: "right" }}>{value || "—"}</span>
                        </div>
                      ))}
                    </div>
                    {/* Actions */}
                    <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                      <button onClick={() => openEdit(viewPerson)} style={{ padding: "9px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Edit size={14} /> Edit Record</button>
                      <button onClick={() => setShowIDCard(viewPerson)} style={{ padding: "9px", background: inputBg, color: text, border: `1px solid ${inputBorder}`, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><CreditCard size={14} /> Generate ID Card</button>
                      <button onClick={() => setDeleteConfirm(viewPerson)} style={{ padding: "9px", background: "#dc262615", color: "#dc2626", border: "1px solid #dc262633", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Trash2 size={14} /> Delete Record</button>
                    </div>
                  </div>
                </div>

                {/* Right details */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { title: "Personal Information", fields: [
                      ["Full Name", viewPerson.name], ["Age", viewPerson.age], ["Date of Birth", formatDate(viewPerson.dob)],
                      ["Gender", viewPerson.gender], ["Marital Status", viewPerson.status], ["Family Size", viewPerson.familySize],
                    ]},
                    { title: "Contact & Location", fields: [
                      ["Phone", viewPerson.phone], ["Email", viewPerson.email], ["Address", viewPerson.address],
                      ["District", viewPerson.district], ["Region", viewPerson.region], ["Country", viewPerson.country],
                    ]},
                    { title: "Documents & Work", fields: [
                      ["National ID", viewPerson.nationalId], ["Passport", viewPerson.passport],
                      ["Occupation", viewPerson.occupation], ["Education", viewPerson.education],
                    ]},
                    { title: "Emergency Contact & Notes", fields: [
                      ["Emergency Contact", viewPerson.emergency], ["Notes", viewPerson.notes || "—"],
                    ]},
                  ].map(({ title, fields }) => (
                    <div key={title} style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                      <div style={{ padding: "12px 18px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 13, color: text }}>{title}</div>
                      <div style={{ padding: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        {fields.map(([label, value]) => (
                          <div key={label}>
                            <div style={{ fontSize: 11, color: textMuted, marginBottom: 2 }}>{label}</div>
                            <div style={{ fontSize: 13, color: text, fontWeight: 600 }}>{value || "—"}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── REGISTRATION FORM ── */}
          {page === "registration" && (
            <div style={{ maxWidth: 800 }}>
              <div style={{ background: card, borderRadius: 16, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ padding: "16px 24px", borderBottom: `1px solid ${cardBorder}`, display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `${col.primary}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <UserPlus size={18} color={col.primary} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: text }}>New Registration</h3>
                    <p style={{ margin: 0, fontSize: 12, color: textMuted }}>Auto ID: {generateId()}</p>
                  </div>
                </div>
                <div style={{ padding: 24 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {[
                      { label: t.name, key: "name", type: "text", required: true },
                      { label: t.phone, key: "phone", type: "tel", required: true },
                      { label: t.email, key: "email", type: "email" },
                      { label: t.dob, key: "dob", type: "date" },
                      { label: t.age, key: "age", type: "number" },
                      { label: t.familySize, key: "familySize", type: "number" },
                      { label: t.occupation, key: "occupation", type: "text" },
                      { label: t.nationalId, key: "nationalId", type: "text" },
                      { label: t.passport, key: "passport", type: "text" },
                      { label: t.location, key: "location", type: "text" },
                      { label: t.district, key: "district", type: "text" },
                      { label: t.region, key: "region", type: "text" },
                      { label: t.country, key: "country", type: "text" },
                      { label: t.address, key: "address", type: "text" },
                      { label: t.emergency, key: "emergency", type: "text" },
                    ].map(({ label, key, type, required }) => (
                      <div key={key}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: textMuted, marginBottom: 6 }}>
                          {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
                        </label>
                        <input type={type} value={formData[key] || ""} onChange={e => setFormData(f => ({ ...f, [key]: e.target.value }))}
                          style={{ width: "100%", padding: "10px 12px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                      </div>
                    ))}

                    {[
                      { label: t.gender, key: "gender", options: ["Male","Female","Other"] },
                      { label: t.status, key: "status", options: ["Single","Married","Divorced","Widowed"] },
                      { label: t.education, key: "education", options: ["Primary","Secondary","Diploma","Bachelor's","Master's","PhD","None"] },
                    ].map(({ label, key, options }) => (
                      <div key={key}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: textMuted, marginBottom: 6 }}>{label}</label>
                        <select value={formData[key]} onChange={e => setFormData(f => ({ ...f, [key]: e.target.value }))}
                          style={{ width: "100%", padding: "10px 12px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", cursor: "pointer", boxSizing: "border-box" }}>
                          {options.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>
                    ))}

                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: textMuted, marginBottom: 6 }}>{t.notes}</label>
                      <textarea value={formData.notes || ""} onChange={e => setFormData(f => ({ ...f, notes: e.target.value }))} rows={3}
                        style={{ width: "100%", padding: "10px 12px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
                    <button onClick={resetForm} style={{ padding: "10px 20px", background: inputBg, color: text, border: `1px solid ${inputBorder}`, borderRadius: 10, fontSize: 14, cursor: "pointer" }}>{t.cancel}</button>
                    <button onClick={saveRecord} style={{ padding: "10px 24px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                      <Check size={15} /> {t.save}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── ANALYTICS ── */}
          {page === "analytics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {/* Regional pie */}
                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Regional Distribution</h4>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <ResponsiveContainer width={160} height={160}>
                      <PieChart>
                        <Pie data={REGION_DATA} cx={75} cy={75} innerRadius={40} outerRadius={70} dataKey="value" paddingAngle={3}>
                          {REGION_DATA.map((r, i) => <Cell key={i} fill={r.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 8, fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ flex: 1 }}>
                      {REGION_DATA.map((r, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.color }} />
                            <span style={{ fontSize: 12, color: text }}>{r.name}</span>
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: text }}>{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Marital status */}
                <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                  <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Marital Status</h4>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <ResponsiveContainer width={160} height={160}>
                      <PieChart>
                        <Pie data={STATUS_DATA} cx={75} cy={75} outerRadius={70} dataKey="value" paddingAngle={3}>
                          {STATUS_DATA.map((s, i) => <Cell key={i} fill={s.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 8, fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ flex: 1 }}>
                      {STATUS_DATA.map((s, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                            <span style={{ fontSize: 12, color: text }}>{s.name}</span>
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: text }}>{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Growth trend */}
              <div style={{ background: card, borderRadius: 14, padding: 20, border: `1px solid ${cardBorder}` }}>
                <h4 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: text }}>Registration Growth Trend (2024)</h4>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={MONTHLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#2a2f45" : "#e2e8f0"} />
                    <XAxis dataKey="month" tick={{ fill: textMuted, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: textMuted, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 8, color: text, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 12, color: textMuted }} />
                    <Line type="monotone" dataKey="registrations" stroke={col.primary} strokeWidth={3} dot={{ r: 5, fill: col.primary }} name="Total" />
                    <Line type="monotone" dataKey="male" stroke="#0d9488" strokeWidth={2} dot={{ r: 4 }} name="Male" strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="female" stroke="#db2777" strokeWidth={2} dot={{ r: 4 }} name="Female" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Stats summary */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  { label: "Gender Ratio (M:F)", value: `${stats.male}:${stats.female}`, icon: Users, color: col.primary },
                  { label: "Avg. Family Size", value: stats.avgFamily, icon: Home, color: "#059669" },
                  { label: "Verification Rate", value: `${Math.round(persons.filter(p => p.verified).length / (persons.length || 1) * 100)}%`, icon: Shield, color: "#7c3aed" },
                  { label: "Total Regions", value: [...new Set(persons.map(p => p.region))].length, icon: MapPin, color: "#ea580c" },
                ].map((s, i) => (
                  <div key={i} style={{ background: card, borderRadius: 12, padding: 16, border: `1px solid ${cardBorder}`, textAlign: "center" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}22`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
                      <s.icon size={20} color={s.color} />
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 900, color: text }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: textMuted, marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── ACTIVITY LOG ── */}
          {page === "activity" && (
            <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `1px solid ${cardBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: text }}>{t.activityLog}</h4>
                <button style={{ padding: "6px 12px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 8, color: text, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <Download size={13} /> Export Log
                </button>
              </div>
              {[...ACTIVITY_LOG, ...ACTIVITY_LOG].map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderBottom: `1px solid ${cardBorder}`, transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = dark ? "#252b3b55" : "#f7fafc"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: a.type === "create" ? "#05966922" : a.type === "delete" ? "#dc262622" : a.type === "login" ? `${col.primary}22` : a.type === "backup" ? "#7c3aed22" : "#d9770622" }}>
                    {a.type === "create" ? <UserPlus size={16} color="#059669" /> : a.type === "delete" ? <Trash2 size={16} color="#dc2626" /> : a.type === "login" ? <Key size={16} color={col.primary} /> : a.type === "backup" ? <Database size={16} color="#7c3aed" /> : <Edit size={16} color="#d97706" />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: text }}>{a.action}</div>
                    <div style={{ fontSize: 12, color: textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.target}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 12, color: text, fontWeight: 600 }}>{a.user}</div>
                    <div style={{ fontSize: 11, color: textMuted }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ─── SETTINGS ── */}
          {page === "settings" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {/* Appearance */}
              <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 13, color: text }}>Appearance</div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 18 }}>
                  {/* Theme */}
                  <div>
                    <label style={{ fontSize: 12, color: textMuted, display: "block", marginBottom: 8 }}>{t.theme}</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      {["dark","light"].map(m => (
                        <button key={m} onClick={() => setDark(m === "dark")} style={{ flex: 1, padding: "9px", borderRadius: 10, border: `2px solid ${(m === "dark" ? dark : !dark) ? col.primary : inputBorder}`, background: inputBg, color: text, cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                          {m === "dark" ? <Moon size={14} /> : <Sun size={14} />} {m === "dark" ? t.darkMode : t.lightMode}
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* Color scheme */}
                  <div>
                    <label style={{ fontSize: 12, color: textMuted, display: "block", marginBottom: 8 }}>{t.colorScheme}</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      {Object.entries(COLOR_SCHEMES).map(([name, c]) => (
                        <button key={name} onClick={() => setScheme(name)} title={name} style={{ width: 34, height: 34, borderRadius: "50%", background: c.primary, border: `3px solid ${scheme === name ? "white" : "transparent"}`, cursor: "pointer", boxShadow: scheme === name ? `0 0 0 2px ${c.primary}` : "none" }} />
                      ))}
                    </div>
                  </div>
                  {/* Language */}
                  <div>
                    <label style={{ fontSize: 12, color: textMuted, display: "block", marginBottom: 8 }}>{t.language}</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      {[["en","English"],["so","Soomaali"],["ar","العربية"]].map(([l, name]) => (
                        <button key={l} onClick={() => setLang(l)} style={{ flex: 1, padding: "8px", borderRadius: 10, border: `2px solid ${lang === l ? col.primary : inputBorder}`, background: inputBg, color: text, cursor: "pointer", fontSize: 12, fontWeight: lang === l ? 700 : 400 }}>{name}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Organization */}
              <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 13, color: text }}>Organization</div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, color: textMuted, display: "block", marginBottom: 6 }}>{t.orgName}</label>
                    <input value={orgName} onChange={e => setOrgName(e.target.value)} style={{ width: "100%", padding: "10px 12px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <button onClick={() => showToast("Settings saved")} style={{ padding: "10px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Save Changes</button>
                </div>
              </div>

              {/* Backup */}
              <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 13, color: text }}>{t.backup}</div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, background: inputBg, borderRadius: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: text }}>{t.lastBackup}</div>
                      <div style={{ fontSize: 12, color: textMuted }}>Today, 06:00 AM · Auto</div>
                    </div>
                    <Check size={16} color="#059669" />
                  </div>
                  <button onClick={() => showToast("Backup created successfully")} style={{ padding: "10px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <Database size={14} /> {t.backupNow}
                  </button>
                  <button style={{ padding: "10px", background: inputBg, color: text, border: `1px solid ${inputBorder}`, borderRadius: 10, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <Upload size={14} /> {t.restoreBackup}
                  </button>
                </div>
              </div>

              {/* Security */}
              <div style={{ background: card, borderRadius: 14, border: `1px solid ${cardBorder}`, overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", borderBottom: `1px solid ${cardBorder}`, fontWeight: 700, fontSize: 13, color: text }}>Security</div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { label: "Change Password", icon: Key },
                    { label: "Change PIN", icon: Hash },
                    { label: "Active Sessions", icon: Globe },
                    { label: "Two-Factor Auth", icon: Shield },
                  ].map(({ label, icon: Icon }) => (
                    <button key={label} onClick={() => showToast(`${label} — feature available in full build`)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, cursor: "pointer", fontSize: 13 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Icon size={14} color={col.accent} />
                        {label}
                      </div>
                      <ChevronRight size={14} color={textMuted} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── EDIT MODAL ── */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div style={{ background: card, borderRadius: 16, width: "100%", maxWidth: 680, maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${cardBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: text }}>{editingPerson ? t.edit + " Record" : t.addNew}</h3>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", color: textMuted, cursor: "pointer" }}><X size={20} /></button>
            </div>
            <div style={{ overflowY: "auto", padding: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { label: t.name, key: "name", type: "text" },
                  { label: t.phone, key: "phone", type: "tel" },
                  { label: t.email, key: "email", type: "email" },
                  { label: t.age, key: "age", type: "number" },
                  { label: t.dob, key: "dob", type: "date" },
                  { label: t.nationalId, key: "nationalId", type: "text" },
                  { label: t.location, key: "location", type: "text" },
                  { label: t.occupation, key: "occupation", type: "text" },
                  { label: t.familySize, key: "familySize", type: "number" },
                  { label: t.country, key: "country", type: "text" },
                ].map(({ label, key, type }) => (
                  <div key={key}>
                    <label style={{ display: "block", fontSize: 12, color: textMuted, marginBottom: 5 }}>{label}</label>
                    <input type={type} value={formData[key] || ""} onChange={e => setFormData(f => ({ ...f, [key]: e.target.value }))}
                      style={{ width: "100%", padding: "9px 11px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 8, color: text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div>
                  <label style={{ display: "block", fontSize: 12, color: textMuted, marginBottom: 5 }}>{t.gender}</label>
                  <select value={formData.gender} onChange={e => setFormData(f => ({ ...f, gender: e.target.value }))} style={{ width: "100%", padding: "9px 11px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 8, color: text, fontSize: 13, outline: "none" }}>
                    {["Male","Female","Other"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, color: textMuted, marginBottom: 5 }}>{t.status}</label>
                  <select value={formData.status} onChange={e => setFormData(f => ({ ...f, status: e.target.value }))} style={{ width: "100%", padding: "9px 11px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 8, color: text, fontSize: 13, outline: "none" }}>
                    {["Single","Married","Divorced","Widowed"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderTop: `1px solid ${cardBorder}`, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button onClick={() => setShowForm(false)} style={{ padding: "9px 18px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 13, cursor: "pointer" }}>{t.cancel}</button>
              <button onClick={saveRecord} style={{ padding: "9px 20px", background: col.primary, color: "white", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>{t.save}</button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ID CARD MODAL ── */}
      {showIDCard && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={e => e.target === e.currentTarget && setShowIDCard(null)}>
          <div style={{ background: card, borderRadius: 20, padding: 28, maxWidth: 420, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: text }}>{t.idCard}</h3>
              <button onClick={() => setShowIDCard(null)} style={{ background: "none", border: "none", color: textMuted, cursor: "pointer" }}><X size={18} /></button>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <IDCard person={showIDCard} scheme={scheme} orgName={orgName} />
            </div>
            <div style={{ marginBottom: 16, padding: 12, background: inputBg, borderRadius: 10, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: textMuted, marginBottom: 8 }}>QR Code</div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <MiniQR value={showIDCard.id} size={100} />
              </div>
              <div style={{ fontSize: 11, color: textMuted, marginTop: 6 }}>{showIDCard.id}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[t.downloadPNG, t.downloadPDF, t.printCard].map(label => (
                <button key={label} onClick={() => showToast(`${label} — available in full build with Firebase`)} style={{ padding: "9px 6px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  <Download size={12} /> {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── DELETE CONFIRM ── */}
      {deleteConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: card, borderRadius: 16, padding: 28, maxWidth: 380, width: "100%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#dc262622", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Trash2 size={24} color="#dc2626" />
            </div>
            <h3 style={{ margin: "0 0 8px", color: text }}>Delete Record?</h3>
            <p style={{ color: textMuted, fontSize: 14, margin: "0 0 20px" }}>{t.confirmDelete}<br /><strong style={{ color: text }}>{deleteConfirm.name}</strong></p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, padding: "10px", background: inputBg, border: `1px solid ${inputBorder}`, borderRadius: 10, color: text, cursor: "pointer", fontSize: 14 }}>{t.cancel}</button>
              <button onClick={() => deleteRecord(deleteConfirm.id)} style={{ flex: 1, padding: "10px", background: "#dc2626", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>{t.delete}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
