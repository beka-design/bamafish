// Bama Fish House No. 2 - Website Script
// Multi-language restaurant website with smooth interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSmoothScroll();
    initLanguageSwitcher();
    initStatusIndicator();
    initScrollAnimations();
    initActiveNav();
    
    // Set initial language
    setLanguage('en');
});

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = menuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// Smooth Scrolling for Anchor Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Language System
function initLanguageSwitcher() {
    const languageOptions = document.querySelectorAll('.language-option');
    
    languageOptions.forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            
            // Update language selector display
            const languageBtn = document.querySelector('.language-btn');
            const languageFlag = languageBtn.querySelector('.language-flag');
            const languageCode = languageBtn.querySelector('.language-code');
            
            // Update flag and code based on language
            const flags = {
                'en': '🇬🇧',
                'om': '🇪🇹',
                'am': '🇪🇹',
                'fr': '🇫🇷',
                'zh': '🇨🇳'
            };
            
            const codes = {
                'en': 'EN',
                'om': 'OM',
                'am': 'AM',
                'fr': 'FR',
                'zh': 'ZH'
            };
            
            if (flags[lang]) languageFlag.textContent = flags[lang];
            if (codes[lang]) languageCode.textContent = codes[lang];
        });
    });
}

// Language translations object
const translations = {
    en: {
        // Navigation
        navHome: "Home",
        navAbout: "About",
        navMenu: "Menu",
        navReviews: "Reviews",
        navContact: "Contact",
        langCode: "EN",
        
        // Hero
        heroBadge: "OPEN DAILY",
        heroTitle: "Bama Fish House",
        heroTagline: "Fresh Fish. Fair Price. Shared Moments.",
        statusOpen: "Open",
        statusCloses: " · Closes 10 PM",
        reviews: "reviews",
        btnViewMenu: "View Menu",
        btnCallNow: "Call Now",
        
        // About
        aboutTitle: "About Our Restaurant",
        aboutSubtitle: "Where fresh seafood meets Ethiopian hospitality",
        aboutDesc1: "At Bama Fish House No. 2, we pride ourselves on serving the freshest fish combos at fair prices. Our generous portions are perfect for sharing with family and friends, creating memorable moments over delicious food.",
        highlight1Title: "Fresh Fish Combos",
        highlight1Desc: "Daily fresh catch prepared with authentic spices and traditional recipes.",
        highlight2Title: "Fair Pricing",
        highlight2Desc: "Quality seafood at reasonable prices that everyone can enjoy.",
        highlight3Title: "Perfect for Sharing",
        highlight3Desc: "Generous portions designed for sharing with loved ones.",
        infoCardTitle: "Visit Us",
        addressLabel: "Address",
        phoneLabel: "Phone",
        hoursLabel: "Opening Hours",
        hoursValue: "Open daily · Closes at 10:00 PM",
        
        // Services
        servicesTitle: "Our Services",
        servicesSubtitle: "Choose how you'd like to enjoy our fresh seafood",
        service1Title: "Dine-In",
        service1Desc: "Enjoy our fresh seafood in our comfortable, welcoming restaurant atmosphere.",
        service2Title: "Takeaway",
        service2Desc: "Order your favorite dishes to go and enjoy them in the comfort of your home.",
        service3Title: "No-Contact Delivery",
        service3Desc: "Safe, contactless delivery straight to your doorstep for maximum convenience.",
        
        // Menu
        menuTitle: "Menu Highlights",
        menuSubtitle: "Our most popular dishes",
        menuItem1Title: "Fish Combo",
        menuItem1Desc: "A generous serving of fresh fish with traditional sides and sauces.",
        menuItem2Title: "Fish Soup",
        menuItem2Desc: "Hearty soup made with fresh fish, vegetables, and traditional spices.",
        menuItem3Title: "Grilled Fish",
        menuItem3Desc: "Fresh fish perfectly grilled with a blend of herbs and spices.",
        menuItem4Title: "Fried Fish",
        menuItem4Desc: "Crispy fried fish served with fresh salad and dipping sauces.",
        menuItem5Title: "Shared Combo",
        menuItem5Desc: "Feeds 2-3 people. A variety of fish dishes with multiple sides.",
        menuItem6Title: "Seafood Platter",
        menuItem6Desc: "A selection of our freshest seafood items, perfect for sharing.",
        popularBadge: "Popular",
        currency: "ETB",
        
        // Popular Times
        popularTimesTitle: "Popular Times",
        popularTimesSubtitle: "Typically busiest on Saturdays",
        lessBusy: "Less busy",
        busy: "Busy",
        peakHours: "Peak hours",
        
        // Reviews
        totalReviews: "Based on 17 reviews",
        reviewsTitle: "Customer Reviews",
        review1Title: "Great fish combo & fair price",
        review1Text: "The fish combo is excellent value for money. Fresh ingredients and generous portions. Will definitely come back!",
        review2Title: "Generous portions for sharing",
        review2Text: "Came here with my family and the shared combo was perfect for all of us. Enough food with great taste.",
        review3Title: "Good food, atmosphere could improve",
        review3Text: "The food was fresh and tasty, but the restaurant could use some updates. Still, I recommend for the food quality.",
        
        // Contact
        contactTitle: "Find Us",
        contactSubtitle: "Visit us or get in touch",
        contactInfoTitle: "Contact Information",
        btnGetDirections: "Get Directions",
        mapTitle: "Google Maps",
        mapText: "Interactive map showing our location",
        btnViewMap: "View on Google Maps",
        
        // Footer
        footerHoursTitle: "Opening Hours",
        footerContactTitle: "Contact",
        footerServicesTitle: "Services",
        footerRights: "All rights reserved.",
        footerNote: "Fresh seafood served with Ethiopian hospitality."
    },
    om: {
        // Navigation
        navHome: "Mana",
        navAbout: "Waa'ee",
        navMenu: "Meeqaa",
        navReviews: "Yaada",
        navContact: "Quunnamtii",
        langCode: "OM",
        
        // Hero
        heroBadge: "GUYYAA HUNDAA",
        heroTitle: "Bama Fish House",
        heroTagline: "Qurxummii Bishaanii. Gatii Sirrii. Walqooda Yeroo.",
        statusOpen: "Bane",
        statusCloses: " · 10 PM Cufa",
        reviews: "yaada",
        btnViewMenu: "Meeqaa Ilaali",
        btnCallNow: "Bilbila",
        
        // About
        aboutTitle: "Waa'ee Mana Nyataa Keenya",
        aboutSubtitle: "Bakka qurxummii bishaanii fi eebba Itoophiyaa walqunnamtii",
        aboutDesc1: "Bama Fish House No. 2 keessatti, qurxummii bishaanii irraa kan keenyu gatii sirriitti gurguramuun boonna. Qoodni keenya guddaan maatii fi hiriyaa wajjin walqooduuf gaarii dha. Dhandhamii mi'aawaa irratti yeroo yaadannoo uumu.",
        highlight1Title: "Qurxummii Bishaanii Walxaxaa",
        highlight1Desc: "Qurxummii guyyaa guyyaatiin kan qopheeffamu daaqii dhugaa fi reeshibii aadaa wajjin.",
        highlight2Title: "Gatii Sirrii",
        highlight2Desc: "Qulqullina qurxummii bishaanii gatii mirkaneessaatiin namni hundi ni dhandhama.",
        highlight3Title: "Walqooduuf Gaarii",
        highlight3Desc: "Qoodni guddaan jaalallee wajjin walqooduuf kan qopheeffamedha.",
        infoCardTitle: "Nu Taa'aa",
        addressLabel: "Teessoo",
        phoneLabel: "Bilbila",
        hoursLabel: "Yeroo Banaa",
        hoursValue: "Guyyaa hunda bana · 10:00 PM cufa",
        
        // Services
        servicesTitle: "Tajaajila Keenya",
        servicesSubtitle: "Akkaataa qurxummii bishaanii keenya dhandhamu filadhu",
        service1Title: "Mana Keessatti Nyachuu",
        service1Desc: "Qurxummii bishaanii keenya mana nyataa keenya nagaa fi eebbifamtuu keessatti dhandhamaa.",
        service2Title: "Fudhattee Deemu",
        service2Desc: "Nyataa jaallattan itti fuftee mana keessanii keessatti nagaan dhandhamaa.",
        service3Title: "Keenya Dhiyeessuu Hin Taa'in",
        service3Desc: "Nageenyaan, dhiyeessuu dhiyoo hin taa'in bal'inaan gara balbala keessanii geessina.",
        
        // Menu
        menuTitle: "Meeqaa Gaggeessaa",
        menuSubtitle: "Nyataa keenya bay'ee jaallatamoo",
        menuItem1Title: "Qurxummii Bishaanii Walxaxaa",
        menuItem1Desc: "Qoodni guddaan qurxummii bishaanii daaqii aadaa fi iyyaa wajjin.",
        menuItem2Title: "Shoorbaa Qurxummii Bishaanii",
        menuItem2Desc: "Shoorbaan garmalee qurxummii bishaanii, qoccoo fi daaqii aadaa wajjin qopheeffamedha.",
        menuItem3Title: "Qurxummii Bishaanii Ijaarame",
        menuItem3Desc: "Qurxummii bishaanii sirriitti ijaarame daaqii uwwisaa fi daaqii wajjin.",
        menuItem4Title: "Qurxummii Bishaanii Duulaa",
        menuItem4Desc: "Qurxummii bishaanii duulaa salada haaraa fi iyyaa dhiphinaa wajjin kenname.",
        menuItem5Title: "Walxaxaa Walqoodaa",
        menuItem6Title: "Safara Qurxummii Bishaanii",
        popularBadge: "Jaallatamaa",
        currency: "ETB"
    },
    am: {
        // Navigation
        navHome: "መነሻ",
        navAbout: "ስለ እኛ",
        navMenu: "ምናሌ",
        navReviews: "ግምገማዎች",
        navContact: "እንደገና አግኙን",
        langCode: "AM",
        
        // Hero
        heroBadge: "በየቀኑ ክፈት",
        heroTitle: "ባማ የዓሳ ቤት ቁጥር 2",
        heroTagline: "ትኩስ ዓሳ. አግባብ ዋጋ. የሚጋሩ ቅጽበቶች.",
        statusOpen: "ክፈት",
        statusCloses: " · 10 PM ይዘጋል",
        reviews: "ግምገማዎች",
        btnViewMenu: "ምናሌ ይመልከቱ",
        btnCallNow: "ይደውሉ",
        
        // About
        aboutTitle: "ስለ ሬሳራንታችን",
        aboutSubtitle: "ትኩስ የባህር ምግብ እና ኢትዮጵያዊ አገልግሎት የሚገናኙበት",
        aboutDesc1: "በባማ የዓሳ ቤት ቁጥር 2 ውስጥ አግባብ በሆነ ዋጋ ከፍተኛ ጥራት ያለው ዓሳ እናዘጋጃለን። ትልቅ መጠን ያለው ምግባችን ለቤተሰብ እና ለጓደኞች ለመጋራት ተስማሚ ነው።",
        highlight1Title: "ትኩስ የዓሳ አይነቶች",
        highlight1Desc: "በየቀኑ የሚገኘው ትኩስ ዓሳ በእውነተኛ ቅመሞች እና ባህላዊ የምግብ አዘገጃጀት ዘዴዎች ይቀርጻል።",
        highlight2Title: "አግባብ ዋጋ",
        highlight2Desc: "ሁሉም ሰው የሚደሰትበት ከፍተኛ ጥራት ያለው የባህር ምግብ በምቹ ዋጋ።",
        highlight3Title: "ለመጋራት ተስማሚ",
        highlight3Desc: "ትልቅ መጠን ያለው ምግብ ለተወዳጆችዎ ጋር ለመጋራት የተቀየረ።",
        infoCardTitle: "ይጎብኙን",
        addressLabel: "አድራሻ",
        phoneLabel: "ስልክ",
        hoursLabel: "የሥራ ሰዓት",
        hoursValue: "በየቀኑ ክፈት · 10:00 PM ይዘጋል",
        
        // Services
        servicesTitle: "አገልግሎቶቻችን",
        servicesSubtitle: "ትኩስ የባህር ምግባችንን እንዴት እንደሚያገኙ ይምረጡ",
        service1Title: "በሬሳራንቱ ውስጥ",
        service1Desc: "ትኩስ የባህር ምግባችንን በሚያማምር እና በሚያማኝ ሬሳራንታችን ውስጥ ይጣግሙ።",
        service2Title: "ይውሰዱ",
        service2Desc: "የሚወዷቸውን ምግቦች ይዘው ወደቤትዎ በምቾት ይጣግሙ።",
        service3Title: "ያለ እውቂያ ማድረስ",
        service3Desc: "ለከፍተኛ ምቾት ወደ በርዎ ያለ እውቂያ የሚደርስ ደህንነቱ የተጠበቀ አገልግሎት።",
        
        // Menu
        menuTitle: "የምናሌ ዋና ነገሮች",
        menuSubtitle: "በጣም የሚመኙት ምግቦቻችን",
        menuItem1Title: "የዓሳ አይነቶች",
        menuItem1Desc: "ትልቅ መጠን ያለው ትኩስ ዓሳ ከባህላዊ ጎጆ እና ስስሎች ጋር።",
        menuItem2Title: "የዓሳ ሾርባ",
        menuItem2Desc: "ከትኩስ ዓሳ፣ አትክልት እና ባህላዊ ቅመሞች የተሰራ ሞቃት ሾርባ።",
        menuItem3Title: "የተጠበሰ ዓሳ",
        menuItem3Desc: "ትኩስ ዓሳ በተለያዩ ቅመሞች እና ቅመሞች በጥራት የተጠበሰ።",
        menuItem4Title: "የተጠበሰ ዓሳ",
        menuItem4Desc: "ክርስፕ የተጠበሰ ዓሳ ከትኩስ ሰላጣ እና የመትከያ ስስሎች ጋር የሚያገለግል።",
        menuItem5Title: "የጋራ አይነቶች",
        menuItem6Title: "የባህር ምግብ ማሰሪያ",
        popularBadge: "የተወደደ",
        currency: "ብር"
    },
    fr: {
        // Navigation
        navHome: "Accueil",
        navAbout: "À propos",
        navMenu: "Menu",
        navReviews: "Avis",
        navContact: "Contact",
        langCode: "FR",
        
        // Hero
        heroBadge: "OUVERT TOUS LES JOURS",
        heroTitle: "Bama Fish House",
        heroTagline: "Poisson Frais. Prix Juste. Moments Partagés.",
        statusOpen: "Ouvert",
        statusCloses: " · Ferme à 22h",
        reviews: "avis",
        btnViewMenu: "Voir le Menu",
        btnCallNow: "Appeler",
        
        // About
        aboutTitle: "À propos de notre restaurant",
        aboutSubtitle: "Où les fruits de mer frais rencontrent l'hospitalité éthiopienne",
        aboutDesc1: "Chez Bama Fish House No. 2, nous sommes fiers de servir les combinaisons de poisson les plus fraîches à des prix justes. Nos portions généreuses sont parfaites pour partager avec la famille et les amis, créant des moments mémorables autour d'une délicieuse cuisine.",
        highlight1Title: "Combinaisons de Poisson Frais",
        highlight1Desc: "Pêche fraîche quotidienne préparée avec des épices authentiques et des recettes traditionnelles.",
        highlight2Title: "Prix Justes",
        highlight2Desc: "Fruits de mer de qualité à des prix raisonnables que tout le monde peut apprécier.",
        highlight3Title: "Parfait pour Partager",
        highlight3Desc: "Portions généreuses conçues pour être partagées avec vos proches.",
        infoCardTitle: "Visitez-nous",
        addressLabel: "Adresse",
        phoneLabel: "Téléphone",
        hoursLabel: "Heures d'ouverture",
        hoursValue: "Ouvert tous les jours · Ferme à 22h00",
        
        // Services
        servicesTitle: "Nos Services",
        servicesSubtitle: "Choisissez comment vous souhaitez déguster nos fruits de mer frais",
        service1Title: "Sur Place",
        service1Desc: "Profitez de nos fruits de mer frais dans l'atmosphère confortable et accueillante de notre restaurant.",
        service2Title: "À Emporter",
        service2Desc: "Commandez vos plats préférés à emporter et savourez-les dans le confort de votre maison.",
        service3Title: "Livraison Sans Contact",
        service3Desc: "Livraison sûre et sans contact directement à votre porte pour un maximum de commodité.",
        
        // Menu
        menuTitle: "Points Forts du Menu",
        menuSubtitle: "Nos plats les plus populaires",
        menuItem1Title: "Combo Poisson",
        menuItem1Desc: "Une portion généreuse de poisson frais avec des accompagnements et sauces traditionnels.",
        menuItem2Title: "Soupe de Poisson",
        menuItem2Desc: "Soupe copieuse préparée avec du poisson frais, des légumes et des épices traditionnelles.",
        menuItem3Title: "Poisson Grillė",
        menuItem3Desc: "Poisson frais parfaitement grillé avec un mélange d'herbes et d'épices.",
        menuItem4Title: "Poisson Frit",
        menuItem4Desc: "Poisson frit croustillant servi avec une salade fraîche et des sauces.",
        menuItem5Title: "Combo Partagé",
        menuItem6Title: "Plateau de Fruits de Mer",
        popularBadge: "Populaire",
        currency: "ETB"
    },
    zh: {
        // Navigation
        navHome: "首页",
        navAbout: "关于我们",
        navMenu: "菜单",
        navReviews: "评价",
        navContact: "联系我们",
        langCode: "ZH",
        
        // Hero
        heroBadge: "每日营业",
        heroTitle: "巴马鱼馆 2号",
        heroTagline: "新鲜鱼. 公平价格. 共享时刻.",
        statusOpen: "营业中",
        statusCloses: " · 晚上10点关门",
        reviews: "条评价",
        btnViewMenu: "查看菜单",
        btnCallNow: "立即致电",
        
        // About
        aboutTitle: "关于我们的餐厅",
        aboutSubtitle: "新鲜海鲜与埃塞俄比亚热情好客相遇的地方",
        aboutDesc1: "在巴马鱼馆2号，我们以公平的价格提供最新鲜的鱼类组合而自豪。我们丰富的份量非常适合与家人和朋友分享，在美味的食物中创造难忘的时刻。",
        highlight1Title: "新鲜鱼类组合",
        highlight1Desc: "每日新鲜捕获的鱼类，用正宗的香料和传统食谱烹制。",
        highlight2Title: "公平定价",
        highlight2Desc: "人人都能享用的优质海鲜，价格合理。",
        highlight3Title: "完美分享",
        highlight3Desc: "大份量设计，适合与亲人分享。",
        infoCardTitle: "访问我们",
        addressLabel: "地址",
        phoneLabel: "电话",
        hoursLabel: "营业时间",
        hoursValue: "每日营业 · 晚上10:00关门",
        
        // Services
        servicesTitle: "我们的服务",
        servicesSubtitle: "选择您享用新鲜海鲜的方式",
        service1Title: "堂食",
        service1Desc: "在我们舒适温馨的餐厅氛围中享用新鲜海鲜。",
        service2Title: "外卖",
        service2Desc: "订购您最喜欢的菜肴带走，在家中舒适享用。",
        service3Title: "无接触配送",
        service3Desc: "安全、无接触的配送直接送到您家门口，非常方便。",
        
        // Menu
        menuTitle: "菜单亮点",
        menuSubtitle: "我们最受欢迎的菜肴",
        menuItem1Title: "鱼类组合",
        menuItem1Desc: "丰富的鲜鱼配以传统配菜和酱汁。",
        menuItem2Title: "鱼汤",
        menuItem2Desc: "用鲜鱼、蔬菜和传统香料烹制的丰盛汤品。",
        menuItem3Title: "烤鱼",
        menuItem3Desc: "鲜鱼完美烤制，配以混合香草和香料。",
        menuItem4Title: "炸鱼",
        menuItem4Desc: "香脆炸鱼配新鲜沙拉和蘸酱。",
        menuItem5Title: "共享组合",
        menuItem6Title: "海鲜拼盘",
        popularBadge: "热门",
        currency: "ETB"
    }
};

// Set language function
function setLanguage(lang) {
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update lang attribute on html element
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Store selected language in localStorage
    localStorage.setItem('preferred-language', lang);
}

// Open/Closed Status Indicator
function initStatusIndicator() {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    
    if (!statusDot || !statusText) return;
    
    function updateStatus() {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        
        // Restaurant closes at 10:00 PM (22:00)
        const closingHour = 22;
        
        // Check if restaurant is open (assume opens at 6:00 AM)
        if (currentHour >= 6 && (currentHour < closingHour || (currentHour === closingHour && currentMinute === 0))) {
            statusDot.style.backgroundColor = '#4ade80'; // Green
            if (statusText) {
                const currentLang = document.documentElement.getAttribute('lang') || 'en';
                statusText.textContent = translations[currentLang]?.statusOpen || 'Open';
            }
        } else {
            statusDot.style.backgroundColor = '#ef4444'; // Red
            if (statusText) {
                const currentLang = document.documentElement.getAttribute('lang') || 'en';
                statusText.textContent = translations[currentLang]?.statusClosed || 'Closed';
            }
        }
    }
    
    // Update status immediately and then every minute
    updateStatus();
    setInterval(updateStatus, 60000);
}

// Scroll Animations
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkScroll() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Add fade-in class to elements that should animate
    document.querySelectorAll('.service-card, .menu-item, .review-card, .highlight, .info-card').forEach(el => {
        el.classList.add('fade-in');
    });
    
    // Check on scroll and on load
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);
    
    // Initial check
    checkScroll();
}

// Active Navigation Highlighting
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            
            if (scrollY >= (sectionTop - headerHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Load preferred language from localStorage
window.addEventListener('load', function() {
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && translations[savedLang]) {
        setLanguage(savedLang);
        
        // Update language selector display
        const languageBtn = document.querySelector('.language-btn');
        if (languageBtn) {
            const languageFlag = languageBtn.querySelector('.language-flag');
            const languageCode = languageBtn.querySelector('.language-code');
            
            const flags = {
                'en': '🇬🇧',
                'om': '🇪🇹',
                'am': '🇪🇹',
                'fr': '🇫🇷',
                'zh': '🇨🇳'
            };
            
            const codes = {
                'en': 'EN',
                'om': 'OM',
                'am': 'AM',
                'fr': 'FR',
                'zh': 'ZH'
            };
            
            if (flags[savedLang]) languageFlag.textContent = flags[savedLang];
            if (codes[savedLang]) languageCode.textContent = codes[savedLang];
        }
    }
});