const esc = (s) => (window.escapeHTML ? window.escapeHTML(s) : String(s || ""));
        const safeNum = (n) => Math.max(0, Math.floor(Number(n) || 0));

        const modShortNames = [
            "01 Atatürk",
            "02 Şehitlerimiz",
            "03 Akademi",
            "04 TEDE Notları",
            "05 Bilgi Kitapçığı",
            "06 Gemiler",
            "07 Savunma"
        ];

        const maritimeGlossary = [
            { term: "PRUVA", def: "Geminin ön (baş) tarafı ve geminin baktığı istikamet." },
            { term: "PUPA", def: "Geminin arka (kıç) tarafı." },
            { term: "SANCAK", def: "Kıçtan başa bakıldığında geminin sağ tarafı (gece yeşil seyir feneri)." },
            { term: "İSKELE", def: "Kıçtan başa bakıldığında geminin sol tarafı (gece kırmızı seyir feneri)." },
            { term: "BORDA", def: "Geminin su kesiminden güverteye kadar olan dış yan yüzeyi." },
            { term: "ALABANDA", def: "Geminin iç yan duvarları ve dümenin sonuna kadar basılması komutu." },
            { term: "LUMBOZ (LOMBOZ)", def: "Gemilerde aydınlatma ve havalandırma amacıyla açılan yuvarlak pencere." },
            { term: "KAPORTA", def: "Güverteler arasındaki geçiş açıklığı ve bu açıklığı kapatan kapak." },
            { term: "KNOT", def: "Saatte 1 deniz mili (1.852 metre) hıza karşılık gelen denizcilik sürat birimi." },
            { term: "GOMİNA", def: "1 deniz milinin onda birine eşit olan uzunluk birimi (185.2 metre)." },
            { term: "KULAÇ (FATHOM)", def: "1.83 metre (6 feet) uzunluğundaki derinlik ölçü birimi." },
            { term: "NETA", def: "Düzenli, temiz, emniyetli ve göreve hazır olma durumu." },
            { term: "VARDİYA", def: "Gemide nöbet ve görev paylaşımı esasına dayalı çalışma süresi." },
            { term: "ALESTA", def: "Her an harekete ve komuta hazır olma durumu." }
        ];

        const lessons = [
            {
                code: "MODÜL 01: ATATÜRK İLE İLGİLİ BİLGİLER",
                tag: "DERS 01 // TARİHİ VİZYON",
                title: "ATATÜRK VE MİLLİ DENİZCİLİK ÜLKÜSÜ",
                quote: "\"Denizciliği Türk'ün büyük milli ülküsü olarak düşünmeli ve onu az zamanda başarmalıyız.\" — Gazi Mustafa Kemal Atatürk",
                sections: [
                    {
                        badge: "MİLLİ DENİZCİLİK VİZYONU",
                        title: "Deniz Gücünün Stratejik Önemi",
                        text: "Mustafa Kemal Atatürk, Cumhuriyet'in ilanından itibaren denizciliği Türk'ün büyük milli ülküsü olarak belirlemiş ve üç tarafı denizlerle çevrili vatanımızın güvenliğinin güçlü bir donanmaya dayandığını vurgulamıştır.",
                        bullets: [
                            "11-21 Eylül 1924 tarihlerinde Hamidiye Kruvazörü ile Karadeniz seyahatine çıkarak bahriyeye verdiği önemi göstermiştir.",
                            "Deniz Harp Okulu'nun çağdaş fen, mühendislik ve yabancı dil eğitimiyle güçlendirilmesini emretmiştir."
                        ]
                    },
                    {
                        badge: "1 TEMMUZ 1926",
                        title: "Kabotaj Kanunu ve Deniz Bağımsızlığı",
                        text: "Kabotaj Kanunu ile Türk karasularında yolcu ve yük taşıma, liman işletme ve deniz ticareti yapma hakkı tamamen Türk bayrağına ve Türk vatandaşlarına devredilmiştir.",
                        specs: [
                            { k: "Kabul Tarihi", v: "19 Nisan 1926" },
                            { k: "Yürürlük Tarihi", v: "1 Temmuz 1926" },
                            { k: "Milli Bayram", v: "Denizcilik ve Kabotaj Bayramı" }
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 02: AZİZ ŞEHİTLERİMİZ",
                tag: "DERS 02 // ŞANLI ŞEHİTLERİMİZ",
                title: "AZİZ DENİZ ŞEHİTLERİMİZ VE ZAFERLER",
                quote: "\"Vatan sağ olsun!\" — TCG Dumlupınar Denizaltısı Şehitlerimizin Son Sözü (4 Nisan 1953)",
                sections: [
                    {
                        badge: "4 NİSAN 1953 // ÇANAKKALE",
                        title: "TCG Dumlupınar Denizaltı Şehitleri",
                        text: "NATO tatbikatından dönerken Çanakkale Boğazı Nara Burnu açıklarında İsveç bandıralı Naboland şilebiyle çarpışarak batan TCG Dumlupınar'da 81 kahraman denizcimiz şehadete yürümüştür.",
                        specs: [
                            { k: "Tarih", v: "4 Nisan 1953" },
                            { k: "Bölge", v: "Çanakkale Boğazı / Nara Burnu" },
                            { k: "Şehit Sayısı", v: "81 Kahraman Denizcimiz" }
                        ]
                    },
                    {
                        badge: "21 TEMMUZ 1974 // KIBRIS",
                        title: "TCG Kocatepe (D-354) Şehitleri",
                        text: "Kıbrıs Barış Harekatı sırasında Baf açıklarında üstün bir feragatle görev icra ederken 54 kahraman denizcimiz şehit düşmüştür.",
                        bullets: [
                            "TCG Atılay (14 Temmuz 1942): Çanakkale açıklarında mayına çarparak batan denizaltımızda 39 şehit.",
                            "TCG Refah (23 Haziran 1941): Akdeniz sularında 168 denizcimiz şehit olmuştur."
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 03: AKADEMİ İLE İLGİLİ BİLGİLER",
                tag: "DERS 03 // DENİZ HARP OKULU",
                title: "DENİZ HARP OKULU TARİHÇESİ VE YAPISI",
                quote: "\"Deniz Harp Okulu, Mavi Vatan'ın yarınlarını inşa eden lider deniz subaylarının ocağıdır.\"",
                sections: [
                    {
                        badge: "1773'TEN GÜNÜMÜZE",
                        title: "Kuruluş ve Tarihsel Gelişim",
                        text: "Temelleri 1773 yılında Cezayirli Gazi Hasan Paşa'nın gayretleriyle Tersane Hendesehanesi olarak atılan Deniz Harp Okulu, Türk Deniz Kuvvetleri'ne muvazzaf subay yetiştiren köklü bilim ve komuta yuvasıdır.",
                        specs: [
                            { k: "Kuruluş Yılı", v: "1773 (Mühendishane-i Bahr-i Hümâyun)" },
                            { k: "Yerleşke", v: "Tuzla / İstanbul (Tarihi Heybeliada Mirası)" },
                            { k: "Mezuniyet Rütbesi", v: "Teğmen (Lisans Diploması)" }
                        ]
                    },
                    {
                        badge: "EĞİTİM VE ÖĞRETİM",
                        title: "Akademik ve Askeri Eğitim Düzeni",
                        text: "Harbiyeliler mühendislik lisans eğitiminin yanında uygulamalı denizcilik, açık deniz eğitim seyirleri ve askeri liderlik eğitimleri alırlar.",
                        bullets: [
                            "İntibak Eğitimi: Askeri temel disiplin, yanaşık düzen ve denizcilik kültürüne geçiş.",
                            "Açık Deniz Eğitim Seyri: Eğitim gemileriyle liman ziyaretleri ve vardiya subaylığı pratiği."
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 04: TEDE NOTLARI",
                tag: "DERS 04 // TEMEL DENİZCİLİK",
                title: "GEMİ YÖNLERİ VE TEMEL DENİZCİLİK NOTLARI",
                quote: "\"Pruvanız neta, rüzgarınız kolayına olsun.\"",
                sections: [
                    {
                        badge: "GEMİ EKSENİ VE YÖNLER",
                        title: "Temel Gemi Yönleri ve Seyir Fenerleri",
                        text: "Gemide yön tarifleri kara terimleriyle değil, geminin kendi eksenine göre belirlenen denizcilik terminolojisiyle ifade edilir.",
                        specs: [
                            { k: "Pruva", v: "Geminin ön (baş) tarafı ve baktığı yön" },
                            { k: "Pupa", v: "Geminin arka (kıç) tarafı" },
                            { k: "Sancak", v: "Kıçtan başa bakışta sağ taraf (Yeşil Fener)" },
                            { k: "İskele", v: "Kıçtan başa bakışta sol taraf (Kırmızı Fener)" }
                        ]
                    },
                    {
                        badge: "DENİZCİLİK ÖLÇÜ BİRİMLERİ",
                        title: "Mesafe, Sürat ve Derinlik Birimleri",
                        text: "Seyir ve hidrografi hesaplamalarında uluslararası denizcilik birimleri kullanılır.",
                        specs: [
                            { k: "1 Deniz Mili (NM)", v: "1.852 Metre (10 Gomina)" },
                            { k: "1 Gomina", v: "185.2 Metre (1/10 Deniz Mili)" },
                            { k: "1 Knot", v: "Saatte 1 Deniz Mili Sürat" },
                            { k: "1 Kulaç (Fathom)", v: "1.83 Metre (6 Feet)" }
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 05: BİLGİ KİTAPÇIĞI",
                tag: "DERS 05 // HARBİYELİ REHBERİ",
                title: "HARBİYELİ BİLGİ KİTAPÇIĞI VE DİSİPLİN ESASLARI",
                quote: "\"Disiplin olmadan hiçbir ordu ve donanma başarıya ulaşamaz.\"",
                sections: [
                    {
                        badge: "ASKERİ NEZAKET VE USUL",
                        title: "Selamlama ve Gemiye Giriş-Çıkış Usulü",
                        text: "Bahriye geleneğinde disiplin, mutlak itaat, dakiklik ve ast-üst ilişkilerindeki saygı düzeni üzerine kuruludur.",
                        bullets: [
                            "Gemiye giriş ve çıkışlarda önce kıç gönderdeki Türk Sancağı selamlanır, ardından vardiya subayından müsaade istenir.",
                            "Açık alanda başlık takılıyken sağ el ile nizami selam verilir.",
                            "Üst ve amirlere her zaman vakur, net ve askeri hitap kurallarına uygun konuşulur."
                        ]
                    },
                    {
                        badge: "GÜNLÜK NİZAM VE TEFTİŞ",
                        title: "Kılık-Kıyafet ve Dolap/Yatak Düzeni",
                        text: "Harbiyelinin dış görünüşü ve yaşam alanı her an teftişe hazır olacak şekilde tertipli tutulur.",
                        bullets: [
                            "Üniforma ütüsü, ayakkabı boyası ve tıraş nizamı eksiksiz kontrol edilir.",
                            "Dolap içi istifleme ve yatak gerginliği standart talimatlara göre düzenlenir."
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 06: DONANMADAKİ GEMİLER",
                tag: "DERS 06 // PLATFORM ENVANTERİ",
                title: "TÜRK DENİZ KUVVETLERİ PLATFORM ENVANTERİ",
                quote: "\"Mavi Vatan'ın güvenliği yerli ve milli donanma gücüyle sağlanır.\"",
                sections: [
                    {
                        badge: "AMFİBİ HÜCUM GEMİSİ",
                        title: "TCG Anadolu (L-400)",
                        text: "Türk Deniz Kuvvetleri'nin en büyük tonajlı savaş gemisi olup amfibi harekat ve hava aracı/SİHA konuşlandırma kabiliyetine sahiptir.",
                        specs: [
                            { k: "Boy / Genişlik", v: "231 Metre / 32 Metre" },
                            { k: "Tam Yüklü Deplasman", v: "~27.436 Ton" },
                            { k: "Maksimum Sürat", v: "20.5+ Knot" }
                        ]
                    },
                    {
                        badge: "MİLLİ FIRKATEYN VE KORVETLER",
                        title: "İstif ve Ada Sınıfı Platformlar",
                        text: "MİLGEM projesi kapsamında yerli tasarım ve yüksek yerlilik oranıyla inşa edilen suüstü muharip gemilerimizdir.",
                        specs: [
                            { k: "İstif Sınıfı (Fırkateyn)", v: "TCG İstanbul (F-515)" },
                            { k: "Ada Sınıfı (Korvet)", v: "Heybeliada, Büyükada, Burgazada, Kınalıada" },
                            { k: "Denizaltı Filosu", v: "Reis, Gür, Preveze ve Ay Sınıfları" }
                        ]
                    }
                ]
            },
            {
                code: "MODÜL 07: MİLLİ SAVUNMA ÜRÜNLERİ",
                tag: "DERS 07 // YERLİ SİSTEMLER",
                title: "MİLLİ DENİZ SAVUNMA VE SİLAH SİSTEMLERİ",
                quote: "\"Tam bağımsız savunma sanayii, güçlü donanmanın temelidir.\"",
                sections: [
                    {
                        badge: "GEMİSAVAR SEYİR FÜZESİ",
                        title: "ATMACA Güdümlü Mermisi",
                        text: "Roketsan tarafından geliştirilen, her türlü hava şartında görev yapabilen, yüksek hassasiyetli milli gemisavar seyir füzesidir.",
                        specs: [
                            { k: "Menzil", v: "220+ Kilometre" },
                            { k: "Arayıcı Başlık", v: "Aktif RF (Radyo Frekans)" },
                            { k: "Özellik", v: "Su üstünden alçak uçuş (Sea Skimming)" }
                        ]
                    },
                    {
                        badge: "HAVA SAVUNMA, TORPİDO VE SAVAŞ YÖNETİM",
                        title: "MİDLAS, GÖKDENİZ, AKYA ve ADVENT",
                        text: "Gemilerimizin elektronik harp, hava savunma ve sualtı harbi kabiliyetini zirveye taşıyan yerli sistemler bütünüdür.",
                        bullets: [
                            "MİDLAS: Milli Dikey Atım Lançer Sistemi (HİSAR ve SİPER ailesi füzeler için).",
                            "GÖKDENİZ: 35 mm parçacıklı mühimmat kullanan yakın hava savunma sistemi (CIWS).",
                            "AKYA & ADVENT: 533 mm milli ağır sınıf torpido ve Ağ Destekli Veri Entegre Savaş Yönetim Sistemi."
                        ]
                    }
                ]
            }
        ];

        const baseQuizQuestions = [
            { id: "base_0", mod: 3, q: "Geminin pruvasına doğru bakıldığında sol tarafta kalan yön hangisidir?", opts: ["A) Sancak", "B) İskele", "C) Pupa", "D) Borda"], ans: 1, exp: "Kıçtan başa (pupa-pruva hattına) bakıldığında sağ taraf sancak (yeşil), sol taraf iskeledir (kırmızı)." },
            { id: "base_1", mod: 0, q: "Kabotaj Kanunu hangi tarihte yürürlüğe girmiştir?", opts: ["A) 19 Mayıs 1919", "B) 29 Ekim 1923", "C) 1 Temmuz 1926", "D) 28 Eylül 1538"], ans: 2, exp: "19 Nisan 1926'da kabul edilen Kabotaj Kanunu 1 Temmuz 1926'da yürürlüğe girmiştir." },
            { id: "base_2", mod: 5, q: "MİLGEM projesinin İstif Sınıfı ilk milli fırkateyni hangisidir?", opts: ["A) TCG Heybeliada", "B) TCG İstanbul", "C) TCG Anadolu", "D) TCG Kocatepe"], ans: 1, exp: "TCG İstanbul (F-515), İstif sınıfı milli fırkateynlerin ilk gemisidir." },
            { id: "base_3", mod: 6, q: "220+ km menzile sahip milli gemisavar füzemiz hangisidir?", opts: ["A) AKYA", "B) SOM", "C) ATMACA", "D) HİSAR"], ans: 2, exp: "Roketsan tarafından geliştirilen ATMACA, 220+ km menzilli milli gemisavar seyir füzesidir." },
            { id: "base_4", mod: 1, q: "Preveze Deniz Zaferi hangi büyük Türk denizcisi komutasında kazanılmıştır?", opts: ["A) Barbaros Hayreddin Paşa", "B) Turgut Reis", "C) Piri Reis", "D) Çaka Bey"], ans: 0, exp: "28 Eylül 1538 Preveze Deniz Zaferi Kaptan-ı Derya Barbaros Hayreddin Paşa komutasında kazanılmıştır." },
            { id: "base_5", mod: 2, q: "Deniz Harp Okulu'nun kuruluş yılı hangisidir?", opts: ["A) 1773", "B) 1826", "C) 1923", "D) 1538"], ans: 0, exp: "Deniz Harp Okulu'nun temeli 1773 yılında Tersane Hendesehanesi olarak atılmıştır." },
            { id: "base_6", mod: 4, q: "Gemiye çıkarken ilk olarak nereye selam verilir?", opts: ["A) Köprüüstüne", "B) Kıç gönderdeki Türk Sancağına", "C) Baş üstüne", "D) Vardiya çavuşuna"], ans: 1, exp: "Bahriye geleneğinde gemiye girerken önce kıç gönderdeki Türk Sancağı selamlanır." },
            { id: "base_7", mod: 3, q: "1 Deniz Mili (NM) kaç metredir?", opts: ["A) 1.000 metre", "B) 1.500 metre", "C) 1.852 metre", "D) 2.000 metre"], ans: 2, exp: "Uluslararası standartlara göre 1 Deniz Mili tam 1.852 metredir." }
        ];

        // ================= KULLANICI BAZLI VERİ İZOLASYONU =================
        let currentUser = null;
        let currentScreenId = 'screen-home';
        let completedModules = [];
        let bestScore = 0;
        let examCount = 0;
        let wrongQuestionIds = [];
        let favoriteModules = [];
        let lastLessonIdx = -1;
        let examHistory = [];
        let userStreak = 1;
        let lastStreakDate = '';
        let earnedBadges = [];
        let studyMinutes = 0;
        let studyTimerInt = null;
        let incomingResetOobCode = '';

        function getUserStorageKey(user) {
            return 'tp_u_' + String(user || 'guest').toLowerCase();
        }

        function loadLocalUserState(user) {
            const raw = JSON.parse(localStorage.getItem(getUserStorageKey(user)) || '{}');
            completedModules = Array.isArray(raw.completedModules) ? raw.completedModules : [];
            bestScore = safeNum(raw.bestScore);
            examCount = safeNum(raw.examCount);
            wrongQuestionIds = Array.isArray(raw.wrongQuestionIds) ? raw.wrongQuestionIds : [];
            favoriteModules = Array.isArray(raw.favoriteModules) ? raw.favoriteModules : [];
            lastLessonIdx = Number.isInteger(raw.lastLessonIdx) ? raw.lastLessonIdx : -1;
            examHistory = Array.isArray(raw.examHistory) ? raw.examHistory : [];
            userStreak = safeNum(raw.userStreak) || 1;
            lastStreakDate = String(raw.lastStreakDate || '');
            earnedBadges = Array.isArray(raw.earnedBadges) ? raw.earnedBadges : [];
            studyMinutes = safeNum(raw.studyMinutes);
        }

        function saveLocalUserState() {
            if (!currentUser || currentUser.isAdmin) return;
            localStorage.setItem(getUserStorageKey(currentUser.user), JSON.stringify({
                completedModules,
                bestScore,
                examCount,
                wrongQuestionIds,
                favoriteModules,
                lastLessonIdx,
                examHistory,
                userStreak,
                lastStreakDate,
                earnedBadges,
                studyMinutes
            }));
        }

        function syncAllUserProgress() {
            saveLocalUserState();
            if (currentUser && !currentUser.isAdmin && window.cloudSyncStudentProfile) {
                window.cloudSyncStudentProfile(currentUser.user, currentUser.name, {
                    bestScore,
                    completedCount: completedModules.length,
                    wrongIds: wrongQuestionIds,
                    favorites: favoriteModules,
                    lastLesson: lastLessonIdx,
                    examHistory,
                    streak: userStreak,
                    lastStreakDate,
                    badges: earnedBadges,
                    studyMinutes
                });
            }
        }

        let allQuizQuestions = [...baseQuizQuestions];
        let activeSessionQuestions = [];

        window.syncQuestionPool = function(cloudList) {
            allQuizQuestions = [...baseQuizQuestions, ...cloudList];
            const info = document.getElementById('exam-pool-info');
            if (info) info.innerText = `HAVUZ: ${allQuizQuestions.length} SORU`;
            renderWrongBanner();
            updateProgressUI();
        };

        // ================= GÜNLÜK SERİ, ROZETLER & FAVORİLER =================
        function updateDailyStreakAndBadges() {
            const today = new Date().toISOString().slice(0, 10);
            if (lastStreakDate !== today) {
                const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
                if (lastStreakDate === yesterday) userStreak += 1;
                else userStreak = 1;
                lastStreakDate = today;
            }
            checkBadges();
            const elHome = document.getElementById('home-streak-num');
            const elProf = document.getElementById('st-streak');
            if (elHome) elHome.innerText = `${userStreak} GÜN`;
            if (elProf) elProf.innerText = `${userStreak} GÜN`;
        }

        function formatStudyTime(mins) {
            const m = safeNum(mins);
            const h = Math.floor(m / 60);
            const rem = m % 60;
            if (h > 0) return `${h} sa ${rem} dk`;
            return `${rem} dk`;
        }

        function startStudyTimer() {
            if (studyTimerInt) clearInterval(studyTimerInt);
            let sessionTick = 0;
            studyTimerInt = setInterval(() => {
                if (!currentUser || currentUser.isAdmin || document.hidden) return;
                studyMinutes += 1;
                sessionTick += 1;
                const elProf = document.getElementById('st-study-time');
                if (elProf) elProf.innerText = formatStudyTime(studyMinutes);
                saveLocalUserState();
                if (sessionTick % 5 === 0) syncAllUserProgress();
            }, 60000);
        }

        function checkBadges() {
            const list = new Set(earnedBadges);
            if (examCount >= 1) list.add('first_exam');
            if (userStreak >= 5) list.add('streak_5');
            if (completedModules.length >= lessons.length) list.add('all_mods');
            if (bestScore >= 80) list.add('high_score');
            earnedBadges = Array.from(list);
            renderBadges();
        }

        function renderBadges() {
            const box = document.getElementById('badges-container');
            if (!box) return;
            const defs = [
                { id: 'first_exam', title: 'İLK DENEME', desc: 'İlk sınavını tamamladın' },
                { id: 'streak_5', title: '5 GÜN SERİ', desc: '5 gün üst üste çalıştın' },
                { id: 'all_mods', title: 'TAM TEÇHİZAT', desc: '7 modülün tamamını bitirdin' },
                { id: 'high_score', title: 'KESKİN NİŞANCI', desc: '80+ sınav puanına ulaştın' }
            ];
            box.innerHTML = defs.map(b => {
                const ok = earnedBadges.includes(b.id);
                return `
                    <div class="badge-card ${ok ? 'earned' : ''}">
                        <div style="font-size:11px; font-weight:800; color:${ok ? 'var(--gold)' : 'var(--text-secondary)'};">${ok ? '★ ' : ''}${b.title}</div>
                        <div style="font-size:10px; color:var(--text-secondary); margin-top:2px;">${b.desc}</div>
                    </div>
                `;
            }).join('');
        }

        function toggleFavoriteModule(idx) {
            playFeedback('tap');
            if (favoriteModules.includes(idx)) {
                favoriteModules = favoriteModules.filter(i => i !== idx);
            } else {
                favoriteModules.push(idx);
            }
            syncAllUserProgress();
            openLesson(idx);
            renderProfileExtras();
        }

        function renderProfileExtras() {
            const favBox = document.getElementById('prof-favorites-list');
            if (favBox) {
                favBox.innerHTML = favoriteModules.length === 0
                    ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz favori modül eklemediniz. Ders içindeki "FAVORİLERE EKLE" butonunu kullanabilirsiniz.</p></div>'
                    : favoriteModules.map(idx => `
                        <div class="cadet-row" style="cursor:pointer;" onclick="openLesson(${idx})">
                            <div style="font-size:12.5px; font-weight:800;">★ ${esc(modShortNames[idx] || 'Modül')}</div>
                            <span style="font-size:11px; color:var(--gold); font-weight:800;">AÇ →</span>
                        </div>
                    `).join('');
            }

            const histBox = document.getElementById('prof-exam-history');
            if (histBox) {
                histBox.innerHTML = examHistory.length === 0
                    ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz tamamlanmış sınav kaydı bulunmuyor.</p></div>'
                    : `<div class="content-box">${examHistory.slice(0, 6).map(h => `
                        <div style="margin-bottom:10px;">
                            <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700;">
                                <span>${esc(h.date)} (${esc(h.label)})</span>
                                <strong style="color:var(--gold);">${safeNum(h.pct)}% (${safeNum(h.score)}/${safeNum(h.total)})</strong>
                            </div>
                            <div class="history-bar-wrap"><div class="history-bar-fill" style="width:${Math.min(100, safeNum(h.pct))}%"></div></div>
                        </div>
                    `).join('')}</div>`;
            }
        }

        // ================= SÖZLÜK & ARAMA & KISAYOLLAR =================
        function openGlossary() {
            playFeedback('tap');
            renderGlossary('');
            openScreen('screen-glossary', 'BAHRİYE SÖZLÜĞÜ', 'forward');
        }

        function renderGlossary(filterText) {
            const box = document.getElementById('glossary-list');
            if (!box) return;
            const q = String(filterText || '').trim().toLowerCase();
            const items = maritimeGlossary.filter(g => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
            box.innerHTML = items.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Aranan terim bulunamadı.</p></div>'
                : items.map(g => `
                    <div class="content-box" style="padding:12px 14px; margin-bottom:8px;">
                        <div style="font-size:12px; font-weight:800; color:var(--gold); margin-bottom:3px;">${esc(g.term)}</div>
                        <div style="font-size:12.5px; color:var(--text-secondary); line-height:1.45;">${esc(g.def)}</div>
                    </div>
                `).join('');
        }

        function handleGlobalSearch(queryText) {
            const box = document.getElementById('global-search-results');
            const q = String(queryText || '').trim().toLowerCase();
            if (q.length < 2) {
                box.style.display = 'none';
                box.innerHTML = '';
                return;
            }
            const hits = [];
            const dynCards = window.getCloudLessonCards ? window.getCloudLessonCards() : [];
            lessons.forEach((mod, modIdx) => {
                const allSec = [...mod.sections, ...dynCards.filter(c => Number(c.modIdx) === modIdx)];
                allSec.forEach(sec => {
                    const hay = [
                        mod.title, sec.title, sec.text,
                        ...(sec.specs || []).map(s => `${s.k} ${s.v}`),
                        ...(sec.bullets || [])
                    ].join(' ').toLowerCase();
                    if (hay.includes(q)) {
                        hits.push({ modIdx, modName: modShortNames[modIdx], secTitle: sec.title, text: sec.text || '' });
                    }
                });
            });

            box.style.display = 'block';
            if (hits.length === 0) {
                box.innerHTML = '<div class="search-results-box"><div style="font-size:12px; color:var(--text-secondary);">Eşleşen ders içeriği bulunamadı.</div></div>';
                return;
            }
            box.innerHTML = `<div class="search-results-box">${hits.slice(0, 8).map(h => `
                <div class="search-hit" onclick="openLesson(${h.modIdx}); document.getElementById('global-search-results').style.display='none';">
                    <div style="font-size:10px; font-weight:800; color:var(--gold);">${esc(h.modName)}</div>
                    <div style="font-size:12.5px; font-weight:800;">${esc(h.secTitle)}</div>
                    <div style="font-size:11px; color:var(--text-secondary);">${esc(h.text.slice(0, 85))}...</div>
                </div>
            `).join('')}</div>`;
        }

        function renderLastLessonBanner() {
            const box = document.getElementById('last-lesson-banner');
            if (!box) return;
            if (lastLessonIdx < 0 || lastLessonIdx >= lessons.length) {
                box.innerHTML = '';
                return;
            }
            box.innerHTML = `
                <div class="resume-strip" onclick="openLesson(${lastLessonIdx})">
                    <div>
                        <div style="font-size:9.5px; font-weight:800; color:var(--gold); letter-spacing:1px;">SON KALDIĞIM KONU</div>
                        <div style="font-size:12.5px; font-weight:800; margin-top:2px;">${esc(modShortNames[lastLessonIdx])} — Devam Et →</div>
                    </div>
                </div>
            `;
        }

        function renderWrongBanner() {
            const box = document.getElementById('wrong-questions-banner');
            if (!box) return;
            const validWrongs = wrongQuestionIds.filter(id => allQuizQuestions.some(q => q.id === id));
            if (validWrongs.length === 0) {
                box.innerHTML = '';
                return;
            }
            box.innerHTML = `
                <div class="wrong-strip" onclick="startWrongQuestionsQuiz()">
                    <div>
                        <div style="font-size:11px; font-weight:800; color:#dc2626; letter-spacing:1px;">YANLIŞLARIM (${validWrongs.length} SORU)</div>
                        <div style="font-size:12px; font-weight:700; color:var(--text-primary); margin-top:2px;">Hatalı sorularını tekrar çöz ve listeden temizle →</div>
                    </div>
                </div>
            `;
        }

        // ================= TİTREŞİM & SES =================
        let hapticsEnabled = localStorage.getItem('tp_haptics') !== 'off';
        let audioCtx = null;

        function playFeedback(type = 'tap') {
            if (!hapticsEnabled) return;
            try {
                if (navigator.vibrate) {
                    if (type === 'correct') navigator.vibrate([25, 40, 35]);
                    else if (type === 'wrong') navigator.vibrate([90]);
                    else navigator.vibrate(14);
                }
            } catch (e) {}

            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                const now = audioCtx.currentTime;
                if (type === 'correct') {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(520, now);
                    osc.frequency.exponentialRampToValueAtTime(780, now + 0.12);
                    gain.gain.setValueAtTime(0.08, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
                    osc.start(now);
                    osc.stop(now + 0.14);
                } else if (type === 'wrong') {
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(210, now);
                    osc.frequency.exponentialRampToValueAtTime(130, now + 0.18);
                    gain.gain.setValueAtTime(0.09, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
                    osc.start(now);
                    osc.stop(now + 0.19);
                } else {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(420, now);
                    gain.gain.setValueAtTime(0.04, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
                    osc.start(now);
                    osc.stop(now + 0.04);
                }
            } catch (e) {}
        }

        function toggleHaptics() {
            hapticsEnabled = !hapticsEnabled;
            localStorage.setItem('tp_haptics', hapticsEnabled ? 'on' : 'off');
            document.getElementById('haptic-btn').innerText = hapticsEnabled ? 'AÇIK' : 'KAPALI';
            if (hapticsEnabled) playFeedback('tap');
        }

        function setMetaThemeColor(hex) {
            const meta = document.getElementById('meta-theme-color');
            if (meta) meta.setAttribute('content', hex);
        }

        function hideSplashScreen() {
            const sp = document.getElementById('splash-screen');
            if (sp) sp.classList.add('splash-hidden');
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            setMetaThemeColor(isDark ? '#0F1E36' : '#FFFFFF');
        }

        window.openInAppPasswordReset = function(oobCode, email) {
            incomingResetOobCode = oobCode;
            hideSplashScreen();
            document.getElementById('auth-screen').style.display = 'flex';
            document.getElementById('app-shell').style.display = 'none';
            document.getElementById('auth-tabs-bar').style.display = 'none';
            document.getElementById('form-login').style.display = 'none';
            document.getElementById('form-register').style.display = 'none';
            document.getElementById('form-admin').style.display = 'none';
            document.getElementById('form-reset-password').style.display = 'block';
            document.getElementById('reset-target-email').innerText = `${email} hesabı için yeni şifrenizi belirleyin:`;
            showAuthMsg('');
        };

        function cancelResetMode() {
            incomingResetOobCode = '';
            try { history.replaceState({}, document.title, window.location.pathname); } catch (_) {}
            document.getElementById('form-reset-password').style.display = 'none';
            document.getElementById('auth-tabs-bar').style.display = 'grid';
            switchAuthTab('login');
        }

        async function handleConfirmResetPassword() {
            playFeedback('tap');
            const p1 = document.getElementById('reset-new-pass1').value.trim();
            const p2 = document.getElementById('reset-new-pass2').value.trim();
            if (p1.length < 6) return showAuthMsg('Yeni şifre en az 6 karakter olmalıdır.');
            if (p1 !== p2) return showAuthMsg('Girdiğiniz şifreler birbiriyle uyuşmuyor.');

            const btn = document.getElementById('btn-confirm-reset');
            btn.disabled = true;
            btn.innerText = 'KAYDEDİLİYOR...';
            try {
                await window.cloudConfirmPasswordReset(incomingResetOobCode, p1);
                btn.disabled = false;
                btn.innerText = 'YENİ ŞİFREYİ KAYDET VE GİRİŞE DÖN';
                document.getElementById('reset-new-pass1').value = '';
                document.getElementById('reset-new-pass2').value = '';
                cancelResetMode();
                showAuthMsg('Şifreniz başarıyla güncellendi! Yeni şifrenizle giriş yapabilirsiniz.', true);
            } catch (e) {
                btn.disabled = false;
                btn.innerText = 'YENİ ŞİFREYİ KAYDET VE GİRİŞE DÖN';
                showAuthMsg('Bağlantı süresi dolmuş veya geçersiz. Lütfen yeniden şifre sıfırlama isteyin.');
            }
        }

        window.addEventListener('load', async () => {
            document.getElementById('haptic-btn').innerText = hapticsEnabled ? 'AÇIK' : 'KAPALI';

            const isResetLink = window.checkIncomingResetLink ? await window.checkIncomingResetLink() : false;
            if (isResetLink) return;

            const savedUser = JSON.parse(localStorage.getItem('tp_saved_session') || 'null');
            if (savedUser && savedUser.user && !window.cloudVerifySavedSession && !navigator.onLine) {
                try { loadLocalUserState(savedUser.user); enterApp({ ...savedUser }, true); }
                catch (e) { showAuthMsg('Bağlantı yok. Giriş için internet gerekli.'); }
            } else if (savedUser && savedUser.user && window.cloudVerifySavedSession) {
                const verified = await window.cloudVerifySavedSession(savedUser.user);
                if (verified) {
                    loadLocalUserState(savedUser.user);
                    if (safeNum(verified.bestScore) > bestScore) bestScore = safeNum(verified.bestScore);
                    if (Array.isArray(verified.wrongIds)) wrongQuestionIds = Array.from(new Set([...wrongQuestionIds, ...verified.wrongIds]));
                    if (Array.isArray(verified.favorites)) favoriteModules = Array.from(new Set([...favoriteModules, ...verified.favorites]));
                    if (Array.isArray(verified.examHistory) && verified.examHistory.length > examHistory.length) examHistory = verified.examHistory;
                    if (Number.isInteger(verified.lastLesson) && verified.lastLesson >= 0) lastLessonIdx = verified.lastLesson;
                    if (safeNum(verified.streak) > userStreak) userStreak = safeNum(verified.streak);
                    saveLocalUserState();
                    enterApp({ ...savedUser, uid: verified.uid || '' }, true);
                } else {
                    localStorage.removeItem('tp_saved_session');
                }
            }

            setTimeout(hideSplashScreen, 2200);
        });

        window.addEventListener('popstate', () => {
            if (currentUser && !currentUser.isAdmin && currentScreenId !== 'screen-home') {
                clearInterval(timerInt);
                openScreen('screen-home', 'TAKTİK PUSULA', 'back', true);
            }
        });

        function goBackHome() {
            playFeedback('tap');
            clearInterval(timerInt);
            openScreen('screen-home', 'TAKTİK PUSULA', 'back', true);
        }

        function toggleTheme() {
            playFeedback('tap');
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                document.getElementById('theme-btn').innerText = 'BEYAZ MOD';
                setMetaThemeColor('#FFFFFF');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                document.getElementById('theme-btn').innerText = 'KOYU MOD';
                setMetaThemeColor('#0F1E36');
            }
        }

        function switchAuthTab(tab) {
            playFeedback('tap');
            document.querySelectorAll('.auth-tab').forEach(el => el.classList.remove('active'));
            document.getElementById('tab-' + tab).classList.add('active');
            document.getElementById('form-login').style.display = tab === 'login' ? 'block' : 'none';
            document.getElementById('form-register').style.display = tab === 'register' ? 'block' : 'none';
            document.getElementById('form-admin').style.display = tab === 'admin' ? 'block' : 'none';
            document.getElementById('auth-msg').innerText = '';
        }

        function showAuthMsg(msg, ok = false) {
            const box = document.getElementById('auth-msg');
            box.style.color = ok ? '#16a34a' : '#dc2626';
            box.innerText = msg;
        }
        window.showAuthMsgExternal = showAuthMsg;

        async function handleForgotPassword() {
            playFeedback('tap');
            const u = document.getElementById('login-user').value.trim().toLowerCase();
            if (!u || !u.includes('@')) {
                showAuthMsg('Şifre sıfırlama bağlantısı almak için yukarıdaki kutuya kayıtlı e-posta adresinizi yazın.');
                return;
            }
            try {
                await window.cloudRequestPasswordReset(u);
                showAuthMsg('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi. Bağlantıya dokunduğunuzda uygulama içinde yeni şifre ekranı açılacaktır.', true);
            } catch (e) {
                showAuthMsg(e.message || ('Hata: ' + (e.code || 'Gönderilemedi')));
            }
        }

        async function handleRegister() {
            playFeedback('tap');
            const name = document.getElementById('reg-name').value.trim();
            const user = document.getElementById('reg-user').value.trim().toLowerCase();
            const email = document.getElementById('reg-email').value.trim().toLowerCase();
            const pass = document.getElementById('reg-pass').value.trim();
            if (!name || !user || !email || !pass) return showAuthMsg('Lütfen tüm alanları doldurun.');
            if (!email.includes('@')) return showAuthMsg('Geçerli bir e-posta adresi girin.');
            if (pass.length < 6) return showAuthMsg('Şifre en az 6 karakter olmalıdır.');

            const res = await window.cloudRegister(name, user, email, pass);
            if (res.ok) {
                document.getElementById('reg-name').value = '';
                document.getElementById('reg-user').value = '';
                document.getElementById('reg-email').value = '';
                document.getElementById('reg-pass').value = '';
            }
            showAuthMsg(res.msg, res.ok);
        }

        async function handleLogin() {
            playFeedback('tap');
            const u = document.getElementById('login-user').value.trim().toLowerCase();
            const p = document.getElementById('login-pass').value.trim();
            const remember = document.getElementById('remember-me').checked;
            if (!u || !p) return showAuthMsg('E-posta adresi ve şifre girin.');

            if (!window.cloudLogin || !navigator.onLine) return showAuthMsg('Bağlantı yok. Giriş için internet gerekli.');
            const res = await window.cloudLogin(u, p);
            if (!res.ok) return showAuthMsg(res.msg, false);

            loadLocalUserState(res.cadet.user);
            if (safeNum(res.cadet.bestScore) > bestScore) bestScore = safeNum(res.cadet.bestScore);
            if (Array.isArray(res.cadet.wrongIds)) wrongQuestionIds = Array.from(new Set([...wrongQuestionIds, ...res.cadet.wrongIds]));
            if (Array.isArray(res.cadet.favorites)) favoriteModules = Array.from(new Set([...favoriteModules, ...res.cadet.favorites]));
            if (Array.isArray(res.cadet.examHistory) && res.cadet.examHistory.length > examHistory.length) examHistory = res.cadet.examHistory;
            if (Number.isInteger(res.cadet.lastLesson) && res.cadet.lastLesson >= 0) lastLessonIdx = res.cadet.lastLesson;

            const sessionObj = { uid: res.cadet.uid || '', name: res.cadet.name, user: res.cadet.user, role: 'ÖĞRENCİ // AKTİF', isAdmin: false };
            if (remember) localStorage.setItem('tp_saved_session', JSON.stringify(sessionObj));
            else localStorage.removeItem('tp_saved_session');
            enterApp(sessionObj);
        }

        async function handleAdminLogin() {
            playFeedback('tap');
            const p = document.getElementById('admin-pass').value.trim();
            if (!p) return showAuthMsg('Yönetici şifresini girin.');
            const valid = await window.verifyAdminPass(p);
            if (valid) {
                enterApp({ name: 'MKSN KOMUTA', user: 'ADMIN', role: 'YÖNETİCİ // KOMUTA', isAdmin: true });
            } else {
                showAuthMsg('Hatalı yönetici şifresi veya Firebase Auth kullanıcısı bulunamadı!');
            }
        }

        function enterApp(userObj, silent = false) {
            currentUser = userObj;
            document.getElementById('auth-screen').style.display = 'none';
            document.getElementById('app-shell').style.display = 'flex';

            if (currentUser.isAdmin) {
                document.getElementById('hdr-nav-student').style.display = 'none';
                document.getElementById('hdr-nav-admin').style.display = 'flex';
                renderAdmin();
                openScreen('screen-admin', 'YÖNETİCİ PANELİ', 'forward', true);
            } else {
                document.getElementById('hdr-nav-student').style.display = 'flex';
                document.getElementById('hdr-nav-admin').style.display = 'none';

                document.getElementById('welcome-student-name').innerText = 'HOŞGELDİN, ' + currentUser.name.toUpperCase();
                document.getElementById('prof-name').innerText = currentUser.name.toUpperCase();
                document.getElementById('prof-id').innerText = 'Okul Numarası: ' + currentUser.user.toUpperCase();
                document.getElementById('prof-role').innerText = currentUser.role;
                document.getElementById('prof-initials').innerText = currentUser.name.substring(0, 2).toUpperCase();

                updateDailyStreakAndBadges();
                updateProgressUI();
                const elStudy = document.getElementById('st-study-time');
                if (elStudy) elStudy.innerText = formatStudyTime(studyMinutes);
                startStudyTimer();
                renderLastLessonBanner();
                renderWrongBanner();
                renderProfileExtras();
                if (window.startStudentAccountGuard) window.startStudentAccountGuard(currentUser.user);
                if (window.startStudentFeedbackListener && currentUser.uid) window.startStudentFeedbackListener(currentUser.uid);
                if (!silent) syncAllUserProgress();
                openScreen('screen-home', 'TAKTİK PUSULA', 'forward', true);
            }
        }

        function handleBrandClick() {
            if (!currentUser) return;
            playFeedback('tap');
            if (currentUser.isAdmin) openScreen('screen-admin', 'YÖNETİCİ PANELİ', 'back', true);
            else if (currentScreenId !== 'screen-home') goBackHome();
        }

                        function clearLocalUserData(userObj) {
            if (userObj && userObj.user) {
                localStorage.removeItem(getUserStorageKey(userObj.user));
            }
            Object.keys(localStorage)
                .filter((k) => k.startsWith("tp_u_"))
                .forEach((k) => localStorage.removeItem(k));
        }

        async function logout() {
            playFeedback('tap');
            const prevUser = currentUser;
            if (window.cloudSignOutUser) await window.cloudSignOutUser();
            if (navigator.onLine) clearLocalUserData(prevUser);
            currentUser = null;
            localStorage.removeItem('tp_saved_session');
            clearInterval(timerInt);
            clearInterval(studyTimerInt);
            document.getElementById('app-shell').style.display = 'none';
            document.getElementById('auth-screen').style.display = 'flex';
            document.getElementById('login-pass').value = '';
            document.getElementById('admin-pass').value = '';
            showAuthMsg('Güvenli çıkış yapıldı. Çevrimdışı modda yalnızca önceden açılan dersler görüntülenebilir.', true);
        }

        
        window.forceLogoutFromGuard = logout;

        function triggerRadarScan() {
            const radar = document.getElementById('header-radar');
            if (!radar) return;
            radar.classList.remove('scanning');
            void radar.offsetWidth;
            radar.classList.add('scanning');
        }

        function openScreen(id, title, direction = 'forward', skipHistory = false) {
            triggerRadarScan();
            if (!skipHistory && id !== 'screen-home' && id !== 'screen-admin') {
                try { history.pushState({ screen: id }, ''); } catch (e) {}
            }
            currentScreenId = id;
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active', 'slide-forward', 'slide-back'));
            const target = document.getElementById(id);
            void target.offsetWidth;
            target.classList.add('active', direction === 'back' ? 'slide-back' : 'slide-forward');
            document.getElementById('hdr-title').innerText = title;

            if (currentUser && !currentUser.isAdmin) {
                document.getElementById('btn-hdr-back').style.display = id === 'screen-home' ? 'none' : 'inline-block';
            }
            if (id === 'screen-admin') renderAdmin();
            if (id === 'screen-home') {
                renderLastLessonBanner();
                renderWrongBanner();
            }
            if (id === 'screen-profile') renderProfileExtras();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // ================= DERS EKRANI & FLASHCARD =================
        function toggleAccCard(el) {
            playFeedback('tap');
            const card = el.closest('.acc-card');
            if (card) card.classList.toggle('open');
        }

        function renderSectionCard(sec, index) {
            const isOpen = index === 0 ? 'open' : '';
            const specsHtml = (sec.specs && sec.specs.length > 0)
                ? `<div class="tech-table">${sec.specs.map(s => `<div class="tech-row"><span class="tech-key">${esc(s.k)}</span><span class="tech-val">${esc(s.v)}</span></div>`).join('')}</div>`
                : '';
            const bulletsHtml = (sec.bullets && sec.bullets.length > 0)
                ? `<ul class="bullet-list">${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`
                : '';

            return `
                <div class="acc-card ${isOpen} stagger-item stagger-${Math.min(index + 2, 8)}">
                    <div class="acc-header" onclick="toggleAccCard(this)">
                        <div>
                            <div class="acc-badge">${esc(sec.badge || 'ALT BAŞLIK')}</div>
                            <div class="acc-title">${esc(sec.title)}</div>
                        </div>
                        <span class="acc-arrow">▼</span>
                    </div>
                    <div class="acc-body">
                        ${sec.text ? `<p>${esc(sec.text)}</p>` : ''}
                        ${specsHtml}
                        ${bulletsHtml}
                    </div>
                </div>
            `;
        }

        function openLesson(idx) {
            playFeedback('tap');
            lastLessonIdx = idx;
            saveLocalUserState();

            const item = lessons[idx];
            const dynamicCards = (window.getCloudLessonCards ? window.getCloudLessonCards() : [])
                .filter(c => Number(c.modIdx) === idx);
            const allSections = [...item.sections, ...dynamicCards];
            const container = document.getElementById('lesson-container');

            const flashItems = [];
            allSections.forEach(sec => {
                (sec.specs || []).forEach(sp => flashItems.push({ q: sp.k, a: sp.v }));
            });

            const modQuestions = allQuizQuestions.filter(q => Number(q.mod) === idx);
            const isFav = favoriteModules.includes(idx);

            container.innerHTML = `
                <div class="lesson-hero stagger-item stagger-1">
                    <div style="font-family:var(--font-display); font-size:24px; line-height:1.15;">${esc(item.title)}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                        <span class="lesson-tag">${esc(item.tag)} • ${allSections.length} BÖLÜM</span>
                        <button class="fav-star-btn ${isFav ? 'active' : ''}" onclick="toggleFavoriteModule(${idx})">${isFav ? '★ FAVORİLERDE' : '☆ FAVORİLERE EKLE'}</button>
                    </div>
                </div>
                ${item.quote ? `<div class="quote-box stagger-item stagger-1">${esc(item.quote)}</div>` : ''}
                ${allSections.map((sec, i) => renderSectionCard(sec, i)).join('')}
                ${flashItems.length > 0 ? `<button class="btn-outline" style="border-color:var(--gold); color:var(--gold);" onclick="startFlashcards(${idx})">BİLGİ KARTLARI (FLASHCARD • ${flashItems.length} KART)</button>` : ''}
                ${modQuestions.length > 0 ? `<button class="btn-gold" onclick="startModuleMiniQuiz(${idx})">BU MODÜLÜN MİNİ SINAVI (${Math.min(5, modQuestions.length)} SORU)</button>` : ''}
                <button class="btn-primary" style="margin-top:8px;" onclick="completeLesson(${idx})">DERSİ TAMAMLA VE DEVAM ET →</button>
            `;
            openScreen('screen-lesson', item.code, 'forward');
        }

        let fcDeck = [], fcIdx = 0, fcFlipped = false, fcKnown = 0, fcModIdx = 0;

        function startFlashcards(modIdx) {
            playFeedback('tap');
            fcModIdx = modIdx;
            const item = lessons[modIdx];
            const dynamicCards = (window.getCloudLessonCards ? window.getCloudLessonCards() : [])
                .filter(c => Number(c.modIdx) === modIdx);
            const allSections = [...item.sections, ...dynamicCards];
            fcDeck = [];
            allSections.forEach(sec => (sec.specs || []).forEach(sp => fcDeck.push({ q: sp.k, a: sp.v })));
            fcIdx = 0;
            fcFlipped = false;
            fcKnown = 0;
            openScreen('screen-flashcards', 'BİLGİ KARTLARI', 'forward');
            renderFlashcard();
        }

        function renderFlashcard() {
            const box = document.getElementById('flashcard-container');
            if (fcIdx >= fcDeck.length) {
                box.innerHTML = `
                    <div class="question-box" style="text-align:center;">
                        <div class="q-label">KART ÇALIŞMASI TAMAMLANDI</div>
                        <div style="font-family:var(--font-display); font-size:32px; margin:10px 0;">${fcKnown} / ${fcDeck.length} BİLDİNİZ</div>
                    </div>
                    <button class="btn-primary" onclick="startFlashcards(${fcModIdx})">KARTLARI TEKRARLA</button>
                    <button class="btn-outline" onclick="openLesson(${fcModIdx})">DERSE DÖN</button>
                `;
                return;
            }
            const card = fcDeck[fcIdx];
            box.innerHTML = `
                <div class="quiz-top-meta">
                    <span>KART ${fcIdx + 1} / ${fcDeck.length}</span>
                    <span>DOKUNARAK ÇEVİR</span>
                </div>
                <div class="flashcard-box" onclick="fcFlipped = !fcFlipped; playFeedback('tap'); renderFlashcard();">
                    <div class="q-label">${fcFlipped ? 'CEVAP / TANIM' : 'KAVRAM / TERİM'}</div>
                    <div class="q-text" style="font-size:18px;">${esc(fcFlipped ? card.a : card.q)}</div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                    <button class="btn-outline" style="border-color:#dc2626; color:#dc2626;" onclick="fcDeck.push(fcDeck[fcIdx]); fcIdx++; fcFlipped=false; playFeedback('wrong'); renderFlashcard();">BİLEMEDİM</button>
                    <button class="btn-primary" style="background-color:#16a34a;" onclick="fcKnown++; fcIdx++; fcFlipped=false; playFeedback('correct'); renderFlashcard();">BİLDİM ✓</button>
                </div>
                <button class="btn-outline" style="margin-top:12px;" onclick="openLesson(${fcModIdx})">DERSE DÖN</button>
            `;
        }

        function completeLesson(idx) {
            playFeedback('correct');
            if (!completedModules.includes(idx)) {
                completedModules.push(idx);
            }
            updateDailyStreakAndBadges();
            updateProgressUI();
            syncAllUserProgress();
            goBackHome();
        }

        function updateProgressUI() {
            const count = safeNum(completedModules.length);
            const totalMods = lessons.length;
            const pct = Math.round((count / totalMods) * 100);
            document.getElementById('prog-pct').innerText = pct + '%';
            document.getElementById('prog-bar').style.width = pct + '%';
            document.getElementById('prog-text').innerText = `${count} / ${totalMods} MODÜL TAMAMLANDI`;
            document.getElementById('st-mods').innerText = `${count} / ${totalMods} MODÜL (${pct}%)`;
            document.getElementById('st-score').innerText = `${safeNum(bestScore)} PUAN`;
            document.getElementById('st-exams').innerText = safeNum(examCount);
        }

        // ================= LİDERLİK TABLOSU =================
        function openLeaderboard() {
            playFeedback('tap');
            renderLeaderboard();
            openScreen('screen-leaderboard', 'LİDERLİK TABLOSU', 'forward');
        }

        window.renderLeaderboard = function() {
            const container = document.getElementById('leaderboard-list');
            if (!container) return;
            const list = [...(window.getCloudLeaderboard ? window.getCloudLeaderboard() : [])]
                .sort((a, b) => (safeNum(b.bestScore) - safeNum(a.bestScore)) || (safeNum(b.completedCount) - safeNum(a.completedCount)));

            if (list.length === 0) {
                container.innerHTML = '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz sıralamaya giren onaylı öğrenci bulunmuyor.</p></div>';
                return;
            }

            container.innerHTML = list.map((c, idx) => `
                <div class="cadet-row">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="rank-badge ${idx < 3 ? 'top-rank' : ''}">${idx + 1}</div>
                        <div>
                            <div style="font-size:13px; font-weight:800;">${esc(String(c.name || '').toUpperCase())}</div>
                            <div style="font-size:11px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${safeNum(c.completedCount)}/${lessons.length} Modül</div>
                        </div>
                    </div>
                    <div style="font-family:var(--font-display); font-size:18px; color:var(--gold);">${safeNum(c.bestScore)} PUAN</div>
                </div>
            `).join('');
        };

        // ================= SINAV SİSTEMİ =================
        let qIdx = 0, qScore = 0, timerInt = null, secondsLeft = 600, perQuestionTimer = false, quizMode = 'general';
        let moduleResults = {};

        function openQuizSetup() {
            playFeedback('tap');
            const box = document.getElementById('quiz-container');
            box.innerHTML = `
                <div class="question-box stagger-item stagger-1">
                    <div class="q-label">SINAV AYARLARI</div>
                    <div class="q-text" style="margin-bottom:12px;">DİNAMİK DENEME SINAVI</div>
                    <p style="font-size:12.5px; color:var(--text-secondary); margin-bottom:12px;">Havuzdaki <strong>${allQuizQuestions.length}</strong> sorudan en fazla 10 soru seçilir.</p>
                    <label for="sel-quiz-topic" style="display:block; font-size:12.5px; margin-bottom:6px;">Konu seç</label>
                    <select id="sel-quiz-topic" style="width:100%; padding:10px; margin-bottom:12px; font-size:13px; color:var(--text-primary, #fff); background:#0b1a2e; border:1px solid var(--gold); border-radius:8px;">
                        <option value="">Tüm konular (karışık)</option>
                        ${lessons.map((l, i) => `<option value="${i}">${esc(l.title)} (${allQuizQuestions.filter(q => Number(q.mod) === i).length} soru)</option>`).join('')}
                    </select>
                    <label class="remember-row" style="margin-bottom:0; justify-content:flex-start;">
                        <input type="checkbox" id="chk-per-q-timer">
                        <span>Soru başına 30 saniye kronometre (Zorlu Mod)</span>
                    </label>
                </div>
                <button class="btn-primary stagger-item stagger-2" onclick="startQuiz('general', null)">SINAVI BAŞLAT →</button>
                <button class="btn-outline stagger-item stagger-3" onclick="goBackHome()">ANA MENÜYE DÖN</button>
            `;
            openScreen('screen-quiz', 'SINAV HAZIRLIĞI', 'forward');
        }

        function startModuleMiniQuiz(modIdx) { startQuiz('mini', modIdx); }
        function startWrongQuestionsQuiz() { startQuiz('wrong', null); }

        function startQuiz(mode = 'general', modIdx = null) {
            playFeedback('tap');
            const sel = document.getElementById('sel-quiz-topic');
            if (mode === 'general' && sel && sel.value !== '') { mode = 'topic'; modIdx = Number(sel.value); }
            quizMode = mode;
            const chk = document.getElementById('chk-per-q-timer');
            perQuestionTimer = chk ? chk.checked : false;
            qIdx = 0;
            qScore = 0;
            moduleResults = {};

            if (mode === 'mini' && modIdx !== null) {
                activeSessionQuestions = allQuizQuestions.filter(q => Number(q.mod) === modIdx).sort(() => Math.random() - 0.5).slice(0, 5);
            } else if (mode === 'topic') {
                activeSessionQuestions = allQuizQuestions.filter(q => Number(q.mod) === modIdx).sort(() => Math.random() - 0.5).slice(0, 10);
            } else if (mode === 'wrong') {
                activeSessionQuestions = allQuizQuestions.filter(q => wrongQuestionIds.includes(q.id));
            } else {
                activeSessionQuestions = [...allQuizQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
            }

            if (activeSessionQuestions.length === 0) {
                alert('Bu kategoride çözülecek soru bulunamadı.');
                return;
            }

            clearInterval(timerInt);
            openScreen('screen-quiz', mode === 'wrong' ? 'YANLIŞLARIMI TEKRAR ÇÖZ' : (mode === 'mini' ? 'MODÜL MİNİ SINAVI' : (mode === 'topic' ? 'KONU TESTİ' : 'DİNAMİK DENEME SINAVI')), 'forward');
            startQuizClock();
            renderQuestion();
        }

        function startQuizClock() {
            clearInterval(timerInt);
            secondsLeft = perQuestionTimer ? 30 : 600;
            timerInt = setInterval(() => {
                secondsLeft--;
                if (secondsLeft <= 0) {
                    if (perQuestionTimer) {
                        qIdx++;
                        secondsLeft = 30;
                        renderQuestion();
                    } else {
                        clearInterval(timerInt);
                        qIdx = activeSessionQuestions.length;
                        renderQuestion();
                    }
                } else {
                    const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
                    const s = (secondsLeft % 60).toString().padStart(2, '0');
                    const el = document.getElementById('quiz-timer');
                    if (el) el.innerText = `${m}:${s}`;
                }
            }, 1000);
        }

        function shuffleOptions(q) {
            const items = q.opts.map((o, i) => ({ text: String(o).replace(/^\s*[A-D]\)\s*/, ''), correct: i === q.ans }));
            for (let i = items.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [items[i], items[j]] = [items[j], items[i]];
            }
            return { ...q, opts: items.map((it, i) => 'ABCD'[i] + ') ' + it.text), ans: items.findIndex(it => it.correct) };
        }

        function renderQuestion() {
            const box = document.getElementById('quiz-container');
            const totalQ = activeSessionQuestions.length;
            if (qIdx >= totalQ) {
                clearInterval(timerInt);
                const pctTotal = totalQ > 0 ? Math.round((qScore / totalQ) * 100) : 0;
                const nowStr = new Date().toLocaleDateString('tr-TR');
                const modeLabel = quizMode === 'wrong' ? 'Yanlışlarım' : (quizMode === 'mini' ? 'Mini Test' : (quizMode === 'topic' ? 'Konu Testi' : 'Deneme'));
                examHistory = [{ date: nowStr, label: modeLabel, score: qScore, total: totalQ, pct: pctTotal }, ...examHistory].slice(0, 15);

                if (quizMode === 'general') {
                    examCount++;
                    const earnedPoints = Math.min(100, safeNum(qScore * 10));
                    if (earnedPoints > bestScore) bestScore = earnedPoints;
                }
                updateDailyStreakAndBadges();
                updateProgressUI();
                syncAllUserProgress();
                renderWrongBanner();

                let breakdownHtml = '';
                let weakestName = '';
                let lowestPct = 101;
                Object.keys(moduleResults).forEach(mKey => {
                    const st = moduleResults[mKey];
                    const pct = Math.round((st.correct / st.total) * 100);
                    const name = modShortNames[Number(mKey)] || 'Genel';
                    if (pct < lowestPct) { lowestPct = pct; weakestName = name; }
                    breakdownHtml += `<div class="spec-line"><span>${esc(name)}</span><strong>${st.correct}/${st.total} (%${pct})</strong></div>`;
                });

                box.innerHTML = `
                    <div class="question-box stagger-item stagger-1" style="text-align:center;">
                        <div class="q-label">DEĞERLENDİRME SONUCU</div>
                        <div style="font-family:var(--font-display); font-size:36px; color:var(--navy-deep); margin:10px 0;">${safeNum(qScore)} / ${totalQ} DOĞRU</div>
                        <p style="font-size:13px; color:var(--text-secondary);">En Yüksek Skor: <strong>${safeNum(bestScore)} Puan</strong></p>
                        ${weakestName && lowestPct < 100 ? `<p style="font-size:12px; color:#dc2626; font-weight:700; margin-top:6px;">Tekrar Edilmesi Önerilen Konu: ${esc(weakestName)} (%${lowestPct})</p>` : ''}
                    </div>
                    ${breakdownHtml ? `<div class="content-box stagger-item stagger-2"><h3>KONU BAZLI BAŞARI ANALİZİ</h3>${breakdownHtml}</div>` : ''}
                    <button class="btn-primary stagger-item stagger-2" onclick="openQuizSetup()">YENİ SINAV BAŞLAT</button>
                    <button class="btn-outline stagger-item stagger-3" onclick="goBackHome()">ANA MENÜYE DÖN</button>
                `;
                return;
            }

            if (perQuestionTimer) startQuizClock();
            const q = shuffleOptions(activeSessionQuestions[qIdx]);
            const pct = Math.round(((qIdx + 1) / totalQ) * 100);
            box.innerHTML = `
                <div class="quiz-top-meta">
                    <span>SORU ${String(qIdx + 1).padStart(2, '0')} / ${String(totalQ).padStart(2, '0')}</span>
                    <span class="timer-pill" id="quiz-timer">${perQuestionTimer ? '00:30' : '10:00'}</span>
                </div>
                <div class="progress-track" style="margin-bottom:16px;">
                    <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <div class="question-box stagger-item stagger-1">
                    <div class="q-label">${esc(modShortNames[Number(q.mod)] || 'GENEL')} • SORU ${String(qIdx + 1).padStart(2, '0')}</div>
                    <div class="q-text">${esc(q.q)}</div>
                </div>
                <div id="opts-wrap"></div>
                <div id="exp-wrap"></div>
                <button class="btn-primary" id="btn-next-q" style="display:none; margin-top:6px;" onclick="qIdx++; playFeedback('tap'); triggerRadarScan(); renderQuestion();">SONRAKİ SORU →</button>
            `;

            const wrap = document.getElementById('opts-wrap');
            q.opts.forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.className = `opt-btn stagger-item stagger-${i + 2}`;
                btn.innerHTML = `<span>${esc(opt)}</span><span></span>`;
                btn.onclick = () => {
                    if (perQuestionTimer) clearInterval(timerInt);
                    const mKey = String(q.mod !== undefined ? q.mod : 0);
                    if (!moduleResults[mKey]) moduleResults[mKey] = { correct: 0, total: 0 };
                    moduleResults[mKey].total++;

                    document.querySelectorAll('.opt-btn').forEach((b, idx) => {
                        b.disabled = true;
                        if (idx === q.ans) {
                            b.classList.add('correct');
                            b.lastElementChild.innerHTML = '✓';
                        }
                    });
                    if (i === q.ans) {
                        playFeedback('correct');
                        qScore++;
                        moduleResults[mKey].correct++;
                        if (q.id && wrongQuestionIds.includes(q.id)) {
                            wrongQuestionIds = wrongQuestionIds.filter(id => id !== q.id);
                            saveLocalUserState();
                        }
                    } else {
                        playFeedback('wrong');
                        btn.classList.add('wrong');
                        btn.lastElementChild.innerHTML = '✕';
                        if (q.id && !wrongQuestionIds.includes(q.id)) {
                            wrongQuestionIds.push(q.id);
                            saveLocalUserState();
                        }
                        if (window.cloudRecordWrongQuestionStat) {
                            window.cloudRecordWrongQuestionStat(q.id || q.q.slice(0, 30), q.q);
                        }
                    }
                    if (q.exp) {
                        document.getElementById('exp-wrap').innerHTML = `<div class="exp-box"><strong>AÇIKLAMA:</strong> ${esc(q.exp)}</div>`;
                    }
                    document.getElementById('btn-next-q').style.display = 'block';
                };
                wrap.appendChild(btn);
            });
        }

        // ================= ÖĞRENCİ GERİ BİLDİRİM =================
        async function sendStudentFeedback() {
            playFeedback('tap');
            const input = document.getElementById('feedback-input');
            const msg = input.value.trim();
            if (!msg || !currentUser) return;
            try {
                await window.cloudSendFeedback(currentUser.name, currentUser.user, msg);
                input.value = '';
                alert('Bildiriminiz komuta merkezine iletildi.');
            } catch (e) {
                alert('Bildirim gönderilemedi: ' + (e.code || e.message));
            }
        }

        window.renderStudentFeedbacks = function() {
            const box = document.getElementById('student-my-feedbacks');
            if (!box) return;
            const list = window.getMyStudentFeedbacks ? window.getMyStudentFeedbacks() : [];
            if (list.length === 0) {
                box.innerHTML = '';
                return;
            }
            box.innerHTML = list.map(f => `
                <div style="border-top:1px solid var(--border-subtle); padding-top:8px; margin-top:8px; font-size:12px;">
                    <div style="font-weight:700;">Siz (${esc(f.time || '')}): ${esc(f.message)}</div>
                    ${f.adminReply ? `<div style="color:var(--gold); font-weight:800; margin-top:4px;">Komuta Cevabı: ${esc(f.adminReply)}</div>` : '<div style="font-size:11px; color:var(--text-secondary);">Henüz yanıtlanmadı</div>'}
                </div>
            `).join('');
        };

        // ================= CANLI YÖNETİCİ PANELİ =================
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const id = btn.getAttribute('data-id');
            if (!id) return;
            if (action === 'approve-cadet') approveCadet(id);
            else if (action === 'freeze-cadet') freezeCadet(id);
            else if (action === 'edit-cadet') editCadetPrompt(id);
            else if (action === 'delete-cadet') deleteCadet(id);
            else if (action === 'edit-card') startEditLessonCard(id);
            else if (action === 'delete-card') removeCloudLessonCard(id);
            else if (action === 'edit-q') startEditQuestion(id);
            else if (action === 'delete-q') removeCloudQuestion(id);
            else if (action === 'delete-fb') removeFeedback(id);
            else if (action === 'reply-fb') replyFeedbackPrompt(id);
        });

        function switchAdminTab(tab) {
            playFeedback('tap');
            document.querySelectorAll('.admin-sub-tab').forEach(el => el.classList.remove('active'));
            document.getElementById('admtab-' + tab).classList.add('active');
            document.getElementById('admin-sec-cadets').style.display = tab === 'cadets' ? 'block' : 'none';
            document.getElementById('admin-sec-lessons').style.display = tab === 'lessons' ? 'block' : 'none';
            document.getElementById('admin-sec-questions').style.display = tab === 'questions' ? 'block' : 'none';
            document.getElementById('admin-sec-messages').style.display = tab === 'messages' ? 'block' : 'none';
            if (tab === 'messages' && window.fetchFeedbacksDirect) window.fetchFeedbacksDirect();
        }

        async function refreshFeedbacksNow() {
            playFeedback('tap');
            if (window.fetchFeedbacksDirect) await window.fetchFeedbacksDirect();
        }

        window.renderAdmin = function() {
            const list = window.getCloudCadets ? window.getCloudCadets() : [];
            const pending = list.filter(c => c.status === 'pending');
            const activeOrFrozen = list.filter(c => c.status === 'approved' || c.status === 'frozen');

            document.getElementById('adm-approved-num').innerText = list.filter(c => c.status === 'approved').length;
            document.getElementById('adm-pending-num').innerText = pending.length;

            const pDiv = document.getElementById('adm-pending-list');
            pDiv.innerHTML = pending.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Onay bekleyen kayıt talebi bulunmuyor.</p></div>'
                : pending.map(c => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:13px; font-weight:800;">${esc(String(c.name || '').toUpperCase())}</div>
                            <div style="font-size:11px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${esc(c.email || '')} • ${esc(c.time)}</div>
                        </div>
                        <div style="display:flex; gap:6px;">
                            <button class="btn-mini-gold" data-action="approve-cadet" data-id="${esc(c.user)}">ONAYLA</button>
                            <button class="btn-mini-red" data-action="delete-cadet" data-id="${esc(c.user)}">REDDET</button>
                        </div>
                    </div>
                `).join('');

            const aDiv = document.getElementById('adm-approved-list');
            aDiv.innerHTML = activeOrFrozen.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz onaylı öğrenci bulunmuyor.</p></div>'
                : activeOrFrozen.map((c, idx) => {
                    const isFrozen = c.status === 'frozen';
                    return `
                        <div class="cadet-row" style="flex-direction:column; align-items:stretch; ${isFrozen ? 'border-color:#dc2626;' : ''}">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <div>
                                    <div style="font-size:13px; font-weight:800;">${idx + 1}. ${esc(c.name)} ${isFrozen ? '<span style="color:#dc2626;">[DONDURULMUŞ]</span>' : ''}</div>
                                    <div style="font-size:11px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${safeNum(c.completedCount)}/${lessons.length} Modül • ${safeNum(c.bestScore)} Puan • ${formatStudyTime(c.studyMinutes)}</div>
                                </div>
                                <div style="display:flex; gap:4px; flex-wrap:wrap; justify-content:flex-end;">
                                    <button class="btn-mini-amber" data-action="edit-cadet" data-id="${esc(c.user)}">DÜZENLE</button>
                                    ${isFrozen
                                        ? `<button class="btn-mini-gold" data-action="approve-cadet" data-id="${esc(c.user)}">AKTİFLEŞTİR</button>`
                                        : `<button class="btn-mini-amber" data-action="freeze-cadet" data-id="${esc(c.user)}">DONDUR</button>`}
                                    <button class="btn-mini-red" data-action="delete-cadet" data-id="${esc(c.user)}">SİL</button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

            if (window.renderAdminLessonCards) window.renderAdminLessonCards();
            if (window.renderAdminQuestions) window.renderAdminQuestions();
            if (window.renderHardestQuestions) window.renderHardestQuestions();
            if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
            if (window.renderAuditLogs) window.renderAuditLogs();
            if (window.renderNoticeHistory) window.renderNoticeHistory();
        };

        async function approveAllPendingCadets() {
            playFeedback('correct');
            const list = (window.getCloudCadets ? window.getCloudCadets() : []).filter(c => c.status === 'pending');
            if (list.length === 0) return alert('Onay bekleyen öğrenci yok.');
            for (const c of list) await window.cloudApproveCadet(c.user);
            alert(`${list.length} öğrenci toplu olarak onaylandı!`);
        }

        async function editCadetPrompt(user) {
            playFeedback('tap');
            const cadet = (window.getCloudCadets ? window.getCloudCadets() : []).find(c => c.user === user);
            const nextName = prompt('Öğrencinin yeni Ad Soyad bilgisini girin:', cadet ? cadet.name : '');
            if (!nextName || !nextName.trim()) return;
            try { await window.cloudEditCadetName(user, nextName); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function freezeCadet(user) {
            playFeedback('tap');
            try { await window.cloudFreezeCadet(user); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        window.renderNoticeHistory = function() {
            const box = document.getElementById('notice-history-box');
            if (!box) return;
            const hist = window.getNoticeHistory ? window.getNoticeHistory() : [];
            if (hist.length === 0) { box.innerHTML = ''; return; }
            box.innerHTML = `<div class="content-box" style="padding:10px 12px;"><div style="font-size:10px; font-weight:800; color:var(--gold); margin-bottom:6px;">DUYURU GEÇMİŞİ</div>${hist.slice(0, 4).map(h => `<div style="font-size:11px; border-bottom:1px solid var(--border-subtle); padding:4px 0;"><strong>${esc(h.time)}:</strong> ${esc(h.text)}</div>`).join('')}</div>`;
        };

        window.renderAuditLogs = function() {
            const box = document.getElementById('adm-audit-list');
            if (!box) return;
            const logs = (window.getCloudAuditLogs ? window.getCloudAuditLogs() : []).slice(0, 12);
            box.innerHTML = logs.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz yönetici işlem kaydı bulunmuyor.</p></div>'
                : `<div class="content-box" style="padding:10px 12px;">${logs.map(l => `<div style="font-size:11px; border-bottom:1px solid var(--border-subtle); padding:5px 0;"><strong>${esc(l.time)}:</strong> ${esc(l.action)}</div>`).join('')}</div>`;
        };

        window.renderAdminLessonCards = function() {
            const cList = window.getCloudLessonCards ? window.getCloudLessonCards() : [];
            const countEl = document.getElementById('cloud-cards-count');
            const box = document.getElementById('adm-cards-list');
            if (countEl) countEl.innerText = cList.length;
            if (!box) return;

            box.innerHTML = cList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz buluta eklenmiş özel modül kartı yok.</p></div>'
                : cList.map((item) => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:10px; font-weight:800; color:var(--gold);">${esc(modShortNames[item.modIdx] || 'MODÜL')} • ${esc(item.badge || '')}</div>
                            <div style="font-size:12.5px; font-weight:800;">${esc(item.title)}</div>
                        </div>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                            <button class="btn-mini-amber" data-action="edit-card" data-id="${esc(item.id)}">DÜZENLE</button>
                            <button class="btn-mini-red" data-action="delete-card" data-id="${esc(item.id)}">SİL</button>
                        </div>
                    </div>
                `).join('');
        };

        function startEditLessonCard(id) {
            playFeedback('tap');
            const item = (window.getCloudLessonCards ? window.getCloudLessonCards() : []).find(c => c.id === id);
            if (!item) return;
            document.getElementById('edit-card-id').value = item.id;
            document.getElementById('new-card-mod').value = String(item.modIdx || 0);
            document.getElementById('new-card-badge').value = item.badge || '';
            document.getElementById('new-card-title').value = item.title || '';
            document.getElementById('new-card-text').value = item.text || '';
            document.getElementById('new-card-specs').value = (item.specs || []).map(s => `${s.k}: ${s.v}`).join('\n');
            document.getElementById('new-card-bullets').value = (item.bullets || []).join('\n');
            document.getElementById('lesson-form-heading').innerText = 'MODÜL KARTINI DÜZENLE';
            document.getElementById('btn-save-card').innerText = 'DEĞİŞİKLİKLERİ KAYDET';
            document.getElementById('btn-cancel-edit-card').style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function resetLessonCardForm() {
            document.getElementById('edit-card-id').value = '';
            document.getElementById('new-card-badge').value = '';
            document.getElementById('new-card-title').value = '';
            document.getElementById('new-card-text').value = '';
            document.getElementById('new-card-specs').value = '';
            document.getElementById('new-card-bullets').value = '';
            document.getElementById('lesson-form-heading').innerText = 'MODÜLE YENİ BİLGİ KARTI EKLE (CANLI)';
            document.getElementById('btn-save-card').innerText = 'KARTI MODÜLE CANLI EKLE';
            document.getElementById('btn-cancel-edit-card').style.display = 'none';
        }

        async function saveCloudLessonCard() {
            playFeedback('tap');
            const editId = document.getElementById('edit-card-id').value.trim();
            const modIdx = parseInt(document.getElementById('new-card-mod').value);
            const badge = document.getElementById('new-card-badge').value.trim() || 'EK BİLGİ';
            const title = document.getElementById('new-card-title').value.trim();
            const text = document.getElementById('new-card-text').value.trim();
            const specsRaw = document.getElementById('new-card-specs').value.trim();
            const bulletsRaw = document.getElementById('new-card-bullets').value.trim();

            if (!title || (!text && !specsRaw && !bulletsRaw)) { alert('Lütfen en az alt başlık ve açıklama/özellik girin.'); return; }

            const specs = specsRaw ? specsRaw.split('\n').map(line => {
                const parts = line.split(':');
                if (parts.length < 2) return null;
                return { k: parts[0].trim(), v: parts.slice(1).join(':').trim() };
            }).filter(Boolean) : [];

            const bullets = bulletsRaw ? bulletsRaw.split('\n').map(l => l.trim()).filter(Boolean) : [];

            try {
                if (editId) {
                    await window.cloudUpdateLessonCard(editId, { modIdx, badge, title, text, specs, bullets });
                    alert('Modül kartı güncellendi!');
                } else {
                    await window.cloudAddLessonCard({ modIdx, badge, title, text, specs, bullets });
                    alert('Yeni bilgi kartı ilgili modüle canlı olarak eklendi!');
                }
                resetLessonCardForm();
            } catch (e) { alert('Hata detayı: ' + (e.code || e.message)); }
        }

        async function removeCloudLessonCard(id) {
            playFeedback('tap');
            try { await window.cloudDeleteLessonCard(id); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        let parsedBulkLessons = [];

        function previewBulkLessons() {
            playFeedback('tap');
            const raw = document.getElementById('bulk-lesson-input').value.trim();
            const box = document.getElementById('bulk-lesson-preview');
            parsedBulkLessons = [];
            if (!raw) {
                box.innerHTML = '<div style="font-size:12px; color:#dc2626;">Metin alanı boş.</div>';
                return;
            }
            try {
                const arr = JSON.parse(raw);
                if (!Array.isArray(arr) || arr.length === 0) throw new Error('Dizi formatında değil.');
                arr.forEach(item => {
                    if (!item.title) return;
                    const modIdx = safeNum(item.modIdx !== undefined ? item.modIdx : item.mod) % 7;
                    const badge = String(item.badge || item.tag || 'EK BİLGİ').trim();
                    const title = String(item.title || '').trim();
                    const text = String(item.text || item.desc || '').trim();
                    const specs = Array.isArray(item.specs) ? item.specs.map(s => {
                        if (typeof s === 'object' && s !== null && s.k !== undefined) {
                            return { k: String(s.k).trim(), v: String(s.v || '').trim() };
                        }
                        const parts = String(s).split(':');
                        if (parts.length < 2) return null;
                        return { k: parts[0].trim(), v: parts.slice(1).join(':').trim() };
                    }).filter(Boolean) : [];
                    const bullets = Array.isArray(item.bullets)
                        ? item.bullets.map(b => String(b).trim()).filter(Boolean)
                        : (Array.isArray(item.items) ? item.items.map(b => String(b).trim()).filter(Boolean) : []);
                    parsedBulkLessons.push({ modIdx, badge, title, text, specs, bullets });
                });
            } catch (e) {
                box.innerHTML = `<div style="font-size:12px; color:#dc2626;">JSON biçimi hatalı: ${esc(e.message)}</div>`;
                return;
            }

            if (parsedBulkLessons.length === 0) {
                box.innerHTML = '<div style="font-size:12px; color:#dc2626;">Geçerli formatta konu kartı bulunamadı.</div>';
                return;
            }
            box.innerHTML = `
                <div style="font-size:12px; font-weight:800; color:#16a34a; margin-bottom:6px;">${parsedBulkLessons.length} konu kartı hazırlandı:</div>
                ${parsedBulkLessons.slice(0, 6).map((item, i) => `<div style="font-size:11px; margin-bottom:4px;">${i + 1}. [${esc(modShortNames[item.modIdx] || 'MODÜL')}] ${esc(item.title)}</div>`).join('')}
                <button class="btn-gold" onclick="commitBulkLessons()">ONAYLA VE TÜMÜNÜ YÜKLE (${parsedBulkLessons.length})</button>
            `;
        }

        async function commitBulkLessons() {
            playFeedback('correct');
            try {
                for (const item of parsedBulkLessons) await window.cloudAddLessonCard(item);
                document.getElementById('bulk-lesson-input').value = '';
                document.getElementById('bulk-lesson-preview').innerHTML = '';
                alert(`${parsedBulkLessons.length} konu anlatımı kartı başarıyla modüllere eklendi!`);
                parsedBulkLessons = [];
            } catch (e) {
                alert('Yükleme hatası: ' + (e.code || e.message));
            }
        }

        let parsedBulkQuestions = [];

        function previewBulkQuestions() {
            playFeedback('tap');
            const raw = document.getElementById('bulk-q-input').value.trim();
            const box = document.getElementById('bulk-q-preview');
            parsedBulkQuestions = [];
            if (!raw) { box.innerHTML = '<div style="font-size:12px; color:#dc2626;">Metin alanı boş.</div>'; return; }
            if (raw.startsWith('[')) {
                try {
                    const arr = JSON.parse(raw);
                    arr.forEach(item => {
                        if (item.q && Array.isArray(item.opts) && item.opts.length === 4) {
                            parsedBulkQuestions.push({
                                mod: safeNum(item.mod) % 7,
                                q: String(item.q).trim(),
                                opts: item.opts.map(o => String(o).trim()),
                                ans: Math.min(3, safeNum(item.ans)),
                                exp: String(item.exp || '').trim()
                            });
                        }
                    });
                } catch (e) { box.innerHTML = '<div style="font-size:12px; color:#dc2626;">JSON biçimi hatalı.</div>'; return; }
            } else {
                raw.split('\n').forEach(line => {
                    const p = line.split('|');
                    if (p.length >= 6) {
                        parsedBulkQuestions.push({
                            mod: safeNum(p[6]) % 7,
                            q: p[0].trim(),
                            opts: [`A) ${p[1].trim()}`, `B) ${p[2].trim()}`, `C) ${p[3].trim()}`, `D) ${p[4].trim()}`],
                            ans: Math.min(3, safeNum(p[5])),
                            exp: (p[7] || '').trim()
                        });
                    }
                });
            }

            if (parsedBulkQuestions.length === 0) { box.innerHTML = '<div style="font-size:12px; color:#dc2626;">Geçerli formatta soru bulunamadı.</div>'; return; }
            box.innerHTML = `
                <div style="font-size:12px; font-weight:800; color:#16a34a; margin-bottom:6px;">${parsedBulkQuestions.length} soru hazırlandı:</div>
                ${parsedBulkQuestions.slice(0, 5).map((item, i) => `<div style="font-size:11px; margin-bottom:4px;">${i + 1}. ${esc(item.q)}</div>`).join('')}
                <button class="btn-gold" onclick="commitBulkQuestions()">ONAYLA VE TÜMÜNÜ YÜKLE (${parsedBulkQuestions.length})</button>
            `;
        }

        async function commitBulkQuestions() {
            playFeedback('correct');
            try {
                for (const item of parsedBulkQuestions) await window.cloudAddQuestion(item);
                document.getElementById('bulk-q-input').value = '';
                document.getElementById('bulk-q-preview').innerHTML = '';
                alert(`${parsedBulkQuestions.length} soru başarıyla havuza eklendi!`);
                parsedBulkQuestions = [];
            } catch (e) { alert('Yükleme hatası: ' + (e.code || e.message)); }
        }

        window.renderAdminQuestions = function() {
            const qList = window.getCloudQuestions ? window.getCloudQuestions() : [];
            const countEl = document.getElementById('cloud-q-count');
            const box = document.getElementById('adm-questions-list');
            if (countEl) countEl.innerText = qList.length;
            if (!box) return;

            box.innerHTML = qList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz buluta eklenmiş özel soru yok (8 temel soru aktif).</p></div>'
                : qList.map((item, i) => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:10px; font-weight:800; color:var(--gold);">${esc(modShortNames[Number(item.mod)] || 'GENEL')}</div>
                            <div style="font-size:12.5px; font-weight:800;">${i + 1}. ${esc(item.q)}</div>
                            <div style="font-size:11px; font-weight:600; color:var(--text-secondary);">Doğru: ${esc(item.opts[item.ans])}</div>
                        </div>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                            <button class="btn-mini-amber" data-action="edit-q" data-id="${esc(item.id)}">DÜZENLE</button>
                            <button class="btn-mini-red" data-action="delete-q" data-id="${esc(item.id)}">SİL</button>
                        </div>
                    </div>
                `).join('');
        };

        function startEditQuestion(id) {
            playFeedback('tap');
            const item = (window.getCloudQuestions ? window.getCloudQuestions() : []).find(q => q.id === id);
            if (!item) return;
            document.getElementById('edit-q-id').value = item.id;
            document.getElementById('new-q-mod').value = String(item.mod || 0);
            document.getElementById('new-q-text').value = item.q || '';
            document.getElementById('new-q-opt0').value = (item.opts[0] || '').replace(/^A\)\s*/, '');
            document.getElementById('new-q-opt1').value = (item.opts[1] || '').replace(/^B\)\s*/, '');
            document.getElementById('new-q-opt2').value = (item.opts[2] || '').replace(/^C\)\s*/, '');
            document.getElementById('new-q-opt3').value = (item.opts[3] || '').replace(/^D\)\s*/, '');
            document.getElementById('new-q-ans').value = String(item.ans || 0);
            document.getElementById('new-q-exp').value = item.exp || '';
            document.getElementById('q-form-heading').innerText = 'SINAV SORUSUNU DÜZENLE';
            document.getElementById('btn-save-q').innerText = 'SORUYU GÜNCELLE';
            document.getElementById('btn-cancel-edit-q').style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function resetQuestionForm() {
            document.getElementById('edit-q-id').value = '';
            document.getElementById('new-q-text').value = '';
            document.getElementById('new-q-opt0').value = '';
            document.getElementById('new-q-opt1').value = '';
            document.getElementById('new-q-opt2').value = '';
            document.getElementById('new-q-opt3').value = '';
            document.getElementById('new-q-exp').value = '';
            document.getElementById('q-form-heading').innerText = 'YENİ SINAV SORUSU EKLE (CANLI)';
            document.getElementById('btn-save-q').innerText = 'SORUYU CANLI HAVUZA EKLE';
            document.getElementById('btn-cancel-edit-q').style.display = 'none';
        }

        async function saveCloudQuestion() {
            playFeedback('tap');
            const editId = document.getElementById('edit-q-id').value.trim();
            const mod = parseInt(document.getElementById('new-q-mod').value);
            const q = document.getElementById('new-q-text').value.trim();
            const o0 = document.getElementById('new-q-opt0').value.trim();
            const o1 = document.getElementById('new-q-opt1').value.trim();
            const o2 = document.getElementById('new-q-opt2').value.trim();
            const o3 = document.getElementById('new-q-opt3').value.trim();
            const ans = parseInt(document.getElementById('new-q-ans').value);
            const exp = document.getElementById('new-q-exp').value.trim();

            if (!q || !o0 || !o1 || !o2 || !o3) { alert('Lütfen soru metnini ve tüm şıkları eksiksiz doldurun.'); return; }

            const payload = { mod, q, opts: [`A) ${o0}`, `B) ${o1}`, `C) ${o2}`, `D) ${o3}`], ans, exp };
            try {
                if (editId) {
                    await window.cloudUpdateQuestion(editId, payload);
                    alert('Soru güncellendi!');
                } else {
                    await window.cloudAddQuestion(payload);
                    alert('Soru canlı soru havuzuna eklendi!');
                }
                resetQuestionForm();
            } catch (e) { alert('Hata detayı: ' + (e.code || e.message)); }
        }

        async function removeCloudQuestion(id) {
            playFeedback('tap');
            try { await window.cloudDeleteQuestion(id); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        window.renderHardestQuestions = function() {
            const box = document.getElementById('adm-hardest-list');
            if (!box) return;
            const list = (window.getCloudQuestionStats ? window.getCloudQuestionStats() : []).slice(0, 10);
            box.innerHTML = list.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Henüz yanlış soru istatistiği oluşmadı.</p></div>'
                : list.map((s, idx) => `
                    <div class="cadet-row">
                        <div style="font-size:12px; font-weight:700;">${idx + 1}. ${esc(s.qText)}</div>
                        <div style="font-family:var(--font-display); font-size:14px; color:#dc2626; flex-shrink:0;">${safeNum(s.wrongCount)} YANLIŞ</div>
                    </div>
                `).join('');
        };

        window.renderAdminFeedbacks = function() {
            const fList = window.getCloudFeedbacks ? window.getCloudFeedbacks() : [];
            const err = window.getFeedbackError ? window.getFeedbackError() : "";
            const countEl = document.getElementById('feedback-count');
            const box = document.getElementById('adm-feedback-list');
            if (countEl) countEl.innerText = fList.length;
            if (!box) return;

            if (err) {
                box.innerHTML = `<div class="content-box" style="border-color:#dc2626;"><p style="margin:0; font-size:12px; color:#dc2626;">Okuma Hatası: ${esc(err)}</p></div>`;
                return;
            }

            box.innerHTML = fList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:12px;">Gelen öğrenci bildirimi bulunmuyor.</p></div>'
                : fList.map(f => `
                    <div class="cadet-row" style="flex-direction:column; align-items:stretch;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                            <div>
                                <div style="font-size:12px; font-weight:800;">${esc(f.senderName)} (${esc(f.senderUser)}) • ${esc(f.time || '')}</div>
                                <div style="font-size:12px; color:var(--text-secondary); margin-top:3px;">${esc(f.message)}</div>
                                ${f.adminReply ? `<div style="font-size:11.5px; font-weight:800; color:var(--gold); margin-top:4px;">Yanıtınız: ${esc(f.adminReply)}</div>` : ''}
                            </div>
                            <div style="display:flex; gap:5px; flex-shrink:0;">
                                <button class="btn-mini-gold" data-action="reply-fb" data-id="${esc(f.id)}">YANITLA</button>
                                <button class="btn-mini-red" data-action="delete-fb" data-id="${esc(f.id)}">SİL</button>
                            </div>
                        </div>
                    </div>
                `).join('');
        };

        async function replyFeedbackPrompt(id) {
            playFeedback('tap');
            const ans = prompt('Öğrenciye gönderilecek yönetici yanıtını yazın:');
            if (!ans || !ans.trim()) return;
            try { await window.cloudReplyFeedback(id, ans.trim()); alert('Yanıtınız öğrenciye iletildi.'); }
            catch (e) { alert('Yanıt gönderilemedi: ' + (e.code || e.message)); }
        }

        async function removeFeedback(id) {
            playFeedback('tap');
            try {
                await window.cloudDeleteFeedback(id);
                if (window.fetchFeedbacksDirect) await window.fetchFeedbacksDirect();
            } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function saveExamDate() {
            playFeedback('tap');
            const d = document.getElementById('exam-target-date').value;
            const l = document.getElementById('exam-target-label').value.trim() || 'HEDEF SINAV TARİHİ';
            if (!d) return alert('Lütfen bir tarih seçin.');
            try { await window.cloudSaveExamDate(d, l); alert('Sınav geri sayımı ana ekranda yayınlandı.'); }
            catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function clearExamDate() {
            playFeedback('tap');
            try { await window.cloudClearExamDate(); alert('Geri sayım kaldırıldı.'); }
            catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function updateAdminPassword() {
            playFeedback('tap');
            const np = document.getElementById('new-admin-pass').value.trim();
            if (np.length < 6) { alert('Firebase Auth için yeni yönetici şifresi en az 6 karakter olmalıdır.'); return; }
            try {
                await window.cloudUpdateAdminPass(np);
                document.getElementById('new-admin-pass').value = '';
                alert('Yönetici şifresi Firebase Authentication üzerinde başarıyla güncellendi.');
            } catch (e) { alert('Güvenlik gereği şifre değiştirmek için çıkış yapıp tekrar yönetici girişi yapın.'); }
        }

        async function approveCadet(user) {
            playFeedback('correct');
            try { await window.cloudApproveCadet(user); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function deleteCadet(user) {
            playFeedback('tap');
            try { await window.cloudDeleteCadet(user); } catch (e) { alert('Hata: ' + (e.code || e.message)); }
        }

        async function publishNotice() {
            playFeedback('tap');
            const txt = document.getElementById('notice-input').value.trim();
            if (!txt) return;
            try { await window.cloudPublishNotice(txt); document.getElementById('notice-input').value = ''; alert('Komuta duyurusu tüm cihazlara canlı olarak yayınlandı.'); }
            catch (e) { alert('Hata detayı: ' + (e.code || e.message)); }
        }

        async function clearNotice() {
            playFeedback('tap');
            try { await window.cloudClearNotice(); alert('Aktif duyuru tüm cihazlardan kaldırıldı.'); }
            catch (e) { alert('Hata detayı: ' + (e.code || e.message)); }
        }

        // ================= GERÇEK SERVICE WORKER KAYDI (sw.js) =================
        if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
