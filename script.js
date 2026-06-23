document.addEventListener('DOMContentLoaded', function() {
    
    // ================= 1. تسلسل الأنيميشن عند فتح الموقع =================
    const ring = document.getElementById('animatedRing');
    const textWrapper = document.getElementById('animatedText');
    const heroBg = document.getElementById('heroBg');
    const cascadeItems = document.querySelectorAll('.cascade-item');

    // === التحكم في شاشة التحميل وصفحة الهبوط ===
    setTimeout(() => {
        const splash = document.getElementById('splashScreen');
        if(splash) splash.style.opacity = '0';
        setTimeout(() => {
            if(splash) splash.style.display = 'none';
            const landing = document.getElementById('landingPage');
            if(landing) landing.style.display = 'flex';
        }, 800);
    }, 3500); // الشاشة هتفضل 3 ثواني ونص

    // دالة تشغيل أنيميشن الموقع الرئيسي
    function startMainSiteAnimations() {
        // إضافة نظام اللوب المتكرر بعد انتهاء الدخول الأول (بعد ثانيتين)
        setTimeout(() => {
            ring.classList.remove('spin-anim');
            ring.classList.add('steady-state'); // ثبات الدائرة وتغيير الألوان فقط
            
            setInterval(() => {
                textWrapper.classList.add('loop-zoom'); // الكلمة تتقدم للأمام
                ring.classList.remove('steady-state');
                
                // ريستارت إجباري للمتصفح عشان الأنيميشن يشتغل من جديد نظيف
                void ring.offsetWidth; 
                
                ring.classList.add('loop-spin-anim'); // لفة القوسين في مكانهم بدون تصغير
                
                // إرجاع كل شيء بعد ثانيتين (مدة لفة القوسين)
                setTimeout(() => {
                    textWrapper.classList.remove('loop-zoom'); // إرجاع الكلمة
                    ring.classList.remove('loop-spin-anim'); // إيقاف اللفة
                    ring.classList.add('steady-state'); // العودة للثبات
                }, 2000); 
            }, 10000); // تكرار العملية بالكامل كل 10 ثواني
            
        }, 2000);
        document.getElementById('mainSiteWrapper').style.display = 'block';
        
        setTimeout(() => { ring.classList.add('spin-anim'); }, 100);
        setTimeout(() => { textWrapper.classList.add('text-loaded'); }, 1200);
        setTimeout(() => { heroBg.classList.add('bg-loaded'); }, 1500);
        setTimeout(() => {
            cascadeItems.forEach((item, index) => {
                setTimeout(() => { item.classList.add('visible'); }, index * 200); 
            });
            const topBar = document.querySelector('.fixed-top-bar');
            if(topBar) topBar.classList.add('show-bar');
        }, 2000);
        setTimeout(() => {
            const sidebar = document.querySelector('.sidhedar');
            if(sidebar) sidebar.classList.add('show-after-load');
        }, 3000);
    }

    // أزرار صفحة الهبوط
    const enterMainSiteBtn = document.getElementById('enterMainSiteBtn');
    if(enterMainSiteBtn) {
        enterMainSiteBtn.addEventListener('click', () => {
            document.getElementById('landingPage').style.display = 'none';
            startMainSiteAnimations(); // تشغيل الموقع
        });
    }

    // زرار الفيديو
    const openVideoBtn = document.getElementById('openVideoBtn');
    const videoModal = document.getElementById('videoModal');
    const closeVideoBtn = document.getElementById('closeVideoBtn');
    
    if(openVideoBtn) {
        openVideoBtn.addEventListener('click', () => { videoModal.style.display = 'flex'; });
    }
    if(closeVideoBtn) {
        closeVideoBtn.addEventListener('click', () => { 
            videoModal.style.display = 'none'; 
            const iframe = document.getElementById('tutorialVideo');
            if(iframe) {
                let iframeSrc = iframe.src;
                iframe.src = iframeSrc; // ده بيعمل ريفريش للفيديو عشان يقف
            }
        });
    }

    // =====================================================================
    // كود الإغلاق الاحترافي للقائمة الجانبية (تم فصله بره الـ setTimeout بنجاح)
    // =====================================================================
    const allActionLinks = document.querySelectorAll('.sidebar-nav .nav-link:not(.dropdown-toggle)');

    allActionLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const sidebar = document.querySelector('.sidhedar');
            if (sidebar) {
                sidebar.classList.add('sidebar-collapsed', 'disable-hover');
                setTimeout(() => sidebar.classList.remove('disable-hover'), 500);
            }
            this.blur();
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('touch-hover');
            });
            document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
                openDropdown.classList.remove("open");
                const menu = openDropdown.querySelector(":scope > .dropdown-menu");
                if (menu) {
                    menu.style.height = "0px";
                }
            });
        });
    });


    // ================= 2. برمجة القائمة الجانبية المنبثقة =================
    const translations = {
        ar: {
            // القائمة الجانبية
            college_title: "الكلية التكنولوجية بالمطرية",
            home: "الصفحة الرئيسية",
            institutes: "معاهد الكلية",
            inst_mat_ind: "المعهد الفني الصناعي بالمطرية",
            inst_mat_com: "المعهد الفني التجاري بالمطرية",
            inst_shub_ind: "المعهد الفني الصناعي بشبرا",
            inst_shub_com: "المعهد الفني التجاري بشبرا",
            inst_mat_tourism: "المعهد الفني للسياحة والفنادق بالمطرية",
            inst_mat_irrigation: "المعهد الفني للرى والصرف والمساحة بالمطرية",
            student_affairs: "شؤون الطلبة",
            affairs_info: "معلومات الشؤون",
            e_services: "الخدمات الإلكترونية",
            pay_fees: "دفع مصاريف المعهد",
            get_form: "استخراج الاستمارة",
            enrollment_cert: "إثبات قيد",
            institute_card: "كارنيه المعهد",
            materials_cd: "اسطوانة المواد",
            news: "الأخبار والفعاليات",
            maps: "موقع المعاهد",
            about_all: "حول الموقع والمعاهد",
            about_institutes: "حول المعاهد",
            about_site: "حول الموقع",
            contact_us: "تواصل معنا",
            facebook: "فيس بوك",
            whatsapp: "واتس اب",
            email: "البريد الإلكتروني",
            site_lang: "لغة الموقع",
            dark_mode: "الوضع الليلي",
            light_mode: "الوضع الفاتح",
            
            // نصوص صفحة الهبوط والموقع الأساسي
            welcome_text: "مرحباً بك في بوابتنا التكنولوجية",
            portal_services: "خدمات البوابة الإلكترونية:",
            feature_1: "نظام إلكتروني متكامل لدفع المصاريف واستخراج كود فوري",
            feature_2: "استخراج استمارات التسجيل وإثبات القيد الفوري بـ QR Code",
            feature_3: "مساعد ذكي (AI) مدمج للرد على كافة استفسارات الطلاب",
            feature_4: "تصفح ديناميكي لجميع المعاهد، الشعب، والجداول الدراسية",
            btn_result: "الذهاب لموقع النتيجة",
            btn_enter: "الدخول للموقع الرئيسي",
            btn_video: "كيفية استعمال الموقع",
            login_btn: "تسجيل الدخول",
            news_header: "أحدث الأخبار والإعلانات"
        },
        en: {
            // Sidebar
            college_title: "Matareya Technological College",
            home: "Home Page",
            institutes: "College Institutes",
            inst_mat_ind: "Matareya Technical Industrial Institute",
            inst_mat_com: "Matareya Commercial Institute",
            inst_shub_ind: "Shubra Technical Industrial Institute",
            inst_shub_com: "Shubra Commercial Institute",
            inst_mat_tourism: "Tourism & Hotels Institute",
            inst_mat_irrigation: "Irrigation & Drainage Institute",
            student_affairs: "Student Affairs",
            affairs_info: "Affairs Information",
            e_services: "Electronic Services",
            pay_fees: "Pay Institute Fees",
            get_form: "Extract the Form",
            enrollment_cert: "Enrollment Certificate",
            institute_card: "Institute Card",
            materials_cd: "Course Materials CD",
            news: "News & Events",
            maps: "Institutes Locations",
            about_all: "About Site & Institutes",
            about_institutes: "About Institutes",
            about_site: "About Site",
            contact_us: "Contact Us",
            facebook: "Facebook",
            whatsapp: "WhatsApp",
            email: "Email Address",
            site_lang: "Language",
            dark_mode: "Dark Mode",
            light_mode: "Light Mode",

            // Landing Page & Main Site
            welcome_text: "Welcome to our Technological Portal",
            portal_services: "Portal Electronic Services:",
            feature_1: "Integrated electronic system for fee payment & Fawry code",
            feature_2: "Instant registration forms & enrollment proof with QR Code",
            feature_3: "Integrated AI Assistant to answer all student inquiries",
            feature_4: "Dynamic browsing for all institutes, departments, and schedules",
            btn_result: "Go to Results Website",
            btn_enter: "Enter Main Website",
            btn_video: "How to use the site",
            login_btn: "Login",
            news_header: "Latest News & Announcements"
        },
        de: {
            // Sidebar
            college_title: "Technologisches College Matareya",
            home: "Startseite",
            institutes: "College-Institute",
            inst_mat_ind: "Technisches Industrielles Institut Matareya",
            inst_mat_com: "Kaufmännisches Institut Matareya",
            inst_shub_ind: "Technisches Industrielles Institut Shubra",
            inst_shub_com: "Kaufmännisches Institut Shubra",
            inst_mat_tourism: "Institut für Tourismus",
            inst_mat_irrigation: "Institut für Bewässerung",
            student_affairs: "Studierendenangelegenheiten",
            affairs_info: "Informationen",
            e_services: "Elektronische Dienste",
            pay_fees: "Institutsgebühren bezahlen",
            get_form: "Formular anfordern",
            enrollment_cert: "Immatrikulationsbescheinigung",
            institute_card: "Institutsausweis",
            materials_cd: "Kursmaterialien-CD",
            news: "Neuigkeiten & Veranstaltungen",
            maps: "Standorte der Institute",
            about_all: "Über die Website",
            about_institutes: "Über die Institute",
            about_site: "Über die Website",
            contact_us: "Kontaktieren Sie uns",
            facebook: "Facebook",
            whatsapp: "WhatsApp",
            email: "E-Mail",
            site_lang: "Sprache",
            dark_mode: "Dunkelmodus",
            light_mode: "Hellen Modus",

            // Landing Page & Main Site
            welcome_text: "Willkommen in unserem Technologieportal",
            portal_services: "Elektronische Dienste des Portals:",
            feature_1: "Integriertes System für Gebührenzahlung & Fawry-Code",
            feature_2: "Sofortige Anmeldeformulare & Immatrikulationsnachweis mit QR-Code",
            feature_3: "Integrierter KI-Assistent zur Beantwortung aller Studentenfragen",
            feature_4: "Dynamisches Durchsuchen aller Institute und Stundenpläne",
            btn_result: "Zur Ergebnisseite",
            btn_enter: "Hauptwebsite betreten",
            btn_video: "Wie man die Seite nutzt",
            login_btn: "Einloggen",
            news_header: "Neueste Nachrichten & Ankündigungen"
        }
    };
    const sidebar = document.querySelector('.sidhedar');

    // حساب طول القوائم (في حالة القائمة المفتوحة بالكامل فقط)
    const updateMenuHeight = (menu) => {
        if (!menu) return;
        const isOpen = menu.parentElement.classList.contains("open");
        
        if (isOpen) {
            menu.style.height = menu.scrollHeight + "px";
        } else {
            menu.style.height = menu.scrollHeight + "px";
            menu.offsetHeight; // تفعيل إعادة رسم المتصفح
            menu.style.height = "0px";
        }

        let parentMenu = menu.parentElement.closest('.dropdown-menu');
        if (parentMenu && parentMenu.parentElement.classList.contains("open")) {
            parentMenu.style.height = "auto";
        }
    };

    // إغلاق كل الخانات المفتوحة للداخل
    const closeAllDropdownsExcept = (currentDropdown) => {
        document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
            if (openDropdown !== currentDropdown && !openDropdown.contains(currentDropdown)) {
                openDropdown.classList.remove("open");
                const menu = openDropdown.querySelector(":scope > .dropdown-menu");
                if (menu) menu.style.height = "0px";
            }
        });
    };

    const closeAllDropdowns = () => {
        document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
            openDropdown.classList.remove("open");
            const menu = openDropdown.querySelector(":scope > .dropdown-menu");
            if (menu) menu.style.height = "0px";
        });
    };

    // زر إظهار/إخفاء القائمة بالكامل (الزر الموجود بجانب اللوجو)
    document.querySelectorAll(".sidebar-toggler").forEach(button => {
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            closeAllDropdowns();
            sidebar.classList.toggle("sidebar-collapsed");
            
            // مسح أي نافذة منبثقة معلقة من اللمس عند تكبير وتصغير القائمة
            document.querySelectorAll('.nav-item.touch-hover').forEach(item => {
                item.classList.remove('touch-hover');
            });
        });
    });

    // السحر الحقيقي لحل مشكلة اللمس والموبايل بدون تعارض وبدون تغيير الحجم
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('mouseleave', () => {
    // لو القائمة مقفولة، امسح الكلاس بمجرد ما الماوس يبعد
    if (sidebar.classList.contains('sidebar-collapsed')) {
        item.classList.remove('touch-hover');
    }
});
        item.addEventListener('click', (e) => {
            const isCollapsed = sidebar.classList.contains('sidebar-collapsed');
            const isDropdown = item.classList.contains('dropdown-container');
            const clickedLink = e.target.closest('.nav-link');

            // === الحالة الأولى: القائمة الجانبية مقفولة (شكل الأيقونات) ===
            // هذا ما يحدث على الموبايل أو عند إغلاق القائمة في الكمبيوتر
            if (isCollapsed) {
                // نتأكد أن الضغطة كانت على الرابط الأساسي للخانة
                if (clickedLink && clickedLink.parentElement === item) {
                    
                    if (isDropdown) e.preventDefault(); // نمنع تحديث الصفحة لو كانت قائمة منسدلة
                    
                    const isAlreadyActive = item.classList.contains('touch-hover');

                    // نقفل أي خانة تانية كانت مفتوحة لبره
                    document.querySelectorAll('.nav-item.touch-hover').forEach(other => {
                        if (other !== item) other.classList.remove('touch-hover');
                    });

                    // نفتح الخانة التي ضغطنا عليها لبره (تأثير اللمس)
                    if (!isAlreadyActive) {
                        item.classList.add('touch-hover');
                    }
                }
                
                // مهم جداً: نوقف الحدث هنا لكي لا ينفذ أكواد الحالة الثانية ويفسد اللمس
                e.stopPropagation();
            } 
            // === الحالة الثانية: القائمة الجانبية مفتوحة بالكامل ===
            // هنا القوائم تفتح للأسفل (أكورديون)
            else {
                const isDropdownToggle = e.target.closest('.dropdown-toggle');
                
                if (isDropdown && isDropdownToggle) {
                    e.preventDefault();
                    e.stopPropagation(); // هنا وضعناه بأمان لأنه لن يؤثر على الموبايل

                    const menu = item.querySelector(":scope > .dropdown-menu");
                    const isOpen = item.classList.contains("open");

                    closeAllDropdownsExcept(item);
                    item.classList.toggle("open", !isOpen);
                    updateMenuHeight(menu);
                }
            }
        });
    });

    // إغلاق النوافذ المنبثقة للبره عند الضغط في أي مكان فاضي في الموقع
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item') && !e.target.closest('.sidebar-toggler')) {
            document.querySelectorAll('.nav-item.touch-hover').forEach(item => {
                item.classList.remove('touch-hover');
            });
        }
    });

    // ----------------------------------------------------
    // اللغات والوضع الليلي الشامل (متصل بكل صفحات الموقع)
    // ----------------------------------------------------
    
    // 1. دالة تطبيق اللغة على كل الموقع
    function applyLanguage(selectedLang) {
        if (selectedLang === "ar") {
            document.documentElement.setAttribute("dir", "rtl");
            document.documentElement.setAttribute("lang", "ar");
        } else {
            document.documentElement.setAttribute("dir", "ltr");
            document.documentElement.setAttribute("lang", selectedLang);
        }

        // يقوم بالبحث عن أي عنصر في الـ HTML يمتلك data-i18n ويترجمه
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
            if (translations[selectedLang] && translations[selectedLang][key]) {
                element.textContent = translations[selectedLang][key];
            }
        });
    }

    // 2. التحقق من اللغة المحفوظة عند فتح الموقع لأول مرة أو عند فتح صفحة register
    const savedLang = localStorage.getItem("siteLang") || "ar";
    applyLanguage(savedLang); // تطبيقها فوراً

    // 3. عند الضغط على أي لغة في القائمة
    document.querySelectorAll(".lang-selector").forEach(langBtn => {
        langBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const selectedLang = langBtn.getAttribute("data-lang");
            
            // حفظ اللغة في المتصفح لتعمل في صفحة register.html
            localStorage.setItem("siteLang", selectedLang);
            
            // تطبيق اللغة
            applyLanguage(selectedLang);
            closeAllDropdowns();
        });
    });

    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    const themeIcon = document.getElementById("theme-icon");
    const themeText = document.getElementById("theme-text");

    themeToggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        document.body.classList.toggle("dark-theme");
        
        const isDark = document.body.classList.contains("dark-theme");
        const currentLang = document.documentElement.getAttribute("lang") || "ar";
        
        if (isDark) {
            themeIcon.textContent = "light_mode";
            themeText.textContent = translations[currentLang]["light_mode"];
            themeText.setAttribute("data-i18n", "light_mode");
        } else {
            themeIcon.textContent = "dark_mode";
            themeText.textContent = translations[currentLang]["dark_mode"];
            themeText.setAttribute("data-i18n", "dark_mode");
        }
    });
    const newsItems = document.querySelectorAll('.news-item');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const pageNumberDisplay = document.getElementById('pageNumberDisplay');
    
    const itemsPerPage = 4; // عدد الأخبار في كل صفحة (زي الصورة)
    const totalPages = Math.ceil(newsItems.length / itemsPerPage);
    let currentPage = 1;

    function showPage(page) {
        // حساب البداية والنهاية للأخبار المطلوبة
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        // إخفاء كل الأخبار أولاً
        newsItems.forEach(item => {
            item.style.display = 'none';
        });

        // إظهار الأخبار الخاصة بالصفحة الحالية فقط
        for(let i = startIndex; i < endIndex; i++) {
            if(newsItems[i]) {
                newsItems[i].style.display = 'flex';
            }
        }

        pageNumberDisplay.textContent = page;
    }

    // أزرار التقليب
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
        }
    });

    // تشغيل الصفحة الأولى مبدئياً
    showPage(1);

});
// =========================================================================
// 4. برمجة صفحة المعهد التفاعلية (الانتقال، الأنيميشن، السكرول، والأزرار)
// =========================================================================

// الداتا الخاصة بالشعب (الاسم والأيقونة)
const departmentsData = {
    year1: [
        { name: "عمارة", icon: "fa-building" },
        { name: "شبكات وآلات كهربية", icon: "fa-network-wired" },
        { name: "سيارات", icon: "fa-car" },
        { name: "تشغيل وتشكيل", icon: "fa-cogs" },
        { name: "تكنولوجيا معلومات", icon: "fa-laptop-code" },
        { name: "مدني", icon: "fa-helmet-safety" },
        { name: "تبريد وتكييف", icon: "fa-snowflake" },
        { name: "أجهزة إلكترونية", icon: "fa-microchip" }
    ],
    year2: [
        { name: "ديكور", icon: "fa-paint-roller" },
        { name: "تكنولوجيا أشغال عامة", icon: "fa-road" },
        { name: "تكنولوجيا عمارة", icon: "fa-city" },
        { name: "جرافيك ووسائط متعددة", icon: "fa-photo-film" },
        { name: "تشغيل معادن", icon: "fa-gear" },
        { name: "تشكيل معادن", icon: "fa-hammer" },
        { name: "تكنولوجيا البناء والتشييد", icon: "fa-trowel-bricks" },
        { name: "تبريد وتكييف", icon: "fa-wind" },
        { name: "شبكات قوى كهربية", icon: "fa-bolt" },
        { name: "حسابات وشبكات", icon: "fa-server" },
        { name: "أجهزة إلكترونية", icon: "fa-plug" },
        { name: "الات كهربية", icon: "fa-motorcycle" }, // رمز تعبيري للآلات
        { name: "الكترونيات سيارات", icon: "fa-car-battery" },
        { name: "ميكانيكا سيارات", icon: "fa-wrench" }
    ]
};

// عناصر الـ DOM
const mainMatIndBtn = document.getElementById('mainMatIndBtn');
const sidebarMatInd = document.getElementById('sidebarMatInd');
const mainContent = document.querySelector('.main-content');
const specialPage = document.getElementById('instituteSpecialPage');
const movedButton = document.getElementById('movedButton');
const aboutText = document.getElementById('aboutText');
const typingBox = document.getElementById('typingBox');

const termsSection = document.getElementById('termsSection');
const deptsSection = document.getElementById('deptsSection');
const deptsGrid = document.getElementById('deptsGrid');
const waterBtns = document.querySelectorAll('.water-btn');

let selectedYear = null;
let selectedTerm = null; // ضفنا متغير الترم علشان نعرف نحدد المواد

// =========================================================================
// قاعدة بيانات المواد لكل شعبة (من الفرقة والترم)
// =========================================================================
const allSubjectsData = {
    // ---- الفرقة الأولى - الترم الأول ----
    "1_1_عمارة": ["تك ورش معمارية - الدرجة (150)", "مواد بناء - الدرجة (100)", "تك معلومات - الدرجة (150)", "رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "رسم معماري - الدرجة (200)", "كتابة تقارير - الدرجة (100)"],
    "1_1_شبكات وآلات كهربية": ["رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك ورش ميكانيكية - الدرجة (100)", "هندسة كهربية - الدرجة (150)", "تك ورش كهربية - الدرجة (100)", "تك معلومات - الدرجة (150)", "فيزياء - الدرجة (200)"],
    "1_1_سيارات": ["رسم فني - الدرجة (100)", "سلامة مهنية - الدرجة (50)", "هيدروليكا - الدرجة (150)", "رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "مقدمة في تك سيارات - الدرجة (200)", "تك ورش سيارات - الدرجة (100)"],
    "1_1_تشغيل وتشكيل": ["تك ورش ميكانيكية - الدرجة (150)", "تك معلومات - الدرجة (150)", "رياضيات - الدرجة (150)", "مواد هندسية - الدرجة (150)", "تك ورش تشكيل - الدرجة (200)", "رسم فني - الدرجة (100)"],
    "1_1_تكنولوجيا معلومات": ["رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك ورش شبكات - الدرجة (50)", "سلامة مهنية - الدرجة (50)", "أساسيات شبكات - الدرجة (150)", "تك معلومات - الدرجة (150)", "فيزياء - الدرجة (200)", "رسم فني - الدرجة (100)"],
    "1_1_مدني": ["رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك ورش أساسية - الدرجة (100)", "خواص واختبار المواد - الدرجة (150)", "سلامة مهنية وبيئية - الدرجة (100)", "تك معلومات - الدرجة (150)", "رسم إنشائي - الدرجة (200)"],
    "1_1_تبريد وتكييف": ["رسم فني - الدرجة (100)", "أساسيات حراره - الدرجة (150)", "تكنولوجيا كهرباء - الدرجة (100)", "رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك ورش ميكانيكية - الدرجة (150)", "فيزياء - الدرجة (200)"],
    "1_1_أجهزة إلكترونية": ["رسم فني - الدرجة (100)", "رياضيات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك ورش ميكانيكية - الدرجة (100)", "سلامة مهنية - الدرجة (50)", "تك ورش إلكترونية - الدرجة (100)", "تك معلومات - الدرجة (150)", "فيزياء - الدرجة (200)"],

    // ---- الفرقة الأولى - الترم الثاني ----
    "1_2_سيارات": ["محركات - الدرجة (150)", "فيزياء - الدرجة (200)", "رسم صناعي - الدرجة (100)", "كهرباء سيارات - الدرجة (100)", "تك معلومات - الدرجة (150)", "تك ورش سيارات - الدرجة (200)"],
    "1_2_عمارة": ["تطبيقات حاسب - الدرجة (100)", "رسم تخصصي بالحاسب - الدرجة (150)", "تك ورش معمارية - الدرجة (150)", "رسم إنشائي مباني - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "مساحة عامة - الدرجة (150)", "قانون وتشريعات - الدرجة (150)"],
    "1_2_تشغيل وتشكيل": ["رسم صناعي - الدرجة (100)", "فيزياء - الدرجة (200)", "تقارير فنية - الدرجة (100)", "تك ورش تشغيل - الدرجة (200)", "لغة إنجليزية - الدرجة (50)", "سلامة - الدرجة (50)", "معاملات حرارية - الدرجة (200)"],
    "1_2_شبكات وآلات كهربية": ["آلات كهربية - الدرجة (200)", "تك ورش كهربية - الدرجة (100)", "تك مواد كهربية - الدرجة (100)", "رسم فني - الدرجة (100)", "لغة إنجليزية - الدرجة (50)", "تك إلكترونيات - الدرجة (150)", "دوائر منطق - الدرجة (150)", "سلامة مهنية - الدرجة (50)"],
    "1_2_أجهزة إلكترونية": ["هندسة كهربية - الدرجة (150)", "برامج تطبيقية - الدرجة (150)", "تك ورش إلكترونية - الدرجة (100)", "قياسات - الدرجة (150)", "لغة إنجليزية - الدرجة (50)", "تك إلكترونيات - الدرجة (150)", "دوائر منطق - الدرجة (150)"],
    "1_2_تكنولوجيا معلومات": ["هندسة كهربية - الدرجة (150)", "ربط شبكات - الدرجة (200)", "تحليل نظم - الدرجة (100)", "برمجة بلغة C++ - الدرجة (100)", "لغة إنجليزية - الدرجة (50)", "تك إلكترونيات - الدرجة (150)", "دوائر منطق - الدرجة (150)"],
    "1_2_تبريد وتكييف": ["أساسيات تبريد - الدرجة (200)", "رسم صناعي - الدرجة (100)", "أجهزة قياس - الدرجة (150)", "تحكم آلي - الدرجة (150)", "تك معلومات - الدرجة (150)", "سلامة مهنية - الدرجة (50)", "منظومات موائع - الدرجة (100)"],
    "1_2_مدني": ["تطبيقات حاسب - الدرجة (100)", "رسم إنشائي بالحاسب - الدرجة (150)", "مساحة مستوية - الدرجة (150)", "علاقات مهنية - الدرجة (100)", "لغة إنجليزية - الدرجة (50)", "تك تشييد - الدرجة (200)", "تحليل وإنشاءات - الدرجة (150)"],

    // ---- الفرقة الثانية - الترم الأول ----
    "2_1_ديكور": ["تنسيق مواقع (داخلية وخارجية) - الدرجة (100)", "دراسات بصرية - الدرجة (50)", "تكنولوجيا الديكور والتشطيبات - الدرجة (150)", "مواصفات فنية وحساب كميات - الدرجة (100)", "منظور داخلي ومجسمات - الدرجة (200)", "مبادئ رسومات تنفيذية - الدرجة (150)", "تك ورش معمارية متقدمة - الدرجة (100)"],
    "2_1_تكنولوجيا أشغال عامة": ["مبادئ تصميم وتنفيذ الطرق - الدرجة (150)", "أعمال الري والصرف - الدرجة (100)", "تنفيذ الأعمال المساحية - الدرجة (200)", "تكنولوجيا الأعمال المدنية - الدرجة (150)", "مبادئ تصميم وتنفيذ أعمال شبكات الهندسة الصحية - الدرجة (100)", "إعداد الرسومات التنفيذية (أشغال) - الدرجة (150)", "مبادئ الهيدروليكا - الدرجة (50)"],
    "2_1_تكنولوجيا عمارة": ["تنسيق مواقع (داخلية وخارجية) - الدرجة (100)", "تحليل إنشاءات ومبادئ خرسانة مسلحة - الدرجة (200)", "منظور معماري ومجسمات - الدرجة (150)", "مواصفات فنية وحساب كميات - الدرجة (100)", "تكنولوجيا العمارة وأساليب تنفيذ - الدرجة (150)", "مبادئ رسومات تنفيذية - الدرجة (150)", "تك ورش معمارية متقدمة - الدرجة (50)"],
    "2_1_جرافيك ووسائط متعددة": ["نظم التشغيل - الدرجة (100)", "قواعد البيانات Access - الدرجة (150)", "البرمجة المرئية - الدرجة (200)", "تصميم مواقع الإنترنت - الدرجة (150)", "كتابة تقارير فنية - الدرجة (50)", "مبادئ الجرافيك - الدرجة (100)", "برمجيات الإنترنت PHP - الدرجة (150)"],
    "2_1_تشغيل معادن": ["ضبط جودة إنتاج - الدرجة (100)", "تكنولوجيا قياس - الدرجة (100)", "لغة إنجليزية فنية (ميكانيكا) - الدرجة (50)", "مثبتات ومرشدات - الدرجة (150)", "تكنولوجيا تشغيل معادن - الدرجة (200)", "رسم هندسي بالحاسب - الدرجة (150)"],
    "2_1_تشكيل معادن": ["ضبط جودة الإنتاج - الدرجة (100)", "تكنولوجيا قياسات - الدرجة (100)", "لغة إنجليزية فنية (ميكانيكا) - الدرجة (50)", "اسطمبات التشكيل - الدرجة (150)", "تكنولوجيا تشكيل معادن - الدرجة (200)", "رسم هندسي بالحاسب - الدرجة (150)"],
    "2_1_تكنولوجيا البناء والتشييد": ["مبادئ تصميم وتنفيذ الخرسانة المسلحة - الدرجة (200)", "إدارة للمشروعات - الدرجة (100)", "مبادئ ميكانيكا التربة والأساسات - الدرجة (150)", "إعداد الرسومات التنفيذية (تشييد) - الدرجة (150)", "مبادئ تصميم وتنفيذ المنشآت المعدنية - الدرجة (150)", "إنشاء معماري - الدرجة (100)", "تكنولوجيا الإنشاءات - الدرجة (150)"],
    "2_1_تبريد وتكييف": ["ضبط جودة الإنتاج - الدرجة (100)", "أنظمة تكييف الهواء - الدرجة (150)", "لغة إنجليزية فنية (ميكانيكا) - الدرجة (50)", "التحكم في معدات التبريد - الدرجة (150)", "مبادئ تكنولوجيا التبريد - الدرجة (200)", "آلات كهربية تخصصية - الدرجة (100)", "رسم فني تخصصي - الدرجة (150)"],
    "2_1_شبكات قوى كهربية": ["شبكات قوى كهربية - الدرجة (200)", "إلكترونيات القوى الكهربية - الدرجة (150)", "ضبط جودة إنتاج - الدرجة (100)", "المعالجات والمتحكمات الدقيقة - الدرجة (150)", "أنظمة توليد القوى الكهربية - الدرجة (150)", "تحكم آلي - الدرجة (100)", "تك ورش الشبكات - الدرجة (50)"],
    "2_1_حسابات وشبكات": ["بنية وتصميم الشبكات - الدرجة (150)", "قواعد البيانات (Access) - الدرجة (100)", "البرمجة المرئية - الدرجة (200)", "المعالجات والمتحكمات الدقيقة - الدرجة (150)", "كتابة تقارير فنية - الدرجة (50)", "مكونات وترقية وصيانة الحاسبات - الدرجة (150)", "نظم تشغيل الجهاز الخادم - الدرجة (100)"],
    "2_1_أجهزة إلكترونية": ["إلكترونيات رقمية - الدرجة (150)", "إلكترونيات القوى الكهربية - الدرجة (150)", "أساسيات شبكات الحاسب - الدرجة (100)", "المعالجات والمتحكمات الدقيقة - الدرجة (200)", "دوائر إلكترونية - الدرجة (150)", "مكونات وترقية وصيانة الحاسبات - الدرجة (100)", "تك ورش إلكترونية متقدمة - الدرجة (50)"],
    "2_1_الات كهربية": ["شبكات قوى كهربية - الدرجة (150)", "إلكترونيات القوى الكهربية - الدرجة (150)", "ضبط جودة الإنتاج - الدرجة (100)", "المعالجات والمتحكمات الدقيقة - الدرجة (200)", "آلات كهربية متقدمة - الدرجة (150)", "تحكم آلي - الدرجة (100)", "تك ورش آلات - الدرجة (50)"],
    "2_1_الكترونيات سيارات": ["منظومات نقل الحركة - الدرجة (150)", "قياسات وتحكم - الدرجة (100)", "لغة إنجليزية فنية (سيارات) - الدرجة (50)", "محركات احتراق داخلي ونظم تشغيل - الدرجة (200)", "الدوائر الكهربية والإلكترونية بالمركبات - الدرجة (150)", "منظومات التعليق والتوجيه والفرامل - الدرجة (150)"],
    "2_1_ميكانيكا سيارات": ["منظومات نقل الحركة - الدرجة (150)", "منظومات وقود البنزين والحد من التلوث - الدرجة (200)", "لغة إنجليزية فنية (سيارات) - الدرجة (50)", "كهرباء سيارات - الدرجة (100)", "نظم إدارة المرور - الدرجة (100)", "منظومات التعليق والتوجيه والفرامل - الدرجة (150)"],

    // ---- الفرقة الثانية - الترم الثاني ----
    "2_2_ديكور": ["رسومات تنفيذية - الدرجة (150)", "إدارة مشروعات وتعاقدات - الدرجة (100)", "تجهيزات وتركيبات فنية - الدرجة (200)", "ظل وإظهار معماري - الدرجة (150)", "تاريخ العمارة والتذوق الفني - الدرجة (100)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "سلامة مهنية وبيئية - الدرجة (100)"],
    "2_2_تكنولوجيا أشغال عامة": ["حساب كميات وتحليل أسعار أشغال - الدرجة (150)", "رسومات تشغيلية أشغال - الدرجة (200)", "صيانة شبكات الطرق ومبادئ النقل والمرور - الدرجة (100)", "تكنولوجيا الأعمال المدنية المتقدمة - الدرجة (150)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "أساليب التنفيذ ومعدات التشييد - الدرجة (100)", "التفتيش الفني وضبط الجودة أشغال - الدرجة (100)"],
    "2_2_تكنولوجيا عمارة": ["رسومات تنفيذية - الدرجة (150)", "إدارة المشروعات وتعاقدات - الدرجة (100)", "تجهيزات وتركيبات فنية - الدرجة (200)", "ظل وإظهار معماري - الدرجة (150)", "تاريخ عمارة وأسس تصميم - الدرجة (100)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "سلامة مهنية وبيئية - الدرجة (100)"],
    "2_2_جرافيك ووسائط متعددة": ["برمجة الإنترنت بدقة Asp Net - الدرجة (150)", "البرمجة بلغة الجافا - الدرجة (200)", "برنامج معالجة الصور (فوتوشوب) - الدرجة (150)", "برمجة تطبيقات الويب - الدرجة (100)", "برنامج فلاش Flash - الدرجة (100)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)"],
    "2_2_تشغيل معادن": ["ماكينات التشغيل الحديثة C.N.C - الدرجة (200)", "علاقات عمل ومهارات اتصال - الدرجة (50)", "صيانة ماكينات التشغيل - الدرجة (150)", "التشغيل الغير تقليدي - الدرجة (100)", "تنظيم صناعي - الدرجة (100)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)"],
    "2_2_تشكيل معادن": ["تصنيع اللدائن - الدرجة (150)", "علاقات عمل ومهارات اتصال - الدرجة (50)", "صيانة ماكينات التشكيل - الدرجة (150)", "تكنولوجيا أفران وماكينات اللحام - الدرجة (200)", "تنظيم صناعي - الدرجة (100)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)"],
    "2_2_تكنولوجيا البناء والتشييد": ["حساب كميات وتحليل أسعار تشييد - الدرجة (150)", "رسومات تشغيلية تشييد - الدرجة (150)", "تكنولوجيا الأعمال التكميلية - الدرجة (100)", "صيانة وإعادة تأهيل المنشآت - الدرجة (100)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "أساليب التنفيذ ومعدات التشييد - الدرجة (150)", "التفتيش الفني وضبط الجودة تشييد - الدرجة (100)"],
    "2_2_تبريد وتكييف": ["التحكم في معدات تكييف الهواء - الدرجة (150)", "تطبيقات تكييف الهواء - الدرجة (150)", "مقايسة صيانة وإصلاح معدات التكييف والتبريد - الدرجة (100)", "التحكم المنطقي المبرمج في منظومات التبريد وتكييف الهواء - الدرجة (200)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "تطبيقات تكنولوجيا التبريد - الدرجة (100)"],
    "2_2_شبكات قوى كهربية": ["محطات التوزيع الكهربي - الدرجة (150)", "وقاية شبكات قوى كهربية - الدرجة (150)", "صيانة شبكات قوى كهربية - الدرجة (100)", "المتحكمات المبرمجة PLC - الدرجة (200)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "برامج تطبيقية تخصصية (شبكات) - الدرجة (100)"],
    "2_2_حسابات وشبكات": ["الشبكات المتسعة WAN - الدرجة (150)", "تطبيقات مكتبية وإنترنت - الدرجة (100)", "معامل تطبيقية - الدرجة (200)", "نظم تشغيل الشبكات - الدرجة (150)", "قواعد البيانات المتقدمة - الدرجة (150)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)"],
    "2_2_أجهزة إلكترونية": ["دوائر إلكترونية متقدمة - الدرجة (200)", "معامل تطبيقية - الدرجة (150)", "صيانة وإصلاح الأجهزة الإلكترونية - الدرجة (150)", "المتحكمات المبرمجة PLC - الدرجة (100)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "أجهزة اتصالات إلكترونية - الدرجة (100)"],
    "2_2_الات كهربية": ["محطات توليد القوى الكهربية وأجهزة الوقاية - الدرجة (200)", "آلات الجر الكهربي - الدرجة (100)", "صيانة الآلات الكهربية - الدرجة (150)", "المتحكمات المبرمجة PLC - الدرجة (100)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "برامج تطبيقية تخصصية (آلات) - الدرجة (100)"],
    "2_2_الكترونيات سيارات": ["منظومات كهربية وإلكترونية وتحكم - الدرجة (200)", "علاقات عمل ومهارات اتصال - الدرجة (50)", "صيانة وتشخيص أعطال المركبات - الدرجة (150)", "تخطيط وإدارة مراكز الصيانة - الدرجة (100)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "النظم الإلكترونية المدمجة - الدرجة (150)"],
    "2_2_ميكانيكا سيارات": ["منظومات وقود الديزل - الدرجة (200)", "علاقات عمل ومهارات اتصال - الدرجة (50)", "صيانة وتشخيص أعطال المركبات - الدرجة (150)", "تخطيط وإدارة مراكز الصيانة - الدرجة (100)", "كتابة التقارير الفنية - الدرجة (50)", "مشروع وثقافة العمل الحر (كاب) - الدرجة (50)", "ناقل الحركة الأوتوماتيكي - الدرجة (150)"]
};


// قاعدة بيانات المعاهد المطورة (النص، الأيقونة، اللون الفريد، ورابط اللوجو الخاص بكل معهد)
const instituteData = {
    "المعهد الفني الصناعي بالمطرية": {
        text: "يعد صرحاً هندسياً رائداً مخصصاً لتخريج الكوادر التقنية في مجالات تشغيل المعادن، السيارات، الكهرباء، والإلكترونيات، حيث يركز على الدمج الكامل بين الدراسة الأكاديمية والتدريب العملي في الورش المجهزة بأحدث المعدات الفنية الهندسية.",
        icon: "fa-gear",
        background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        logo: "المعهد الفني الصناعي بالمطرية.jpg",
        stats: { total: 15420, boys: 9850, girls: 5570 }
    },
    "المعهد الفني التجاري بالمطرية": {
        text: "مؤسسة تعليمية متميزة تهدف إلى إعداد وتأهيل الكوادر البشرية في العلوم التجارية والمالية، بما يشمل تخصصات المحاسبة، إدارة الأعمال، السكرتارية التنفيذية، ونظم المعلومات الإدارية لتلبية متطلبات سوق المال والأعمال الرقمي الحديث.",
        icon: "fa-calculator",
        background: "linear-gradient(135deg, #ff9944 0%, #ffcc66 100%)",
        logo: "المعهد الفني التجاري بالمطرية.jpg",
        stats: { total: 12000, boys: 6000, girls: 6000 }
    },
    "المعهد الفني الصناعي بشبرا": {
        text: "يمتلك تاريخاً عريقاً في تقديم التعليم الفني الصناعي عالي الجودة بمحافظة القاهرة، متميزاً بشعبه الهندسية المتنوعة وشراكاته التدريبية الميدانية التي تضمن صقل مهارات الطلاب ومواكبتهم للثورة الصناعية والتطور التكنولوجي المتسارع.",
        icon: "fa-wrench",
        background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
        logo: "المعهد الفني الصناعي بشبرا.jpg",
        stats: { total: 14500, boys: 10000, girls: 4500 }
    },
    "المعهد الفني التجاري بشبرا": {
        text: "منارة تعليمية متخصصة في تأهيل الطلاب للقطاعات المصرفية والإدارية، حيث يقدم برامج تعليمية متطورة في المحاسبة الضريبية والمراجعة، ونظم التشغيل الإلكترونية والتطبيقات البرمجية الحديثة للمؤسسات والشركات التجارية.",
        icon: "fa-money-bill-wave",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        logo: "المعهد الفني التجاري بشبرا.jpg",
        stats: { total: 11200, boys: 5200, girls: 6000 }
    },
    "المعهد الفني للسياحة والفنادق بالمطرية": {
        text: "صرح تعليمي يهدف لتخريج محترفي قطاع الضيافة والسياحة، من خلال تقديم برامج تدريبية عالمية في إدارة الفنادق، فنون الطهي الاحترافي، خدمات الأغذية والمشروبات، والإرشاد السياحي لدعم سوق العمل السياحي الداخلي والخارجي.",
        icon: "fa-hotel",
        background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
        logo: "المعهد الفني للسياحة والفنادق.jpg",
        stats: { total: 8500, boys: 4000, girls: 4500 }
    },
    "المعهد الفني للرى والصرف والمساحة بالمطرية": {
        text: "معهد فريد ومتخصص يركز على إعداد الفنيين والخبراء في أعمال المساحة الخرائطية، شبكات الري والصرف الصحي، وإدارة الموارد المائية، مجهّز بأحدث الأجهزة المساحية الرقمية ومحطات الرصد الحديثة للمشاريع القومية.",
        icon: "fa-map-location-dot",
        // هنا تم تعديل اللون ليصبح تدرج لوني أحمر يطابق الزرار
        background: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
        logo: "المعهد الفني للري والصرف والمساحة بالمطرية.jpg",
        stats: { total: 9800, boys: 7800, girls: 2000 }
    }
};

function triggerInstitutePage(e) {
    
    e.preventDefault();
    // ================================================================
    // كود سحري جديد: إخفاء أي صفحة شغالة (مصاريف أو إثبات قيد) فوراً
    // ================================================================
    document.querySelectorAll('.special-page-container').forEach(function(page) {
        page.classList.remove('active-page');
        page.style.display = 'none';
    });
    // ================================================================
    // 1. جلب اسم المعهد ديناميكياً بناءً على الزرار المكبوس
    let instituteName = "المعهد الفني";
    if(this.querySelector('span') && this.querySelector('span').classList.contains('nav-label')) {
        instituteName = this.querySelector('.nav-label').innerText.replace(/\n/g, ' ');
    } else if (this.querySelector('span')) {
        instituteName = this.querySelector('span').innerText.replace(/\n/g, ' ');
    } else if (this.innerText) {
        instituteName = this.innerText;
    }

    // 2. تصفير وإخفاء الجداول والشعب القديمة لضبط طول الصفحة تلقائياً من البداية
    const termsSection = document.getElementById('termsSection');
    const deptsSection = document.getElementById('deptsSection');
    const subjectsSection = document.getElementById('subjectsSection');
    if(termsSection) termsSection.classList.remove('show-block');
    if(deptsSection) deptsSection.classList.remove('show-block');
    if(subjectsSection) subjectsSection.classList.remove('show-block');
    document.querySelectorAll('.water-btn').forEach(btn => btn.classList.remove('active-water'));
    document.querySelectorAll('.dept-btn').forEach(btn => btn.classList.remove('selected-dept'));
    selectedYear = null;
    selectedTerm = null;

    // 3. جلب بيانات المعهد الحالي من القاعدة
    const currentData = instituteData[instituteName] || { text: "مرحباً بك في المعهد.", icon: "fa-university", background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", logo: "images.jpg" };

    // 4. تطبيق اللون الخاص بالمعهد على الزرار الطائر (منعاً لتحوله بالكامل للون اللبني)
    if(movedButton) {
        movedButton.style.background = currentData.background;
    }
// 4.5 تطبيق نفس اللون الخاص بالمعهد على خلفية العدادات
    const miniCountersBoxes = document.querySelectorAll('.mini-counter');
    miniCountersBoxes.forEach(box => {
        box.style.background = currentData.background; // بياخد اللون المتدرج بتاع المعهد المختار
        box.style.borderColor = 'transparent'; // بنشيل الإطار علشان شكل اللون يكون أنضف
    });
    // 5. تحديث النص والأيقونة داخل الزرار الطائر
    const movedButtonSpan = movedButton.querySelector('span');
    const movedButtonIcon = movedButton.querySelector('i');
    if(movedButtonSpan) movedButtonSpan.innerHTML = instituteName;
    if(movedButtonIcon) movedButtonIcon.className = `fa-solid ${currentData.icon}`;

    // 6. تحديث نص النبذة الفريدة للمعهد المختار
    if(aboutText) aboutText.textContent = currentData.text;

    // 7. تحديث لوجو المعهد ديناميكياً (يبحث عن عنصر الصورة المخصص للوجو المعهد ويغير رابطها)
    // 7. تحديث خلفية المعهد ديناميكياً عن طريق المتغير السحري في الـ CSS
    if(specialPage) {
        specialPage.style.setProperty('--inst-bg-logo', `url('${currentData.logo}')`);
    }

    // 8. تشغيل أنيميشن الانتقال والصفحة الخاصة
    mainContent.classList.add('fade-out-main');
    
    const specialContentBox = document.getElementById('specialContent');
    if(specialContentBox) {
        specialContentBox.style.opacity = '0';
        specialContentBox.style.transition = 'opacity 0.5s ease'; 
    }
    
    specialPage.style.display = 'block'; 
    specialPage.classList.add('active-page');
    
    const instCounters = document.getElementById('instituteCounters');
    
    // سحب أرقام المعهد وإدخالها في العدادات
    if(currentData.stats) {
        document.getElementById('miniTotal').setAttribute('data-target', currentData.stats.total);
        document.getElementById('miniBoys').setAttribute('data-target', currentData.stats.boys);
        document.getElementById('miniGirls').setAttribute('data-target', currentData.stats.girls);
    }

    // طيران الزرار والعدادات بجواره
    setTimeout(() => { 
        if(movedButton) movedButton.classList.add('fly-top-right'); 
        if(instCounters) instCounters.classList.add('fly-top-right');
    }, 100);
    
    // إظهار المحتوى وتشغيل أنيميشن العدادات
    setTimeout(() => {
        if(specialContentBox) specialContentBox.style.opacity = '1'; 
        prepareTypingText(); 
        startMiniCounters(); // الكود الجديد لتشغيل الأرقام
    }, 800);
    
    setTimeout(() => {
        if(specialContentBox) specialContentBox.style.opacity = '1'; 
        prepareTypingText(); // حركة كتابة الحروف ببطء للنبذة
    }, 800); 

    // تحديث مسار التنقل الافتراضي (Breadcrumbs)
    currentPath = [
        { id: 'home', title: 'الصفحة الرئيسية' },
        { id: 'sections', title: 'الأقسام' },
        { id: 'institute', title: instituteName }
    ];
    renderBreadcrumbs();
}
const allMainInstBtns = document.querySelectorAll('.six-buttons-section .colorful-btn:not(.pay-inst-btn)');
allMainInstBtns.forEach(btn => {
    btn.addEventListener('click', triggerInstitutePage);
});

// 2. تفعيل الـ 6 أزرار الموجودين في القائمة الجانبية باستثناء قائمة (حول المعاهد)
const allSidebarInstBtns = document.querySelectorAll('.sidebar-nav .dropdown-menu .nav-link[data-i18n^="inst_"]');
allSidebarInstBtns.forEach(btn => {
    // نجلب الخانة الأب التي تحتوي على هذا الزر
    const parentDropdown = btn.closest('.dropdown-container');
    // نفحص هل هذه الخانة هي قسم "حول المعاهد" أم لا
    const isAboutSection = parentDropdown.querySelector('[data-i18n="about_institutes"]');
    
    if (!isAboutSection) {
        // لو مش في قسم "حول المعاهد"، شغل حركة المعهد عادي جداً
        btn.addEventListener('click', triggerInstitutePage);
    } else {
        // لو موجود في قسم "حول المعاهد"، امنع الحدث واجعله زرار ميت مؤقتاً
        btn.addEventListener('click', (e) => {
            e.preventDefault();
        });
    }
});

function prepareTypingText() {
    // 1. جلب النص وتنظيفه من المسافات المكررة
    const rawText = aboutText.textContent;
    const cleanText = rawText.replace(/\s+/g, ' ').trim(); 
    
    aboutText.innerHTML = '';
    const spans = [];
    
    // 2. التعديل الجوهري: قسمنا النص لـ (كلمات) بدل (حروف) لضمان اتصال الحروف
    const words = cleanText.split(' ');
    
    words.forEach((word, index) => {
        let span = document.createElement('span');
        // هنا نضع الكلمة ككتلة واحدة في الـ span لضمان اتصال الحروف
        span.textContent = word;
        
        // إضافة مسافة بعد كل كلمة إلا الكلمة الأخيرة
        if (index < words.length - 1) {
            span.textContent += ' '; 
        }

        aboutText.appendChild(span);
        spans.push(span);
    });

    setTimeout(() => {
        let currentIndex = 0;
        
        // 3. رجعنا السرعة لـ 150 ملي ثانية لتكون سرعة كلمة بكلمة طبيعية ومريحة للعين
        const typingInterval = setInterval(() => {
            if(currentIndex < spans.length) {
                spans[currentIndex].classList.add('revealed');
                currentIndex++;
            } else {
                clearInterval(typingInterval); // بيوقف لما يخلص كل الكلمات
            }
        }, 150); 
    }, 1000);
}

// التعديل 3: تم حذف كود (specialPage.addEventListener('scroll')) نهائياً
// لضمان عدم اختفاء وظهور النص مرة أخرى عند النزول والصعود بالبكرة.

// برمجة اختفاء السطور (سطر سطر) من فوق لتحت عند النزول بالبكرة


// 3. برمجة أزرار الفرقة والترم (تأثير الماس)
const subjectsSection = document.getElementById('subjectsSection'); // جلبنا الجدول

waterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const type = this.getAttribute('data-type');
        const val = this.getAttribute('data-val');

        const siblings = this.parentElement.querySelectorAll('.water-btn');
        siblings.forEach(sib => sib.classList.remove('active-water'));
        this.classList.add('active-water');

        if (type === 'year') {
            selectedYear = val;
            
            // -- كود المسار الجديد (إضافة الفرقة) --
            const instIndex = currentPath.findIndex(p => p.id === 'institute');
            if(instIndex !== -1) currentPath = currentPath.slice(0, instIndex + 1);
            currentPath.push({ id: 'year', title: this.innerText });
            renderBreadcrumbs();
            // ------------------------------------

            termsSection.classList.add('show-block');
            deptsSection.classList.remove('show-block');
            subjectsSection.classList.remove('show-block');
            document.querySelectorAll('[data-type="term"]').forEach(t => t.classList.remove('active-water'));
        } 
        else if (type === 'term') {
            selectedTerm = val;
            
            // -- كود المسار الجديد (إضافة الترم) --
            const yearIndex = currentPath.findIndex(p => p.id === 'year');
            if(yearIndex !== -1) currentPath = currentPath.slice(0, yearIndex + 1);
            currentPath.push({ id: 'term', title: this.innerText });
            renderBreadcrumbs();
            // ------------------------------------

            subjectsSection.classList.remove('show-block');
            deptsSection.classList.add('show-block');
            buildDepartments(selectedYear);
        }
    });
});

// 4. بناء أزرار الشعب وتأثير انتقال الأيقونة وبناء الجدول
function buildDepartments(year) {
    deptsGrid.innerHTML = ''; 
    let targetData = year === '1' ? departmentsData.year1 : departmentsData.year2;

    targetData.forEach((dept, index) => {
        const btn = document.createElement('button');
        btn.className = 'dept-btn';
        btn.style.animation = `fadeInNews 0.5s ease forwards ${index * 0.05}s`;
        btn.style.opacity = '0';
        
        btn.innerHTML = `
            <span>${dept.name}</span>
            <i class="fa-solid ${dept.icon}"></i>
        `;

        btn.addEventListener('click', function() {
            document.querySelectorAll('.dept-btn').forEach(b => {
                if(b !== this) b.classList.remove('selected-dept');
            });
            this.classList.toggle('selected-dept');

            if(this.classList.contains('selected-dept')) {
                // -- كود المسار الجديد (إضافة اسم الشعبة) --
                const termIndex = currentPath.findIndex(p => p.id === 'term');
                if(termIndex !== -1) currentPath = currentPath.slice(0, termIndex + 1);
                currentPath.push({ id: 'dept', title: dept.name });
                renderBreadcrumbs();
                // ------------------------------------------
                
                showSubjectsTable(selectedYear, selectedTerm, dept.name);
            } else {
                subjectsSection.classList.remove('show-block');
            }
        });

        deptsGrid.appendChild(btn);
    });
}

// 5. دالة سحرية لإنشاء جدول المواد بناءً على الفرقة والترم والشعبة
// 5. دالة سحرية لإنشاء جدول المواد بناءً على الفرقة والترم والشعبة (معدلة بـ 4 خانات)
function showSubjectsTable(year, term, deptName) {
    const subjectsTitle = document.getElementById('subjectsTitle');
    const subjectsTbody = document.getElementById('subjectsTbody');

    // 1. تغيير عنوان الزرار اللامع لاسم الشعبة
    subjectsTitle.innerHTML = `شعبة ${deptName}`;

    // 2. البحث عن المواد في قاعدة البيانات الخاصة بنا
    const dataKey = `${year}_${term}_${deptName}`;
    let subjectsList = allSubjectsData[dataKey];

    // تصفير الجدول
    subjectsTbody.innerHTML = '';

    if (!subjectsList || subjectsList.length === 0) {
        // لو مفيش مواد متسجلة للشعبة دي (دمجنا الـ 4 خانات)
        subjectsTbody.innerHTML = `<tr><td colspan="4"><div class="td-content" style="color:#e74c3c; font-weight:bold;">عفواً، لم يتم إدراج مواد لهذه الشعبة بعد.</div></td></tr>`;
    } else {
        // لو فيه مواد، هنرصها صف صف
        subjectsList.forEach(subjectString => {
            // كود سحري لفصل المادة عن الدرجة وحذف الكلمات الزيادة
            let parts = subjectString.split('-');
            let subjectName = parts[0] ? parts[0].trim() : subjectString;
            let gradeOnly = parts[1] ? parts[1].replace('الدرجة', '').replace('(', '').replace(')', '').trim() : 'غير محدد';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><div class="td-content">${subjectName}</div></td>
                <td><div class="td-content">${gradeOnly}</div></td>
                <td><div class="td-content">لم يتم التحديد</div></td>
                <td><div class="td-content">لم يتم تحديد CV <i class="fa-solid fa-file-pdf pdf-icon"></i></div></td>
            `;
            subjectsTbody.appendChild(tr);
        });
    }

    // 3. إظهار الجدول بحركة ناعمة
    subjectsSection.classList.add('show-block');
    
    // 4. النزول بالبكرة أوتوماتيك علشان الطالب يشوف الجدول
    setTimeout(() => {
        subjectsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 200);
}

// =========================================================================
// 5. نظام مسارات التنقل (Breadcrumbs) وزر الرجوع للرئيسية
// =========================================================================

const breadcrumbContainer = document.getElementById('breadcrumbContainer');

// المصفوفة التي تحفظ المكان الحالي
let currentPath = [
    { id: 'home', title: 'الصفحة الرئيسية' }
];

// دالة لرسم المسارات في الـ HTML
function renderBreadcrumbs() {
    breadcrumbContainer.innerHTML = ''; 
    
    currentPath.forEach((step, index) => {
        const item = document.createElement('div');
        item.className = 'breadcrumb-item';
        item.dataset.id = step.id;
        item.textContent = step.title;
        
        // لو ضغطنا على المسار
        item.addEventListener('click', () => handleBreadcrumbClick(step.id, index));
        breadcrumbContainer.appendChild(item);

        // إضافة علامة السهم (>) بين الخانات، ما عدا آخر خانة
        if (index < currentPath.length - 1) {
            const separator = document.createElement('span');
            separator.className = 'breadcrumb-separator';
            separator.textContent = '>'; // علامة السهم التي طلبتها
            breadcrumbContainer.appendChild(separator);
        }
    });
}

// إظهار المسار الأساسي "الصفحة الرئيسية" بعد انتهاء أنيميشن فتح الموقع (عند الثانية 2.5)
setTimeout(() => {
    breadcrumbContainer.classList.add('visible');
    renderBreadcrumbs();
}, 2500);

// ================= دالة الرجوع للصفحة الرئيسية بأنيميشن البلع =================
function returnToHome() {
    const mainContent = document.querySelector('.main-content');
    const movedBtn = document.getElementById('movedButton');
    const siteSearchInput = document.getElementById('siteSearchInput');

    // 1. إخفاء أي صفحة فرعية شغالة حالياً (مهما كانت هي إيه)
    document.querySelectorAll('.special-page-container').forEach(function(page) {
        page.classList.remove('active-page');
        page.style.display = 'none';
    });

    // 2. تصفير صفحة دفع المصاريف (لو كانت هي اللي مفتوحة)
    const paymentMainTitle = document.getElementById('paymentMainTitle');
    if (paymentMainTitle) {
        paymentMainTitle.style.display = 'block';
        paymentMainTitle.style.opacity = '1';
        document.querySelectorAll('.pay-inst-btn').forEach(btn => btn.classList.remove('hidden-inst', 'selected-pay-inst'));
        document.getElementById('paymentYearSection').classList.remove('show-block');
        document.getElementById('paymentFormSection').classList.remove('show-block');
        document.querySelectorAll('.pay-year-btn').forEach(b => b.classList.remove('active-water'));
        document.getElementById('fawryResultBox').style.display = 'none';
        const pForm = document.getElementById('paymentStudentForm');
        if(pForm) pForm.reset();
    }

    // 3. تصفير صفحة المعهد (لو كانت هي اللي مفتوحة)
    const termsSection = document.getElementById('termsSection');
    const deptsSection = document.getElementById('deptsSection');
    const subjectsSection = document.getElementById('subjectsSection');
    if(termsSection) termsSection.classList.remove('show-block');
    if(deptsSection) deptsSection.classList.remove('show-block');
    if(subjectsSection) subjectsSection.classList.remove('show-block');
    document.querySelectorAll('.water-btn').forEach(btn => btn.classList.remove('active-water'));
    document.querySelectorAll('.dept-btn').forEach(btn => btn.classList.remove('selected-dept'));
    selectedYear = null;
    selectedTerm = null;

    // 4. تصفير صفحة إثبات القيد (لو كانت هي اللي مفتوحة)
    const enrollmentCertForm = document.getElementById('enrollmentCertForm');
    if(enrollmentCertForm) {
        enrollmentCertForm.reset();
        const inputs = enrollmentCertForm.querySelectorAll('input, select');
        inputs.forEach(input => input.disabled = false);
        document.getElementById('saveCertBtn').style.display = 'flex';
        document.getElementById('certSuccessMessage').style.display = 'none';
        document.getElementById('printCertActionBtn').style.display = 'none';
    }

    // 5. إظهار المحتوى الرئيسي مجدداً
    if(mainContent) {
        mainContent.classList.remove('fade-out-main');
        mainContent.style.display = 'flex'; 
    }

    if(movedBtn) movedBtn.classList.remove('fly-top-right');
    const instCounters = document.getElementById('instituteCounters');
    if(instCounters) instCounters.classList.remove('fly-top-right');
    if(siteSearchInput) siteSearchInput.value = '';

    // 6. أنيميشن البلع لمسارات التنقل
    const items = document.getElementById('breadcrumbContainer').querySelectorAll('.breadcrumb-item, .breadcrumb-separator');
    items.forEach((el, index) => {
        if (index > 0) {
            el.classList.add('swallowed'); 
        }
    });

    setTimeout(() => {
        currentPath = [{ id: 'home', title: 'الصفحة الرئيسية' }];
        renderBreadcrumbs();
    }, 400);
}
// دالة التحكم عند الضغط على أي مسار من فوق
function handleBreadcrumbClick(id, index) {
    if (id === 'home') {
        returnToHome();
    } else {
        // لو ضغط على مسار في المنتصف، نقص المصفوفة لحد المسار ده
        const itemsToRemove = currentPath.length - 1 - index;
        if(itemsToRemove > 0) {
            currentPath = currentPath.slice(0, index + 1);
            renderBreadcrumbs();
            
            // نخفي الأقسام بناءً على رجوعنا لفين
            if (id === 'institute') {
                document.getElementById('termsSection').classList.remove('show-block');
                document.getElementById('deptsSection').classList.remove('show-block');
                document.getElementById('subjectsSection').classList.remove('show-block');
                document.querySelectorAll('.water-btn').forEach(btn => btn.classList.remove('active-water'));
            } else if (id === 'year') {
                 document.getElementById('deptsSection').classList.remove('show-block');
                 document.getElementById('subjectsSection').classList.remove('show-block');
                 // مسح تحديد الترم
                 document.querySelectorAll('[data-type="term"]').forEach(t => t.classList.remove('active-water'));
            } else if (id === 'term') {
                document.getElementById('subjectsSection').classList.remove('show-block');
                document.querySelectorAll('.dept-btn').forEach(btn => btn.classList.remove('selected-dept'));
            }
        }
    }
}

// 5. تفعيل زر القائمة الجانبية (الصفحة الرئيسية)
const sidebarHomeBtn = document.getElementById('sidebarHomeBtn');
if (sidebarHomeBtn) {
    sidebarHomeBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        returnToHome(); // نفس دالة الرجوع
        
        // إغلاق القائمة الجانبية في الموبايل لو كانت مفتوحة
        document.querySelector(".sidhedar").classList.add("sidebar-collapsed");
    });
}

// =========================================================================
// 6. تشغيل نظام البحث الذكي (باقتراحات فورية وتوجيه تلقائي)
// =========================================================================
const siteSearchInput = document.getElementById('siteSearchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const siteSearchBtn = document.getElementById('siteSearchBtn');

let smartSearchData = [];

// 1. إضافة جميع المعاهد للبحث
const instituteList = [
    "المعهد الفني الصناعي بالمطرية", 
    "المعهد الفني التجاري بالمطرية", 
    "المعهد الفني الصناعي بشبرا", 
    "المعهد الفني التجاري بشبرا", 
    "المعهد الفني للسياحة والفنادق بالمطرية", 
    "المعهد الفني للرى والصرف والمساحة بالمطرية"
];
instituteList.forEach(inst => smartSearchData.push({ text: inst, type: "معهد" }));

// 2. إضافة جميع خدمات القائمة الجانبية للبحث (جديد ومهم جداً)
const servicesList = [
    { text: "دفع مصاريف المعهد", id: "payFeesBtn" },
    { text: "استخراج الاستمارة", id: "openFormBtn" },
    { text: "إثبات قيد", id: "enrollmentCertBtn" },
    { text: "كارنيه المعهد", id: "instituteCardBtn" },
    { text: "اسطوانة المواد", id: "materialsCdSidebarBtn" },
    { text: "الأخبار والفعاليات", id: "sidebarNewsBtn" },
    { text: "الصفحة الرئيسية", id: "sidebarHomeBtn" }
];
servicesList.forEach(service => smartSearchData.push({ text: service.text, type: "خدمة", id: service.id }));

// 3. إضافة المواد الدراسية مع توليد (المسار الكامل) لكل مادة
Object.keys(allSubjectsData).forEach(key => {
    let parts = key.split('_');
    let yearName = parts[0] === '1' ? 'الفرقة الأولى' : 'الفرقة الثانية';
    let termName = parts[1] === '1' ? 'الترم الأول' : 'الترم الثاني';
    let deptName = parts[2];
    
    let subjectPath = `الصناعي بالمطرية > ${yearName} > ${termName} > شعبة ${deptName}`;

    allSubjectsData[key].forEach(subjectString => {
        let subjectName = subjectString.split('-')[0].trim();
        smartSearchData.push({ 
            text: subjectName, 
            type: "مادة", 
            path: subjectPath,
            searchString: (subjectName + " " + subjectPath).toLowerCase(),
            // --- الإضافة الجديدة: المسار البرمجي لفتح الأزرار تلقائياً ---
            routeDetails: {
                institute: "المعهد الفني الصناعي بالمطرية",
                year: yearName,
                term: termName,
                dept: deptName
            }
        });
    });
});

// 4. برمجة ظهور الاقتراحات والشكل الجديد (الرمادي للمسار)
if (siteSearchInput && searchSuggestions) {
    siteSearchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length < 2) {
            searchSuggestions.style.display = 'none';
            return;
        }

        // فلترة متقدمة للنتائج
        const matchedResults = smartSearchData.filter(item => {
            if (item.type === "مادة") {
                return item.searchString.includes(query); // بيبحث في الاسم والمسار
            } else {
                return item.text.toLowerCase().includes(query);
            }
        });

        searchSuggestions.innerHTML = '';

        if (matchedResults.length > 0) {
            matchedResults.forEach(result => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                
                // تصميم النتيجة بناءً على نوعها (لو مادة بيحط المسار رمادي تحتها)
                if (result.type === "مادة") {
                    div.innerHTML = `
                        <div style="display: flex; flex-direction: column; width: 100%;">
                            <div style="display: flex; align-items: center; gap: 15px;">
                                <span class="suggestion-badge" style="background: linear-gradient(135deg, #e74c3c, #c0392b);">${result.type}</span> 
                                <span style="font-size: 15px;">${result.text}</span>
                            </div>
                            <span style="font-size: 11px; color: #a0a0a0; margin-top: 5px; padding-right: 70px;">
                                <i class="fa-solid fa-code-branch" style="font-size: 10px; margin-left: 3px;"></i> ${result.path}
                            </span>
                        </div>
                    `;
                } else if (result.type === "خدمة") {
                    div.innerHTML = `<span class="suggestion-badge" style="background: linear-gradient(135deg, #f39c12, #d35400);">${result.type}</span> ${result.text}`;
                } else {
                    div.innerHTML = `<span class="suggestion-badge">${result.type}</span> ${result.text}`;
                }
                
                // عند الضغط على النتيجة
                div.addEventListener('click', () => {
                    siteSearchInput.value = result.text;
                    searchSuggestions.style.display = 'none';
                    executeSmartNavigation(result); // تشغيل دالة التوجيه المباشر
                });

                searchSuggestions.appendChild(div);
            });
            searchSuggestions.style.display = 'block';
        } else {
            searchSuggestions.innerHTML = `<div class="suggestion-item" style="color: #e74c3c; justify-content:center;">لا توجد نتائج مطابقة</div>`;
            searchSuggestions.style.display = 'block';
        }
    });

    // إخفاء القائمة عند الضغط خارجها
    document.addEventListener('click', function(e) {
        if (e.target !== siteSearchInput && e.target !== searchSuggestions) {
            searchSuggestions.style.display = 'none';
        }
    });
}

// 5. الدالة السحرية الجديدة (التي تفتح الصفحات فوراً بدون رسايل Alert)
function executeSmartNavigation(result) {
    if (result.type === "معهد") {
        // حيلة برمجية لفتح المعهد: نصنع زر وهمي ونضغط عليه برمجياً ليعمل نفس أنيميشن المعهد بالضبط
        let fakeBtn = document.createElement('button');
        fakeBtn.innerHTML = `<span>${result.text}</span>`;
        triggerInstitutePage.call(fakeBtn, new Event('click'));
        
        // تفريغ مربع البحث بعد نصف ثانية ليكون نظيفاً للبحث القادم
        setTimeout(() => { siteSearchInput.value = ''; }, 500);

    } 
    else if (result.type === "خدمة") {
        // لو الخدمة من القائمة الجانبية، بنجيب الزرار بتاعها بالـ ID وندوس عليه برمجياً كأن المستخدم داس عليه
        const targetBtn = document.getElementById(result.id);
        if (targetBtn) {
            targetBtn.click();
        }
        setTimeout(() => { siteSearchInput.value = ''; }, 500);
    } 
    else if (result.type === "مادة") {
        // 1. فتح المعهد (كأن الطالب ضغط على زر المعهد)
        let fakeInstBtn = document.createElement('button');
        fakeInstBtn.innerHTML = `<span>${result.routeDetails.institute}</span>`;
        if (typeof triggerInstitutePage === "function") {
            triggerInstitutePage.call(fakeInstBtn, new Event('click'));
        }

        // ننتظر 800 جزء من الثانية حتى ينتهي أنيميشن فتح المعهد
        setTimeout(() => {
            // 2. البحث عن زرار الفرقة (الأولى أو الثانية) الظاهر على الشاشة والضغط عليه
            let yearBtns = Array.from(document.querySelectorAll('button'));
            let targetYearBtn = yearBtns.find(btn => btn.innerText.trim() === result.routeDetails.year && btn.offsetParent !== null);
            if (targetYearBtn) targetYearBtn.click();

            // ننتظر 400 جزء من الثانية لظهور زراير الترم
            setTimeout(() => {
                // 3. البحث عن زرار الترم الظاهر والضغط عليه
                let termBtns = Array.from(document.querySelectorAll('button'));
                let targetTermBtn = termBtns.find(btn => btn.innerText.trim() === result.routeDetails.term && btn.offsetParent !== null);
                if (targetTermBtn) targetTermBtn.click();

                // ننتظر 400 جزء من الثانية لظهور زراير الشعب
                setTimeout(() => {
                    // 4. البحث عن زرار الشعبة الظاهر والضغط عليه
                    let deptBtns = Array.from(document.querySelectorAll('.dept-btn, button'));
                    let targetDeptBtn = deptBtns.find(btn => btn.innerText.includes(result.routeDetails.dept) && btn.offsetParent !== null);
                    if (targetDeptBtn) targetDeptBtn.click();

                    // 5. ننتظر 600 جزء من الثانية لظهور جدول المواد عشان نظلل المادة المختارة
                    setTimeout(() => {
                        const tableRows = document.querySelectorAll('.subjects-table tbody tr');
                        tableRows.forEach(row => {
                            // لو اسم المادة موجود في الصف ده
                            if (row.innerText.toLowerCase().includes(result.text.toLowerCase())) {
                                // تظليل باللون الأصفر للفت الانتباه
                                row.style.background = "rgba(241, 196, 15, 0.5)";
                                // تمرير الشاشة للجدول بلطف ليكون في المنتصف
                                row.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                
                                // إزالة التظليل بعد 4 ثواني عشان يرجع الجدول لشكله الطبيعي
                                setTimeout(() => { row.style.background = ""; }, 4000);
                            }
                        });
                    }, 600); // وقت انتظار رسم الجدول
                }, 400); // وقت انتظار ظهور الشعب
            }, 400); // وقت انتظار ظهور الترم
        }, 800); // وقت انتظار فتح المعهد

        // تفريغ مربع البحث في النهاية عشان يكون جاهز لبحث جديد
        setTimeout(() => { siteSearchInput.value = ''; }, 500);
    }
}



const scrollToTopBtn = document.getElementById('scrollToTopBtn');

if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =========================================================================
// 7. برمجة شاشة الاستمارة الشاملة (مايكروسوفت + حفظ + طباعة 3 ورقات)
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const openFormBtn = document.getElementById('openFormBtn');
    const registrationFormPage = document.getElementById('registrationFormPage');
    
    const microsoftLoginStep = document.getElementById('microsoftLoginStep');
    const msLoginBtn = document.getElementById('msLoginBtn');
    
    const actualFormStep = document.getElementById('actualFormStep');
    const studentRegistrationForm = document.getElementById('studentRegistrationForm');
    const saveDataBtn = document.getElementById('saveDataBtn');
    const printFormBtn = document.getElementById('printFormBtn');
    const successMessage = document.getElementById('successMessage');
    
 // فتح شاشة الاستمارة الإلكترونية المستقلة كصفحة جديدة تابعة للوزارة
if(openFormBtn) {
    openFormBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        // التحويل المباشر لملف الاستمارة المستقل
        window.location.href = 'register.html';
    });
}
    // 2. محاكاة تسجيل الدخول بمايكروسوفت
    if(msLoginBtn) {
        msLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const originalText = msLoginBtn.innerHTML;
            msLoginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التحقق من Office 365...';
            
            // محاكاة تحميل لمدة ثانيتين (هنا مستقبلاً هيتحط كود الفايربيز الفعلي)
            setTimeout(() => {
                microsoftLoginStep.style.display = 'none';
                actualFormStep.style.display = 'block';
                msLoginBtn.innerHTML = originalText; // نرجع الزرار لأصله
            }, 2000);
        });
    }

    // 3. الضغط على حفظ (توزيع البيانات على 3 ورقات)
    if(studentRegistrationForm) {
        studentRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            // تجميع البيانات
            const name = document.getElementById('stuName').value;
            const code = document.getElementById('stuCode').value;
            const nationalId = document.getElementById('stuNationalId').value;
            const address = document.getElementById('stuAddress').value;
            const phone = document.getElementById('stuPhone').value;
            const dept = document.getElementById('stuDept').value;
            
            // --- توزيع البيانات على الورقة الأولى ---
            document.getElementById('p1-name').innerText = name;
            document.getElementById('p1-code').innerText = code;
            document.getElementById('p1-nationalId').innerText = nationalId;
            document.getElementById('p1-address').innerText = address;
            document.getElementById('p1-phone').innerText = phone;
            document.getElementById('p1-dept').innerText = dept;

            // --- توزيع البيانات على الورقة الثانية ---
            document.getElementById('p2-name').innerText = name;
            document.getElementById('p2-nationalId').innerText = nationalId;
            document.getElementById('p2-dept').innerText = dept;

            // --- توزيع البيانات على الورقة الثالثة ---
            document.getElementById('p3-name').innerText = name;

            // --- هنا كود الفايربيز لرفع البيانات (جاهز للتشغيل لاحقاً) ---
           
            firebase.database().ref('Student_Forms/' + nationalId).set({
                Name: name, Code: code, NationalID: nationalId, Address: address, 
                Phone: phone, Dept: dept, Timestamp: new Date().toLocaleString('ar-EG')
            });
            

            // تغيير الواجهة (إظهار النجاح وزرار الطباعة)
            saveDataBtn.style.display = 'none';
            successMessage.classList.add('show-block');
            printFormBtn.style.display = 'flex';
            
            // تمرير الشاشة للأسفل علشان الطالب يشوف زرار الطباعة
            printFormBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        // 4. الضغط على زرار الطباعة
        if(printFormBtn) {
            printFormBtn.addEventListener('click', function() {
                window.print();
            });
        }
    }
});

// =========================================================================
// 8. برمجة شاشة دفع المصاريف (حركات الأزرار، الفورم، وكود فوري الوهمي)
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const payFeesBtn = document.getElementById('payFeesBtn');
    const paymentSpecialPage = document.getElementById('paymentSpecialPage');
    const paymentMainTitle = document.getElementById('paymentMainTitle');
    const payInstBtns = document.querySelectorAll('.pay-inst-btn');
    const paymentYearSection = document.getElementById('paymentYearSection');
    const payYearBtns = document.querySelectorAll('.pay-year-btn');
    const paymentFormSection = document.getElementById('paymentFormSection');
    const paymentStudentForm = document.getElementById('paymentStudentForm');
    const fawryResultBox = document.getElementById('fawryResultBox');

    // 1. فتح شاشة الدفع من القائمة الجانبية
    if(payFeesBtn) {
    payFeesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation(); // <--- هذا هو السطر السحري الذي يمنع القائمة من إعادة فتح نفسها

        // إخفاء الصفحة الرئيسية
        const mainContent = document.querySelector('.main-content');
            if(mainContent) mainContent.classList.add('fade-out-main');
            
            // إغلاق كل الصفحات الخاصة الأخرى
            document.querySelectorAll('.special-page-container').forEach(p => p.classList.remove('active-page'));
            
            // ======== أضف هذا السطر هنا لحل مشكلة الشاشة البيضاء ========
            paymentSpecialPage.style.display = 'block';
            // =======================================================
            
            // إظهار صفحة الدفع
            paymentSpecialPage.classList.add('active-page');
            
            // ضبط المسار (Breadcrumbs)
            currentPath = [
                { id: 'home', title: 'الصفحة الرئيسية' },
                { id: 'pay_fees', title: 'دفع مصاريف المعهد' }
            ];
            renderBreadcrumbs();
            
           // قفل القوائم وإلغاء التعليقة
closeAllDropdowns();
document.querySelectorAll('.nav-item.touch-hover').forEach(i => i.classList.remove('touch-hover'));

document.querySelector(".sidhedar").classList.add("sidebar-collapsed");
window.scrollTo({ top: 0, behavior: 'auto' }); // غيرنا smooth لـ auto لقتل اللاج
        });
    }

   // 2. الضغط على زرار المعهد (إلغاء الاختفاء وتفعيل التبديل والنزول لليمين)
payInstBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        
        // إخفاء العنوان الرئيسي بنعومة
        paymentMainTitle.style.opacity = '0';
        setTimeout(() => paymentMainTitle.style.display = 'none', 300);

        // ========================================================
        // التعديلات الجديدة: تصفير الفورم وإخفاؤه عند تغيير المعهد
        // ========================================================
        // 1. إخفاء الفورم بتاع الرقم القومي والاسم
        paymentFormSection.classList.remove('show-block');
        // 2. إخفاء كود فوري لو كان ظاهر
        fawryResultBox.style.display = 'none';
        // 3. مسح البيانات القديمة المكتوبة في الفورم
        if (paymentStudentForm) paymentStudentForm.reset();
        // 4. إزالة التحديد (اللون) من زراير الفرقة علشان يختار من جديد
        payYearBtns.forEach(b => b.classList.remove('active-water'));
        // ========================================================

        // -- التعديل القديم الخاص بك كما هو --
        // أولاً: نقوم بإزالة فئة التحديد من جميع المعاهد لضمان التبديل السليم
        payInstBtns.forEach(otherBtn => {
            otherBtn.classList.remove('selected-pay-inst');
        });
        
        // ثانياً: نضيف فئة التحديد للمعهد الذي تم الضغط عليه فقط
        this.classList.add('selected-pay-inst');
        
        // تحديث مسار التنقل من فوق (Breadcrumbs)
        const instName = this.getAttribute('data-name');
        const payIndex = currentPath.findIndex(p => p.id === 'pay_fees');
        if(payIndex !== -1) currentPath = currentPath.slice(0, payIndex + 1);
        currentPath.push({ id: 'pay_inst', title: instName });
        renderBreadcrumbs();

        // إظهار زراير الفرقة بعد نصف ثانية (ليتناسب مع حركة الزر)
        setTimeout(() => {
            paymentYearSection.classList.add('show-block');
        }, 500);
    });
});
    // 3. الضغط على الفرقة الأولى أو الثانية
    payYearBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const yearName = this.innerText;
            
            // تظليل الزرار المختار
            payYearBtns.forEach(sib => sib.classList.remove('active-water'));
            this.classList.add('active-water');
            
            // تحديث مسار التنقل
            const instIndex = currentPath.findIndex(p => p.id === 'pay_inst');
            if(instIndex !== -1) currentPath = currentPath.slice(0, instIndex + 1);
            currentPath.push({ id: 'pay_year', title: yearName });
            renderBreadcrumbs();

            // إظهار الفورم أسفل الزراير
            paymentFormSection.classList.add('show-block');
            setTimeout(() => {
                paymentFormSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        });
    });

    // 4. الضغط على التحقق لاستخراج كود فوري
    if(paymentStudentForm) {
        paymentStudentForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع تحديث الصفحة
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalHtml = submitBtn.innerHTML;
            
            // حركة التحميل
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التحقق من السيستم واستخراج الكود...';
            
            // بعد ثانية ونص، إظهار نتيجة الكود الوهمي
            setTimeout(() => {
                submitBtn.innerHTML = originalHtml; // إرجاع شكل الزرار
                fawryResultBox.style.display = 'block'; // إظهار كود فوري
                
                // النزول بالشاشة لرؤية الكود براحة
                fawryResultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1500);
        });
    }
});



  // =========================================================================
// 9. برمجة صفحة إثبات القيد (تحديث وتصحيح الكود بالكامل)
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const enrollmentCertBtn = document.getElementById('enrollmentCertBtn');
    const enrollmentCertSection = document.getElementById('enrollmentCertSection');
    const enrollmentCertForm = document.getElementById('enrollmentCertForm');
    const printCertActionBtn = document.getElementById('printCertActionBtn');
    const certSuccessMessage = document.getElementById('certSuccessMessage');
    
    const certInputInst = document.getElementById('certInputInst');
    const certInputYear = document.getElementById('certInputYear');
    const certInputDept = document.getElementById('certInputDept');

    // قاعدة بيانات الشعب لكل معهد لتغذية القوائم ديناميكياً
    const certInstitutesData = {
        "المعهد الفنى الصناعى بالمطريه": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["تشغيل وتشكيل المعادن", "سيارات", "شبكات وآلات كهربية", "تكنولوجيا معلومات", "عمارة", "مدني", "تبريد وتكييف", "أجهزة إلكترونية"]
        },
        "المعهد الفنى التجارى بالمطريه": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["شعبة عامة", "شعبة تسويق وسوق مال", "شعبة نظم معلومات", "شعبة محاسبة ومراجعة"]
        },
        "المعهد الفنى الصناعى بشبرا": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["تشغيل معادن", "تشكيل معادن", "شبكات قوى كهربية", "الات كهربية", "الكترونيات سيارات", "ميكانيكا سيارات"]
        },
        "المعهد الفنى التجارى بشبرا": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["شعبة عامة", "شعبة ضرائب", "شعبة سكرتارية تنفيذية", "شعبة إدارة مكاتب"]
        },
        "المعهد الفنى للسياحه والفنادق بالمطريه": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["شعبة فنادق", "شعبة سياحة", "شعبة مطاعم", "إرشاد سياحي"]
        },
        "المعهد الفنى للرى والصرف والمساحه بالمطريه": {
            years: ["الفرقة الأولى", "الفرقة الثانية"],
            depts: ["شعبة ري وصرف", "شعبة مساحة عامة"]
        }
    };

    // 1. عند الضغط على خانة إثبات القيد من القائمة الجانبية
    if (enrollmentCertBtn) {
        enrollmentCertBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); 
            
            // إغلاق القائمة الجانبية بالكامل وحل مشكلة التعليق
            const sidebar = document.querySelector('.sidhedar');
            if (sidebar) {
                sidebar.classList.add('sidebar-collapsed', 'disable-hover');
                setTimeout(() => sidebar.classList.remove('disable-hover'), 1000);
            }
            
            // إغلاق أي قوائم منسدلة داخلية مفتوحة
            document.querySelectorAll('.dropdown-container.open').forEach(d => {
                d.classList.remove('open');
                const menu = d.querySelector(".dropdown-menu");
                if (menu) menu.style.height = "0px";
            });
            
            // إلغاء تأثير اللمس أو الماوس المعلق
            document.querySelectorAll('.nav-item.touch-hover').forEach(i => i.classList.remove('touch-hover'));
            
            // إخفاء باقي صفحات الموقع وإظهار صفحة إثبات القيد
            const mainContent = document.querySelector('.main-content');
            if (mainContent) mainContent.classList.add('fade-out-main');
            
            document.querySelectorAll('.special-page-container').forEach(page => {
                page.classList.remove('active-page');
                page.style.display = 'none';
            });
            
            if (enrollmentCertSection) {
                enrollmentCertSection.style.display = 'block';
                setTimeout(() => {
                    enrollmentCertSection.classList.add('active-page');
                    enrollmentCertSection.style.opacity = '1';
                }, 50);
            }
            
            // تحديث مسار التنقل (Breadcrumbs)
            if (typeof currentPath !== 'undefined') {
                currentPath = [
                    { id: 'home', title: 'الصفحة الرئيسية' },
                    { id: 'enrollment_cert', title: 'إثبات قيد' }
                ];
                renderBreadcrumbs();
            }
        });
    }

    // 2. تفعيل اختيار المعهد والديناميكية لفك قفل الفرقة والشعبة
    if (certInputInst) {
        certInputInst.addEventListener('change', function() {
            const selectedInst = this.value;
            const data = certInstitutesData[selectedInst];

            if (data) {
                // تفعيل القوائم وإزالة القفل (disabled) عنها
                certInputYear.disabled = false;
                certInputYear.style.cursor = "default";
                certInputDept.disabled = false;
                certInputDept.style.cursor = "default";

                // تغذية قائمة الفرق الدراسية
                certInputYear.innerHTML = '<option value="" disabled selected>2. اختر الفرقة...</option>';
                data.years.forEach(year => {
                    certInputYear.innerHTML += `<option value="${year}">${year}</option>`;
                });

                // تغذية قائمة الشعب والتخصصات
                certInputDept.innerHTML = '<option value="" disabled selected>3. اختر الشعبة...</option>';
                data.depts.forEach(dept => {
                    certInputDept.innerHTML += `<option value="${dept}">${dept}</option>`;
                });
            }
        });
    }

    // 3. كود السsubmit للفورم (نقل البيانات من المدخلات إلى ورقة الطباعة)
    if (enrollmentCertForm) {
        enrollmentCertForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع الفورم من تحديث الصفحة وضياع البيانات

            // جلب القيم المكتوبة داخل الفورم
            const nameValue = document.getElementById('certInputName').value;
            const nidValue = document.getElementById('certInputNID').value;
            const codeValue = document.getElementById('certInputCode').value;
            const instValue = document.getElementById('certInputInst').value;
            const yearValue = document.getElementById('certInputYear').value;
            const deptValue = document.getElementById('certInputDept').value;
            const statusValue = document.getElementById('certInputStatus').value;
            const academicYearValue = document.getElementById('certInputAcademicYear').value;

            // ضخ وترحيل البيانات داخل عناصر ورقة الطباعة الفاضية المجهزة
            document.getElementById('printHeaderInstName').innerText = instValue;
            document.getElementById('printHeaderInstNameEng').innerText = instValue; // علشان الإنجليزي يتغير مؤقتاً
            document.getElementById('printBodyStuName').innerText = nameValue;
            document.getElementById('printBodyInstName').innerText = instValue;
            document.getElementById('printBodyYear').innerText = yearValue;
            document.getElementById('printBodyDept').innerText = deptValue;
            document.getElementById('printBodyStatus').innerText = statusValue;

            // تحديث كلاس السنة الدراسية لأنها مكررة
            document.querySelectorAll('.cert-academic-year').forEach(el => {
                el.innerText = academicYearValue;
            });

            // ===============================================================
            // الكود الخاص بك: توليد التاريخ والـ QR Code والباركود لحظة التسجيل
            // ===============================================================
            const now = new Date();
            const dateString = now.toLocaleDateString('ar-EG'); 
            const timeString = now.toLocaleTimeString('ar-EG');
            const fullDateTime = dateString + ' - ' + timeString;

            // كتابة التاريخ في خانة تحرير الوثيقة
            if(document.getElementById('printDocDate')) {
                document.getElementById('printDocDate').textContent = dateString;
            }

            // توليد QR Code يحتوي على اسم الطالب ووقت التسجيل الفعلي
            const qrContainer = document.getElementById('certQrContainer');
            if(qrContainer) {
                const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent("إثبات قيد - " + nameValue + " - " + fullDateTime)}`;
                qrContainer.innerHTML = `<img src="${qrDataUrl}" alt="QR" style="width:100%; height:100%;">`;
            }

            // توليد الباركود الطولي برقم 124112168 باستخدام مكتبة مجانية مباشرة
            const certBarcode = document.getElementById('certBarcodeImg');
            if (certBarcode) {
                certBarcode.src = `https://bwipjs-api.metafloor.com/?bcid=code128&text=124112168&scale=2&includetext`;
            }
            // ===============================================================

            // إخفاء زرار الحفظ وإظهار رسالة النجاح وزرار الطباعة الأزرق
            document.getElementById('saveCertBtn').style.display = 'none';
            if (certSuccessMessage) certSuccessMessage.style.display = 'block';
            if (printCertActionBtn) {
                printCertActionBtn.style.display = 'flex';
                // سكرول تلقائي لأسفل ليرى الطالب زر الطباعة
                printCertActionBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
    // 4. كود زرار الطباعة الفوري عند الضغط عليه
   // 4. كود زرار الطباعة الفوري عند الضغط عليه
    if (printCertActionBtn) {
        printCertActionBtn.addEventListener('click', function() {
            // بنضيف كلاس للـ body علشان الـ CSS يعرف إننا بنطبع الإثبات بس
            document.body.classList.add('mode-print-cert');
            
            // ننتظر 100 مللي ثانية بس علشان ندي فرصة للمتصفح يرسم الورقة
            setTimeout(() => {
                window.print();
            }, 100);
        });
    }

    // إزالة الكلاس بأمان تام بعد إغلاق نافذة الطباعة
    window.addEventListener('afterprint', function() {
        document.body.classList.remove('mode-print-cert');
    });
    });

    // ================= كود استخراج إثبات القيد وتوليد الباركود =================

// 1. قاموس لترجمة أسماء المعاهد للإنجليزي عشان اللوجو اللي على الشمال
// ================= كود استخراج إثبات القيد وتوليد الباركود المطور (بدون تكرار) =================

const englishInstitutesList = {
    "المعهد الفنى الصناعى بالمطريه": "Industrial Technical Institute",
    "المعهد الفنى التجارى بالمطريه": "Commercial Technical Institute",
    "المعهد الفنى الصناعى بشبرا": "Shubra Industrial Technical Institute",
    "المعهد الفنى التجارى بشبرا": "Shubra Commercial Technical Institute",
    "المعهد الفنى للسياحه والفنادق بالمطريه": "Tourism & Hotels Technical Institute",
    "المعهد الفنى للرى والصرف والمساحه بالمطريه": "Irrigation & Surveying Technical Institute"
};

const enrollmentFormElement = document.getElementById('enrollmentCertForm');
if(enrollmentFormElement) {
    // إزالة أي مستمع أحداث قديم لضمان عدم التداخل
    enrollmentFormElement.onsubmit = function(e) {
        e.preventDefault();

        // سحب البيانات المسجلة من الخانات
        const studentNameVal = document.getElementById('certInputName').value;
        const instituteSelect = document.getElementById('certInputInst');
        const instituteArName = instituteSelect.options[instituteSelect.selectedIndex].text;
        const instituteKey = instituteSelect.value;
        const instituteEnName = englishInstitutesList[instituteKey] || "Technical Institute";
        
        const yearSelectElement = document.getElementById('certInputYear');
        const studentYearName = yearSelectElement.options[yearSelectElement.selectedIndex]?.text || "";
        
        const deptSelectElement = document.getElementById('certInputDept');
        const studentDeptName = deptSelectElement.options[deptSelectElement.selectedIndex]?.text || "";
        
        const studentStatusVal = document.getElementById('certInputStatus').value;
        const currentAcademicYear = document.getElementById('certInputAcademicYear').value;

        // توليد وقت وتاريخ التسجيل الفعلي بدقة
        const currentTimestamp = new Date();
        const dateFormatted = currentTimestamp.toLocaleDateString('ar-EG');
        const timeFormatted = currentTimestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        const finalRegistrationDateTime = `${dateFormatted} (الساعة ${timeFormatted})`;

        // زراعة البيانات ديناميكياً داخل البلوك الخاص بالطباعة
        document.getElementById('printHeaderInstName').textContent = instituteArName;
        document.getElementById('printHeaderInstNameEng').textContent = instituteEnName;
        
        document.getElementById('printBodyStuName').textContent = studentNameVal;
        document.getElementById('printBodyInstName').textContent = instituteArName;
        document.getElementById('printBodyYear').textContent = studentYearName;
        document.getElementById('printBodyDept').textContent = studentDeptName;
        document.getElementById('printBodyStatus').textContent = studentStatusVal;
        
        document.querySelectorAll('.cert-academic-year').forEach(element => {
            element.textContent = currentAcademicYear;
        });

        // حقن تاريخ تحرير الوثيقة في مكانه المحدد
        document.getElementById('printDocDate').textContent = finalRegistrationDateTime;

        // توليد باركود الـ QR المربع (يحتوي على البيانات والوقت لحمايتها من التزوير)
        const qrContentEncoded = encodeURIComponent(`الطالب: ${studentNameVal}\nالمعهد: ${instituteArName}\nالتاريخ: ${finalRegistrationDateTime}`);
        document.getElementById('certBarcodeImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${qrContentEncoded}`;

        // إخفاء زر الحفظ وإظهار رسالة النجاح وزر الطباعة
        document.getElementById('saveCertBtn').style.display = 'none';
        const successMsg = document.getElementById('certSuccessMessage');
        if(successMsg) successMsg.style.display = 'block';
        
        const actionPrintBtn = document.getElementById('printCertActionBtn');
        if(actionPrintBtn) {
            actionPrintBtn.style.display = 'flex';
            actionPrintBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };
}

// تشغيل أمر الطباعة النظيف لمرة واحدة فقط دون تكرار الباغ
const finalPrintActionBtn = document.getElementById('printCertActionBtn');
if(finalPrintActionBtn) {
    finalPrintActionBtn.onclick = function() {
        // إضافة كلاس وضع الطباعة على جسم الصفحة لتهيئة الـ CSS
        document.body.classList.add('mode-print-cert');
        
        // مهلة زمنية قصيرة جداً لضمان استقرار العناصر والباركود في الصفحة قبل فتح النافذة
        setTimeout(() => {
            window.print();
            // إزالة الكلاس فوراً بعد إغلاق نافذة الطباعة أو إلغائها ليعود الموقع لشغله الطبيعي
            document.body.classList.remove('mode-print-cert');
        }, 250);
    };
}
// ================= كود تشغيل إثبات القيد الفورية =================
document.addEventListener('DOMContentLoaded', function() {
    const enrollmentCertForm = document.getElementById('enrollmentCertForm');
    const certSuccessMessage = document.getElementById('certSuccessMessage');
    const printCertActionBtn = document.getElementById('printCertActionBtn');

    // 1. عند الضغط على حفظ واعتماد البيانات
    if(enrollmentCertForm) {
        enrollmentCertForm.addEventListener('submit', function(e) {
            e.preventDefault(); // نمنع الصفحة تعمل ريفريش

            // هنا بناخد البيانات اللي الطالب كتبها ونحطها في ورقة الطباعة
            document.getElementById('printBodyStuName').textContent = document.getElementById('certInputName').value;
            
            const instSelect = document.getElementById('certInputInst');
            document.getElementById('printBodyInstName').textContent = instSelect.options[instSelect.selectedIndex].text;
            
            const statusSelect = document.getElementById('certInputStatus');
            document.getElementById('printBodyStatus').textContent = statusSelect.options[statusSelect.selectedIndex].text;

            // إظهار رسالة النجاح التحذيرية وزر الطباعة الجديد
            certSuccessMessage.classList.remove('hidden-block');
            certSuccessMessage.style.display = 'block';
            printCertActionBtn.style.display = 'flex';
        });
    }

    // 2. عند الضغط على زر طباعة إثبات القيد الفورية
    if(printCertActionBtn) {
        printCertActionBtn.addEventListener('click', function() {
            // إخفاء الاستمارة القديمة (الـ 3 ورقات) برمجياً عشان متظهرش
            const oldPrintArea = document.getElementById('printArea');
            if(oldPrintArea) oldPrintArea.style.display = 'none';

            // التأكد من إظهار إثبات القيد
            const certPrintArea = document.getElementById('printCertArea');
            if(certPrintArea) certPrintArea.style.display = 'block';

            // تنفيذ أمر الطباعة المباشر
            window.print();

            // إرجاع الاستمارة القديمة لوضعها المخفي الطبيعي بعد الطباعة
            if(oldPrintArea) oldPrintArea.style.display = '';
        });
    }
});

// =========================================================================
// نظام إثبات القيد (نقل البيانات وحل مشكلة الطباعة المتكررة)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
    const enrollmentCertForm = document.getElementById('enrollmentCertForm');
    const saveCertBtn = document.getElementById('saveCertBtn');
    const printCertActionBtn = document.getElementById('printCertActionBtn');
    const certSuccessMessage = document.getElementById('certSuccessMessage');

    // 1. أمر الطباعة: معزول تماماً ومستقل ليعمل مرة واحدة فقط عند الضغط
    if (printCertActionBtn) {
        // إزالة أي تكرار سابق للزر كإجراء احترازي
        const newPrintBtn = printCertActionBtn.cloneNode(true);
        printCertActionBtn.parentNode.replaceChild(newPrintBtn, printCertActionBtn);
        
        newPrintBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // 2. أمر الحفظ ونقل البيانات من الخانات إلى ورقة الطباعة
    if (enrollmentCertForm) {
        enrollmentCertForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع إعادة تحميل الصفحة

            // جلب القيم التي أدخلها الطالب
            const nameVal = document.getElementById('certInputName').value;
            const instVal = document.getElementById('certInputInst').value;
            const yearVal = document.getElementById('certInputYear').value;
            const deptVal = document.getElementById('certInputDept').value;
            const statusVal = document.getElementById('certInputStatus').value;

            // زرع القيم في الورقة المخفية المخصصة للطباعة
            if(document.getElementById('printBodyStuName')) document.getElementById('printBodyStuName').textContent = nameVal;
            if(document.getElementById('printBodyInstName')) document.getElementById('printBodyInstName').textContent = instVal;
            if(document.getElementById('printHeaderInstName')) document.getElementById('printHeaderInstName').textContent = instVal;
            if(document.getElementById('printBodyYear')) document.getElementById('printBodyYear').textContent = yearVal;
            if(document.getElementById('printBodyDept')) document.getElementById('printBodyDept').textContent = deptVal;
            if(document.getElementById('printBodyStatus')) document.getElementById('printBodyStatus').textContent = statusVal;

            // طباعة تاريخ اليوم تلقائياً
            const today = new Date();
            if(document.getElementById('printDocDate')) {
                document.getElementById('printDocDate').textContent = today.toLocaleDateString('ar-EG');
            }

            // إخفاء زر الحفظ وإظهار زر الطباعة ورسالة النجاح
            if(saveCertBtn) saveCertBtn.style.display = 'none';
            if(certSuccessMessage) {
                certSuccessMessage.classList.remove('hidden-block');
                certSuccessMessage.style.display = 'block';
            }
            
            // إظهار زر الطباعة المستقل الذي برمجناه في الخطوة الأولى
            const finalPrintBtn = document.getElementById('printCertActionBtn');
            if(finalPrintBtn) finalPrintBtn.style.display = 'flex';
        });
    }
});

// =========================================================================
// التعديلات الجديدة: تثبيت التاريخ وتوليد QR Code حقيقي
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. كود وضع تاريخ اليوم تلقائياً في خانة "العام الدراسي" المغلقة
    const dateInput = document.getElementById('certInputAcademicYear');
    if (dateInput) {
        const today = new Date();
        // تنسيق التاريخ ليظهر بالشكل (يوم/شهر/سنة)
        const dateString = today.toLocaleDateString('en-GB'); 
        dateInput.value = dateString; // وضع التاريخ في الخانة
    }

    // 2. كود توليد الـ QR Code عند الضغط على زر "حفظ واعتماد البيانات"
    const enrollForm = document.getElementById('enrollmentCertForm');
    
    if (enrollForm) {
        enrollForm.addEventListener('submit', function(e) {
            e.preventDefault(); // إيقاف إعادة تحميل الصفحة الافتراضي

            // سحب البيانات اللي الطالب كتبها عشان نحطها جوه الـ QR Code
            const studentCode = document.getElementById('certInputCode').value; // كود الطالب
            const studentNID = document.getElementById('certInputNID').value;   // الرقم القومي
            
            // سحب تاريخ اليوم والوقت الحالي لحظة ضغط الزر
            const now = new Date();
            const printDate = now.toLocaleDateString('ar-EG'); // التاريخ
            const printTime = now.toLocaleTimeString('ar-EG'); // الوقت
            const fullDateTime = `${printDate} - ${printTime}`;

           // =====================================================
            // 1. توليد الـ QR Code الأوسط الكبير (يحتوي على البيانات بالعربي)
            // =====================================================
            const qrContent = `رقم الطالب: ${studentCode} \nتاريخ التسجيل والطباعة: ${fullDateTime}`;
            const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=5&data=${encodeURIComponent(qrContent)}`;

            const certBarcodeImg = document.getElementById('certBarcodeImg');
            if (certBarcodeImg) {
                certBarcodeImg.src = qrApiUrl;
            }

           // =====================================================
            // 2. توليد الباركود الطولي على اليسار (مربوط برقم الطالب نفسه)
            // =====================================================
            const linearBarcodeImg = document.querySelector('.cert-linear-barcode-container img');
            if (linearBarcodeImg) {
                // التعديل هنا: خلينا includetext=false عشان نشيل الرقم القديم من جوه الصورة
                linearBarcodeImg.src = `https://bwipjs-api.metafloor.com/?bcid=code128&text=${studentCode}&scaleX=2&scaleY=1.2&includetext=false`;
            }

            // السطر السحري الجديد: ربط الرقم اللي الطالب بيكتبه بالـ Span الجديد اللي أنت عملته في الـ HTML
            const printedCodeSpan = document.getElementById('certPrintedStudentCode');
            if (printedCodeSpan) {
                printedCodeSpan.innerText = studentCode; // هنا بيحدث الرقم فوراً
            }
            // =====================================================
            // باقي خطوات إظهار رسالة النجاح وزر الطباعة
            // =====================================================
            document.getElementById('certSuccessMessage').classList.remove('hidden-block');
            document.getElementById('saveCertBtn').style.display = 'none'; // إخفاء زر الحفظ
            document.getElementById('printCertActionBtn').style.display = 'flex'; // إظهار زر الطباعة

            // تعبئة بعض البيانات في ورقة الطباعة كإجراء إضافي للتأكيد
            const docDateElement = document.getElementById('printDocDate');
            if(docDateElement) {
                docDateElement.innerText = fullDateTime; // وضع وقت الطباعة في الورقة المطبوعة أسفل
            }
        });
    }
});

// =========================================================================
// كود إغلاق القائمة الجانبية أوتوماتيكياً عند الضغط على أي خدمة مثل دفع المصاريف
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // نجيب زرار دفع المصاريف عن طريق الـ ID بتاعه
    const payFeesBtn = document.getElementById('payFeesBtn');
    
    if (payFeesBtn) {
        payFeesBtn.addEventListener('click', function(e) {
            
            this.blur(); // <--- هذا هو السطر السحري الذي يزيل التحديد عن الخانة

            // 1. نجيب القائمة الجانبية
            const sidebar = document.querySelector('.sidhedar');
            
            // 2. لو القائمة الجانبية مفتوحة، نقفلها
            if (sidebar && !sidebar.classList.contains('sidebar-collapsed')) {
                sidebar.classList.add('sidebar-collapsed');
            }
// ... وباقي الكود كما هو

            // 3. نقفل أي قوائم منسدلة (Dropdowns) كانت مفتوحة جوه القائمة
            document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
                openDropdown.classList.remove("open");
                const menu = openDropdown.querySelector(":scope > .dropdown-menu");
                if (menu) menu.style.height = "0px";
            });

            // 4. لو في شادو (تظليل) أسود ورا القائمة على الموبايل، نشيله
            const sidebarOverlay = document.getElementById('sidebarOverlay');
            if (sidebarOverlay) {
                sidebarOverlay.classList.remove('active');
                sidebarOverlay.style.display = 'none'; // للتأكيد
            }
        });
    }

    // ملاحظة: يمكنك تكرار هذا الكود لزر "إثبات القيد" واستخراج الاستمارة
    // بوضع الـ ID الخاص بهم بدلاً من payFeesBtn 
    const openFormBtn = document.getElementById('openFormBtn');
    const enrollmentCertBtn = document.getElementById('enrollmentCertBtn');

    [openFormBtn, enrollmentCertBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function() {
                const sidebar = document.querySelector('.sidhedar');
                if (sidebar) sidebar.classList.add('sidebar-collapsed');
                
                document.querySelectorAll(".dropdown-container.open").forEach(openDropdown => {
                    openDropdown.classList.remove("open");
                    const menu = openDropdown.querySelector(":scope > .dropdown-menu");
                    if (menu) menu.style.height = "0px";
                });
            });
        }
    });
});

// =====================================================================
// كود تشغيل وتأمين نظام المساعد الذكي المخصص للكلية (Gemini AI API)
// =====================================================================

// تنبيه هام: ضع المفتاح الصحيح الذي يبدأ بـ AIzaSy هنا لكي يعمل الاتصال بنجاح
const GEMINI_API_KEY = "AQ.Ab8RN6KF6CY90cDhaVfyyaQvfWBI_SQ6h9TYdidh362Dx-NIzQ"; 

let aiChatHistory = []; // مصفوفة للاحتفاظ بذاكرة المحادثة الحالية

// التعليمات السيادية الصارمة لتوجيه وحماية الـ AI من كشف الأكواد أو تخطي الحدود
const SYSTEM_INSTRUCTION = `
أنت الآن "المساعد الذكي الرسمي للكلية التكنولوجية بالمطرية" ومهمتك الأساسية والوحيدة هي إرشاد ومساعدة الطلاب والمستخدمين في التعرف على خدمات الموقع وكيفية استخدامها بالتفصيل.

إليك القواعد الأمنية والتنظيمية الصارمة التي لا يمكنك مخالفتها تحت أي ظرف:
1. النطاق الحصري: أجب فقط وحصرياً على الأسئلة المتعلقة بالكلية التكنولوجية بالمطرية، ومعاهدها (مثل المعهد الفني الصناعي، المعهد التجاري، معهد السياحة والفنادق، معهد الري والصرف والمساحة).
2. حظر الأسئلة العامة: إذا سألك المستخدم أي سؤال خارج نطاق الكلية أو الموقع، يجب أن تعتذر منه بلباقة تامة وتقول له: "عذراً يا فندم، أنا مبرمج للإجابة على استفسارات موقع الكلية التكنولوجية بالمطرية والخدمات الطلابية فقط المتاحة هنا."
3. حظر كشف الكود والملفات: يمنع منعاً باتاً كشف أي تفاصيل برمجية حول كيفية بناء هذا الموقع أو قواعد البيانات المرتبطة به.
4. حظر البيانات الشخصية والسرية: يمنع تماماً كشف أو تداول بيانات الطلاب أو درجاتهم.
5. أسلوب الرد التفصيلي: تحدث دائماً باللغة العربية، بأسلوب محترم، ودود، واضح، ومفصل جداً جداً (بالتفصيل الممل). اشرح الخطوات بوضوح شديد لتسهيل الأمر على أي طالب يواجه صعوبة في استخدام الموقع. استخدم التعداد النقطي لتوضيح الخطوات.

معلومات الخدمات المتوفرة في الموقع لمساعدتك في الشرح:
- دفع مصاريف المعهد: يتم من خلال الضغط على زر "دفع مصاريف المعهد" في القائمة الجانبية للخدمات الإلكترونية، ثم اختيار المعهد، ثم الفرقة، ثم إدخال الرقم القومي والاسم لاستخراج كود فوري (FawryPay) والدفع خلال 48 ساعة.
- استخراج الاستمارة: يتم عبر تعبئة الاستمارة الإلكترونية الرسمية لرفعها وحفظها في قاعدة البيانات وطباعتها على 3 ورقات A4.
- إثبات قيد: خدمة إلكترونية لاستخراج وثيقة إثبات القيد الرسمية للطلاب ومختومة وعليها باركود (QR Code) ومجهزة للطباعة المباشرة لتسليمها لشئون الطلاب.
`;

// تفعيل زر الإرسال عند الضغط عليه
document.getElementById('aiSendBtn').addEventListener('click', processUserAiMessage);

// تفعيل الإرسال عند الضغط على Enter داخل حقل النص
function handleAiKeyPress(event) {
    if (event.key === 'Enter') {
        processUserAiMessage();
    }
}

// دالة إرسال الأسئلة الجاهزة (المقترحة)
function sendQuickQuestion(questionText) {
    document.getElementById('aiUserInput').value = questionText;
    processUserAiMessage();
}

// الدالة الأساسية لمعالجة وإرسال الرسالة
async function processUserAiMessage() {
    const inputField = document.getElementById('aiUserInput');
    const userMessage = inputField.value.trim();
    
    if (!userMessage) return; // منع الإرسال الفارغ

    // 1. عرض رسالة المستخدم في واجهة الشات
    appendAiMessage(userMessage, 'user-message');
    inputField.value = ''; // تنظيف حقل الإدخال

    // 2. إظهار تأثير "جاري التفكير..." 
    const messagesContainer = document.getElementById('aiChatMessages');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message-bubble bot-message id-loading';
    loadingDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // 3. تجهيز بيانات المحادثة
    aiChatHistory.push({
        role: "user",
        parts: [{ text: userMessage }]
    });

    try {
        // التعديل الجوهري هنا: إزالة المفتاح من الرابط ووضعه في الـ Headers ليتوافق مع مفاتيح AQ.
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': GEMINI_API_KEY // <-- السطر السحري الجديد
            },
            body: JSON.stringify({
                contents: aiChatHistory,
                systemInstruction: {
                    parts: [{ text: SYSTEM_INSTRUCTION }]
                },
                generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: 2500 
                }
            })
        });

        const data = await response.json();
        
        const loadingElement = document.querySelector('.id-loading');
        if (loadingElement) loadingElement.remove();

        if (!response.ok) {
            console.error("تفاصيل الخطأ من السيرفر:", data);
            appendAiMessage("عذراً، يوجد مشكلة في الاتصال أو في مفتاح الـ API. يرجى التأكد من تفعيل المفتاح بشكل صحيح.", 'bot-message');
            return;
        }

        if (data.candidates && data.candidates[0].content.parts[0].text) {
            let botReply = data.candidates[0].content.parts[0].text;
            
            // تنظيف الإجابة من علامات الماركداون الكثيفة
            botReply = botReply.replace(/\*\*(.*?)\*\*/g, "$1"); 

            appendAiMessage(botReply, 'bot-message');
            
            aiChatHistory.push({
                role: "model",
                parts: [{ text: botReply }]
            });
        }

    } catch (error) {
        const loadingElement = document.querySelector('.id-loading');
        if (loadingElement) loadingElement.remove();
        appendAiMessage("عفواً، حدث خطأ في الاتصال. تأكد من جودة الإنترنت.", 'bot-message');
        console.error("Gemini API Error:", error);
    }
}
// دالة إضافة الفقاعات داخل صندوق المحادثة بشكل تلقائي مريح
function appendAiMessage(text, className) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageBubble = document.createElement('div');
    messageBubble.className = `message-bubble ${className}`;
    
    // دعم تقسيم الأسطر لكي تظهر التفاصيل المملة بشكل مقروء وغير متداخل
    messageBubble.innerHTML = text.replace(/\n/g, '<br>');
    
    messagesContainer.appendChild(messageBubble);
    
    // عمل سكرول ناعم لأسفل المحادثة مع كل رسالة جديدة
    messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: 'smooth'
    });
}

// ================== تشغيل العدادات الديناميكية ==================
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter-number');
    let hasCounted = false;

    const startCounting = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // وقت العداد (ثانيتين)
            const increment = target / (duration / 16); 
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = formatK(Math.ceil(current)); // إضافة الـ K هنا
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = formatK(target); // وإضافة الـ K للرقم النهائي هنا
                }
            };
            updateCounter();
        });
    };

    // تشغيل العداد لما المستخدم ينزل بالشاشة ويوصل للقسم
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            startCounting();
            hasCounted = true; // عشان يعد مرة واحدة بس
        }
    }, { threshold: 0.5 });

    const countersSection = document.getElementById('countersSection');
    if (countersSection) {
        observer.observe(countersSection);
    }
});

// دالة تحويل الأرقام لصيغة K (مثال: 1500 تبقى 1.5K)
function formatK(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num;
}

// دالة تشغيل عدادات المعهد الداخلية
function startMiniCounters() {
    const miniCounters = document.querySelectorAll('.counter-number-mini');
    miniCounters.forEach(counter => {
        counter.innerText = '0';
        const target = +counter.getAttribute('data-target');
        if(target === 0) return;
        const duration = 1500; 
        const increment = target / (duration / 16); 
        let current = 0;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = formatK(Math.ceil(current));
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = formatK(target);
            }
        };
        updateCounter();
    });
}

// إعدادات الـ API (هتحتاج تحط المفتاح بتاعك هنا)
const AI_API_KEY = "YOUR_API_KEY_HERE"; 
const AI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

// جلب العناصر من الـ HTML
const aiUserInput = document.getElementById('aiUserInput');
const aiSendBtn = document.getElementById('aiSendBtn');
const aiChatMessages = document.getElementById('aiChatMessages');

// دالة لإضافة الرسائل في الشات
function addMessageToChat(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message-bubble');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    aiChatMessages.appendChild(messageDiv);
    // عمل سكرول لتحت تلقائياً
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

// الدالة الأساسية للتواصل مع الذكاء الاصطناعي
async function fetchAIResponse(userMessage) {
    addMessageToChat(userMessage, 'user');
    aiUserInput.value = ''; // تفريغ الخانة
    
    // إضافة رسالة "جاري الرد..."
    const loadingId = 'loading-' + Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.classList.add('message-bubble', 'bot-message');
    loadingDiv.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التفكير...';
    aiChatMessages.appendChild(loadingDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

    try {
        const response = await fetch(`${AI_API_URL}?key=${AI_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: `أنت مساعد ذكي لطلاب الكلية التكنولوجية بالمطرية. أجب باختصار ومساعدة: ${userMessage}` }] }]
            })
        });

        const data = await response.json();
        document.getElementById(loadingId).remove(); // إزالة رسالة التحميل

        if (data.candidates && data.candidates.length > 0) {
            const aiText = data.candidates[0].content.parts[0].text;
            addMessageToChat(aiText, 'bot');
        } else {
            addMessageToChat("عذراً، حدث خطأ في معالجة طلبك.", 'bot');
        }
    } catch (error) {
        document.getElementById(loadingId).remove();
        addMessageToChat("عذراً، لا يوجد اتصال بالإنترنت أو الخادم لا يستجيب.", 'bot');
    }
}

// تفعيل زر الإرسال
if(aiSendBtn) {
    aiSendBtn.addEventListener('click', () => {
        const text = aiUserInput.value.trim();
        if(text) fetchAIResponse(text);
    });
}

// تفعيل زر الـ Enter (اللي كانت ناقصة عندك)
function handleAiKeyPress(event) {
    if (event.key === 'Enter') {
        const text = aiUserInput.value.trim();
        if(text) fetchAIResponse(text);
    }
}

// تفعيل الأزرار السريعة
function sendQuickQuestion(question) {
    fetchAIResponse(question);
}

// =========================================================================
// نظام كارنيه المعهد (إظهار الصفحة، توليد الـ QR بالبيانات، والطباعة مرة واحدة)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
    const instituteCardBtn = document.getElementById('instituteCardBtn');
    const instituteCardSection = document.getElementById('instituteCardSection');
    const instituteCardForm = document.getElementById('instituteCardForm');
    
    const cardInputInst = document.getElementById('cardInputInst');
    const cardInputYear = document.getElementById('cardInputYear');
    const cardInputDept = document.getElementById('cardInputDept');
    
    const saveCardBtn = document.getElementById('saveCardBtn');
    const printCardContainer = document.getElementById('printCardContainer');
    const printCardActionBtn = document.getElementById('printCardActionBtn');

    // الداتا الخاصة بالشعب لتشغيل القوائم المنسدلة
    const cardInstitutesData = {
        "المعهد الفنى الصناعى بالمطريه": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["تشغيل وتشكيل المعادن", "سيارات", "شبكات وآلات كهربية", "تكنولوجيا معلومات", "عمارة", "مدني", "تبريد وتكييف", "أجهزة إلكترونية"] },
        "المعهد الفنى التجارى بالمطريه": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["شعبة عامة", "شعبة تسويق وسوق مال", "شعبة نظم معلومات", "شعبة محاسبة ومراجعة"] },
        "المعهد الفنى الصناعى بشبرا": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["تشغيل معادن", "تشكيل معادن", "شبكات قوى كهربية", "الات كهربية", "الكترونيات سيارات", "ميكانيكا سيارات"] },
        "المعهد الفنى التجارى بشبرا": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["شعبة عامة", "شعبة ضرائب", "شعبة سكرتارية تنفيذية", "شعبة إدارة مكاتب"] },
        "المعهد الفنى للسياحه والفنادق بالمطريه": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["شعبة فنادق", "شعبة سياحة", "شعبة مطاعم", "إرشاد سياحي"] },
        "المعهد الفنى للرى والصرف والمساحه بالمطريه": { years: ["الفرقة الأولى", "الفرقة الثانية"], depts: ["شعبة ري وصرف", "شعبة مساحة عامة"] }
    };

    // 1. إظهار صفحة الكارنيه عند الضغط على الزرار من القائمة الجانبية
    if (instituteCardBtn) {
        instituteCardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); 
            
            // قفل القائمة الجانبية
            const sidebar = document.querySelector('.sidhedar');
            if (sidebar) sidebar.classList.add('sidebar-collapsed');
            document.querySelectorAll('.dropdown-container.open').forEach(d => {
                d.classList.remove('open');
                const menu = d.querySelector(".dropdown-menu");
                if (menu) menu.style.height = "0px";
            });
            
            // إخفاء كل حاجة وإظهار صفحة الكارنيه
            const mainContent = document.querySelector('.main-content');
            if (mainContent) mainContent.classList.add('fade-out-main');
            
            document.querySelectorAll('.special-page-container').forEach(page => {
                page.classList.remove('active-page');
                page.style.display = 'none';
            });
            
            if (instituteCardSection) {
                instituteCardSection.style.display = 'block';
                setTimeout(() => {
                    instituteCardSection.classList.add('active-page');
                    instituteCardSection.style.opacity = '1';
                }, 50);
            }
            
            // تحديث مسار التنقل من فوق
            if (typeof currentPath !== 'undefined') {
                currentPath = [
                    { id: 'home', title: 'الصفحة الرئيسية' },
                    { id: 'institute_card', title: 'كارنيه المعهد' }
                ];
                if(typeof renderBreadcrumbs === 'function') renderBreadcrumbs();
            }
        });
    }

    // 2. تشغيل القوائم المنسدلة (المعهد -> الفرقة -> الشعبة)
    if (cardInputInst) {
        cardInputInst.addEventListener('change', function() {
            const data = cardInstitutesData[this.value];
            if (data) {
                cardInputYear.disabled = false; cardInputYear.style.cursor = "default";
                cardInputDept.disabled = false; cardInputDept.style.cursor = "default";
                
                cardInputYear.innerHTML = '<option value="" disabled selected>2. اختر الفرقة...</option>';
                data.years.forEach(year => cardInputYear.innerHTML += `<option value="${year}">${year}</option>`);
                
                cardInputDept.innerHTML = '<option value="" disabled selected>3. اختر الشعبة...</option>';
                data.depts.forEach(dept => cardInputDept.innerHTML += `<option value="${dept}">${dept}</option>`);
            }
        });
    }

    // 3. عند الضغط على "حفظ واعتماد البيانات"
    if (instituteCardForm) {
        instituteCardForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع تحديث الصفحة

           // تأكيد إن الرقم القومي 14 رقم بالظبط
            const nid = document.getElementById('cardInputNID').value;
            if(nid.length !== 14) {
                alert("الرقم القومي يجب أن يكون 14 رقم بالضبط!");
                return;
            }

            // جمع البيانات
            const name = document.getElementById('cardInputName').value;
            const inst = cardInputInst.options[cardInputInst.selectedIndex].text;
            const year = cardInputYear.options[cardInputYear.selectedIndex].text;
            const dept = cardInputDept.options[cardInputDept.selectedIndex].text;
            
            const statusSelect = document.getElementById('cardInputStatus');
            const status = statusSelect.options[statusSelect.selectedIndex].text;
            const academicYear = document.getElementById('cardInputAcademicYear').value;
            
            // توليد رقم عشوائي من 8 أرقام
            const randomNumber = Math.floor(10000000 + Math.random() * 90000000);
            document.getElementById('cardRandomNumberTxt').innerText = randomNumber;

            // تجهيز البيانات اللي هتظهر لما حد يعمل اسكان للـ QR (بالتفصيل الممل)
            const qrData = `بيانات كارنيه المعهد\n-------------------\nالاسم: ${name}\nالرقم القومي: ${nid}\nالمعهد: ${inst}\nالفرقة: ${year}\nالشعبة: ${dept}\nالحالة: ${status}\nالعام الدراسي: ${academicYear}\nرقم الكود: ${randomNumber}`;
            // وضع البيانات داخل صورة الـ QR
            const qrImg = document.getElementById('cardGeneratedQrImg');
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;

            // إخفاء زر الحفظ وإظهار زر الطباعة والتحذير
            saveCardBtn.style.display = 'none';
            printCardContainer.style.display = 'block';
            printCardContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    // 4. عند الضغط على زر "طباعة الـ QR Code"
    if (printCardActionBtn) {
        printCardActionBtn.addEventListener('click', function() {
            // إضافة كلاس الطباعة لإخفاء الموقع وإظهار الـ QR في المنتصف
            document.body.classList.add('mode-print-card');
            
            setTimeout(() => {
                window.print();
                
                // بعد الطباعة: نلغي كلاس الطباعة فقط ليرجع للموقع بشكل طبيعي (يقدر يطبع تاني)
                document.body.classList.remove('mode-print-card');
            }, 200);
        });
    }
});

// =========================================================================
// نظام اسطوانة المواد (إظهار الصفحة، التحقق الوهمي، وعرض الـ 3 أعمدة)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
    const materialsCdSidebarBtn = document.getElementById('materialsCdSidebarBtn');
    const materialsCdSection = document.getElementById('materialsCdSection');
    const materialsCdForm = document.getElementById('materialsCdForm');
    const cdResultSection = document.getElementById('cdResultSection');
    const verifyBtnText = document.getElementById('verifyBtnText');
    const downloadCdBtn = document.getElementById('downloadCdBtn');

    // 1. فتح صفحة اسطوانة المواد عند الضغط على الزر في القائمة الجانبية
    if (materialsCdSidebarBtn) {
        materialsCdSidebarBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // قفل القائمة الجانبية (نفس الأسلوب الآمن الخاص بك)
            const sidebar = document.querySelector('.sidhedar');
            if (sidebar) sidebar.classList.add('sidebar-collapsed');
            
            // إغلاق أي قوائم منسدلة داخلية
            document.querySelectorAll('.dropdown-container.open').forEach(d => {
                d.classList.remove('open');
                const menu = d.querySelector(".dropdown-menu");
                if (menu) menu.style.height = "0px";
            });
            
            // إخفاء المحتوى الرئيسي وباقي الصفحات
            const mainContent = document.querySelector('.main-content');
            if (mainContent) mainContent.classList.add('fade-out-main');
            
            document.querySelectorAll('.special-page-container').forEach(page => {
                page.classList.remove('active-page');
                page.style.display = 'none';
            });
            
            // إظهار صفحة اسطوانة المواد بنعومة
            if (materialsCdSection) {
                materialsCdSection.style.display = 'block';
                // إعادة ضبط الصفحة لو كانت مفتوحة قبل كدا
                materialsCdForm.style.display = 'block';
                cdResultSection.style.display = 'none';
                materialsCdForm.reset(); 

                setTimeout(() => {
                    materialsCdSection.classList.add('active-page');
                    materialsCdSection.style.opacity = '1';
                }, 50);
            }
            
            // تحديث مسار التنقل (Breadcrumbs)
            if (typeof currentPath !== 'undefined') {
                currentPath = [
                    { id: 'home', title: 'الصفحة الرئيسية' },
                    { id: 'materials_cd', title: 'اسطوانة المواد' }
                ];
                if(typeof renderBreadcrumbs === 'function') renderBreadcrumbs();
            }
        });
    }

    // 2. هندسة زر التحقق من البيانات (محاكاة الاتصال بقاعدة البيانات)
    if (materialsCdForm) {
        materialsCdForm.addEventListener('submit', function(e) {
            e.preventDefault(); // منع الصفحة من عمل ريفرش

            // أخذ البيانات المكتوبة لتمريرها للنتيجة
            const studentNID = document.getElementById('cdInputNID').value;
            const studentName = document.getElementById('cdInputName').value;
            const studentCode = document.getElementById('cdInputStuCode').value;

            // تغيير شكل الزرار لعلامة التحميل (أنيميشن ذكي)
            const originalIcon = verifyBtnText.previousElementSibling.className;
            verifyBtnText.previousElementSibling.className = 'fa-solid fa-spinner fa-spin';
            verifyBtnText.innerText = 'جاري مطابقة كود المواد...';
            materialsCdForm.querySelector('button[type="submit"]').style.opacity = '0.8';
            materialsCdForm.querySelector('button[type="submit"]').style.pointerEvents = 'none';

            // محاكاة التحميل لمدة ثانية ونصف
            setTimeout(() => {
                // إخفاء نموذج الإدخال بالكامل
                materialsCdForm.style.display = 'none';
                
                // زرع البيانات التي كتبها الطالب في شبكة النتائج
                document.getElementById('resCdName').innerText = studentName;
                document.getElementById('resCdNID').innerText = studentNID;
                document.getElementById('resCdStuCode').innerText = studentCode;

                // إظهار شبكة البيانات الـ 3 أعمدة
                cdResultSection.classList.remove('hidden-block');
                cdResultSection.style.display = 'block';

                // سكرول ناعم ليشوف النتيجة
                cdResultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // إرجاع الزر لحالته الأصلية عشان لو الطالب عمل ريفريش
                verifyBtnText.previousElementSibling.className = originalIcon;
                verifyBtnText.innerText = 'التحقق من البيانات';
                materialsCdForm.querySelector('button[type="submit"]').style.opacity = '1';
                materialsCdForm.querySelector('button[type="submit"]').style.pointerEvents = 'auto';

            }, 1500); // 1.5 ثانية للتحميل
        });
    }

    // 3. برمجة زر تحميل الاسطوانة (مؤقتاً يطلع رسالة حتى يتم ربط الملفات)
    if (downloadCdBtn) {
        downloadCdBtn.addEventListener('click', function() {
            // حركة جمالية على الزر عند الضغط
            const btnIcon = this.querySelector('i');
            btnIcon.className = 'fa-solid fa-spinner fa-spin';
            
            setTimeout(() => {
                btnIcon.className = 'fa-solid fa-cloud-arrow-down';
                alert('جاري تجهيز سيرفر التحميل... سيتم بدء تنزيل الاسطوانة بصيغة ZIP (حجم الملف: 450MB).');
            }, 1000);
        });
    }
});

// =========================================================================
// نظام الأخبار والفعاليات الشامل (سريع جداً + توليد 50 خبر + شريط متصل)
// =========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const sidebarNewsBtn = document.getElementById('sidebarNewsBtn');
    const newsMainPage = document.getElementById('newsMainPage');
    const newsDetailsPage = document.getElementById('newsDetailsPage');
    const newsTickersContainer = document.getElementById('newsTickersContainer');
    const newsDetailsGrid = document.getElementById('newsDetailsGrid');
    const detailsInstituteTitle = document.getElementById('detailsInstituteTitle');
    const backToMainNewsBtn = document.getElementById('backToMainNewsBtn');
    const newsSpecificSearch = document.getElementById('newsSpecificSearch');
    const noNewsFoundMsg = document.getElementById('noNewsFoundMsg');

    // 1. دالة سحرية لتوليد 50 خبر أوتوماتيك لكل معهد (عشان منكتبش كود طويل)
    function generateDummyNews(instName) {
        let newsList = [];
        const sampleImages = [
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
            "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122",
            "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad",
            "https://images.unsplash.com/photo-1552664730-d307ca884978"
        ];
        
        for (let i = 1; i <= 50; i++) {
            newsList.push({
                img: sampleImages[i % 4], // بيبدل بين الـ 4 صور الوهمية
                title: `خبر هام رقم (${i}): إعلان جديد يخص شئون طلاب ${instName} أو فعاليات متقدمة.`,
                date: `${i} أكتوبر 2026`
            });
        }
        return newsList;
    }

    // 2. إنشاء قاعدة البيانات باستخدام الدالة المبرمجة
    const allInstitutesNews = {
        "المعهد الفني الصناعي بالمطرية": generateDummyNews("المعهد الفني الصناعي بالمطرية"),
        "المعهد الفني التجاري بالمطرية": generateDummyNews("المعهد الفني التجاري بالمطرية"),
        "المعهد الفني الصناعي بشبرا": generateDummyNews("المعهد الفني الصناعي بشبرا"),
        "المعهد الفني التجاري بشبرا": generateDummyNews("المعهد الفني التجاري بشبرا"),
        "المعهد الفني للسياحة والفنادق بالمطرية": generateDummyNews("المعهد الفني للسياحة والفنادق بالمطرية"),
        "المعهد الفني للرى والصرف والمساحة بالمطرية": generateDummyNews("المعهد الفني للرى والصرف والمساحة بالمطرية")
    };

    let currentSelectedInstitute = ""; 
    let currentInstituteData = []; 
// بناء الأخبار في الخلفية لضمان فتح الصفحة في ثانية واحدة
buildNewsTickers();
  // 3. فتح صفحة الأخبار الرئيسية (بدون أي تأخير)
 if (sidebarNewsBtn) {
     sidebarNewsBtn.addEventListener('click', function(e) {
         e.preventDefault();

         const sidebar = document.querySelector('.sidhedar');
         if (sidebar) sidebar.classList.add('sidebar-collapsed');

         // الحل الجذري: إخفاء عناصر الصفحة الرئيسية (الزراير والخلفية) حتى لا تظهر تحت الأخبار
         const mainContent = document.querySelector('.main-content');
         if (mainContent) {
             mainContent.classList.add('fade-out-main');
         }

         // إظهار فوري لصفحة الأخبار
         document.querySelectorAll('.special-page-container').forEach(page => {
             page.classList.remove('active-page');
             page.style.display = 'none';
         });

         newsMainPage.style.display = 'block';
         newsMainPage.classList.add('active-page'); // إظهار في نفس اللحظة

         if (typeof currentPath !== 'undefined') {
             currentPath = [{ id: 'home', title: 'الصفحة الرئيسية' }, { id: 'news_main', title: 'الأخبار والفعاليات' }];
             if (typeof renderBreadcrumbs === 'function') renderBreadcrumbs();
         }

         // بناء الشرايط فوراً
         buildNewsTickers();
     });
 }
 // 4. بناء الشرايط المتحركة (بطريقة سريعة تمنع التهنيج + تلوين الأزرار)
 function buildNewsTickers() {
     if (newsTickersContainer.innerHTML !== '') return;

     let finalHTML = ''; 
     let isRightDirection = true;

     Object.keys(allInstitutesNews).forEach((instName) => {
         let newsArray = allInstitutesNews[instName].slice(0, 15);
         let directionClass = isRightDirection ? '' : 'reverse-track';
         isRightDirection = !isRightDirection;
         let duplicatedNews = [...newsArray, ...newsArray];

         // تحديد لون الزرار بناءً على اسم المعهد
         let btnColorClass = "blue-btn"; 
         if (instName === "المعهد الفني الصناعي بالمطرية") {
             btnColorClass = "blue-btn"; 
         } else if (instName === "المعهد الفني التجاري بالمطرية") {
             btnColorClass = "orange-btn"; 
         } else if (instName === "المعهد الفني الصناعي بشبرا") {
             btnColorClass = "green-btn"; 
         } else if (instName === "المعهد الفني التجاري بشبرا") {
             btnColorClass = "purple-btn"; 
         } else if (instName === "المعهد الفني للسياحة والفنادق بالمطرية") {
             btnColorClass = "yellow-btn"; 
         } else if (instName === "المعهد الفني للرى والصرف والمساحة بالمطرية") {
             btnColorClass = "red-btn"; 
         }

         // حقن كلاس اللون في الـ HTML
         finalHTML += `
             <div class="institute-news-section">
                 <div class="institute-news-header">

                     <button class="colorful-btn ${btnColorClass} show-more-news-btn" data-inst="${instName}" style="height: auto; padding: 10px; width: auto; flex-direction: row; gap: 10px;">
                         <i class="fa-solid fa-list"></i><span>عرض المزيد من الأخبار</span>
                     </button>
                     <h3>${instName}</h3>
                 </div>
                 <div class="ticker-viewport" dir="ltr">
                     <div class="ticker-track ${directionClass}">
         `;

         duplicatedNews.forEach(item => {
             finalHTML += `
                 <div class="ticker-item" dir="rtl">
                     <img src="${item.img}" alt="news" loading="lazy">
                     <h4 style="font-size: 14px; margin-bottom: 5px;">${item.title}</h4>
                     <span style="font-size: 11px; color: #4facfe;">${item.date}</span>
                 </div>
             `;
         });

         finalHTML += `</div></div></div>`;
     });

     newsTickersContainer.innerHTML = finalHTML;

     document.querySelectorAll('.show-more-news-btn').forEach(btn => {
         btn.addEventListener('click', function() {
             let instName = this.getAttribute('data-inst');
             openDetailsPage(instName);
         });
     });
 }

    // 5. فتح الصفحة الثالثة (صفحة الـ 50 خبر) بدون تأخير
    function openDetailsPage(instName) {
        currentSelectedInstitute = instName;
        currentInstituteData = allInstitutesNews[instName] || [];

        newsMainPage.classList.remove('active-page');
        newsMainPage.style.display = 'none';
        
        newsDetailsPage.style.display = 'block';
        newsDetailsPage.classList.add('active-page');
        
        newsDetailsGrid.className = 'news-grid-7cols'; 
        
        detailsInstituteTitle.innerText = `جميع الأخبار (50 خبر) - ${instName}`;
        newsSpecificSearch.value = ''; 
        
        renderDetailsGrid(currentInstituteData);

        if (typeof currentPath !== 'undefined') {
            currentPath.push({ id: 'news_details', title: instName });
            if (typeof renderBreadcrumbs === 'function') renderBreadcrumbs();
        }
    }

    // 6. الرجوع للشرايط
    if (backToMainNewsBtn) {
        backToMainNewsBtn.addEventListener('click', function() {
            newsDetailsPage.classList.remove('active-page');
            setTimeout(() => {
                newsDetailsPage.style.display = 'none';
                newsMainPage.style.display = 'block';
                setTimeout(() => { newsMainPage.classList.add('active-page'); }, 50);
            }, 300);

            if (typeof currentPath !== 'undefined') {
                currentPath.pop();
                if (typeof renderBreadcrumbs === 'function') renderBreadcrumbs();
            }
        });
    }

    // 7. رسم شبكة الأخبار والتلوين باللون الأزرق للبحث
    function renderDetailsGrid(dataArray, highlightText = "") {
        let gridHTML = ''; // جمع الكود هنا لسرعة الأداء
        noNewsFoundMsg.style.display = 'none';

        if (dataArray.length === 0) {
            noNewsFoundMsg.style.display = 'block';
            newsDetailsGrid.innerHTML = '';
            return;
        }

        dataArray.forEach(item => {
            let displayTitle = item.title;
            
            if (highlightText !== "") {
                const regex = new RegExp(`(${highlightText})`, "gi");
                displayTitle = item.title.replace(regex, `<span class="highlight-blue">$1</span>`);
            }

            gridHTML += `
                <div class="news-card news-item" style="display: flex;">
                    <img src="${item.img}" alt="news" loading="lazy">
                    <div class="news-info">
                        <h4>${displayTitle}</h4>
                        <p class="news-tag">${item.date}</p>
                    </div>
                </div>
            `;
        });
        
        newsDetailsGrid.innerHTML = gridHTML;
    }

    // 8. البحث الذكي الفوري
    if (newsSpecificSearch) {
        newsSpecificSearch.addEventListener('input', function() {
            const query = this.value.trim();
            if (query === "") {
                renderDetailsGrid(currentInstituteData);
            } else {
                const filteredData = currentInstituteData.filter(item => 
                    item.title.toLowerCase().includes(query.toLowerCase())
                );
                renderDetailsGrid(filteredData, query);
            }
        });
    }
});


