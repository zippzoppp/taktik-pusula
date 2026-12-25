// ================= TEMEL YARDIMCILAR =================
        window.escapeHTML = function(str) {
            return String(str === undefined || str === null ? "" : str)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");
        };
        const esc = window.escapeHTML;
        const safeNum = (n) => Math.max(0, Math.floor(Number(n) || 0));

        // Türkçe büyük harf: "Ali Yiğit" -> "ALİ YİĞİT"
        window.trUpper = (s) => String(s || "").replace(/i/g, "İ").replace(/ı/g, "I").toUpperCase();
        const trUpper = window.trUpper;

        // Arama anahtarı: büyük/küçük harf ve Türkçe karakter farkını yok sayar (İSKELE = iskele = ISKELE)
        const searchKey = (s) => String(s || "")
            .replace(/[İIı]/g, "i")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        // E-posta ve okul numarası: Türkçe klavyenin büyük "İ" harfini düzeltir
        const cleanLoginText = (s) => String(s || "").trim().replace(/[İI]/g, "i").toLowerCase();

        function readJson(key) {
            try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (_) { return null; }
        }

        function writeStorage(key, value) {
            try { localStorage.setItem(key, value); return true; } catch (_) { return false; }
        }

        function shuffled(list) {
            const out = [...list];
            for (let i = out.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [out[i], out[j]] = [out[j], out[i]];
            }
            return out;
        }

        let toastTimer = null;
        window.showToast = function(msg) {
            const el = document.getElementById("toast");
            if (!el) return;
            el.innerText = msg;
            el.classList.add("show");
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => el.classList.remove("show"), 4500);
        };

        // Aynı işlem sürerken ikinci dokunuşu yok sayar (çift kayıt / çift yükleme olmaz)
        const busyActions = new Set();
        async function runOnce(key, task) {
            if (busyActions.has(key)) return;
            if (!navigator.onLine) { alert('İnternet bağlantısı yok. Bağlandıktan sonra tekrar deneyin.'); return; }
            busyActions.add(key);
            let timer = null;
            try {
                await Promise.race([
                    task(),
                    new Promise((_, reject) => {
                        timer = setTimeout(() => reject({ code: "timeout" }), 25000);
                    })
                ]);
            } catch (e) {
                alert(window.mapCloudError ? window.mapCloudError(e) : "İşlem tamamlanamadı. Bağlantınızı kontrol edin.");
            } finally {
                clearTimeout(timer);
                busyActions.delete(key);
            }
        }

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
            { term: "Pruva", def: "Geminin ön (baş) tarafı ve geminin baktığı istikamet." },
            { term: "Pupa", def: "Geminin arka (kıç) tarafı." },
            { term: "Sancak", def: "Kıçtan başa bakıldığında geminin sağ tarafı (gece yeşil seyir feneri)." },
            { term: "İskele", def: "Kıçtan başa bakıldığında geminin sol tarafı (gece kırmızı seyir feneri)." },
            { term: "Borda", def: "Geminin su kesiminden güverteye kadar olan dış yan yüzeyi." },
            { term: "Alabanda", def: "Geminin iç yan duvarları ve dümenin sonuna kadar basılması komutu." },
            { term: "Lumboz (lomboz)", def: "Gemilerde aydınlatma ve havalandırma amacıyla açılan yuvarlak pencere." },
            { term: "Kaporta", def: "Güverteler arasındaki geçiş açıklığı ve bu açıklığı kapatan kapak." },
            { term: "Knot", def: "Saatte 1 deniz mili (1.852 metre) hıza karşılık gelen denizcilik sürat birimi." },
            { term: "Gomina", def: "1 deniz milinin onda birine eşit olan uzunluk birimi (185.2 metre)." },
            { term: "Kulaç (fathom)", def: "1.83 metre (6 feet) uzunluğundaki derinlik ölçü birimi." },
            { term: "Neta", def: "Düzenli, temiz, emniyetli ve göreve hazır olma durumu." },
            { term: "Vardiya", def: "Gemide nöbet ve görev paylaşımı esasına dayalı çalışma süresi." },
            { term: "Alesta", def: "Her an harekete ve komuta hazır olma durumu." }
        ];

        const lessons = [
            {
                code: "Atatürk ile ilgili bilgiler",
                tag: "Tarihi vizyon",
                title: "Atatürk ve milli denizcilik ülküsü",
                quote: "\"Denizciliği Türk'ün büyük milli ülküsü olarak düşünmeli ve onu az zamanda başarmalıyız.\" — Gazi Mustafa Kemal Atatürk",
                sections: [
                    {
                        badge: "Milli denizcilik vizyonu",
                        title: "Deniz Gücünün Stratejik Önemi",
                        text: "Mustafa Kemal Atatürk, Cumhuriyet'in ilanından itibaren denizciliği Türk'ün büyük milli ülküsü olarak belirlemiş ve üç tarafı denizlerle çevrili vatanımızın güvenliğinin güçlü bir donanmaya dayandığını vurgulamıştır.",
                        bullets: [
                            "11-21 Eylül 1924 tarihlerinde Hamidiye Kruvazörü ile Karadeniz seyahatine çıkarak bahriyeye verdiği önemi göstermiştir.",
                            "Deniz Harp Okulu'nun çağdaş fen, mühendislik ve yabancı dil eğitimiyle güçlendirilmesini emretmiştir."
                        ]
                    },
                    {
                        badge: "1 Temmuz 1926",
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
                code: "Aziz şehitlerimiz",
                tag: "Şanlı şehitlerimiz",
                title: "Aziz deniz şehitlerimiz ve zaferler",
                quote: "\"Vatan sağ olsun!\" — TCG Dumlupınar Denizaltısı Şehitlerimizin Son Sözü (4 Nisan 1953)",
                sections: [
                    {
                        badge: "4 Nisan 1953, Çanakkale",
                        title: "TCG Dumlupınar Denizaltı Şehitleri",
                        text: "NATO tatbikatından dönerken Çanakkale Boğazı Nara Burnu açıklarında İsveç bandıralı Naboland şilebiyle çarpışarak batan TCG Dumlupınar'da 81 kahraman denizcimiz şehadete yürümüştür.",
                        specs: [
                            { k: "Tarih", v: "4 Nisan 1953" },
                            { k: "Bölge", v: "Çanakkale Boğazı / Nara Burnu" },
                            { k: "Şehit Sayısı", v: "81 Kahraman Denizcimiz" }
                        ]
                    },
                    {
                        badge: "21 Temmuz 1974, Kıbrıs",
                        title: "TCG Kocatepe (D-354) Şehitleri",
                        text: "Kıbrıs Barış Harekatı sırasında Baf açıklarında üstün bir feragatle görev icra ederken 54 kahraman denizcimiz şehit düşmüştür.",
                        bullets: [
                            "TCG Atılay (14 Temmuz 1942): Çanakkale açıklarında mayına çarparak batan denizaltımızda 39 şehit.",
                            "Refah Şilebi (23 Haziran 1941): Mersin açıklarında torpillenerek batan yük gemisinde 168 şehit."
                        ]
                    }
                ]
            },
            {
                code: "Akademi ile ilgili bilgiler",
                tag: "Deniz Harp Okulu",
                title: "Deniz Harp Okulu tarihçesi ve yapısı",
                quote: "\"Deniz Harp Okulu, Mavi Vatan'ın yarınlarını inşa eden lider deniz subaylarının ocağıdır.\"",
                sections: [
                    {
                        badge: "1773'ten günümüze",
                        title: "Kuruluş ve Tarihsel Gelişim",
                        text: "Temelleri 1773 yılında Cezayirli Gazi Hasan Paşa'nın gayretleriyle Tersane Hendesehanesi olarak atılan Deniz Harp Okulu, Türk Deniz Kuvvetleri'ne muvazzaf subay yetiştiren köklü bilim ve komuta yuvasıdır.",
                        specs: [
                            { k: "Kuruluş Yılı", v: "1773 (Mühendishane-i Bahr-i Hümâyun)" },
                            { k: "Yerleşke", v: "Tuzla / İstanbul (Tarihi Heybeliada Mirası)" },
                            { k: "Mezuniyet Rütbesi", v: "Teğmen (Lisans Diploması)" }
                        ]
                    },
                    {
                        badge: "Eğitim ve öğretim",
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
                code: "TEDE notları",
                tag: "Temel denizcilik",
                title: "Gemi yönleri ve temel denizcilik notları",
                quote: "\"Pruvanız neta, rüzgarınız kolayına olsun.\"",
                sections: [
                    {
                        badge: "Gemi ekseni ve yönler",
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
                        badge: "Denizcilik ölçü birimleri",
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
                code: "Bilgi kitapçığı",
                tag: "Harbiyeli rehberi",
                title: "Harbiyeli bilgi kitapçığı ve disiplin esasları",
                quote: "\"Disiplin olmadan hiçbir ordu ve donanma başarıya ulaşamaz.\"",
                sections: [
                    {
                        badge: "Askeri nezaket ve usul",
                        title: "Selamlama ve Gemiye Giriş-Çıkış Usulü",
                        text: "Bahriye geleneğinde disiplin, mutlak itaat, dakiklik ve ast-üst ilişkilerindeki saygı düzeni üzerine kuruludur.",
                        bullets: [
                            "Gemiye giriş ve çıkışlarda önce kıç gönderdeki Türk Sancağı selamlanır, ardından vardiya subayından müsaade istenir.",
                            "Açık alanda başlık takılıyken sağ el ile nizami selam verilir.",
                            "Üst ve amirlere her zaman vakur, net ve askeri hitap kurallarına uygun konuşulur."
                        ]
                    },
                    {
                        badge: "Günlük nizam ve teftiş",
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
                code: "Donanmadaki gemiler",
                tag: "Platform envanteri",
                title: "Türk Deniz Kuvvetleri platform envanteri",
                quote: "\"Mavi Vatan'ın güvenliği yerli ve milli donanma gücüyle sağlanır.\"",
                sections: [
                    {
                        badge: "Amfibi hücum gemisi",
                        title: "TCG Anadolu (L-400)",
                        text: "Türk Deniz Kuvvetleri'nin en büyük tonajlı savaş gemisi olup amfibi harekat ve hava aracı/SİHA konuşlandırma kabiliyetine sahiptir.",
                        specs: [
                            { k: "Boy / Genişlik", v: "231 Metre / 32 Metre" },
                            { k: "Tam Yüklü Deplasman", v: "~27.436 Ton" },
                            { k: "Maksimum Sürat", v: "20.5+ Knot" }
                        ]
                    },
                    {
                        badge: "Milli fırkateyn ve korvetler",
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
                code: "Milli savunma ürünleri",
                tag: "Yerli sistemler",
                title: "Milli deniz savunma ve silah sistemleri",
                quote: "\"Tam bağımsız savunma sanayii, güçlü donanmanın temelidir.\"",
                sections: [
                    {
                        badge: "Gemisavar seyir füzesi",
                        title: "ATMACA Güdümlü Mermisi",
                        text: "Roketsan tarafından geliştirilen, her türlü hava şartında görev yapabilen, yüksek hassasiyetli milli gemisavar seyir füzesidir.",
                        specs: [
                            { k: "Menzil", v: "220+ Kilometre" },
                            { k: "Arayıcı Başlık", v: "Aktif RF (Radyo Frekans)" },
                            { k: "Özellik", v: "Su üstünden alçak uçuş (Sea Skimming)" }
                        ]
                    },
                    {
                        badge: "Hava savunma, torpido ve savaş yönetimi",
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

        // stateDirty: telefondaki veride buluta henüz yazılmamış değişiklik var demektir
        let stateDirty = false;
        let stateRevision = 0;
        let hadLocalState = false;

        function getUserStorageKey(user) {
            return 'tp_u_' + String(user || 'guest').toLowerCase();
        }

        const moduleIndexes = (list) => Array.from(new Set(
            (Array.isArray(list) ? list : []).filter((n) => Number.isInteger(n) && n >= 0 && n < lessons.length)
        ));

        function loadLocalUserState(user) {
            const saved = readJson(getUserStorageKey(user));
            hadLocalState = !!saved && typeof saved === 'object';
            const raw = hadLocalState ? saved : {};
            completedModules = moduleIndexes(raw.completedModules);
            bestScore = Math.min(100, safeNum(raw.bestScore));
            examCount = safeNum(raw.examCount);
            wrongQuestionIds = Array.isArray(raw.wrongQuestionIds) ? raw.wrongQuestionIds : [];
            favoriteModules = moduleIndexes(raw.favoriteModules);
            lastLessonIdx = Number.isInteger(raw.lastLessonIdx) ? raw.lastLessonIdx : -1;
            examHistory = Array.isArray(raw.examHistory) ? raw.examHistory : [];
            userStreak = safeNum(raw.userStreak) || 1;
            lastStreakDate = String(raw.lastStreakDate || '');
            earnedBadges = Array.isArray(raw.earnedBadges) ? raw.earnedBadges : [];
            studyMinutes = safeNum(raw.studyMinutes);
            // Eski sürümün bıraktığı veride işaret yoktur; o veri buluta hiç gitmemiş kabul edilir
            stateDirty = hadLocalState && raw.dirty !== false;
        }

        // Bulut kaydını telefondaki veriyle birleştirir. İlerleme hiçbir yönde geri gitmez.
        function mergeCloudState(cloud) {
            if (!cloud || cloud.__offline) return;
            const keepLocal = stateDirty;
            const union = (a, b) => Array.from(new Set([...a, ...b]));

            completedModules = union(completedModules, moduleIndexes(cloud.completedModules));
            if (safeNum(cloud.completedCount) >= lessons.length) completedModules = lessons.map((_, i) => i);
            bestScore = Math.max(bestScore, Math.min(100, safeNum(cloud.bestScore)));
            examCount = Math.max(examCount, safeNum(cloud.examCount));
            studyMinutes = Math.max(studyMinutes, safeNum(cloud.studyMinutes));
            if (Array.isArray(cloud.badges)) earnedBadges = union(earnedBadges, cloud.badges);

            // Listeden çıkarılabilen bilgiler: telefonda bekleyen değişiklik yoksa bulut esas alınır
            if (Array.isArray(cloud.wrongIds)) {
                wrongQuestionIds = keepLocal ? union(cloud.wrongIds, wrongQuestionIds) : [...cloud.wrongIds];
            }
            if (Array.isArray(cloud.favorites)) {
                favoriteModules = keepLocal ? union(favoriteModules, moduleIndexes(cloud.favorites)) : moduleIndexes(cloud.favorites);
            }
            if (Array.isArray(cloud.examHistory) && (!keepLocal || cloud.examHistory.length > examHistory.length)) {
                examHistory = cloud.examHistory;
            }
            if (Number.isInteger(cloud.lastLesson) && cloud.lastLesson >= 0 && (!keepLocal || lastLessonIdx < 0)) {
                lastLessonIdx = cloud.lastLesson;
            }

            // Seri: son çalışma günü daha yeni olan kayıt geçerlidir
            const cloudDate = String(cloud.lastStreakDate || '');
            if (cloudDate > lastStreakDate) {
                lastStreakDate = cloudDate;
                userStreak = safeNum(cloud.streak) || 1;
            } else if (cloudDate && cloudDate === lastStreakDate) {
                userStreak = Math.max(userStreak, safeNum(cloud.streak) || 1);
            }
            saveLocalUserState();
        }

        function persistLocalState() {
            if (!currentUser || currentUser.isAdmin) return;
            writeStorage(getUserStorageKey(currentUser.user), JSON.stringify({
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
                studyMinutes,
                dirty: stateDirty
            }));
        }

        function saveLocalUserState() {
            stateDirty = true;
            stateRevision++;
            persistLocalState();
        }

        let syncRunning = null;
        let lastSyncWarning = 0;

        // Bekleyen değişiklikleri buluta yazar. Yazılamazsa veri telefonda kalır ve sonra tekrar denenir.
        function flushProgress() {
            if (!currentUser || currentUser.isAdmin || !stateDirty) return Promise.resolve(true);
            if (!window.cloudSyncStudentProfile || !navigator.onLine) return Promise.resolve(false);
            if (syncRunning) return syncRunning.then(() => flushProgress());

            const owner = currentUser.user;
            const revision = stateRevision;
            syncRunning = window.cloudSyncStudentProfile(owner, {
                bestScore,
                completedModules,
                examCount,
                wrongIds: wrongQuestionIds,
                favorites: favoriteModules,
                lastLesson: lastLessonIdx,
                examHistory,
                streak: userStreak,
                lastStreakDate,
                badges: earnedBadges,
                studyMinutes
            }).then((res) => {
                syncRunning = null;
                if (!currentUser || currentUser.user !== owner) return false;
                if (res.ok) {
                    if (revision === stateRevision) {
                        stateDirty = false;
                        persistLocalState();
                    }
                    return true;
                }
                if (Date.now() - lastSyncWarning > 10 * 60 * 1000) {
                    lastSyncWarning = Date.now();
                    window.showToast('İlerlemeniz buluta yazılamadı. Telefonda saklanıyor, yeniden denenecek.');
                }
                return false;
            });
            return syncRunning;
        }

        function syncAllUserProgress() {
            saveLocalUserState();
            return flushProgress();
        }

        window.addEventListener('online', () => { flushProgress(); });
        document.addEventListener('visibilitychange', () => {
            if (!currentUser || currentUser.isAdmin) return;
            if (!document.hidden) {
                updateDailyStreakAndBadges();
                refreshSky();
            }
            flushProgress();
        });

        // Sunucu öğrenci kaydını doğruladığında çalışır (çevrimdışı açılıp sonra bağlanan telefon dahil)
        window.onCloudSessionReady = function(cadet) {
            if (!currentUser || currentUser.isAdmin) return;
            if (cadet.name && cadet.name !== currentUser.name) {
                currentUser.name = cadet.name;
                const saved = readJson('tp_saved_session');
                if (saved && saved.user === currentUser.user) {
                    writeStorage('tp_saved_session', JSON.stringify({ ...saved, name: cadet.name }));
                }
                renderStudentIdentity();
            }
            mergeCloudState(cadet);
            updateDailyStreakAndBadges();
            refreshStudentScreens();
            flushProgress();
        };

        let allQuizQuestions = [...baseQuizQuestions];
        let activeSessionQuestions = [];

        const isUsableQuestion = (q) => q && q.q && Array.isArray(q.opts) && q.opts.length >= 2 &&
            Number.isInteger(q.ans) && q.ans >= 0 && q.ans < q.opts.length;

        window.syncQuestionPool = function(cloudList) {
            allQuizQuestions = [...baseQuizQuestions, ...cloudList.filter(isUsableQuestion)];
            const info = document.getElementById('exam-pool-info');
            if (info) info.innerText = `${allQuizQuestions.length} soruluk havuz`;
            renderWrongBanner();
            updateProgressUI();
        };

        // ================= GÜNLÜK SERİ, ROZETLER & FAVORİLER =================
        // Cihazın yerel takvim günü (UTC değil: gece 00:00-03:00 arası doğru güne yazılır)
        function localDay(offsetDays = 0) {
            const d = new Date();
            d.setDate(d.getDate() + offsetDays);
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }

        function updateDailyStreakAndBadges() {
            const today = localDay();
            if (lastStreakDate !== today) {
                userStreak = lastStreakDate === localDay(-1) ? userStreak + 1 : 1;
                lastStreakDate = today;
                saveLocalUserState();
            }
            checkBadges();
            const elHome = document.getElementById('home-streak-num');
            const elProf = document.getElementById('st-streak');
            if (elHome) elHome.innerText = `${userStreak} günlük seri`;
            if (elProf) elProf.innerText = `${userStreak} gün`;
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
                if (sessionTick % 5 === 0) flushProgress();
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
                { id: 'first_exam', title: 'İlk deneme', desc: 'İlk sınavını tamamladın' },
                { id: 'streak_5', title: '5 günlük seri', desc: '5 gün üst üste çalıştın' },
                { id: 'all_mods', title: 'Tam teçhizat', desc: '7 modülün tamamını bitirdin' },
                { id: 'high_score', title: 'Keskin nişancı', desc: '80+ sınav puanına ulaştın' }
            ];
            box.innerHTML = defs.map(b => {
                const ok = earnedBadges.includes(b.id);
                return `
                    <div class="badge-card ${ok ? 'earned' : ''}">
                        <div class="badge-title">${b.title}</div>
                        <div class="badge-desc">${b.desc}</div>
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
            const btn = document.getElementById('btn-lesson-fav');
            if (btn) {
                const isFav = favoriteModules.includes(idx);
                btn.classList.toggle('active', isFav);
                btn.innerText = isFav ? '★ Favorilerde' : '☆ Favorilere ekle';
            }
            renderProfileExtras();
        }

        function renderProfileExtras() {
            const favBox = document.getElementById('prof-favorites-list');
            if (favBox) {
                favBox.innerHTML = favoriteModules.length === 0
                    ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz favori modül eklemediniz. Ders içindeki "Favorilere ekle" düğmesini kullanabilirsiniz.</p></div>'
                    : favoriteModules.map(idx => `
                        <div class="cadet-row" style="cursor:pointer;" onclick="openLesson(${idx})">
                            <div style="font-size:14px; font-weight:800;">${esc(modTitle(idx))}</div>
                            ${chevron}
                        </div>
                    `).join('');
            }

            const histBox = document.getElementById('prof-exam-history');
            if (histBox) {
                histBox.innerHTML = examHistory.length === 0
                    ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz tamamlanmış sınav kaydı bulunmuyor.</p></div>'
                    : `<div class="content-box">${examHistory.slice(0, 6).map(h => `
                        <div style="margin-bottom:10px;">
                            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700;">
                                <span>${esc(h.date)} (${esc(h.label)})</span>
                                <strong style="color:var(--accent-text);">${safeNum(h.pct)}% (${safeNum(h.score)}/${safeNum(h.total)})</strong>
                            </div>
                            <div class="history-bar-wrap"><div class="history-bar-fill" style="width:${Math.min(100, safeNum(h.pct))}%"></div></div>
                        </div>
                    `).join('')}</div>`;
            }
        }

        // ================= SÖZLÜK & ARAMA & KISAYOLLAR =================
        function openGlossary() {
            playFeedback('tap');
            document.getElementById('glossary-search').value = '';
            renderGlossary('');
            openScreen('screen-glossary', 'Denizci sözlüğü', 'forward');
        }

        function renderGlossary(filterText) {
            const box = document.getElementById('glossary-list');
            if (!box) return;
            const q = searchKey(filterText);
            const items = maritimeGlossary.filter(g => !q || searchKey(g.term).includes(q) || searchKey(g.def).includes(q));
            box.innerHTML = items.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Aranan terim bulunamadı.</p></div>'
                : items.map(g => `
                    <div class="content-box" style="padding:12px 14px; margin-bottom:8px;">
                        <div style="font-size:14px; font-weight:800; color:var(--accent-text); margin-bottom:3px;">${esc(g.term)}</div>
                        <div style="font-size:14px; color:var(--text-secondary); line-height:1.45;">${esc(g.def)}</div>
                    </div>
                `).join('');
        }

        function handleGlobalSearch(queryText) {
            const box = document.getElementById('global-search-results');
            const q = searchKey(queryText);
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
                    const hay = searchKey([
                        mod.title, sec.title, sec.text,
                        ...(sec.specs || []).map(s => `${s.k} ${s.v}`),
                        ...(sec.bullets || [])
                    ].join(' '));
                    if (hay.includes(q)) {
                        hits.push({ modIdx, modName: modShortNames[modIdx], secTitle: sec.title, text: sec.text || '' });
                    }
                });
            });

            box.style.display = 'block';
            if (hits.length === 0) {
                box.innerHTML = '<div class="search-results-box"><div style="font-size:14px; color:var(--text-secondary);">Eşleşen ders içeriği bulunamadı.</div></div>';
                return;
            }
            box.innerHTML = `<div class="search-results-box">${hits.slice(0, 8).map(h => `
                <div class="search-hit" onclick="openLesson(${h.modIdx}); document.getElementById('global-search-results').style.display='none';">
                    <div style="font-size:12px; font-weight:800; color:var(--accent-text);">${esc(h.modName)}</div>
                    <div style="font-size:14px; font-weight:800;">${esc(h.secTitle)}</div>
                    <div style="font-size:13px; color:var(--text-secondary);">${esc(h.text.length > 85 ? h.text.slice(0, 85) + '...' : h.text)}</div>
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
                <div class="resume-strip" role="button" tabindex="0" onclick="openLesson(${lastLessonIdx})">
                    <div>
                        <div class="strip-label">Kaldığın yer</div>
                        <div class="strip-title">${esc(modTitle(lastLessonIdx))}</div>
                    </div>
                    ${chevron}
                </div>
            `;
        }

        const modTitle = (idx) => (lessons[idx] ? lessons[idx].code : 'Modül');
        const chevron = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

        function renderWrongBanner() {
            const box = document.getElementById('wrong-questions-banner');
            if (!box) return;
            const validWrongs = wrongQuestionIds.filter(id => allQuizQuestions.some(q => q.id === id));
            if (validWrongs.length === 0) {
                box.innerHTML = '';
                return;
            }
            box.innerHTML = `
                <div class="wrong-strip" role="button" tabindex="0" onclick="startWrongQuestionsQuiz()">
                    <div>
                        <div class="strip-label">Yanlışlarım (${validWrongs.length} soru)</div>
                        <div class="strip-title">Tekrar çöz, listeden temizle</div>
                    </div>
                    ${chevron}
                </div>
            `;
        }

        // ================= TİTREŞİM & SES =================
        let hapticsEnabled = true;
        try { hapticsEnabled = localStorage.getItem('tp_haptics') !== 'off'; } catch (_) {}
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
            writeStorage('tp_haptics', hapticsEnabled ? 'on' : 'off');
            document.getElementById('haptic-btn').innerText = hapticsEnabled ? 'Açık' : 'Kapalı';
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
            if (document.getElementById('btn-confirm-reset').disabled) return;
            const p1 = document.getElementById('reset-new-pass1').value.trim();
            const p2 = document.getElementById('reset-new-pass2').value.trim();
            if (p1.length < 6) return showAuthMsg('Yeni şifre en az 6 karakter olmalıdır.');
            if (p1 !== p2) return showAuthMsg('Girdiğiniz şifreler birbiriyle uyuşmuyor.');

            const btn = document.getElementById('btn-confirm-reset');
            btn.disabled = true;
            btn.innerText = 'Kaydediliyor...';
            try {
                await window.cloudConfirmPasswordReset(incomingResetOobCode, p1);
                btn.disabled = false;
                btn.innerText = 'Yeni şifreyi kaydet';
                document.getElementById('reset-new-pass1').value = '';
                document.getElementById('reset-new-pass2').value = '';
                cancelResetMode();
                showAuthMsg('Şifreniz başarıyla güncellendi! Yeni şifrenizle giriş yapabilirsiniz.', true);
            } catch (e) {
                btn.disabled = false;
                btn.innerText = 'Yeni şifreyi kaydet';
                showAuthMsg(window.mapCloudError ? window.mapCloudError(e) : 'Şifre güncellenemedi. Lütfen tekrar deneyin.');
            }
        }

        // Açılış ekranı kendi süresini bilir (splash.js); yüklenemezse beklenmez
        const splashIntro = window.TPSky ? window.TPSky.introDone : Promise.resolve();
        if (window.TPSky) {
            window.TPSky.still('auth-canvas', 'arma');
            window.TPSky.still('hero-canvas', 'sky');
        }

        window.addEventListener('load', async () => {
            document.getElementById('haptic-btn').innerText = hapticsEnabled ? 'Açık' : 'Kapalı';
            renderThemeButton();
            try { history.replaceState(null, ''); } catch (_) {}

            try {
                const isResetLink = window.checkIncomingResetLink ? await window.checkIncomingResetLink() : false;
                if (isResetLink) return;
                await restoreSession();
            } catch (e) {
                console.error('Açılış hatası:', e);
            }
            await splashIntro;
            hideSplashScreen();
        });

        async function restoreSession() {
            const savedUser = readJson('tp_saved_session');
            if (!savedUser || !savedUser.user) {
                if (window.cloudDropStaleSession) await window.cloudDropStaleSession();
                return;
            }
            if (!window.cloudVerifySavedSession) {
                // Firebase dosyaları inemedi: dersler ve kayıtlı ilerleme telefondan açılır
                loadLocalUserState(savedUser.user);
                enterApp({ ...savedUser });
                return;
            }
            const verified = await window.cloudVerifySavedSession(savedUser.user, savedUser.uid);
            if (!verified) {
                localStorage.removeItem('tp_saved_session');
                if (window.cloudDropStaleSession) await window.cloudDropStaleSession();
                showAuthMsg('Oturumunuz sona erdi. Lütfen yeniden giriş yapın.');
                return;
            }
            loadLocalUserState(savedUser.user);
            enterApp({ ...savedUser, name: verified.name || savedUser.name, uid: verified.uid || savedUser.uid || '' }, verified);
        }

        // ================= GERİ TUŞU =================
        // Alt ekranlarda tarayıcı geçmişine tek bir kayıt eklenir. Geri tuşu bu kaydı tüketir:
        // alt ekrandaysa bir üst ekrana döner, ana ekrandaysa uygulamadan çıkar.
        let navPushed = false;

        function pushNav() {
            if (navPushed) return;
            try {
                history.pushState({ app: true }, '');
                navPushed = true;
            } catch (_) {}
        }

        window.addEventListener('popstate', () => {
            if (!navPushed) return;
            navPushed = false;
            if (currentUser && currentUser.isAdmin) return;
            if (!currentUser || currentScreenId === 'screen-home') { history.back(); return; }
            if (!leaveQuizAllowed()) { pushNav(); return; }
            if (currentScreenId === 'screen-flashcards') openLesson(fcModIdx, 'back');
            else openScreen('screen-home', 'Taktik Pusula', 'back');
        });

        function goBackHome() {
            playFeedback('tap');
            openScreen('screen-home', 'Taktik Pusula', 'back');
        }

        function renderThemeButton() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            document.getElementById('theme-btn').innerText = isDark ? 'Koyu tema' : 'Açık tema';
        }

        function toggleTheme() {
            playFeedback('tap');
            const makeDark = document.documentElement.getAttribute('data-theme') !== 'dark';
            if (makeDark) document.documentElement.setAttribute('data-theme', 'dark');
            else document.documentElement.removeAttribute('data-theme');
            writeStorage('tp_theme', makeDark ? 'dark' : 'light');
            setMetaThemeColor(makeDark ? '#0F1E36' : '#FFFFFF');
            renderThemeButton();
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
            box.style.color = ok ? 'var(--success)' : 'var(--danger)';
            box.innerText = msg;
        }
        window.showAuthMsgExternal = showAuthMsg;

        const cloudReady = () => {
            if (window.cloudLogin && navigator.onLine) return true;
            showAuthMsg(navigator.onLine
                ? 'Bulut sistemi yüklenemedi. Sayfayı yenileyip tekrar deneyin.'
                : 'Bağlantı yok. Bu işlem için internet gerekli.');
            return false;
        };

        async function handleForgotPassword() {
            playFeedback('tap');
            const u = cleanLoginText(document.getElementById('login-user').value);
            if (!u.includes('@')) {
                showAuthMsg('Şifre sıfırlama bağlantısı almak için yukarıdaki kutuya kayıtlı e-posta adresinizi yazın.');
                return;
            }
            if (!cloudReady()) return;
            try {
                await window.cloudRequestPasswordReset(u);
                showAuthMsg('Bu adres kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin, bağlantıya dokunup yeni şifrenizi belirleyin.', true);
            } catch (e) {
                showAuthMsg(window.mapCloudError(e));
            }
        }

        async function handleRegister() {
            if (document.getElementById('btn-reg-submit').disabled) return;
            playFeedback('tap');
            const fields = ['reg-name', 'reg-user', 'reg-email', 'reg-pass'].map((id) => document.getElementById(id));
            const name = fields[0].value.trim();
            const user = cleanLoginText(fields[1].value);
            const email = cleanLoginText(fields[2].value);
            const pass = fields[3].value.trim();
            if (!name || !user || !email || !pass) return showAuthMsg('Lütfen tüm alanları doldurun.');
            if (pass.length < 6) return showAuthMsg('Şifre en az 6 karakter olmalıdır.');
            if (!cloudReady()) return;

            showAuthMsg('');
            const res = await window.cloudRegister(name, user, email, pass);
            if (res.ok) fields.forEach((f) => { f.value = ''; });
            showAuthMsg(res.msg, res.ok);
        }

        async function handleLogin() {
            if (document.getElementById('btn-login-submit').disabled) return;
            playFeedback('tap');
            const u = cleanLoginText(document.getElementById('login-user').value);
            const p = document.getElementById('login-pass').value.trim();
            const remember = document.getElementById('remember-me').checked;
            if (!u || !p) return showAuthMsg('E-posta adresi ve şifre girin.');
            if (!cloudReady()) return;

            showAuthMsg('');
            const res = await window.cloudLogin(u, p, remember);
            if (!res.ok) return showAuthMsg(res.msg, false);

            loadLocalUserState(res.cadet.user);
            const sessionObj = { uid: res.cadet.uid || '', name: res.cadet.name, user: res.cadet.user, role: 'Öğrenci', isAdmin: false };
            if (remember) writeStorage('tp_saved_session', JSON.stringify(sessionObj));
            else localStorage.removeItem('tp_saved_session');
            enterApp(sessionObj, res.cadet);
        }

        async function handleAdminLogin() {
            if (document.getElementById('btn-admin-submit').disabled) return;
            playFeedback('tap');
            const p = document.getElementById('admin-pass').value.trim();
            const mail = cleanLoginText(document.getElementById('admin-user').value);
            if (!mail || !p) return showAuthMsg('Yönetici e-postasını ve şifresini girin.');
            if (!cloudReady()) return;
            showAuthMsg('');
            const res = await window.verifyAdminPass(p, mail);
            if (!res.ok) return showAuthMsg(res.msg);
            enterApp({ name: 'MKSN KOMUTA', user: 'ADMIN', role: 'Yönetici', isAdmin: true });
        }

        function renderStudentIdentity() {
            const name = String(currentUser.name || 'Öğrenci');
            const greeting = window.TPSky ? window.TPSky.greeting() : 'Hoş geldin';
            document.getElementById('welcome-student-name').innerText = `${greeting}, ${name}`;
            document.getElementById('prof-name').innerText = name;
            document.getElementById('prof-id').innerText = 'Okul numarası: ' + currentUser.user;
            document.getElementById('prof-role').innerText = 'Öğrenci';
            const words = name.split(/\s+/).filter(Boolean);
            const initials = words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.substring(0, 2);
            document.getElementById('prof-initials').innerText = trUpper(initials);
        }

        // Gökyüzü ve selam saatle birlikte değişir
        function refreshSky() {
            if (!window.TPSky) return;
            window.TPSky.refresh();
            if (currentUser && !currentUser.isAdmin) renderStudentIdentity();
        }
        setInterval(() => { if (!document.hidden) refreshSky(); }, 5 * 60 * 1000);

        function refreshStudentScreens() {
            updateProgressUI();
            const elStudy = document.getElementById('st-study-time');
            if (elStudy) elStudy.innerText = formatStudyTime(studyMinutes);
            renderLastLessonBanner();
            renderWrongBanner();
            renderProfileExtras();
        }

        function enterApp(userObj, cloudCadet = null) {
            currentUser = userObj;
            document.getElementById('auth-screen').style.display = 'none';
            document.getElementById('app-shell').style.display = 'flex';

            if (currentUser.isAdmin) {
                document.getElementById('hdr-nav-student').style.display = 'none';
                document.getElementById('hdr-nav-admin').style.display = 'flex';
                openScreen('screen-admin', 'Yönetici paneli', 'forward');
                return;
            }

            document.getElementById('hdr-nav-student').style.display = 'flex';
            document.getElementById('hdr-nav-admin').style.display = 'none';
            renderStudentIdentity();
            mergeCloudState(cloudCadet);
            updateDailyStreakAndBadges();
            refreshStudentScreens();
            startStudyTimer();
            openScreen('screen-home', 'Taktik Pusula', 'forward');
            // İlk yazma, sunucu kaydı doğrulayınca onCloudSessionReady içinde yapılır
            if (window.startStudentSession) window.startStudentSession(currentUser.user);
        }

        function handleBrandClick() {
            if (!currentUser) return;
            if (currentUser.isAdmin) {
                playFeedback('tap');
                openScreen('screen-admin', 'Yönetici paneli', 'back');
            } else if (currentScreenId !== 'screen-home') goBackHome();
        }

        let loggingOut = false;

        async function logout() {
            if (loggingOut || !leaveQuizAllowed()) return;
            loggingOut = true;
            playFeedback('tap');
            window.showToast('Çıkış yapılıyor...');
            try {
                let synced = true;
                if (currentUser && !currentUser.isAdmin) {
                    synced = await Promise.race([
                        flushProgress(),
                        new Promise((resolve) => setTimeout(() => resolve(false), 8000))
                    ]);
                    // Telefondaki kopya yalnızca buluta yazıldığı kesinleşince silinir
                    if (synced && !stateDirty) localStorage.removeItem(getUserStorageKey(currentUser.user));
                    else synced = false;
                }
                await closeSession();
                showAuthMsg(synced
                    ? 'Güvenli çıkış yapıldı.'
                    : 'Çıkış yapıldı. Buluta yazılamayan ilerlemeniz bu telefonda saklandı, yeniden giriş yaptığınızda yüklenecek.', true);
            } finally {
                loggingOut = false;
            }
        }

        async function closeSession() {
            abortQuiz();
            clearInterval(studyTimerInt);
            currentUser = null;
            currentScreenId = 'screen-home';
            localStorage.removeItem('tp_saved_session');
            document.getElementById('toast').classList.remove('show');
            document.getElementById('app-shell').style.display = 'none';
            document.getElementById('auth-screen').style.display = 'flex';
            document.getElementById('login-pass').value = '';
            document.getElementById('admin-pass').value = '';
            if (window.cloudSignOutUser) await window.cloudSignOutUser();
        }

        // Hesap dondurulduğunda veya silindiğinde: telefondaki ilerleme korunur
        window.forceLogoutFromGuard = async function(message) {
            if (!currentUser || currentUser.isAdmin || loggingOut) return;
            loggingOut = true;
            try {
                await closeSession();
                showAuthMsg(message);
            } finally {
                loggingOut = false;
            }
        };

        function triggerRadarScan() {
            const radar = document.getElementById('header-radar');
            if (!radar) return;
            radar.classList.remove('scanning');
            void radar.offsetWidth;
            radar.classList.add('scanning');
        }

        function openScreen(id, title, direction = 'forward') {
            if (id !== 'screen-quiz' && !leaveQuizAllowed()) return;
            triggerRadarScan();
            if (id !== 'screen-home' && id !== 'screen-admin') pushNav();
            if (currentScreenId === 'screen-leaderboard' && id !== 'screen-leaderboard' && window.closeLeaderboardFeed) {
                window.closeLeaderboardFeed();
            }
            currentScreenId = id;
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active', 'slide-forward', 'slide-back'));
            const target = document.getElementById(id);
            void target.offsetWidth;
            target.classList.add('active', direction === 'back' ? 'slide-back' : 'slide-forward');
            document.getElementById('hdr-title').innerText = title;
            document.getElementById('app-shell').dataset.screen = id;
            document.querySelectorAll('#hdr-nav-student [data-tab]').forEach((b) => {
                if (b.dataset.tab === id) b.setAttribute('aria-current', 'page');
                else b.removeAttribute('aria-current');
            });

            const showBack = currentUser && !currentUser.isAdmin && id !== 'screen-home';
            document.getElementById('btn-hdr-back').style.display = showBack ? 'inline-flex' : 'none';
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
                    <div class="acc-header" role="button" tabindex="0" onclick="toggleAccCard(this)">
                        <div>
                            <div class="acc-badge">${esc(sec.badge || 'Alt başlık')}</div>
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

        function openLesson(idx, direction = 'forward') {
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
                    <h1 class="lesson-title">${esc(item.title)}</h1>
                    <div class="lesson-meta">
                        <span class="lesson-tag">${allSections.length} bölüm</span>
                        <button id="btn-lesson-fav" class="fav-star-btn ${isFav ? 'active' : ''}" onclick="toggleFavoriteModule(${idx})">${isFav ? '★ Favorilerde' : '☆ Favorilere ekle'}</button>
                    </div>
                </div>
                ${item.quote ? `<div class="quote-box stagger-item stagger-1">${esc(item.quote)}</div>` : ''}
                ${allSections.map((sec, i) => renderSectionCard(sec, i)).join('')}
                ${flashItems.length > 0 ? `<button class="btn-outline" onclick="startFlashcards(${idx})">Bilgi kartları (${flashItems.length} kart)</button>` : ''}
                ${modQuestions.length > 0 ? `<button class="btn-gold" onclick="startModuleMiniQuiz(${idx})">Mini sınav (${Math.min(5, modQuestions.length)} soru)</button>` : ''}
                <button class="btn-primary" style="margin-top:8px;" onclick="completeLesson(${idx})">Dersi tamamla</button>
            `;
            openScreen('screen-lesson', item.code, direction);
        }

        let fcDeck = [], fcIdx = 0, fcFlipped = false, fcKnown = 0, fcModIdx = 0, fcTotal = 0;

        function startFlashcards(modIdx) {
            playFeedback('tap');
            fcModIdx = modIdx;
            const item = lessons[modIdx];
            const dynamicCards = (window.getCloudLessonCards ? window.getCloudLessonCards() : [])
                .filter(c => Number(c.modIdx) === modIdx);
            const allSections = [...item.sections, ...dynamicCards];
            fcDeck = [];
            allSections.forEach(sec => (sec.specs || []).forEach(sp => fcDeck.push({ q: sp.k, a: sp.v })));
            fcTotal = fcDeck.length;
            fcIdx = 0;
            fcFlipped = false;
            fcKnown = 0;
            openScreen('screen-flashcards', 'Bilgi kartları', 'forward');
            renderFlashcard();
        }

        function renderFlashcard() {
            const box = document.getElementById('flashcard-container');
            if (fcIdx >= fcDeck.length) {
                box.innerHTML = `
                    <div class="question-box" style="text-align:center;">
                        <div class="q-label">Kart çalışması tamamlandı</div>
                        <div style="font-weight:800; font-size:32px; margin:10px 0;">${fcKnown} / ${fcTotal} ilk seferde</div>
                        <div style="font-size:14px; color:var(--text-secondary);">Bilemediğiniz kartlar tekrar soruldu.</div>
                    </div>
                    <button class="btn-primary" onclick="startFlashcards(${fcModIdx})">Kartları tekrarla</button>
                    <button class="btn-outline" onclick="openLesson(${fcModIdx})">Derse dön</button>
                `;
                return;
            }
            const card = fcDeck[fcIdx];
            box.innerHTML = `
                <div class="quiz-top-meta">
                    <span>Kart ${fcIdx + 1} / ${fcDeck.length}</span>
                    <span>Dokunarak çevir</span>
                </div>
                <div class="flashcard-box" onclick="fcFlipped = !fcFlipped; playFeedback('tap'); renderFlashcard();">
                    <div class="q-label">${fcFlipped ? 'Cevap' : 'Kavram'}</div>
                    <div class="q-text" style="font-size:18px;">${esc(fcFlipped ? card.a : card.q)}</div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                    <button class="btn-outline" style="border-color:var(--danger); color:var(--danger);" onclick="fcDeck.push(fcDeck[fcIdx]); fcIdx++; fcFlipped=false; playFeedback('wrong'); renderFlashcard();">Bilemedim</button>
                    <button class="btn-primary" style="background-color:var(--success);" onclick="if (fcIdx < fcTotal) fcKnown++; fcIdx++; fcFlipped=false; playFeedback('correct'); renderFlashcard();">Bildim</button>
                </div>
                <button class="btn-outline" style="margin-top:12px;" onclick="openLesson(${fcModIdx})">Derse dön</button>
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
            document.getElementById('prog-text').innerText = `${count} / ${totalMods} modül tamamlandı`;
            document.getElementById('st-mods').innerText = `${count} / ${totalMods} modül`;
            document.getElementById('st-score').innerText = `${safeNum(bestScore)} puan`;
            document.getElementById('st-exams').innerText = safeNum(examCount);
        }

        // ================= LİDERLİK TABLOSU =================
        function openLeaderboard() {
            playFeedback('tap');
            openScreen('screen-leaderboard', 'Sıralama', 'forward');
            if (currentScreenId !== 'screen-leaderboard') return;
            renderLeaderboard();
            if (window.openLeaderboardFeed) window.openLeaderboardFeed();
        }

        window.renderLeaderboard = function() {
            const container = document.getElementById('leaderboard-list');
            if (!container) return;
            const list = [...(window.getCloudLeaderboard ? window.getCloudLeaderboard() : [])]
                .sort((a, b) => (safeNum(b.bestScore) - safeNum(a.bestScore)) || (safeNum(b.completedCount) - safeNum(a.completedCount)));

            const err = window.getLeaderboardError ? window.getLeaderboardError() : '';
            if (list.length === 0) {
                const text = err || (navigator.onLine && window.openLeaderboardFeed
                    ? 'Sıralama yükleniyor. Henüz sıralamaya giren öğrenci yoksa burası boş kalır.'
                    : 'Sıralamayı görmek için internet bağlantısı gerekli.');
                container.innerHTML = `<div class="content-box"><p style="margin:0; font-size:14px;">${esc(text)}</p></div>`;
                return;
            }

            const isMe = (c) => currentUser && c.user === currentUser.user;
            const limit = window.getLeaderboardLimit ? window.getLeaderboardLimit() : list.length;
            const footer = !list.some(isMe) && list.length >= limit && currentUser
                ? `<div class="content-box"><p style="margin:0; font-size:14px;">İlk ${limit} öğrenci gösteriliyor. Sizin puanınız: <strong>${safeNum(bestScore)}</strong></p></div>`
                : '';

            container.innerHTML = list.map((c, idx) => `
                <div class="cadet-row" ${isMe(c) ? 'style="border-color:var(--accent);"' : ''}>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="rank-badge ${idx < 3 ? 'top-rank' : ''}">${idx + 1}</div>
                        <div>
                            <div style="font-size:14px; font-weight:800;">${esc(c.name)}</div>
                            <div style="font-size:13px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${safeNum(c.completedCount)}/${lessons.length} Modül</div>
                        </div>
                    </div>
                    <div style="font-weight:800; font-size:18px; color:var(--accent-text); flex-shrink:0;">${safeNum(c.bestScore)} puan</div>
                </div>
            `).join('') + footer;
        };

        // ================= SINAV SİSTEMİ =================
        let qIdx = 0, qScore = 0, timerInt = null, quizDeadline = 0, perQuestionTimer = false, quizMode = 'general';
        let quizActive = false, questionAnswered = false;
        let moduleResults = {};

        function leaveQuizAllowed() {
            if (!quizActive) return true;
            if (!confirm('Sınav devam ediyor. Çıkarsanız bu sınav kaydedilmez. Çıkmak istiyor musunuz?')) return false;
            abortQuiz();
            flushProgress();
            return true;
        }

        function abortQuiz() {
            quizActive = false;
            clearInterval(timerInt);
        }

        function openQuizSetup() {
            playFeedback('tap');
            const box = document.getElementById('quiz-container');
            box.innerHTML = `
                <div class="question-box stagger-item stagger-1">
                    <div class="q-label">Sınav ayarları</div>
                    <div class="q-text" style="margin-bottom:12px;">Deneme sınavı</div>
                    <p style="font-size:14px; color:var(--text-secondary); margin-bottom:12px;">Havuzdaki <strong>${allQuizQuestions.length}</strong> sorudan en fazla 10 soru seçilir.</p>
                    <label for="sel-quiz-topic" style="display:block; font-size:14px; margin-bottom:6px;">Konu seç</label>
                    <select id="sel-quiz-topic" class="form-input" style="margin-bottom:12px;">
                        <option value="">Tüm konular (karışık)</option>
                        ${modShortNames.map((name, i) => {
                            const n = allQuizQuestions.filter(q => Number(q.mod) === i).length;
                            return `<option value="${i}" ${n === 0 ? 'disabled' : ''}>${esc(name)} (${n} soru)</option>`;
                        }).join('')}
                    </select>
                    <label class="remember-row" style="margin-bottom:0; justify-content:flex-start;">
                        <input type="checkbox" id="chk-per-q-timer">
                        <span>Soru başına 30 saniye kronometre (Zorlu Mod)</span>
                    </label>
                </div>
                <button class="btn-primary stagger-item stagger-2" onclick="startQuiz('general', null)">Sınavı başlat</button>
                <button class="btn-outline stagger-item stagger-3" onclick="goBackHome()">Ana sayfaya dön</button>
            `;
            openScreen('screen-quiz', 'Sınav hazırlığı', 'forward');
        }

        function startModuleMiniQuiz(modIdx) { startQuiz('mini', modIdx); }
        function startWrongQuestionsQuiz() { startQuiz('wrong', null); }

        function startQuiz(mode = 'general', modIdx = null) {
            playFeedback('tap');
            // Konu ve kronometre seçimi yalnızca sınav hazırlık ekranından başlatılan sınavda geçerlidir
            const fromSetup = mode === 'general' && currentScreenId === 'screen-quiz';
            const sel = fromSetup ? document.getElementById('sel-quiz-topic') : null;
            const chk = fromSetup ? document.getElementById('chk-per-q-timer') : null;
            if (sel && sel.value !== '') { mode = 'topic'; modIdx = Number(sel.value); }

            const inModule = (q) => Number(q.mod) === modIdx;
            let picked;
            if (mode === 'mini') picked = shuffled(allQuizQuestions.filter(inModule)).slice(0, 5);
            else if (mode === 'topic') picked = shuffled(allQuizQuestions.filter(inModule)).slice(0, 10);
            else if (mode === 'wrong') picked = shuffled(allQuizQuestions.filter(q => wrongQuestionIds.includes(q.id)));
            else picked = shuffled(allQuizQuestions).slice(0, 10);

            if (picked.length === 0) {
                alert('Bu kategoride çözülecek soru bulunamadı.');
                return;
            }

            abortQuiz();
            activeSessionQuestions = picked;
            quizMode = mode;
            perQuestionTimer = !!(chk && chk.checked);
            qIdx = 0;
            qScore = 0;
            moduleResults = {};

            const titles = { wrong: 'Yanlışlarını tekrar çöz', mini: 'Mini sınav', topic: 'Konu testi', general: 'Deneme sınavı' };
            openScreen('screen-quiz', titles[mode], 'forward');
            quizActive = true;
            // En az 10 dakika; uzun yanlış listelerinde soru başına 1 dakika
            if (!perQuestionTimer) startQuizClock(Math.max(600, picked.length * 60));
            renderQuestion();
        }

        const secondsLeft = () => Math.max(0, Math.ceil((quizDeadline - Date.now()) / 1000));

        function clockText() {
            const left = secondsLeft();
            return `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
        }

        // Bitiş anına göre sayar; uygulama arka plana atılsa da süre doğru kalır
        function startQuizClock(seconds) {
            clearInterval(timerInt);
            quizDeadline = Date.now() + seconds * 1000;
            timerInt = setInterval(quizTick, 500);
        }

        function quizTick() {
            if (!quizActive) { clearInterval(timerInt); return; }
            const el = document.getElementById('quiz-timer');
            if (el) el.innerText = clockText();
            if (secondsLeft() > 0) return;

            clearInterval(timerInt);
            if (!questionAnswered) recordAnswer(activeSessionQuestions[qIdx], false);
            if (perQuestionTimer) {
                qIdx++;
            } else {
                // Süre bitti: hiç görülmeyen sorular boş sayılır, yanlış listesine eklenmez
                activeSessionQuestions.slice(qIdx + 1).forEach((q) => countForModule(q, false));
                qIdx = activeSessionQuestions.length;
            }
            renderQuestion();
        }

        function countForModule(q, isCorrect) {
            const mKey = String(q.mod !== undefined ? q.mod : 0);
            if (!moduleResults[mKey]) moduleResults[mKey] = { correct: 0, total: 0 };
            moduleResults[mKey].total++;
            if (isCorrect) moduleResults[mKey].correct++;
        }

        function recordAnswer(q, isCorrect) {
            questionAnswered = true;
            countForModule(q, isCorrect);
            if (isCorrect) {
                qScore++;
                if (wrongQuestionIds.includes(q.id)) {
                    wrongQuestionIds = wrongQuestionIds.filter(id => id !== q.id);
                    saveLocalUserState();
                }
                return;
            }
            if (q.id && !wrongQuestionIds.includes(q.id)) {
                wrongQuestionIds.push(q.id);
                saveLocalUserState();
            }
            if (window.cloudRecordWrongQuestionStat) window.cloudRecordWrongQuestionStat(q.id, q.q);
        }

        function shuffleOptions(q) {
            const items = q.opts.map((o, i) => ({ text: String(o).replace(/^\s*[A-H]\)\s*/, ''), correct: i === q.ans }));
            for (let i = items.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [items[i], items[j]] = [items[j], items[i]];
            }
            return { ...q, opts: items.map((it, i) => 'ABCDEFGH'[i] + ') ' + it.text), ans: items.findIndex(it => it.correct) };
        }

        function renderQuestion() {
            const box = document.getElementById('quiz-container');
            const totalQ = activeSessionQuestions.length;
            if (qIdx >= totalQ) {
                abortQuiz();
                const pctTotal = totalQ > 0 ? Math.round((qScore / totalQ) * 100) : 0;
                const nowStr = new Date().toLocaleDateString('tr-TR');
                const modeLabel = quizMode === 'wrong' ? 'Yanlışlarım' : (quizMode === 'mini' ? 'Mini Test' : (quizMode === 'topic' ? 'Konu Testi' : 'Deneme'));
                examHistory = [{ date: nowStr, label: modeLabel, score: qScore, total: totalQ, pct: pctTotal }, ...examHistory].slice(0, 15);

                if (quizMode === 'general') {
                    examCount++;
                    if (pctTotal > bestScore) bestScore = pctTotal;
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
                        <div class="q-label">Sınav sonucu</div>
                        <div style="font-weight:800; font-size:36px; color:var(--navy-deep); margin:10px 0;">${safeNum(qScore)} / ${totalQ} doğru</div>
                        <p style="font-size:14px; color:var(--text-secondary);">En yüksek puanın: <strong>${safeNum(bestScore)} puan</strong></p>
                        ${weakestName && lowestPct < 100 ? `<p style="font-size:14px; color:var(--danger); font-weight:700; margin-top:6px;">Tekrar etmen önerilen konu: ${esc(weakestName)} (%${lowestPct})</p>` : ''}
                    </div>
                    ${breakdownHtml ? `<div class="content-box stagger-item stagger-2"><h3>Konulara göre başarı</h3>${breakdownHtml}</div>` : ''}
                    <button class="btn-primary stagger-item stagger-2" onclick="openQuizSetup()">Yeni sınav başlat</button>
                    <button class="btn-outline stagger-item stagger-3" onclick="goBackHome()">Ana sayfaya dön</button>
                `;
                return;
            }

            questionAnswered = false;
            if (perQuestionTimer) startQuizClock(30);
            const q = shuffleOptions(activeSessionQuestions[qIdx]);
            const pct = Math.round(((qIdx + 1) / totalQ) * 100);
            box.innerHTML = `
                <div class="quiz-top-meta">
                    <span>Soru ${qIdx + 1} / ${totalQ}</span>
                    <span class="timer-pill" id="quiz-timer">${clockText()}</span>
                </div>
                <div class="progress-track" style="margin-bottom:16px;">
                    <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <div class="question-box stagger-item stagger-1">
                    <div class="q-label">${esc(modTitle(Number(q.mod)))}</div>
                    <div class="q-text">${esc(q.q)}</div>
                </div>
                <div id="opts-wrap"></div>
                <div id="exp-wrap"></div>
                <button class="btn-primary" id="btn-next-q" style="display:none; margin-top:6px;" onclick="qIdx++; playFeedback('tap'); triggerRadarScan(); renderQuestion();">Sonraki soru</button>
            `;

            const wrap = document.getElementById('opts-wrap');
            q.opts.forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.className = `opt-btn stagger-item stagger-${i + 2}`;
                btn.innerHTML = `<span>${esc(opt)}</span><span></span>`;
                btn.onclick = () => {
                    if (!quizActive || questionAnswered) return;
                    if (perQuestionTimer) clearInterval(timerInt);
                    recordAnswer(q, i === q.ans);

                    document.querySelectorAll('#opts-wrap .opt-btn').forEach((b, idx) => {
                        b.disabled = true;
                        if (idx === q.ans) {
                            b.classList.add('correct');
                            b.lastElementChild.textContent = 'Doğru';
                        }
                    });
                    playFeedback(i === q.ans ? 'correct' : 'wrong');
                    if (i !== q.ans) {
                        btn.classList.add('wrong');
                        btn.lastElementChild.textContent = 'Yanlış';
                    }
                    if (q.exp) {
                        document.getElementById('exp-wrap').innerHTML = `<div class="exp-box"><strong>Açıklama:</strong> ${esc(q.exp)}</div>`;
                    }
                    document.getElementById('btn-next-q').style.display = 'block';
                };
                wrap.appendChild(btn);
            });
        }

        // ================= ÖĞRENCİ GERİ BİLDİRİM =================
        function sendStudentFeedback() {
            playFeedback('tap');
            const input = document.getElementById('feedback-input');
            const msg = input.value.trim();
            if (!msg || !currentUser) return;
            if (!window.cloudSendFeedback || !navigator.onLine) return alert('Bildirim göndermek için internet bağlantısı gerekli.');
            return runOnce('feedback', async () => {
                await window.cloudSendFeedback(currentUser.name, currentUser.user, msg);
                input.value = '';
                alert('Bildiriminiz komuta merkezine iletildi.');
            });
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
                <div style="border-top:1px solid var(--border-subtle); padding-top:8px; margin-top:8px; font-size:14px;">
                    <div style="font-weight:700;">Siz (${esc(f.time || '')}): ${esc(f.message)}</div>
                    ${f.adminReply ? `<div style="color:var(--accent-text); font-weight:800; margin-top:4px;">Komuta Cevabı: ${esc(f.adminReply)}</div>` : '<div style="font-size:13px; color:var(--text-secondary);">Henüz yanıtlanmadı</div>'}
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
        }

        function refreshFeedbacksNow() {
            playFeedback('tap');
            if (window.fetchFeedbacksDirect) window.fetchFeedbacksDirect();
        }

        window.renderAdminCadets = function() {
            const list = window.getCloudCadets ? window.getCloudCadets() : [];
            const pending = list.filter(c => c.status === 'pending');
            const activeOrFrozen = list.filter(c => c.status === 'approved' || c.status === 'frozen');

            document.getElementById('adm-approved-num').innerText = list.filter(c => c.status === 'approved').length;
            document.getElementById('adm-pending-num').innerText = pending.length;

            const pDiv = document.getElementById('adm-pending-list');
            pDiv.innerHTML = pending.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Onay bekleyen kayıt talebi bulunmuyor.</p></div>'
                : pending.map(c => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:14px; font-weight:800;">${esc(c.name)}</div>
                            <div style="font-size:13px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${esc(c.email || '')} • ${esc(c.time)}</div>
                        </div>
                        <div style="display:flex; gap:6px;">
                            <button class="btn-mini-gold" data-action="approve-cadet" data-id="${esc(c.user)}">Onayla</button>
                            <button class="btn-mini-red" data-action="delete-cadet" data-id="${esc(c.user)}">Reddet</button>
                        </div>
                    </div>
                `).join('');

            const aDiv = document.getElementById('adm-approved-list');
            aDiv.innerHTML = activeOrFrozen.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz onaylı öğrenci bulunmuyor.</p></div>'
                : activeOrFrozen.map((c, idx) => {
                    const isFrozen = c.status === 'frozen';
                    return `
                        <div class="cadet-row" style="flex-direction:column; align-items:stretch; ${isFrozen ? 'border-color:var(--danger);' : ''}">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <div>
                                    <div style="font-size:14px; font-weight:800;">${idx + 1}. ${esc(c.name)} ${isFrozen ? '<span style="color:var(--danger);">(donduruldu)</span>' : ''}</div>
                                    <div style="font-size:13px; font-weight:600; color:var(--text-secondary);">No: ${esc(c.user)} • ${safeNum(c.completedCount)}/${lessons.length} Modül • ${safeNum(c.bestScore)} Puan • ${formatStudyTime(c.studyMinutes)}</div>
                                </div>
                                <div style="display:flex; gap:4px; flex-wrap:wrap; justify-content:flex-end;">
                                    <button class="btn-mini-amber" data-action="edit-cadet" data-id="${esc(c.user)}">Düzenle</button>
                                    ${isFrozen
                                        ? `<button class="btn-mini-gold" data-action="approve-cadet" data-id="${esc(c.user)}">Aktifleştir</button>`
                                        : `<button class="btn-mini-amber" data-action="freeze-cadet" data-id="${esc(c.user)}">Dondur</button>`}
                                    <button class="btn-mini-red" data-action="delete-cadet" data-id="${esc(c.user)}">Sil</button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

        };

        function renderAdmin() {
            window.renderAdminCadets();
            window.renderAdminLessonCards();
            window.renderAdminQuestions();
            window.renderHardestQuestions();
            window.renderAdminFeedbacks();
            window.renderAuditLogs();
            window.renderNoticeHistory();
        }

        const findCadet = (user) => (window.getCloudCadets ? window.getCloudCadets() : []).find(c => c.user === user);
        const cadetLabel = (user) => {
            const c = findCadet(user);
            return c && c.name ? `${c.name} (${user})` : user;
        };

        function approveAllPendingCadets() {
            const list = (window.getCloudCadets ? window.getCloudCadets() : []).filter(c => c.status === 'pending');
            if (list.length === 0) return alert('Onay bekleyen öğrenci yok.');
            if (!confirm(`Onay bekleyen ${list.length} öğrencinin tamamı onaylansın mı?`)) return;
            playFeedback('correct');
            return runOnce('approve', async () => {
                const n = await window.cloudApproveCadets(list.map(c => c.user));
                alert(`${n} öğrenci toplu olarak onaylandı!`);
            });
        }

        function approveCadet(user) {
            playFeedback('correct');
            return runOnce('cadet-' + user, () => window.cloudApproveCadets([user]));
        }

        function editCadetPrompt(user) {
            playFeedback('tap');
            const cadet = findCadet(user);
            const nextName = prompt('Öğrencinin yeni Ad Soyad bilgisini girin:', cadet ? cadet.name : '');
            if (!nextName || !nextName.trim()) return;
            return runOnce('cadet-' + user, () => window.cloudEditCadetName(user, nextName));
        }

        function freezeCadet(user) {
            playFeedback('tap');
            return runOnce('cadet-' + user, () => window.cloudFreezeCadet(user));
        }

        function deleteCadet(user) {
            playFeedback('tap');
            const cadet = findCadet(user);
            const text = cadet && cadet.status === 'pending'
                ? `${cadetLabel(user)} kayıt talebi reddedilsin mi?`
                : `${cadetLabel(user)} kaydı ve bütün ilerlemesi kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`;
            if (!confirm(text)) return;
            return runOnce('cadet-' + user, () => window.cloudDeleteCadet(user));
        }

        window.renderNoticeHistory = function() {
            const box = document.getElementById('notice-history-box');
            if (!box) return;
            const hist = window.getNoticeHistory ? window.getNoticeHistory() : [];
            if (hist.length === 0) { box.innerHTML = ''; return; }
            box.innerHTML = `<div class="content-box" style="padding:10px 12px;"><div style="font-size:12px; font-weight:800; color:var(--accent-text); margin-bottom:6px;">Duyuru geçmişi</div>${hist.slice(0, 4).map(h => `<div style="font-size:13px; border-bottom:1px solid var(--border-subtle); padding:4px 0;"><strong>${esc(h.time)}:</strong> ${esc(h.text)}</div>`).join('')}</div>`;
        };

        window.renderAuditLogs = function() {
            const box = document.getElementById('adm-audit-list');
            if (!box) return;
            const logs = (window.getCloudAuditLogs ? window.getCloudAuditLogs() : []).slice(0, 12);
            box.innerHTML = logs.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz yönetici işlem kaydı bulunmuyor.</p></div>'
                : `<div class="content-box" style="padding:10px 12px;">${logs.map(l => `<div style="font-size:13px; border-bottom:1px solid var(--border-subtle); padding:5px 0;"><strong>${esc(l.time)}:</strong> ${esc(l.action)}</div>`).join('')}</div>`;
        };

        window.renderAdminLessonCards = function() {
            const cList = window.getCloudLessonCards ? window.getCloudLessonCards() : [];
            const countEl = document.getElementById('cloud-cards-count');
            const box = document.getElementById('adm-cards-list');
            if (countEl) countEl.innerText = cList.length;
            if (!box) return;

            box.innerHTML = cList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz buluta eklenmiş özel modül kartı yok.</p></div>'
                : cList.map((item) => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:12px; font-weight:800; color:var(--accent-text);">${esc(modShortNames[item.modIdx] || 'Modül')} • ${esc(item.badge || '')}</div>
                            <div style="font-size:14px; font-weight:800;">${esc(item.title)}</div>
                        </div>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                            <button class="btn-mini-amber" data-action="edit-card" data-id="${esc(item.id)}">Düzenle</button>
                            <button class="btn-mini-red" data-action="delete-card" data-id="${esc(item.id)}">Sil</button>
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
            document.getElementById('lesson-form-heading').innerText = 'Modül kartını düzenle';
            document.getElementById('btn-save-card').innerText = 'Değişiklikleri kaydet';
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
            document.getElementById('lesson-form-heading').innerText = 'Modüle yeni bilgi kartı ekle';
            document.getElementById('btn-save-card').innerText = 'Kartı modüle ekle';
            document.getElementById('btn-cancel-edit-card').style.display = 'none';
        }

        function saveCloudLessonCard() {
            playFeedback('tap');
            const editId = document.getElementById('edit-card-id').value.trim();
            const modIdx = parseInt(document.getElementById('new-card-mod').value);
            const badge = document.getElementById('new-card-badge').value.trim() || 'Ek bilgi';
            const title = document.getElementById('new-card-title').value.trim();
            const text = document.getElementById('new-card-text').value.trim();
            const specsRaw = document.getElementById('new-card-specs').value.trim();
            const bulletsRaw = document.getElementById('new-card-bullets').value.trim();

            if (!title || (!text && !specsRaw && !bulletsRaw)) { alert('Lütfen en az alt başlık ve açıklama/özellik girin.'); return; }

            const specs = specsRaw.split('\n').map(parseSpec).filter(Boolean);
            const bullets = bulletsRaw.split('\n').map(l => l.trim()).filter(Boolean);
            const card = { modIdx, badge, title, text, specs, bullets };

            return runOnce('save-card', async () => {
                if (editId) await window.cloudUpdateLessonCard(editId, card);
                else await window.cloudAddLessonCards([card]);
                resetLessonCardForm();
                alert(editId ? 'Modül kartı güncellendi!' : 'Yeni bilgi kartı ilgili modüle canlı olarak eklendi!');
            });
        }

        // "Başlık: Değer" satırını ayırır
        function parseSpec(line) {
            const parts = String(line).split(':');
            if (parts.length < 2 || !parts[0].trim()) return null;
            return { k: parts[0].trim(), v: parts.slice(1).join(':').trim() };
        }

        function removeCloudLessonCard(id) {
            playFeedback('tap');
            const item = (window.getCloudLessonCards ? window.getCloudLessonCards() : []).find(c => c.id === id);
            if (!confirm(`"${item ? item.title : 'Bu kart'}" silinsin mi? Bu işlem geri alınamaz.`)) return;
            return runOnce('card-' + id, () => window.cloudDeleteLessonCard(id));
        }

        // ================= TOPLU YÜKLEME =================
        const BULK_CHUNK = 400;
        const bulkError = (msg) => `<div style="font-size:14px; color:var(--danger); margin-bottom:4px;">${esc(msg)}</div>`;

        // Hatalı satırları sessizce düzeltmek yerine satır numarasıyla gösterir
        function bulkSkipped(errors) {
            if (errors.length === 0) return '';
            const more = errors.length > 8 ? bulkError(`... ve ${errors.length - 8} hatalı kayıt daha`) : '';
            return bulkError(`${errors.length} kayıt hatalı, yüklenmeyecek:`) + errors.slice(0, 8).map(bulkError).join('') + more;
        }

        function parseModuleIndex(value) {
            const text = String(value === undefined || value === null ? '' : value).trim();
            return /^[0-6]$/.test(text) ? Number(text) : -1;
        }

        // Doğru cevap: 0-3 veya A-D
        function parseAnswerIndex(value) {
            const text = trUpper(value === undefined || value === null ? '' : String(value)).trim().replace(/[).]$/, '');
            if (/^[0-3]$/.test(text)) return Number(text);
            const letter = 'ABCD'.indexOf(text);
            return text.length === 1 ? letter : -1;
        }

        async function uploadInChunks(list, upload) {
            // Yüklenen bölüm listeden düşer; yarıda kalırsa tekrar denemek kopya oluşturmaz
            while (list.length > 0) {
                const part = list.slice(0, BULK_CHUNK);
                await upload(part);
                list.splice(0, part.length);
            }
        }

        let parsedBulkLessons = [];

        function previewBulkLessons() {
            playFeedback('tap');
            const raw = document.getElementById('bulk-lesson-input').value.trim();
            const box = document.getElementById('bulk-lesson-preview');
            parsedBulkLessons = [];
            const errors = [];
            if (!raw) { box.innerHTML = bulkError('Metin alanı boş.'); return; }

            let arr;
            try {
                arr = JSON.parse(raw);
                if (!Array.isArray(arr) || arr.length === 0) throw new Error('Dizi formatında değil.');
            } catch (e) {
                box.innerHTML = bulkError(`JSON biçimi hatalı: ${e.message}`);
                return;
            }

            arr.forEach((item, i) => {
                const row = item && typeof item === 'object' ? item : {};
                const title = String(row.title || '').trim();
                const modIdx = parseModuleIndex(row.modIdx !== undefined ? row.modIdx : row.mod);
                const text = String(row.text || row.desc || '').trim();
                const specs = (Array.isArray(row.specs) ? row.specs : []).map(s =>
                    s && typeof s === 'object' && s.k !== undefined
                        ? { k: String(s.k).trim(), v: String(s.v === undefined || s.v === null ? '' : s.v).trim() }
                        : parseSpec(s)
                ).filter(Boolean);
                const bulletSource = Array.isArray(row.bullets) ? row.bullets : (Array.isArray(row.items) ? row.items : []);
                const bullets = bulletSource.map(b => String(b).trim()).filter(Boolean);

                if (!title) errors.push(`${i + 1}. kart: başlık (title) yok.`);
                else if (modIdx < 0) errors.push(`${i + 1}. kart: mod 0-6 arasında olmalı.`);
                else if (!text && specs.length === 0 && bullets.length === 0) errors.push(`${i + 1}. kart: içerik boş.`);
                else parsedBulkLessons.push({ modIdx, badge: String(row.badge || row.tag || 'Ek bilgi').trim(), title, text, specs, bullets });
            });

            const n = parsedBulkLessons.length;
            box.innerHTML = bulkSkipped(errors) + (n === 0 ? bulkError('Yüklenebilecek konu kartı yok.') : `
                <div style="font-size:14px; font-weight:800; color:var(--success); margin:6px 0;">${n} konu kartı hazırlandı:</div>
                ${parsedBulkLessons.slice(0, 6).map((item, i) => `<div style="font-size:13px; margin-bottom:4px;">${i + 1}. [${esc(modShortNames[item.modIdx])}] ${esc(item.title)}</div>`).join('')}
                <button class="btn-gold" onclick="commitBulkLessons()">Onayla ve tümünü yükle (${n})</button>
            `);
        }

        function commitBulkLessons() {
            const n = parsedBulkLessons.length;
            if (n === 0) return;
            playFeedback('correct');
            return runOnce('bulk-lessons', async () => {
                await uploadInChunks(parsedBulkLessons, window.cloudAddLessonCards);
                document.getElementById('bulk-lesson-input').value = '';
                document.getElementById('bulk-lesson-preview').innerHTML = '';
                alert(`${n} konu anlatımı kartı başarıyla modüllere eklendi!`);
            });
        }

        let parsedBulkQuestions = [];

        function previewBulkQuestions() {
            playFeedback('tap');
            const raw = document.getElementById('bulk-q-input').value.trim();
            const box = document.getElementById('bulk-q-preview');
            parsedBulkQuestions = [];
            const errors = [];
            if (!raw) { box.innerHTML = bulkError('Metin alanı boş.'); return; }

            let rows;
            if (raw.startsWith('[')) {
                try {
                    rows = JSON.parse(raw);
                    if (!Array.isArray(rows)) throw new Error('Dizi formatında değil.');
                } catch (e) { box.innerHTML = bulkError(`JSON biçimi hatalı: ${e.message}`); return; }
                rows = rows.map((r, i) => ({ ...(r && typeof r === 'object' ? r : {}), label: `${i + 1}. soru` }));
            } else {
                rows = raw.split('\n').map((line, i) => ({ line: line.trim(), label: `${i + 1}. satır` }))
                    .filter(r => r.line)
                    .map(({ line, label }) => {
                        const p = line.split('|').map(x => x.trim());
                        return p.length < 7
                            ? { label, broken: true }
                            : { label, q: p[0], opts: p.slice(1, 5), ans: p[5], mod: p[6], exp: p.slice(7).join('|') };
                    });
            }

            rows.forEach((row) => {
                if (row.broken) { errors.push(`${row.label}: en az 7 alan olmalı (Soru|A|B|C|D|Doğru|Modül).`); return; }
                const q = String(row.q || '').trim();
                const opts = (Array.isArray(row.opts) ? row.opts : [])
                    .map(o => String(o === undefined || o === null ? '' : o).trim().replace(/^[A-D]\)\s*/, ''));
                const ans = parseAnswerIndex(row.ans);
                const mod = parseModuleIndex(row.mod);
                if (!q) errors.push(`${row.label}: soru metni boş.`);
                else if (opts.length !== 4 || opts.some(o => !o)) errors.push(`${row.label}: 4 dolu şık olmalı.`);
                else if (ans < 0) errors.push(`${row.label}: doğru cevap 0-3 veya A-D olmalı.`);
                else if (mod < 0) errors.push(`${row.label}: modül 0-6 arasında olmalı.`);
                else parsedBulkQuestions.push({
                    mod, q, ans,
                    opts: opts.map((o, i) => `${'ABCD'[i]}) ${o}`),
                    exp: String(row.exp || '').trim()
                });
            });

            const n = parsedBulkQuestions.length;
            box.innerHTML = bulkSkipped(errors) + (n === 0 ? bulkError('Yüklenebilecek soru yok.') : `
                <div style="font-size:14px; font-weight:800; color:var(--success); margin:6px 0;">${n} soru hazırlandı. Doğru cevapları kontrol edin:</div>
                <div style="max-height:260px; overflow-y:auto;">
                    ${parsedBulkQuestions.map((item, i) => `<div style="font-size:13px; margin-bottom:6px;">${i + 1}. ${esc(item.q)}<br><strong style="color:var(--success);">${esc(item.opts[item.ans])}</strong> • ${esc(modShortNames[item.mod])}</div>`).join('')}
                </div>
                <button class="btn-gold" onclick="commitBulkQuestions()">Onayla ve tümünü yükle (${n})</button>
            `);
        }

        function commitBulkQuestions() {
            const n = parsedBulkQuestions.length;
            if (n === 0) return;
            playFeedback('correct');
            return runOnce('bulk-questions', async () => {
                await uploadInChunks(parsedBulkQuestions, window.cloudAddQuestions);
                document.getElementById('bulk-q-input').value = '';
                document.getElementById('bulk-q-preview').innerHTML = '';
                alert(`${n} soru başarıyla havuza eklendi!`);
            });
        }

        window.renderAdminQuestions = function() {
            const qList = window.getCloudQuestions ? window.getCloudQuestions() : [];
            const countEl = document.getElementById('cloud-q-count');
            const box = document.getElementById('adm-questions-list');
            if (countEl) countEl.innerText = qList.length;
            if (!box) return;

            box.innerHTML = qList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz buluta eklenmiş özel soru yok (8 temel soru aktif).</p></div>'
                : qList.map((item, i) => `
                    <div class="cadet-row">
                        <div>
                            <div style="font-size:12px; font-weight:800; color:var(--accent-text);">${esc(modShortNames[Number(item.mod)] || 'Genel')}</div>
                            <div style="font-size:14px; font-weight:800;">${i + 1}. ${esc(item.q)}</div>
                            <div style="font-size:13px; font-weight:600; color:var(--text-secondary);">${isUsableQuestion(item) ? 'Doğru: ' + esc(item.opts[item.ans]) : '<span style="color:var(--danger);">Eksik veya hatalı soru: sınavda gösterilmiyor</span>'}</div>
                        </div>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                            <button class="btn-mini-amber" data-action="edit-q" data-id="${esc(item.id)}">Düzenle</button>
                            <button class="btn-mini-red" data-action="delete-q" data-id="${esc(item.id)}">Sil</button>
                        </div>
                    </div>
                `).join('');
        };

        function startEditQuestion(id) {
            playFeedback('tap');
            const item = (window.getCloudQuestions ? window.getCloudQuestions() : []).find(q => q.id === id);
            if (!item) return;
            const optText = (i) => String((item.opts || [])[i] || '').replace(/^\s*[A-D]\)\s*/, '');
            document.getElementById('edit-q-id').value = item.id;
            document.getElementById('new-q-mod').value = String(item.mod || 0);
            document.getElementById('new-q-text').value = item.q || '';
            document.getElementById('new-q-opt0').value = optText(0);
            document.getElementById('new-q-opt1').value = optText(1);
            document.getElementById('new-q-opt2').value = optText(2);
            document.getElementById('new-q-opt3').value = optText(3);
            document.getElementById('new-q-ans').value = String(item.ans || 0);
            document.getElementById('new-q-exp').value = item.exp || '';
            document.getElementById('q-form-heading').innerText = 'Sınav sorusunu düzenle';
            document.getElementById('btn-save-q').innerText = 'Soruyu güncelle';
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
            document.getElementById('q-form-heading').innerText = 'Yeni sınav sorusu ekle';
            document.getElementById('btn-save-q').innerText = 'Soruyu havuza ekle';
            document.getElementById('btn-cancel-edit-q').style.display = 'none';
        }

        function saveCloudQuestion() {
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
            return runOnce('save-question', async () => {
                if (editId) await window.cloudUpdateQuestion(editId, payload);
                else await window.cloudAddQuestions([payload]);
                resetQuestionForm();
                alert(editId ? 'Soru güncellendi!' : 'Soru canlı soru havuzuna eklendi!');
            });
        }

        function removeCloudQuestion(id) {
            playFeedback('tap');
            const item = (window.getCloudQuestions ? window.getCloudQuestions() : []).find(q => q.id === id);
            if (!confirm(`Bu soru silinsin mi? Bu işlem geri alınamaz.\n\n${item ? item.q : ''}`)) return;
            return runOnce('question-' + id, () => window.cloudDeleteQuestion(id));
        }

        window.renderHardestQuestions = function() {
            const box = document.getElementById('adm-hardest-list');
            if (!box) return;
            const list = (window.getCloudQuestionStats ? window.getCloudQuestionStats() : []).slice(0, 10);
            box.innerHTML = list.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Henüz yanlış soru istatistiği oluşmadı.</p></div>'
                : list.map((s, idx) => `
                    <div class="cadet-row">
                        <div style="font-size:14px; font-weight:700;">${idx + 1}. ${esc(s.qText)}</div>
                        <div style="font-weight:800; font-size:14px; color:var(--danger); flex-shrink:0;">${safeNum(s.wrongCount)} yanlış</div>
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
                box.innerHTML = `<div class="content-box" style="border-color:var(--danger);"><p style="margin:0; font-size:14px; color:var(--danger);">Okuma Hatası: ${esc(err)}</p></div>`;
                return;
            }

            box.innerHTML = fList.length === 0
                ? '<div class="content-box"><p style="margin:0; font-size:14px;">Gelen öğrenci bildirimi bulunmuyor.</p></div>'
                : fList.map(f => `
                    <div class="cadet-row" style="flex-direction:column; align-items:stretch;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                            <div>
                                <div style="font-size:14px; font-weight:800;">${esc(f.senderName)} (${esc(f.senderUser)}) • ${esc(f.time || '')}</div>
                                <div style="font-size:14px; color:var(--text-secondary); margin-top:3px;">${esc(f.message)}</div>
                                ${f.adminReply ? `<div style="font-size:13px; font-weight:800; color:var(--accent-text); margin-top:4px;">Yanıtınız: ${esc(f.adminReply)}</div>` : ''}
                            </div>
                            <div style="display:flex; gap:5px; flex-shrink:0;">
                                <button class="btn-mini-gold" data-action="reply-fb" data-id="${esc(f.id)}">Yanıtla</button>
                                <button class="btn-mini-red" data-action="delete-fb" data-id="${esc(f.id)}">Sil</button>
                            </div>
                        </div>
                    </div>
                `).join('');
        };

        function replyFeedbackPrompt(id) {
            playFeedback('tap');
            const ans = prompt('Öğrenciye gönderilecek yönetici yanıtını yazın:');
            if (!ans || !ans.trim()) return;
            return runOnce('fb-' + id, async () => {
                await window.cloudReplyFeedback(id, ans.trim());
                alert('Yanıtınız öğrenciye iletildi.');
            });
        }

        function removeFeedback(id) {
            playFeedback('tap');
            if (!confirm('Bu bildirim silinsin mi? Bu işlem geri alınamaz.')) return;
            return runOnce('fb-' + id, () => window.cloudDeleteFeedback(id));
        }

        function saveExamDate() {
            playFeedback('tap');
            const d = document.getElementById('exam-target-date').value;
            const l = document.getElementById('exam-target-label').value.trim() || 'Hedef sınav';
            if (!d) return alert('Lütfen bir tarih seçin.');
            return runOnce('exam-date', async () => {
                await window.cloudSaveExamDate(d, l);
                alert('Sınav geri sayımı ana ekranda yayınlandı.');
            });
        }

        function clearExamDate() {
            playFeedback('tap');
            return runOnce('exam-date', async () => {
                await window.cloudClearExamDate();
                alert('Geri sayım kaldırıldı.');
            });
        }

        function updateAdminPassword() {
            playFeedback('tap');
            const np = document.getElementById('new-admin-pass').value.trim();
            if (np.length < 6) { alert('Yeni yönetici şifresi en az 6 karakter olmalıdır.'); return; }
            return runOnce('admin-pass', async () => {
                await window.cloudUpdateAdminPass(np);
                document.getElementById('new-admin-pass').value = '';
                alert('Yönetici şifresi başarıyla güncellendi.');
            });
        }

        function publishNotice() {
            playFeedback('tap');
            const input = document.getElementById('notice-input');
            const txt = input.value.trim();
            if (!txt) return;
            return runOnce('notice', async () => {
                await window.cloudPublishNotice(txt);
                input.value = '';
                alert('Komuta duyurusu tüm cihazlara canlı olarak yayınlandı.');
            });
        }

        function clearNotice() {
            playFeedback('tap');
            return runOnce('notice', async () => {
                await window.cloudClearNotice();
                alert('Aktif duyuru tüm cihazlardan kaldırıldı.');
            });
        }

        // Klavye ile kullanım: kart görünümündeki düğmeler Enter / Boşluk ile de açılır
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            if (e.target instanceof HTMLElement && e.target.getAttribute('role') === 'button') {
                e.preventDefault();
                e.target.click();
            }
        });

        // ================= GERÇEK SERVICE WORKER KAYDI (sw.js) =================
        if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
