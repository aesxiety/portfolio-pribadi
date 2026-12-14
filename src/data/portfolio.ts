export type Language = "id" | "en";

export const profile = {
  name: "Dwi Reza Ariyadi",
  location: "Kalimantan Timur, Indonesia",
  email: "rezaariyadi8@gmail.com",
  linkedin: "https://www.linkedin.com/in/dwi-reza-ariyadi",
};

export const copy = {
  id: {
    nav: ["Tentang", "Pengalaman", "Proyek", "Keahlian", "Pendidikan", "Kontak"],
    availability: "TERBUKA UNTUK KOLABORASI",
    role: "Lulusan Informatika",
    specialization: "Data Analytics / Machine Learning / Software / IoT",
    intro: "Saya membangun solusi praktis melalui data, perangkat lunak, dan sistem terhubung.",
    viewWork: "LIHAT PROYEK",
    about: "Tentang",
    aboutText: "Saya tertarik pada data processing, machine learning, pengembangan aplikasi, dan prototyping IoT. Saya menyukai proses memahami masalah, mengeksplorasi pendekatan teknis, lalu mengubahnya menjadi solusi yang dapat digunakan.",
    experience: "Pengalaman",
    projects: "Proyek Terpilih",
    skills: "Keahlian",
    education: "Pendidikan",
    contact: "Mari bekerja bersama",
  },
  en: {
    nav: ["About", "Experience", "Projects", "Skills", "Education", "Contact"],
    availability: "OPEN TO COLLABORATION",
    role: "Informatics Graduate",
    specialization: "Data Analytics / Machine Learning / Software / IoT",
    intro: "I build practical solutions through data, software, and connected systems.",
    viewWork: "VIEW PROJECTS",
    about: "About",
    aboutText: "I am interested in data processing, machine learning, application development, and IoT prototyping. I enjoy understanding problems, exploring technical approaches, and turning ideas into usable solutions.",
    experience: "Experience",
    projects: "Selected Projects",
    skills: "Skills",
    education: "Education",
    contact: "Let’s work together",
  },
};

export const experiences = [
  {
    role: { id: "Product IoT Engineer", en: "Product IoT Engineer" },
    company: "PT Trisatria Persada Borneo",
    period: "Des 2026 — Sekarang",
    type: "R&D",
    description: {
      id: "Mengeksplorasi platform perangkat keras IoT, edge AI, sensor, komunikasi data, dan proof-of-concept untuk aplikasi pemantauan.",
      en: "Exploring IoT hardware platforms, edge AI, sensors, data communication, and proof-of-concept solutions for monitoring applications.",
    },
  },
  {
    role: { id: "Data Analyst Intern", en: "Data Analyst Intern" },
    company: "Kanwil DJP Kaltimtara",
    period: "Jun 2026 — Agu 2026",
    type: "Magang",
    description: {
      id: "Memproses data keputusan banding pajak, membangun dasbor Power BI, membersihkan dan memvalidasi data, serta mendukung kebutuhan operasional.",
      en: "Processed tax appeal decision data, developed Power BI dashboards, cleaned and validated data, and supported operational reporting needs.",
    },
  },
  {
    role: { id: "Freelance Web Developer", en: "Freelance Web Developer" },
    company: "Mandiri",
    period: "TBD",
    type: "Freelance",
    description: {
      id: "Menerjemahkan kebutuhan klien menjadi spesifikasi website, membangun aplikasi web, dan mengoordinasikan progres pengembangan.",
      en: "Translated client requirements into website specifications, developed web applications, and coordinated development progress.",
    },
  },
];

export const projects = [
  {
    slug: "smart-traffic-monitoring",
    number: "01",
    category: "IoT / EDGE AI",
    title: { id: "Smart Traffic Monitoring", en: "Smart Traffic Monitoring" },
    summary: { id: "Prototipe pendeteksian, klasifikasi, pelacakan, dan penghitungan kendaraan berbasis kamera.", en: "A camera-based prototype for detecting, classifying, tracking, and counting vehicles." },
    status: { id: "Ongoing prototype", en: "Ongoing prototype" },
    objective: { id: "Menguji pemrosesan lalu lintas berbasis edge untuk pemantauan kendaraan.", en: "Test edge-based traffic processing for vehicle monitoring." },
    approach: { id: "Mengintegrasikan inferensi YOLOv7-tiny, pelacakan lintasan, pembagian zona, dan laporan agregasi.", en: "Integrating YOLOv7-tiny inference, trajectory tracking, zone monitoring, and aggregated reporting." },
    tech: ["YOLOv7-tiny", "Computer Vision", "Edge AI", "Python"],
  },
  {
    slug: "vehicle-credit-default",
    number: "02",
    category: "MACHINE LEARNING",
    title: { id: "Prediksi Kredit Macet Kendaraan", en: "Vehicle Credit Default Prediction" },
    summary: { id: "Eksplorasi akademik risiko kredit macet kendaraan dengan metode berbasis pohon dan interpretabilitas.", en: "Academic exploration of vehicle loan default risk using tree-based models and interpretability methods." },
    status: { id: "Proyek akademik", en: "Academic project" },
    objective: { id: "Mengestimasi risiko kredit macet pada data pembiayaan kendaraan.", en: "Estimate vehicle financing default risk." },
    approach: { id: "Menggunakan data terstruktur, feature engineering, pembobotan kelas, ambang berbasis biaya, dan SHAP.", en: "Using structured data, feature engineering, class weighting, cost-sensitive thresholds, and SHAP interpretability." },
    tech: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SHAP"],
  },
  {
    slug: "batik-zahro",
    number: "03",
    category: "WEB DEVELOPMENT",
    title: { id: "Website Batik Zahro", en: "Batik Zahro Website" },
    summary: { id: "Website responsif untuk bisnis batik lokal dengan tampilan kontemporer dan informasi produk.", en: "A responsive website for a local batik business with contemporary presentation and product information." },
    status: { id: "Website aktif", en: "Live website" },
    objective: { id: "Menyajikan identitas dan katalog produk bisnis batik secara responsif.", en: "Present a batik business identity and product catalog responsively." },
    approach: { id: "Membangun antarmuka Next.js dan mengintegrasikan API PHP dengan penyimpanan data MySQL.", en: "Building a Next.js interface and integrating a PHP API with MySQL storage." },
    tech: ["Next.js", "JavaScript", "PHP", "MySQL"],
    live: "https://batikzahro.com",
  },
  {
    slug: "fish-freshness",
    number: "04",
    category: "COMPUTER VISION",
    title: { id: "Klasifikasi Kesegaran Ikan", en: "Fish Freshness Classification" },
    summary: { id: "Konsep aplikasi AI untuk mengklasifikasikan kesegaran ikan dari citra dalam capstone Coding Camp.", en: "An AI application concept for classifying fish freshness from images in a Coding Camp capstone." },
    status: { id: "Proyek tim", en: "Team project" },
    objective: { id: "Mengeksplorasi klasifikasi citra untuk mendukung penilaian kesegaran ikan.", en: "Explore image classification for supporting fish freshness assessment." },
    approach: { id: "Mengembangkan prototipe klasifikasi citra bersama tim beranggotakan enam orang.", en: "Developed an image classification prototype with a six-person team." },
    tech: ["Python", "Deep Learning", "Computer Vision"],
  },
  {
    slug: "employee-dashboard",
    number: "05",
    category: "DATA / AUTOMATION",
    title: { id: "Scraping & Dashboard Pegawai", en: "Employee Scraping & Dashboard" },
    summary: { id: "Pemrosesan data pegawai melalui scraping, validasi, Excel, dan visualisasi Power BI.", en: "Employee data processing through scraping, validation, Excel, and Power BI visualization." },
    status: { id: "Proyek praktis", en: "Practical project" },
    objective: { id: "Mengubah data mentah menjadi data terstruktur dan dashboard operasional.", en: "Transform raw data into structured data and operational dashboards." },
    approach: { id: "Melakukan scraping Python, pembersihan dan validasi, lalu penyajian hasil di Power BI.", en: "Using Python scraping, cleaning and validation, followed by Power BI reporting." },
    tech: ["Python", "Web Scraping", "Excel", "Power BI"],
  },
  {
    slug: "helmet-evidence",
    number: "06",
    category: "IOT / EDGE AI",
    title: { id: "Sistem Bukti Helm", en: "Helmet Evidence System" },
    summary: { id: "Prototipe deteksi helm dan non-helm dengan indikator LED serta pengumpulan bukti gambar.", en: "A prototype for helmet detection with LED indicators and image evidence collection." },
    status: { id: "Prototipe eksperimental", en: "Experimental prototype" },
    objective: { id: "Mengeksplorasi deteksi helm secara visual dan pencatatan bukti insiden.", en: "Explore visual helmet detection and incident evidence capture." },
    approach: { id: "Menggabungkan inferensi edge, sensor/aktuator, indikator LED, dan penyimpanan bukti gambar.", en: "Combining edge inference, sensors and actuators, LED indicators, and image evidence storage." },
    tech: ["Edge AI", "Computer Vision", "ESP32", "IoT"],
  },
];

export const skillGroups = [
  { label: "DATA & ANALYTICS", items: ["Python", "SQL", "Microsoft Excel", "Power BI", "Data Cleaning", "Web Scraping"] },
  { label: "ML & AI", items: ["Machine Learning", "Deep Learning", "Computer Vision", "YOLO", "Scikit-learn", "XGBoost", "SHAP"] },
  { label: "SOFTWARE", items: ["Next.js", "React", "JavaScript", "PHP", "MySQL", "Supabase", "Git"] },
  { label: "IOT & SYSTEM", items: ["IoT Prototyping", "Edge AI", "ESP32", "Sensor Integration", "Electrical Fundamentals", "PLC"] },
];
