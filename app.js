// Courses Data
const courses = [
  // ================= SEMESTER 1 =================
  { id: 1, semester: 1, name: "Geologi dan Geotektonik", sks: 3, grade: null },
  { id: 2, semester: 1, name: "Algoritma dan Pemrograman", sks: 3, grade: null },
  { id: 3, semester: 1, name: "Matematika I", sks: 4, grade: null },
  { id: 4, semester: 1, name: "Analisis Struktur I", sks: 3, grade: null },
  { id: 5, semester: 1, name: "Fisika Dasar Mekanika", sks: 3, grade: null },
  { id: 6, semester: 1, name: "Gambar Struktur Bangunan", sks: 2, grade: null },
  { id: 7, semester: 1, name: "Geomatika", sks: 3, grade: null },
  { id: 8, semester: 1, name: "Jati Diri Unwiku", sks: 2, grade: null },
  { id: 9, semester: 1, name: "Praktikum Geomatika", sks: 1, grade: null },

  // ================= SEMESTER 2 =================
  { id: 10, semester: 2, name: "Matematika II", sks: 3, grade: null },
  { id: 11, semester: 2, name: "Kimia", sks: 3, grade: null },
  { id: 12, semester: 2, name: "Fisika Dasar – Listrik dan Termal", sks: 2, grade: null },
  { id: 13, semester: 2, name: "Analisis Struktur II", sks: 3, grade: null },
  { id: 14, semester: 2, name: "Rekayasa Lingkungan", sks: 2, grade: null },
  { id: 15, semester: 2, name: "Mekanika Fluida", sks: 2, grade: null },
  { id: 16, semester: 2, name: "Rekayasa Lalu Lintas", sks: 2, grade: null },
  { id: 17, semester: 2, name: "Mekanika Tanah", sks: 3, grade: null },

  // ================= SEMESTER 3 =================
  { id: 18, semester: 3, name: "Matematika III", sks: 3, grade: null },
  { id: 19, semester: 3, name: "Biologi Lingkungan & Ekologi", sks: 2, grade: null },
  { id: 20, semester: 3, name: "Mekanika Bahan", sks: 3, grade: null },
  { id: 21, semester: 3, name: "Bahan Bangunan dan Dasar Teknologi Beton", sks: 3, grade: null },
  { id: 22, semester: 3, name: "Geometri Jalan Raya", sks: 2, grade: null },
  { id: 23, semester: 3, name: "Rekayasa Pondasi", sks: 4, grade: null },
  { id: 24, semester: 3, name: "Praktikum Mekanika Tanah", sks: 1, grade: null },
  { id: 25, semester: 3, name: "Struktur Kayu dan Bambu", sks: 2, grade: null },
  { id: 26, semester: 3, name: "Hidraulika", sks: 1, grade: null },
  { id: 27, semester: 3, name: "Praktikum Hidraulika", sks: 1, grade: null },

  // ================= SEMESTER 4 =================
  { id: 28, semester: 4, name: "Metode Numerik", sks: 3, grade: null },
  { id: 29, semester: 4, name: "Statistik dan Probabilitas", sks: 2, grade: null },
  { id: 30, semester: 4, name: "Analisis Struktur III", sks: 2, grade: null },
  { id: 31, semester: 4, name: "Struktur Baja I", sks: 2, grade: null },
  { id: 32, semester: 4, name: "Struktur Beton Bertulang I", sks: 3, grade: null },
  { id: 33, semester: 4, name: "Bahan Perkerasan", sks: 2, grade: null },
  { id: 34, semester: 4, name: "Manajemen Konstruksi", sks: 3, grade: null },
  { id: 35, semester: 4, name: "Hidrologi Terapan", sks: 1, grade: null },
  { id: 36, semester: 4, name: "Praktikum Teknologi Bahan & Beton", sks: 1, grade: null },
  { id: 37, semester: 4, name: "Praktikum Hidrologi", sks: 1, grade: null },
  { id: 38, semester: 4, name: "Bahasa Inggris Teknik", sks: 2, grade: null },

  // ================= SEMESTER 5 =================
  { id: 39, semester: 5, name: "Matematika IV", sks: 2, grade: null },
  { id: 40, semester: 5, name: "Struktur Baja II", sks: 3, grade: null },
  { id: 41, semester: 5, name: "Struktur Beton Bertulang II", sks: 3, grade: null },
  { id: 42, semester: 5, name: "Rekayasa Irigasi", sks: 3, grade: null },
  { id: 43, semester: 5, name: "Drainase", sks: 2, grade: null },
  { id: 44, semester: 5, name: "Metode Pelaksanaan Konstruksi", sks: 2, grade: null },
  { id: 45, semester: 5, name: "K3 Konstruksi & Manajemen Risiko", sks: 2, grade: null },
  { id: 46, semester: 5, name: "Praktikum Bahan Perkerasan", sks: 1, grade: null },
  { id: 47, semester: 5, name: "Kewirausahaan", sks: 3, grade: null },
  { id: 48, semester: 5, name: "KKN (Kuliah Kerja Nyata)", sks: 3, grade: null },

  // ================= SEMESTER 6 =================
  { id: 49, semester: 6, name: "Aplikasi Komputer Teknik Sipil", sks: 2, grade: null },
  { id: 50, semester: 6, name: "Perancangan Bangunan Sipil I (Capstone)", sks: 2, grade: null },
  { id: 51, semester: 6, name: "Praktik Kerja", sks: 2, grade: null },
  { id: 52, semester: 6, name: "Pendidikan Pancasila", sks: 2, grade: null },
  { id: 53, semester: 6, name: "Analisis Dinamika Struktur & Teknik Gempa", sks: 2, grade: null },
  { id: 54, semester: 6, name: "Beton Pracetak & Prategang", sks: 2, grade: null },
  { id: 55, semester: 6, name: "Metode Elemen Hingga", sks: 2, grade: null },

  // ================= SEMESTER 7 =================
  { id: 56, semester: 7, name: "Metode Penelitian", sks: 2, grade: null },
  { id: 57, semester: 7, name: "Etika Profesi & Tanggung Jawab Insinyur", sks: 2, grade: null },
  { id: 58, semester: 7, name: "Perancangan Bangunan Sipil II (Capstone)", sks: 2, grade: null },
  { id: 59, semester: 7, name: "Pendidikan Kewarganegaraan", sks: 2, grade: null },
  { id: 60, semester: 7, name: "Bahasa Indonesia", sks: 2, grade: null },
  { id: 61, semester: 7, name: "Pendidikan Agama", sks: 2, grade: null },

  // ================= SEMESTER 8 =================
  { id: 62, semester: 8, name: "Kerja Praktik (KP)", sks: 3, grade: null },
  { id: 63, semester: 8, name: "KKN", sks: 3, grade: null },
  { id: 64, semester: 8, name: "Tugas Akhir", sks: 6, grade: null },
  { id: 65, semester: 8, name: "Seminar Teknik Sipil", sks: 2, grade: null },
  { id: 66, semester: 8, name: "Industri 4.0 dalam Konstruksi", sks: 1, grade: null },
];

const gradeOptions = ["A", "B+", "B", "C+", "C", "D", "E"]
const minimalSKS = 120

const requirements = {
  kkn: false,
  kp: false,
  ta: false,
}

const charts = {}

// Grade to Point Mapping
const gradeToPoint = (grade) => {
  const gradeMap = {
    A: 4.0,
    "B+": 3.5,
    B: 3.0,
    "C+": 2.5,
    C: 2.0,
    D: 1.0,
    E: 0.0,
  }
  return gradeMap[grade] || 0
}

// Get Grade Badge Class
const getGradeBadgeClass = (grade) => {
  if (!grade) return ""
  if (grade === "A") return "grade-a"
  if (grade === "B+" || grade === "B") return "grade-b"
  if (grade === "C+" || grade === "C") return "grade-c"
  if (grade === "D") return "grade-d"
  return "grade-e"
}

// Initialize App
function initApp() {
  loadTheme()
  setupEventListeners()
  renderCoursesList()
  updateAllUI()
}

// Theme Management
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light"
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark")
    updateThemeIcon()
  }
}

function toggleTheme() {
  document.documentElement.classList.toggle("dark")
  const isDark = document.documentElement.classList.contains("dark")
  localStorage.setItem("theme", isDark ? "dark" : "light")
  updateThemeIcon()
}

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark")
  document.querySelector(".sun-icon").classList.toggle("hidden", !isDark)
  document.querySelector(".moon-icon").classList.toggle("hidden", isDark)
}

// Event Listeners
function setupEventListeners() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", toggleTheme)

  // Search input
  document.getElementById("searchInput").addEventListener("input", (e) => {
    filterCourses(e.target.value)
  })

  // Sidebar navigation
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      const tabName = e.currentTarget.dataset.tab
      switchTab(tabName)
    })
  })

  // Export buttons
  document.getElementById("exportPdf").addEventListener("click", exportToPDF)
  document.getElementById("exportExcel").addEventListener("click", exportToExcel)
  document.getElementById("exportScreenshot").addEventListener("click", exportScreenshot)
}

// Tab Switching
function switchTab(tabName) {
  // Update nav items
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active")
  })
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")

  // Update header title
  const titles = {
    dashboard: { title: "Dashboard", subtitle: "Kelola transkrip nilai Anda" },
    analytics: { title: "Analytics", subtitle: "Visualisasi performa akademik" },
    validation: { title: "Validasi", subtitle: "Cek persyaratan kelulusan" },
  }

  document.getElementById("pageTitle").textContent = titles[tabName].title
  document.getElementById("pageSubtitle").textContent = titles[tabName].subtitle

  // Update tab content
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active")
  })
  document.getElementById(tabName).classList.add("active")

  // Initialize charts when analytics tab is opened
  if (tabName === "analytics") {
    setTimeout(() => {
      initCharts()
    }, 100)
  }
}

// Render Courses List
function renderCoursesList() {
  const coursesList = document.getElementById("coursesList")
  coursesList.innerHTML = courses
    .map(
      (course) => `
        <div class="course-item">
            <div class="course-info">
                <p>${course.name}</p>
                <p>Semester ${course.semester} • ${course.sks} SKS</p>
            </div>
            <select onchange="updateGrade(${course.id}, this.value)">
                <option value="">Pilih Nilai</option>
                ${gradeOptions
                  .map(
                    (grade) => `
                    <option value="${grade}" ${course.grade === grade ? "selected" : ""}>${grade}</option>
                `,
                  )
                  .join("")}
            </select>
        </div>
    `,
    )
    .join("")
}

// Filter Courses
function filterCourses(searchTerm) {
  const coursesList = document.getElementById("coursesList")
  const filtered = courses.filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()))

  coursesList.innerHTML = filtered
    .map(
      (course) => `
        <div class="course-item">
            <div class="course-info">
                <p>${course.name}</p>
                <p>Semester ${course.semester} • ${course.sks} SKS</p>
            </div>
            <select onchange="updateGrade(${course.id}, this.value)">
                <option value="">Pilih Nilai</option>
                ${gradeOptions
                  .map(
                    (grade) => `
                    <option value="${grade}" ${course.grade === grade ? "selected" : ""}>${grade}</option>
                `,
                  )
                  .join("")}
            </select>
        </div>
    `,
    )
    .join("")
}

// Update Grade
function updateGrade(courseId, grade) {
  const course = courses.find((c) => c.id === courseId)
  if (course) {
    course.grade = grade || null
    updateAllUI()
  }
}

// Update All UI
function updateAllUI() {
  updateTranscript()
  updateStatistics()
  updateGradeDistribution()
  updateValidation()
  updateRequirements()
}

// Update Transcript Table
function updateTranscript() {
  const tbody = document.getElementById("transcriptBody")
  tbody.innerHTML = courses
    .map((course, index) => {
      const point = course.grade ? gradeToPoint(course.grade) : 0
      const weight = course.grade ? point * course.sks : 0
      return `
            <tr>
                <td>${index + 1}</td>
                <td>${course.semester}</td>
                <td>${course.name}</td>
                <td>${course.sks}</td>
                <td><span class="grade-badge ${getGradeBadgeClass(course.grade)}">${course.grade || "-"}</span></td>
                <td>${point > 0 ? point.toFixed(1) : "-"}</td>
                <td>${weight > 0 ? weight.toFixed(1) : "-"}</td>
            </tr>
        `
    })
    .join("")
}

// Update Statistics
function updateStatistics() {
  const completedCourses = courses.filter((c) => c.grade)
  const totalPoints = completedCourses.reduce((sum, c) => sum + gradeToPoint(c.grade) * c.sks, 0)
  const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0)
  const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : "0.00"

  const totalRequiredSKS = courses.reduce((sum, c) => sum + c.sks, 0)
  const remainingSKS = totalRequiredSKS - totalSKS
  const progressPercent = (totalSKS / totalRequiredSKS) * 100

  document.getElementById("ipkValue").textContent = ipk
  document.getElementById("coursesCompleted").textContent = `${completedCourses.length} / ${courses.length} mata kuliah`
  document.getElementById("completedSKS").textContent = totalSKS
  document.getElementById("totalSKS").textContent = totalRequiredSKS
  document.getElementById("remainingSKS").textContent = remainingSKS
  document.getElementById("progressFill").style.width = progressPercent + "%"
  document.getElementById("progressText").textContent = Math.round(progressPercent) + "% Selesai"
}

// Update Grade Distribution
function updateGradeDistribution() {
  const gradeCounts = {
    A: courses.filter((c) => c.grade === "A").length,
    "B+": courses.filter((c) => c.grade === "B+").length,
    B: courses.filter((c) => c.grade === "B").length,
    "C+": courses.filter((c) => c.grade === "C+").length,
    C: courses.filter((c) => c.grade === "C").length,
    D: courses.filter((c) => c.grade === "D").length,
    E: courses.filter((c) => c.grade === "E").length,
  }

  const gradeDistDiv = document.getElementById("gradeDistribution")
  gradeDistDiv.innerHTML = Object.entries(gradeCounts)
    .map(([grade, count]) => {
      const percent = (count / courses.length) * 100
      return `
            <div class="grade-dist-item">
                <div class="grade-dist-label">${grade}</div>
                <div class="grade-dist-bar-container">
                    <div class="grade-dist-bar" style="width: ${percent}%"></div>
                </div>
                <div class="grade-dist-count">${count}</div>
            </div>
        `
    })
    .join("")
}

// Update Requirements
function updateRequirements() {
  const reqList = document.getElementById("requirementsList")
  const requirements_items = [
    { id: "kkn", label: "Kuliah Kerja Nyata (KKN)", description: "Program pengabdian masyarakat" },
    { id: "kp", label: "Kerja Praktik (KP)", description: "Magang di industri/perusahaan" },
    { id: "ta", label: "Tugas Akhir (TA)", description: "Skripsi/proyek akhir" },
  ]

  reqList.innerHTML = requirements_items
    .map((req) => {
      const isChecked = requirements[req.id]
      return `
            <div class="requirement-item ${isChecked ? "checked" : ""}" onclick="toggleRequirement('${req.id}')">
                <div class="requirement-checkbox">
                    ${
                      isChecked
                        ? '<svg fill="currentColor" viewBox="0 0 24 24" style="color: var(--accent);"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'
                        : '<svg fill="currentColor" viewBox="0 0 24 24" style="color: var(--muted-foreground);"><circle cx="12" cy="12" r="10"/></svg>'
                    }
                </div>
                <div class="requirement-text">
                    <h4>${req.label}</h4>
                    <p>${req.description}</p>
                </div>
            </div>
        `
    })
    .join("")
}

// Toggle Requirement
function toggleRequirement(requirementId) {
  requirements[requirementId] = !requirements[requirementId]
  updateRequirements()
  updateValidation()
}

// Update Validation
function updateValidation() {
  const failedCourses = courses.filter((c) => c.grade && (c.grade === "D" || c.grade === "E"))
  const completedCourses = courses.filter((c) => c.grade)
  const completedSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0)
  const allRequiredCompleted = courses.every((c) => c.grade)
  const allReqCompleted = requirements.kkn && requirements.kp && requirements.ta

  const validations = [
    {
      title: "Persyaratan SKS Minimal",
      description: `Harus menyelesaikan minimal ${minimalSKS} SKS`,
      current: `${completedSKS}/${courses.reduce((sum, c) => sum + c.sks, 0)} SKS`,
      passed: completedSKS >= minimalSKS,
    },
    {
      title: "Semua Mata Kuliah Dinilai",
      description: "Semua mata kuliah harus memiliki nilai",
      current: `${completedCourses.length}/${courses.length} mata kuliah`,
      passed: allRequiredCompleted,
    },
    {
      title: "Nilai Minimal C",
      description: "Tidak boleh ada nilai D atau E",
      current: failedCourses.length > 0 ? `${failedCourses.length} mata kuliah tidak lulus` : "Semua lulus",
      passed: failedCourses.length === 0,
    },
    {
      title: "Persyaratan Kelulusan (KKN, KP, TA)",
      description: "Semua persyaratan harus selesai",
      current: `${Object.values(requirements).filter(Boolean).length}/3 selesai`,
      passed: allReqCompleted,
    },
  ]

  const allPassed = validations.every((v) => v.passed)

  let html = ""

  // Overall Status
  html += `
        <div class="card validation-card validation-${allPassed ? "passed" : failedCourses.length > 0 ? "failed" : "warning"}">
            <div class="validation-header">
                <svg fill="currentColor" viewBox="0 0 24 24">
                    ${
                      allPassed
                        ? '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>'
                        : '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>'
                    }
                </svg>
                <h3>${allPassed ? "Anda Siap untuk Kelulusan" : failedCourses.length > 0 ? "Ada Nilai yang Belum Memenuhi Standar" : "Masih Ada yang Harus Diselesaikan"}</h3>
            </div>
            <p style="margin: 0; color: var(--muted-foreground); font-size: 0.875rem;">
                ${allPassed ? "Semua persyaratan telah terpenuhi" : failedCourses.length > 0 ? `${failedCourses.length} mata kuliah dengan nilai D atau E` : "Selesaikan semua persyaratan di bawah"}
            </p>
        </div>
    `

  // Validation Details
  validations.forEach((val) => {
    html += `
            <div class="card validation-card">
                <div class="validation-item">
                    <div>
                        <h4 style="margin: 0 0 0.5rem 0; font-size: 0.875rem;">${val.title}</h4>
                        <p style="margin: 0; color: var(--muted-foreground); font-size: 0.75rem;">${val.description}</p>
                    </div>
                    <span class="validation-badge ${val.passed ? "badge-pass" : "badge-fail"}">${val.current}</span>
                </div>
                ${
                  val.title === "Nilai Minimal C" && failedCourses.length > 0
                    ? `
                    <div style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border);">
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.75rem; font-weight: 600; color: var(--destructive);">Mata kuliah dengan nilai D/E:</p>
                        <ul style="margin: 0; padding: 0; font-size: 0.75rem; color: var(--muted-foreground);">
                            ${failedCourses.map((c) => `<li style="margin: 0.25rem 0;">• ${c.name} - Nilai: ${c.grade}</li>`).join("")}
                        </ul>
                    </div>
                `
                    : ""
                }
            </div>
        `
  })

  document.getElementById("validationContainer").innerHTML = html
}

// Initialize Charts
function initCharts() {
  // IP Per Semester Chart
  const semesterCtx = document.getElementById("semesterChart").getContext("2d")
  if (charts.semester) charts.semester.destroy()
  charts.semester = new window.Chart(semesterCtx, {
    type: "line",
    data: {
      labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
      datasets: [
        {
          label: "IP Semester",
          data: [3.5, 3.7, 3.6, 3.8],
          borderColor: "var(--primary)",
          backgroundColor: "rgba(124, 58, 237, 0.05)",
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: "var(--primary)",
          pointBorderColor: "white",
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          max: 4,
          ticks: { color: "var(--muted-foreground)" },
          grid: { color: "var(--border)" },
        },
        x: {
          ticks: { color: "var(--muted-foreground)" },
          grid: { display: false },
        },
      },
    },
  })

  // Grades Chart
  const gradesCtx = document.getElementById("gradesChart").getContext("2d")
  if (charts.grades) charts.grades.destroy()

  const courseGradesData = courses.map((c) => ({
    name: c.name.substring(0, 15),
    value: c.grade ? gradeToPoint(c.grade) : 0,
  }))

  charts.grades = new window.Chart(gradesCtx, {
    type: "bar",
    data: {
      labels: courseGradesData.map((d) => d.name),
      datasets: [
        {
          label: "Nilai",
          data: courseGradesData.map((d) => d.value),
          backgroundColor: "var(--primary)",
          borderColor: "var(--primary)",
          borderWidth: 1,
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          max: 4,
          ticks: { color: "var(--muted-foreground)" },
          grid: { color: "var(--border)" },
        },
        x: {
          ticks: { color: "var(--muted-foreground)" },
          grid: { display: false },
        },
      },
    },
  })

  // SKS Pie Chart
  const pieCtx = document.getElementById("sksPieChart").getContext("2d")
  if (charts.pie) charts.pie.destroy()

  const completedSKS = courses.filter((c) => c.grade).reduce((sum, c) => sum + c.sks, 0)
  const remainingSKS = courses.reduce((sum, c) => sum + c.sks, 0) - completedSKS

  charts.pie = new window.Chart(pieCtx, {
    type: "pie",
    data: {
      labels: ["Sudah Ditempuh", "Belum Ditempuh"],
      datasets: [
        {
          data: [completedSKS, remainingSKS],
          backgroundColor: ["var(--primary)", "var(--accent)"],
          borderColor: ["var(--card)", "var(--card)"],
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: { color: "var(--foreground)" },
        },
      },
    },
  })
}

// Export to PDF
function exportToPDF() {
  const element = document.getElementById("transcriptPrint")
  element.innerHTML = generateTranscriptHTML()

  const printWindow = window.open("", "", "height=600,width=800")
  printWindow.document.write(element.innerHTML)
  printWindow.document.close()
  printWindow.print()
}

// Export to Excel
function exportToExcel() {
  const headers = ["No", "Semester", "Mata Kuliah", "SKS", "Nilai", "Point", "Bobot"]
  const data = courses.map((course, index) => {
    const point = course.grade ? gradeToPoint(course.grade) : 0
    const weight = course.grade ? point * course.sks : 0
    return [
      index + 1,
      course.semester,
      course.name,
      course.sks,
      course.grade || "-",
      point > 0 ? point.toFixed(1) : "-",
      weight > 0 ? weight.toFixed(1) : "-",
    ]
  })

  let csvContent = headers.join(",") + "\n"
  data.forEach((row) => {
    csvContent += row.map((cell) => `"${cell}"`).join(",") + "\n"
  })

  const completedCourses = courses.filter((c) => c.grade)
  const totalPoints = completedCourses.reduce((sum, c) => sum + gradeToPoint(c.grade) * c.sks, 0)
  const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0)
  const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : "0.00"

  csvContent += `\n\nIPK,${ipk}\nTotal SKS,${totalSKS}`

  const link = document.createElement("a")
  link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent)
  link.download = "transkip_nilai.csv"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Export Screenshot
function exportScreenshot() {
  alert("Fitur screenshot akan segera hadir!")
}

// Generate Transcript HTML for Print
function generateTranscriptHTML() {
  const completedCourses = courses.filter((c) => c.grade)
  const totalPoints = completedCourses.reduce((sum, c) => sum + gradeToPoint(c.grade) * c.sks, 0)
  const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0)
  const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : "0.00"

  return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Transkrip Nilai</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #4f46e5; color: white; }
                h1 { color: #333; }
                .summary { margin-top: 20px; }
            </style>
        </head>
        <body>
            <h1>Transkrip Nilai Akademik</h1>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Semester</th>
                        <th>Mata Kuliah</th>
                        <th>SKS</th>
                        <th>Nilai</th>
                        <th>Point</th>
                        <th>Bobot</th>
                    </tr>
                </thead>
                <tbody>
                    ${courses
                      .map((course, index) => {
                        const point = course.grade ? gradeToPoint(course.grade) : 0
                        const weight = course.grade ? point * course.sks : 0
                        return `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${course.semester}</td>
                                <td>${course.name}</td>
                                <td>${course.sks}</td>
                                <td>${course.grade || "-"}</td>
                                <td>${point > 0 ? point.toFixed(1) : "-"}</td>
                                <td>${weight > 0 ? weight.toFixed(1) : "-"}</td>
                            </tr>
                        `
                      })
                      .join("")}
                </tbody>
            </table>
            <div class="summary">
                <h2>Ringkasan</h2>
                <p><strong>IPK:</strong> ${ipk}</p>
                <p><strong>Total SKS Ditempuh:</strong> ${totalSKS}</p>
                <p><strong>Mata Kuliah Selesai:</strong> ${completedCourses.length} / ${courses.length}</p>
            </div>
        </body>
        </html>
    `
}

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", initApp)
