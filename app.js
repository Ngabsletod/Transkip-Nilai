// Courses Data
const courses = [
    { id: 1, name: 'Geologi dan Geotektonik', sks: 3, grade: null },
    { id: 2, name: 'Algoritma dan Pemrograman', sks: 3, grade: null },
    { id: 3, name: 'Matematika I', sks: 4, grade: null },
    { id: 4, name: 'Analisis Struktur 1', sks: 3, grade: null },
    { id: 5, name: 'Fisika Dasar Mekanika', sks: 3, grade: null },
    { id: 6, name: 'Gambar Struktur Bangunan', sks: 2, grade: null },
    { id: 7, name: 'Geomatika', sks: 3, grade: null },
    { id: 8, name: 'Jati Diri Unwiku', sks: 2, grade: null },
    { id: 9, name: 'Praktikum Geomatika', sks: 1, grade: null },
];

const gradeOptions = ['A', 'B+', 'B', 'C+', 'C', 'D', 'E'];
const minimalSKS = 120;

let requirements = {
    kkn: false,
    kp: false,
    ta: false,
};

let charts = {};

// Grade to Point Mapping
const gradeToPoint = (grade) => {
    const gradeMap = {
        'A': 4.0,
        'B+': 3.5,
        'B': 3.0,
        'C+': 2.5,
        'C': 2.0,
        'D': 1.0,
        'E': 0.0,
    };
    return gradeMap[grade] || 0;
};

// Get Grade Badge Class
const getGradeBadgeClass = (grade) => {
    if (!grade) return '';
    if (grade === 'A') return 'grade-a';
    if (grade === 'B+' || grade === 'B') return 'grade-b';
    if (grade === 'C+' || grade === 'C') return 'grade-c';
    if (grade === 'D') return 'grade-d';
    return 'grade-e';
};

// Initialize App
function initApp() {
    loadTheme();
    setupEventListeners();
    renderCoursesList();
    updateAllUI();
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        updateThemeIcon();
    }
}

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelector('.sun-icon').classList.toggle('hidden', !isDark);
    document.querySelector('.moon-icon').classList.toggle('hidden', isDark);
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Search input
    document.getElementById('searchInput').addEventListener('input', (e) => {
        filterCourses(e.target.value);
    });

    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabName = e.currentTarget.dataset.tab;
            switchTab(tabName);
        });
    });

    // Export buttons
    document.getElementById('exportPdf').addEventListener('click', exportToPDF);
    document.getElementById('exportExcel').addEventListener('click', exportToExcel);
    document.getElementById('exportScreenshot').addEventListener('click', exportScreenshot);
}

// Tab Switching
function switchTab(tabName) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update header title
    const titles = {
        dashboard: { title: 'Dashboard', subtitle: 'Kelola transkrip nilai Anda' },
        analytics: { title: 'Analytics', subtitle: 'Visualisasi performa akademik' },
        validation: { title: 'Validasi', subtitle: 'Cek persyaratan kelulusan' }
    };
    
    document.getElementById('pageTitle').textContent = titles[tabName].title;
    document.getElementById('pageSubtitle').textContent = titles[tabName].subtitle;

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    // Initialize charts when analytics tab is opened
    if (tabName === 'analytics') {
        setTimeout(() => {
            initCharts();
        }, 100);
    }
}

// Render Courses List
function renderCoursesList() {
    const coursesList = document.getElementById('coursesList');
    coursesList.innerHTML = courses.map(course => `
        <div class="course-item">
            <div class="course-info">
                <p>${course.name}</p>
                <p>${course.sks} SKS</p>
            </div>
            <select onchange="updateGrade(${course.id}, this.value)">
                <option value="">Pilih Nilai</option>
                ${gradeOptions.map(grade => `
                    <option value="${grade}" ${course.grade === grade ? 'selected' : ''}>${grade}</option>
                `).join('')}
            </select>
        </div>
    `).join('');
}

// Filter Courses
function filterCourses(searchTerm) {
    const coursesList = document.getElementById('coursesList');
    const filtered = courses.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    coursesList.innerHTML = filtered.map(course => `
        <div class="course-item">
            <div class="course-info">
                <p>${course.name}</p>
                <p>${course.sks} SKS</p>
            </div>
            <select onchange="updateGrade(${course.id}, this.value)">
                <option value="">Pilih Nilai</option>
                ${gradeOptions.map(grade => `
                    <option value="${grade}" ${course.grade === grade ? 'selected' : ''}>${grade}</option>
                `).join('')}
            </select>
        </div>
    `).join('');
}

// Update Grade
function updateGrade(courseId, grade) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        course.grade = grade || null;
        updateAllUI();
    }
}

// Update All UI
function updateAllUI() {
    updateTranscript();
    updateStatistics();
    updateGradeDistribution();
    updateValidation();
    updateRequirements();
}

// Update Transcript Table
function updateTranscript() {
    const tbody = document.getElementById('transcriptBody');
    tbody.innerHTML = courses.map((course, index) => {
        const point = course.grade ? gradeToPoint(course.grade) : 0;
        const weight = course.grade ? point * course.sks : 0;
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${course.name}</td>
                <td>${course.sks}</td>
                <td><span class="grade-badge ${getGradeBadgeClass(course.grade)}">${course.grade || '-'}</span></td>
                <td>${point > 0 ? point.toFixed(1) : '-'}</td>
                <td>${weight > 0 ? weight.toFixed(1) : '-'}</td>
            </tr>
        `;
    }).join('');
}

// Update Statistics
function updateStatistics() {
    const completedCourses = courses.filter(c => c.grade);
    const totalPoints = completedCourses.reduce((sum, c) => sum + (gradeToPoint(c.grade) * c.sks), 0);
    const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0);
    const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : '0.00';

    const totalRequiredSKS = courses.reduce((sum, c) => sum + c.sks, 0);
    const remainingSKS = totalRequiredSKS - totalSKS;
    const progressPercent = (totalSKS / totalRequiredSKS) * 100;

    document.getElementById('ipkValue').textContent = ipk;
    document.getElementById('coursesCompleted').textContent = `${completedCourses.length} / ${courses.length} mata kuliah`;
    document.getElementById('completedSKS').textContent = totalSKS;
    document.getElementById('totalSKS').textContent = totalRequiredSKS;
    document.getElementById('remainingSKS').textContent = remainingSKS;
    document.getElementById('progressFill').style.width = progressPercent + '%';
    document.getElementById('progressText').textContent = Math.round(progressPercent) + '% Selesai';
}

// Update Grade Distribution
function updateGradeDistribution() {
    const gradeCounts = {
        'A': courses.filter(c => c.grade === 'A').length,
        'B+': courses.filter(c => c.grade === 'B+').length,
        'B': courses.filter(c => c.grade === 'B').length,
        'C+': courses.filter(c => c.grade === 'C+').length,
        'C': courses.filter(c => c.grade === 'C').length,
        'D': courses.filter(c => c.grade === 'D').length,
        'E': courses.filter(c => c.grade === 'E').length,
    };

    const gradeDistDiv = document.getElementById('gradeDistribution');
    gradeDistDiv.innerHTML = Object.entries(gradeCounts).map(([grade, count]) => {
        const percent = (count / courses.length) * 100;
        return `
            <div class="grade-dist-item">
                <div class="grade-dist-label">${grade}</div>
                <div class="grade-dist-bar-container">
                    <div class="grade-dist-bar" style="width: ${percent}%"></div>
                </div>
                <div class="grade-dist-count">${count}</div>
            </div>
        `;
    }).join('');
}

// Update Requirements
function updateRequirements() {
    const reqList = document.getElementById('requirementsList');
    const requirements_items = [
        { id: 'kkn', label: 'Kuliah Kerja Nyata (KKN)', description: 'Program pengabdian masyarakat' },
        { id: 'kp', label: 'Kerja Praktik (KP)', description: 'Magang di industri/perusahaan' },
        { id: 'ta', label: 'Tugas Akhir (TA)', description: 'Skripsi/proyek akhir' },
    ];

    reqList.innerHTML = requirements_items.map(req => {
        const isChecked = requirements[req.id];
        return `
            <div class="requirement-item ${isChecked ? 'checked' : ''}" onclick="toggleRequirement('${req.id}')">
                <div class="requirement-checkbox">
                    ${isChecked ? 
                        '<svg fill="currentColor" viewBox="0 0 24 24" style="color: var(--accent);"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>' :
                        '<svg fill="currentColor" viewBox="0 0 24 24" style="color: var(--muted-foreground);"><circle cx="12" cy="12" r="10"/></svg>'
                    }
                </div>
                <div class="requirement-text">
                    <h4>${req.label}</h4>
                    <p>${req.description}</p>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle Requirement
function toggleRequirement(requirementId) {
    requirements[requirementId] = !requirements[requirementId];
    updateRequirements();
    updateValidation();
}

// Update Validation
function updateValidation() {
    const failedCourses = courses.filter(c => c.grade && (c.grade === 'D' || c.grade === 'E'));
    const completedCourses = courses.filter(c => c.grade);
    const completedSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0);
    const allRequiredCompleted = courses.every(c => c.grade);
    const allReqCompleted = requirements.kkn && requirements.kp && requirements.ta;

    const validations = [
        {
            title: 'Persyaratan SKS Minimal',
            description: `Harus menyelesaikan minimal ${minimalSKS} SKS`,
            current: `${completedSKS}/${courses.reduce((sum, c) => sum + c.sks, 0)} SKS`,
            passed: completedSKS >= minimalSKS,
        },
        {
            title: 'Semua Mata Kuliah Dinilai',
            description: 'Semua mata kuliah harus memiliki nilai',
            current: `${completedCourses.length}/${courses.length} mata kuliah`,
            passed: allRequiredCompleted,
        },
        {
            title: 'Nilai Minimal C',
            description: 'Tidak boleh ada nilai D atau E',
            current: failedCourses.length > 0 ? `${failedCourses.length} mata kuliah tidak lulus` : 'Semua lulus',
            passed: failedCourses.length === 0,
        },
        {
            title: 'Persyaratan Kelulusan (KKN, KP, TA)',
            description: 'Semua persyaratan harus selesai',
            current: `${Object.values(requirements).filter(Boolean).length}/3 selesai`,
            passed: allReqCompleted,
        },
    ];

    const allPassed = validations.every(v => v.passed);

    let html = '';
    
    // Overall Status
    html += `
        <div class="card validation-card validation-${allPassed ? 'passed' : failedCourses.length > 0 ? 'failed' : 'warning'}">
            <div class="validation-header">
                <svg fill="currentColor" viewBox="0 0 24 24">
                    ${allPassed ? 
                        '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>' :
                        '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>'
                    }
                </svg>
                <h3>${allPassed ? 'Anda Siap untuk Kelulusan' : failedCourses.length > 0 ? 'Ada Nilai yang Belum Memenuhi Standar' : 'Masih Ada yang Harus Diselesaikan'}</h3>
            </div>
            <p style="margin: 0; color: var(--muted-foreground); font-size: 0.875rem;">
                ${allPassed ? 'Semua persyaratan telah terpenuhi' : failedCourses.length > 0 ? `${failedCourses.length} mata kuliah dengan nilai D atau E` : 'Selesaikan semua persyaratan di bawah'}
            </p>
        </div>
    `;

    // Validation Details
    validations.forEach(val => {
        html += `
            <div class="card validation-card">
                <div class="validation-item">
                    <div>
                        <h4 style="margin: 0 0 0.5rem 0; font-size: 0.875rem;">${val.title}</h4>
                        <p style="margin: 0; color: var(--muted-foreground); font-size: 0.75rem;">${val.description}</p>
                    </div>
                    <span class="validation-badge ${val.passed ? 'badge-pass' : 'badge-fail'}">${val.current}</span>
                </div>
                ${val.title === 'Nilai Minimal C' && failedCourses.length > 0 ? `
                    <div style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--border);">
                        <p style="margin: 0 0 0.5rem 0; font-size: 0.75rem; font-weight: 600; color: var(--destructive);">Mata kuliah dengan nilai D/E:</p>
                        <ul style="margin: 0; padding: 0; font-size: 0.75rem; color: var(--muted-foreground);">
                            ${failedCourses.map(c => `<li style="margin: 0.25rem 0;">• ${c.name} - Nilai: ${c.grade}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    });

    document.getElementById('validationContainer').innerHTML = html;
}

// Initialize Charts
function initCharts() {
    // IP Per Semester Chart
    const semesterCtx = document.getElementById('semesterChart').getContext('2d');
    if (charts.semester) charts.semester.destroy();
    charts.semester = new Chart(semesterCtx, {
        type: 'line',
        data: {
            labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            datasets: [{
                label: 'IP Semester',
                data: [3.5, 3.7, 3.6, 3.8],
                borderColor: 'var(--primary)',
                backgroundColor: 'rgba(124, 58, 237, 0.05)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: 'var(--primary)',
                pointBorderColor: 'white',
                pointBorderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 4,
                    ticks: { color: 'var(--muted-foreground)' },
                    grid: { color: 'var(--border)' }
                },
                x: {
                    ticks: { color: 'var(--muted-foreground)' },
                    grid: { display: false }
                }
            }
        }
    });

    // Grades Chart
    const gradesCtx = document.getElementById('gradesChart').getContext('2d');
    if (charts.grades) charts.grades.destroy();
    
    const courseGradesData = courses.map(c => ({
        name: c.name.substring(0, 15),
        value: c.grade ? gradeToPoint(c.grade) : 0
    }));

    charts.grades = new Chart(gradesCtx, {
        type: 'bar',
        data: {
            labels: courseGradesData.map(d => d.name),
            datasets: [{
                label: 'Nilai',
                data: courseGradesData.map(d => d.value),
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary)',
                borderWidth: 1,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 4,
                    ticks: { color: 'var(--muted-foreground)' },
                    grid: { color: 'var(--border)' }
                },
                x: {
                    ticks: { color: 'var(--muted-foreground)' },
                    grid: { display: false }
                }
            }
        }
    });

    // SKS Pie Chart
    const pieCtx = document.getElementById('sksPieChart').getContext('2d');
    if (charts.pie) charts.pie.destroy();

    const completedSKS = courses.filter(c => c.grade).reduce((sum, c) => sum + c.sks, 0);
    const remainingSKS = courses.reduce((sum, c) => sum + c.sks, 0) - completedSKS;

    charts.pie = new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['Sudah Ditempuh', 'Belum Ditempuh'],
            datasets: [{
                data: [completedSKS, remainingSKS],
                backgroundColor: ['var(--primary)', 'var(--accent)'],
                borderColor: ['var(--card)', 'var(--card)'],
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: { color: 'var(--foreground)' }
                }
            }
        }
    });
}

// Export to PDF
function exportToPDF() {
    const element = document.getElementById('transcriptPrint');
    element.innerHTML = generateTranscriptHTML();
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(element.innerHTML);
    printWindow.document.close();
    printWindow.print();
}

// Export to Excel
function exportToExcel() {
    const headers = ['No', 'Mata Kuliah', 'SKS', 'Nilai', 'Point', 'Bobot'];
    const data = courses.map((course, index) => {
        const point = course.grade ? gradeToPoint(course.grade) : 0;
        const weight = course.grade ? point * course.sks : 0;
        return [
            index + 1,
            course.name,
            course.sks,
            course.grade || '-',
            point > 0 ? point.toFixed(1) : '-',
            weight > 0 ? weight.toFixed(1) : '-',
        ];
    });

    let csvContent = headers.join(',') + '\n';
    data.forEach(row => {
        csvContent += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const completedCourses = courses.filter(c => c.grade);
    const totalPoints = completedCourses.reduce((sum, c) => sum + (gradeToPoint(c.grade) * c.sks), 0);
    const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0);
    const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : '0.00';

    csvContent += `\n\nIPK,${ipk}\nTotal SKS,${totalSKS}`;

    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
    link.download = 'transkip_nilai.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Export Screenshot (using html2canvas alternative - print to PDF)
async function exportScreenshot() {
    alert('Fitur screenshot menggunakan Print to PDF dari browser. Tekan Ctrl+P atau Cmd+P untuk print.');
    window.print();
}

// Generate Transcript HTML for Print
function generateTranscriptHTML() {
    const completedCourses = courses.filter(c => c.grade);
    const totalPoints = completedCourses.reduce((sum, c) => sum + (gradeToPoint(c.grade) * c.sks), 0);
    const totalSKS = completedCourses.reduce((sum, c) => sum + c.sks, 0);
    const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : '0.00';

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Transkip Nilai</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                h1 { text-align: center; margin: 0 0 10px 0; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { padding: 12px; text-align: left; border: 1px solid #ddd; }
                th { background-color: #7c3aed; color: white; font-weight: bold; }
                tr:nth-child(even) { background-color: #f9fafb; }
                .summary { margin-top: 20px; padding: 15px; background-color: #f0f9ff; border-left: 4px solid #0284c7; }
                .summary-item { margin: 10px 0; display: flex; justify-content: space-between; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>TRANSKIP NILAI</h1>
                <p style="margin: 5px 0;">Aplikasi Transkip Blarak</p>
                <p style="margin: 5px 0; font-size: 12px; color: #666;">Universitas Teknologi Informasi</p>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Mata Kuliah</th>
                        <th>SKS</th>
                        <th>Nilai</th>
                        <th>Point</th>
                        <th>Bobot</th>
                    </tr>
                </thead>
                <tbody>
                    ${courses.map((course, index) => {
                        const point = course.grade ? gradeToPoint(course.grade) : 0;
                        const weight = course.grade ? point * course.sks : 0;
                        return `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${course.name}</td>
                                <td>${course.sks}</td>
                                <td>${course.grade || '-'}</td>
                                <td>${point > 0 ? point.toFixed(1) : '-'}</td>
                                <td>${weight > 0 ? weight.toFixed(1) : '-'}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <div class="summary">
                <div class="summary-item">
                    <span style="font-weight: bold;">IPK (Indeks Prestasi Kumulatif)</span>
                    <span style="font-size: 18px; font-weight: bold; color: #7c3aed;">${ipk}</span>
                </div>
                <div class="summary-item">
                    <span style="font-weight: bold;">Total SKS Ditempuh</span>
                    <span style="font-size: 18px; font-weight: bold;">${totalSKS}</span>
                </div>
            </div>

            <div style="margin-top: 40px; font-size: 12px; color: #666;">
                <p>Dicetak dari Aplikasi Transkip Blarak</p>
                <p>Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
            </div>
        </body>
        </html>
    `;
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', initApp);
