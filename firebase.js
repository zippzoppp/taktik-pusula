import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
        import {
            getAuth,
            createUserWithEmailAndPassword,
            signInWithEmailAndPassword,
            sendPasswordResetEmail,
            verifyPasswordResetCode,
            confirmPasswordReset,
            signOut,
            updatePassword,
            onAuthStateChanged
        } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
        import { getFirestore, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, collection, getDocs, query, where, increment, onSnapshot, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

        const firebaseConfig = {
            apiKey: "AIzaSyAmwkG9qV-1GfxtfD41wtxuezR9euEan3E",
            authDomain: "taktik-pusula-e7796.firebaseapp.com",
            projectId: "taktik-pusula-e7796",
            storageBucket: "taktik-pusula-e7796.firebasestorage.app",
            messagingSenderId: "826405691639",
            appId: "1:826405691639:web:60eb32c3b51c693415f3f2",
            measurementId: "G-FKWCNS0932"
        };

        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);
        const AUTH_DOMAIN_SUFFIX = "@taktikpusula.app";
        const ADMIN_EMAIL = "komuta" + AUTH_DOMAIN_SUFFIX;

        window.escapeHTML = function(str) {
            return String(str || "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");
        };

        function mapAuthError(code) {
            switch (code) {
                case "auth/email-already-in-use":
                    return "Bu e-posta adresi ile daha önce kayıt oluşturulmuş.";
                case "auth/invalid-email":
                    return "Lütfen geçerli bir e-posta adresi girin.";
                case "auth/weak-password":
                    return "Şifre çok zayıf. En az 6 karakter belirleyin.";
                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/user-not-found":
                    return "E-posta adresi veya şifre hatalı.";
                case "auth/expired-action-code":
                case "auth/invalid-action-code":
                    return "Şifre sıfırlama bağlantısının süresi dolmuş veya daha önce kullanılmış.";
                case "auth/too-many-requests":
                    return "Çok fazla başarısız deneme yapıldı. Lütfen birkaç dakika bekleyin.";
                case "auth/network-request-failed":
                    return "Ağ bağlantısı hatası. İnternetinizi kontrol edin.";
                default:
                    return "Doğrulama hatası: " + (code || "Bilinmeyen hata");
            }
        }

        // URL'DE ŞİFRE SIFIRLAMA KODU (oobCode) VARSA UYGULAMA İÇİ EKRANI AÇ
        window.checkIncomingResetLink = async function() {
            const params = new URLSearchParams(window.location.search);
            const mode = params.get("mode");
            const oobCode = params.get("oobCode");
            if (mode === "resetPassword" && oobCode) {
                try {
                    const email = await verifyPasswordResetCode(auth, oobCode);
                    if (window.openInAppPasswordReset) {
                        window.openInAppPasswordReset(oobCode, email);
                    }
                    return true;
                } catch (e) {
                    if (window.showAuthMsgExternal) {
                        window.showAuthMsgExternal(mapAuthError(e.code), false);
                    }
                }
            }
            return false;
        };

        window.cloudConfirmPasswordReset = async function(oobCode, newPass) {
            await confirmPasswordReset(auth, oobCode, newPass);
        };

        let cloudCadets = [];
        let cloudLeaderboard = [];
        let cloudQuestions = [];
        let cloudFeedbacks = [];
        let cloudLessonCards = [];
        let cloudQuestionStats = [];
        let myStudentFeedbacks = [];
        let cloudAuditLogs = [];
        let noticeHistory = [];

                function updateNetworkStatusBadge() {
            const dot = document.getElementById("cloud-dot");
            const statusText = document.getElementById("cloud-status-text");
            if (!navigator.onLine) {
                if (dot) dot.style.backgroundColor = "#dc2626";
                if (statusText) {
                    statusText.innerText = "ÇEVRİMDIŞI // YALNIZCA ÖNBELLEKTEKİ DERSLER AÇILIR";
                }
                return;
            }
            if (dot) dot.style.backgroundColor = "#16a34a";
            if (statusText) {
                statusText.innerText = "BULUT SİSTEMİ AKTİF // GÜVENLİ BAĞLANTI";
            }
        }

        window.addEventListener("online", updateNetworkStatusBadge);
        window.addEventListener("offline", updateNetworkStatusBadge);

        // 1. LİDERLİK TABLOSU
        onSnapshot(collection(db, "leaderboard"), (snapshot) => {
            cloudLeaderboard = [];
            snapshot.forEach((docSnap) => cloudLeaderboard.push(docSnap.data()));
            updateNetworkStatusBadge();
            if (window.renderLeaderboard) window.renderLeaderboard();
        }, () => {
            const dot = document.getElementById("cloud-dot");
            const statusText = document.getElementById("cloud-status-text");
            if (dot) dot.style.backgroundColor = "#dc2626";
            if (statusText) {
                statusText.innerText = "ÇEVRİMDIŞI // GİRİŞ VE CANLI VERİ İNTERNET GEREKTİRİR";
            }
        });


        // 2. DUYURU & SINAV SAYACI
        onSnapshot(doc(db, "system", "notice"), (docSnap) => {
            const banner = document.getElementById("notice-banner");
            if (!banner) return;
            if (docSnap.exists() && docSnap.data().text) {
                noticeHistory = docSnap.data().history || [];
                banner.innerHTML = `
                    <div class="content-box" style="border-color:var(--gold);">
                        <h3>KOMUTA DUYURUSU</h3>
                        <p style="margin:0;">${window.escapeHTML(docSnap.data().text)}</p>
                    </div>
                `;
            } else {
                banner.innerHTML = "";
            }
            if (window.renderNoticeHistory) window.renderNoticeHistory();
        }, () => {});

        onSnapshot(doc(db, "system", "exam_date"), (docSnap) => {
            const banner = document.getElementById("exam-countdown-banner");
            if (!banner) return;
            if (docSnap.exists() && docSnap.data().date) {
                const target = new Date(docSnap.data().date + "T09:00:00");
                const diffDays = Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                const lbl = docSnap.data().label || "HEDEF SINAV TARİHİ";
                const dayText = diffDays > 0 ? `${diffDays} GÜN KALDI` : (diffDays === 0 ? "BUGÜN!" : "TAMAMLANDI");
                banner.innerHTML = `
                    <div class="countdown-bar">
                        <span>${window.escapeHTML(lbl.toUpperCase())}</span>
                        <span style="color:var(--gold);">${dayText}</span>
                    </div>
                `;
            } else {
                banner.innerHTML = "";
            }
        }, () => {});

        // 3. SORU HAVUZU & MODÜL KARTLARI
        onSnapshot(collection(db, "questions"), (snapshot) => {
            cloudQuestions = [];
            snapshot.forEach((docSnap) => cloudQuestions.push({ id: docSnap.id, ...docSnap.data() }));
            if (window.syncQuestionPool) window.syncQuestionPool(cloudQuestions);
            if (window.renderAdminQuestions) window.renderAdminQuestions();
        }, () => {});

        onSnapshot(collection(db, "lesson_cards"), (snapshot) => {
            cloudLessonCards = [];
            snapshot.forEach((docSnap) => cloudLessonCards.push({ id: docSnap.id, ...docSnap.data() }));
            cloudLessonCards.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
            if (window.renderAdminLessonCards) window.renderAdminLessonCards();
        }, () => {});

        // 4. ANLIK HESAP DURUMU KORUMASI
        let unsubCadetGuard = null;
        window.startStudentAccountGuard = function(user) {
            if (unsubCadetGuard) unsubCadetGuard();
            if (!user) return;
            unsubCadetGuard = onSnapshot(doc(db, "cadets", user), (docSnap) => {
                if (!docSnap.exists() || docSnap.data().status !== "approved") {
                    alert("Hesabınız yönetici tarafından donduruldu veya erişime kapatıldı.");
                    if (window.forceLogoutFromGuard) window.forceLogoutFromGuard();
                }
            }, () => {});
        };

        // 5. YÖNETİCİ DİNLEYİCİLERİ & AUDIT LOG
        let unsubCadets = null;
        let unsubFeedbacks = null;
        let unsubStats = null;
        let unsubMyFb = null;
        let unsubAudit = null;
        let feedbackFetchError = "";

        window.logAdminAudit = async function(actionText) {
            try {
                const now = new Date();
                const t = now.toLocaleDateString("tr-TR") + " " + now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
                await addDoc(collection(db, "audit_logs"), {
                    action: String(actionText || "").slice(0, 200),
                    time: t,
                    createdAt: Date.now()
                });
            } catch (_) {}
        };

        window.startAdminListeners = function() {
            if (unsubCadets) unsubCadets();
            unsubCadets = onSnapshot(collection(db, "cadets"), (snapshot) => {
                cloudCadets = [];
                snapshot.forEach((docSnap) => cloudCadets.push(docSnap.data()));
                if (window.renderAdmin) window.renderAdmin();
            }, () => {});

            if (unsubStats) unsubStats();
            unsubStats = onSnapshot(collection(db, "question_stats"), (snapshot) => {
                cloudQuestionStats = [];
                snapshot.forEach((docSnap) => cloudQuestionStats.push({ id: docSnap.id, ...docSnap.data() }));
                cloudQuestionStats.sort((a, b) => (b.wrongCount || 0) - (a.wrongCount || 0));
                if (window.renderHardestQuestions) window.renderHardestQuestions();
            }, () => {});

            if (unsubAudit) unsubAudit();
            unsubAudit = onSnapshot(collection(db, "audit_logs"), (snapshot) => {
                cloudAuditLogs = [];
                snapshot.forEach((docSnap) => cloudAuditLogs.push({ id: docSnap.id, ...docSnap.data() }));
                cloudAuditLogs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                if (window.renderAuditLogs) window.renderAuditLogs();
            }, () => {});

            if (unsubFeedbacks) unsubFeedbacks();
            feedbackFetchError = "";
            window.fetchFeedbacksDirect();
            unsubFeedbacks = onSnapshot(collection(db, "feedbacks"), (snapshot) => {
                feedbackFetchError = "";
                cloudFeedbacks = [];
                snapshot.forEach((docSnap) => cloudFeedbacks.push({ id: docSnap.id, ...docSnap.data() }));
                cloudFeedbacks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
            }, (err) => {
                feedbackFetchError = (err.code || err.message || "Okuma yetkisi hatası");
                if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
            });
        };

        window.startStudentFeedbackListener = function(uid) {
            if (unsubMyFb) unsubMyFb();
            if (!uid) return;
            const q = query(collection(db, "feedbacks"), where("senderUid", "==", uid));
            unsubMyFb = onSnapshot(q, (snapshot) => {
                myStudentFeedbacks = [];
                snapshot.forEach((docSnap) => myStudentFeedbacks.push({ id: docSnap.id, ...docSnap.data() }));
                myStudentFeedbacks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                if (window.renderStudentFeedbacks) window.renderStudentFeedbacks();
            }, () => {});
        };

        window.fetchFeedbacksDirect = async function() {
            feedbackFetchError = "";
            try {
                const snap = await getDocs(collection(db, "feedbacks"));
                cloudFeedbacks = [];
                snap.forEach((docSnap) => cloudFeedbacks.push({ id: docSnap.id, ...docSnap.data() }));
                cloudFeedbacks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            } catch (err) {
                feedbackFetchError = (err.code || err.message || "Okuma yetkisi hatası");
            }
            if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
        };

        window.getFeedbackError = () => feedbackFetchError;

        // KAYIT
        window.cloudRegister = async function(name, user, email, pass) {
            const btn = document.getElementById("btn-reg-submit");
            btn.disabled = true;
            btn.innerText = "GÖNDERİLİYOR...";
            try {
                const cleanUser = user.replace(/[^a-z0-9_-]/g, "").slice(0, 20);
                const cleanEmail = email.trim().toLowerCase();
                if (!cleanUser || cleanUser === "komuta") {
                    btn.disabled = false;
                    btn.innerText = "KAYIT TALEBİ GÖNDER";
                    return { ok: false, msg: "Geçerli bir okul numarası girin." };
                }
                if (!cleanEmail.includes("@") || cleanEmail === ADMIN_EMAIL) {
                    btn.disabled = false;
                    btn.innerText = "KAYIT TALEBİ GÖNDER";
                    return { ok: false, msg: "Geçerli bir e-posta adresi girin." };
                }

                const cred = await createUserWithEmailAndPassword(auth, cleanEmail, pass);
                const now = new Date();
                const t = now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");

                await setDoc(doc(db, "cadets", cleanUser), {
                    uid: cred.user.uid,
                    name: name.slice(0, 60),
                    user: cleanUser,
                    email: cleanEmail.slice(0, 80),
                    status: "pending",
                    time: t,
                    bestScore: 0,
                    completedCount: 0,
                    wrongIds: [],
                    favorites: [],
                    lastLesson: -1,
                    examHistory: [],
                    streak: 1,
                    lastStreakDate: "",
                    badges: [],
                    createdAt: Date.now()
                });

                await signOut(auth);
                btn.disabled = false;
                btn.innerText = "KAYIT TALEBİ GÖNDER";
                return { ok: true, msg: "Kayıt talebiniz oluşturuldu. Yönetici onayından sonra e-posta adresiniz ve şifrenizle giriş yapabilirsiniz." };
            } catch (e) {
                try { await signOut(auth); } catch (_) {}
                btn.disabled = false;
                btn.innerText = "KAYIT TALEBİ GÖNDER";
                return { ok: false, msg: mapAuthError(e.code) };
            }
        };

        // GERÇEK E-POSTA İLE DOĞRUDAN UYGULAMA İÇİ YÖNLENDİRMELİ ŞİFRE SIFIRLAMA
        window.cloudRequestPasswordReset = async function(emailInput) {
            const cleanEmail = emailInput.trim().toLowerCase();
            if (!cleanEmail.includes("@")) {
                throw new Error("Şifre sıfırlama bağlantısı için kayıtlı e-posta adresinizi yazın.");
            }
            auth.languageCode = "tr";
            const returnUrl = window.location.origin + window.location.pathname;
            await sendPasswordResetEmail(auth, cleanEmail, {
                url: returnUrl,
                handleCodeInApp: false
            });
        };

        // GİRİŞ
        window.cloudLogin = async function(loginIdentifier, pass) {
            const cleanInput = loginIdentifier.trim().toLowerCase();
            if (!cleanInput || cleanInput === "komuta" || cleanInput === ADMIN_EMAIL) {
                return { ok: false, msg: "Geçerli bir e-posta adresi girin." };
            }

            const btn = document.getElementById("btn-login-submit");
            btn.disabled = true;
            btn.innerText = "DOĞRULANIYOR...";
            try {
                const emailToTry = cleanInput.includes("@") ? cleanInput : (cleanInput + AUTH_DOMAIN_SUFFIX);
                const cred = await signInWithEmailAndPassword(auth, emailToTry, pass);

                let cadetData = null;
                if (!cleanInput.includes("@")) {
                    const snap = await getDoc(doc(db, "cadets", cleanInput));
                    if (snap.exists()) cadetData = snap.data();
                } else {
                    const q = query(collection(db, "cadets"), where("uid", "==", cred.user.uid));
                    const qSnap = await getDocs(q);
                    qSnap.forEach((d) => { cadetData = d.data(); });
                }

                btn.disabled = false;
                btn.innerText = "SİSTEME GİRİŞ YAP";

                if (!cadetData) {
                    await signOut(auth);
                    return { ok: false, msg: "Öğrenci profil kaydı bulunamadı." };
                }

                if (cadetData.status === "frozen") {
                    await signOut(auth);
                    return { ok: false, msg: "Hesabınız yönetici tarafından geçici olarak dondurulmuştur." };
                }
                if (cadetData.status !== "approved") {
                    await signOut(auth);
                    return { ok: false, msg: "Hesabınız henüz yönetici tarafından onaylanmadı." };
                }

                return { ok: true, cadet: cadetData };
            } catch (e) {
                btn.disabled = false;
                btn.innerText = "SİSTEME GİRİŞ YAP";
                return { ok: false, msg: mapAuthError(e.code) };
            }
        };

        window.cloudVerifySavedSession = function(user) {
            return new Promise((resolve) => {
                const unsub = onAuthStateChanged(auth, async (fbUser) => {
                    unsub();
                    if (!fbUser || fbUser.email === ADMIN_EMAIL) {
                        resolve(null);
                        return;
                    }
                    try {
                        const snap = await getDoc(doc(db, "cadets", user));
                        if (snap.exists() && snap.data().uid === fbUser.uid && snap.data().status === "approved") {
                            resolve(snap.data());
                            return;
                        }
                    } catch (err) { if (!navigator.onLine || (err && (err.code === "unavailable" || err.code === "failed-precondition"))) { resolve({ __offline: true, uid: fbUser.uid }); return; } }
                    resolve(null);
                });
            });
        };

        window.cloudSyncStudentProfile = async function(user, _name, payload) {
            try {
                const safeUser = String(user || '').trim();
                if (!/^[A-Za-z0-9_.-]{3,30}$/.test(safeUser)) {
                    throw new Error('Geçersiz öğrenci numarası.');
                }
                if (!payload || typeof payload !== 'object') {
                    throw new Error('Geçersiz ilerleme verisi.');
                }

                const cadetRef = doc(db, 'cadets', safeUser);
                const cadetSnap = await getDoc(cadetRef);
                if (!cadetSnap.exists()) {
                    throw new Error('Öğrenci kaydı bulunamadı.');
                }

                const cadetData = cadetSnap.data() || {};
                if (typeof cadetData.name !== 'string' || cadetData.name.trim().length === 0) {
                    throw new Error('Kayıtlı öğrenci ismi bulunamadı.');
                }
                const authoritativeName = cadetData.name;
                const nowTs = Date.now();
                const cadetUpdateData = { lastActive: nowTs };

                const existingScore = Number.isInteger(cadetData.bestScore) ? cadetData.bestScore : 0;
                let targetScore = existingScore;
                if (payload.bestScore !== undefined && payload.bestScore !== null) {
                    const rawScore = Number(payload.bestScore);
                    if (Number.isFinite(rawScore)) {
                        const clampedScore = Math.max(0, Math.min(100, Math.floor(rawScore)));
                        targetScore = Math.max(existingScore, clampedScore);
                        cadetUpdateData.bestScore = targetScore;
                    }
                }

                const existingMods = Number.isInteger(cadetData.completedCount) ? cadetData.completedCount : 0;
                let targetMods = existingMods;
                if (payload.completedCount !== undefined && payload.completedCount !== null) {
                    const rawMods = Number(payload.completedCount);
                    if (Number.isFinite(rawMods)) {
                        const clampedMods = Math.max(0, Math.min(7, Math.floor(rawMods)));
                        targetMods = Math.max(existingMods, clampedMods);
                        cadetUpdateData.completedCount = targetMods;
                    }
                }

                if (payload.streak !== undefined && payload.streak !== null) {
                    const rawStreak = Number(payload.streak);
                    if (Number.isFinite(rawStreak)) {
                        cadetUpdateData.streak = Math.max(1, Math.min(3650, Math.floor(rawStreak)));
                    }
                }

                if (payload.lastLesson !== undefined && payload.lastLesson !== null) {
                    const rawLesson = Number(payload.lastLesson);
                    if (Number.isFinite(rawLesson)) {
                        cadetUpdateData.lastLesson = Math.max(-1, Math.min(6, Math.floor(rawLesson)));
                    }
                }

                if (payload.studyMinutes !== undefined && payload.studyMinutes !== null) {
                    const rawMin = Number(payload.studyMinutes);
                    const existingMin = Number.isInteger(cadetData.studyMinutes) ? cadetData.studyMinutes : 0;
                    if (Number.isFinite(rawMin)) {
                        cadetUpdateData.studyMinutes = Math.max(existingMin, Math.min(500000, Math.floor(rawMin)));
                    }
                }

                if (Array.isArray(payload.wrongIds)) {
                    cadetUpdateData.wrongIds = Array.from(
                        new Set(
                            payload.wrongIds
                                .filter((w) => typeof w === 'string')
                                .map((w) => w.trim().slice(0, 80))
                                .filter((w) => w.length > 0)
                        )
                    ).slice(0, 100);
                }

                if (Array.isArray(payload.favorites)) {
                    cadetUpdateData.favorites = Array.from(
                        new Set(
                            payload.favorites.filter((f) => Number.isInteger(f) && f >= 0 && f <= 6)
                        )
                    ).slice(0, 7);
                }

                if (Array.isArray(payload.examHistory)) {
                    cadetUpdateData.examHistory = payload.examHistory
                        .filter((e) => {
                            if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
                            if (
                                typeof e.date !== 'string' || e.date.length === 0 || e.date.length > 40 ||
                                typeof e.label !== 'string' || e.label.length === 0 || e.label.length > 80 ||
                                typeof e.score !== 'number' || !Number.isInteger(e.score) ||
                                typeof e.total !== 'number' || !Number.isInteger(e.total) ||
                                typeof e.pct !== 'number' || !Number.isInteger(e.pct)
                            ) {
                                return false;
                            }
                            if (e.total <= 0 || e.total > 500) return false;
                            if (e.score < 0 || e.score > e.total) return false;
                            if (e.pct < 0 || e.pct > 100) return false;

                            const expectedPct = Math.round((e.score / e.total) * 100);
                            return Math.abs(e.pct - expectedPct) <= 1;
                        })
                        .map((e) => ({
                            date: e.date,
                            label: e.label,
                            score: e.score,
                            total: e.total,
                            pct: e.pct
                        }))
                        .slice(0, 20);
                }

                if (Array.isArray(payload.badges)) {
                    cadetUpdateData.badges = Array.from(
                        new Set(
                            payload.badges
                                .filter((b) => typeof b === 'string')
                                .map((b) => b.trim().slice(0, 40))
                                .filter((b) => b.length > 0)
                        )
                    ).slice(0, 30);
                }

                if (typeof payload.lastStreakDate === 'string' && payload.lastStreakDate.trim().length > 0) {
                    cadetUpdateData.lastStreakDate = payload.lastStreakDate.trim().slice(0, 20);
                }

                const leaderboardRef = doc(db, 'leaderboard', safeUser);
                const batch = writeBatch(db);
                batch.update(cadetRef, cadetUpdateData);
                batch.set(leaderboardRef, {
                    name: authoritativeName,
                    user: safeUser,
                    bestScore: targetScore,
                    completedCount: targetMods,
                    updatedAt: nowTs
                }, { merge: true });

                await batch.commit();
                return true;
            } catch (err) {
                console.error('Bulut ilerleme senkronizasyonu başarısız:', err);
                if (typeof window.showToast === 'function') {
                    window.showToast('İlerleme buluta kaydedilemedi.');
                } else if (typeof window.notifyUser === 'function') {
                    window.notifyUser('İlerleme buluta kaydedilemedi.');
                }
                return false;
            }
        };

        window.cloudRecordWrongQuestionStat = async function(qKey, qText) {
            if (!auth.currentUser || !qKey) return;
            try {
                const safeId = String(qKey).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60);
                await setDoc(doc(db, "question_stats", safeId), {
                    qText: String(qText || "").slice(0, 220),
                    wrongCount: increment(1),
                    updatedAt: Date.now()
                }, { merge: true });
            } catch (e) {}
        };

        // YÖNETİCİ GİRİŞİ
        window.verifyAdminPass = async function(plainPass) {
            const btn = document.getElementById("btn-admin-submit");
            if (btn) {
                btn.disabled = true;
                btn.innerText = "DOĞRULANIYOR...";
            }
            try {
                await signInWithEmailAndPassword(auth, ADMIN_EMAIL, plainPass);
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = "YÖNETİCİ PANELİNE GİR";
                }
                window.startAdminListeners();
                return true;
            } catch (e) {
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = "YÖNETİCİ PANELİNE GİR";
                }
                return false;
            }
        };

        window.cloudUpdateAdminPass = async function(newPlainPass) {
            if (!auth.currentUser) throw new Error("Oturum kapalı");
            await updatePassword(auth.currentUser, newPlainPass);
            await window.logAdminAudit("Yönetici giriş şifresi güncellendi.");
        };

        window.cloudSignOutUser = async function() {
            if (unsubCadets) { unsubCadets(); unsubCadets = null; }
            if (unsubFeedbacks) { unsubFeedbacks(); unsubFeedbacks = null; }
            if (unsubStats) { unsubStats(); unsubStats = null; }
            if (unsubMyFb) { unsubMyFb(); unsubMyFb = null; }
            if (unsubAudit) { unsubAudit(); unsubAudit = null; }
            if (unsubCadetGuard) { unsubCadetGuard(); unsubCadetGuard = null; }
            cloudCadets = [];
            cloudFeedbacks = [];
            myStudentFeedbacks = [];
            try { await signOut(auth); } catch (e) {}
        };

        window.getCloudCadets = () => cloudCadets;
        window.getCloudLeaderboard = () => cloudLeaderboard;
        window.getCloudQuestions = () => cloudQuestions;
        window.getCloudFeedbacks = () => cloudFeedbacks;
        window.getCloudLessonCards = () => cloudLessonCards;
        window.getCloudQuestionStats = () => cloudQuestionStats;
        window.getMyStudentFeedbacks = () => myStudentFeedbacks;
        window.getCloudAuditLogs = () => cloudAuditLogs;
        window.getNoticeHistory = () => noticeHistory;

        window.cloudApproveCadet = async function(user) {
            const cadet = cloudCadets.find(c => c.user === user);
            await updateDoc(doc(db, "cadets", user), { status: "approved" });
            if (cadet) {
                await setDoc(doc(db, "leaderboard", user), {
                    name: String(cadet.name || "").slice(0, 60),
                    user: String(cadet.user).slice(0, 20),
                    bestScore: Math.min(100, Math.floor(Number(cadet.bestScore) || 0)),
                    completedCount: Math.min(7, Math.floor(Number(cadet.completedCount) || 0)),
                    updatedAt: Date.now()
                }, { merge: true });
            }
            await window.logAdminAudit(`Öğrenci onaylandı/aktifleştirildi: ${user}`);
        };

        window.cloudFreezeCadet = async function(user) {
            await updateDoc(doc(db, "cadets", user), { status: "frozen" });
            try { await deleteDoc(doc(db, "leaderboard", user)); } catch (e) {}
            await window.logAdminAudit(`Öğrenci hesabı donduruldu: ${user}`);
        };

        window.cloudEditCadetName = async function(user, newName) {
            const cleanName = String(newName || "").trim().slice(0, 60);
            if (!cleanName) return;
            await updateDoc(doc(db, "cadets", user), { name: cleanName });
            try { await updateDoc(doc(db, "leaderboard", user), { name: cleanName }); } catch (e) {}
            await window.logAdminAudit(`Öğrenci adı güncellendi (${user} -> ${cleanName})`);
        };

        window.cloudDeleteCadet = async function(user) {
            await deleteDoc(doc(db, "cadets", user));
            try { await deleteDoc(doc(db, "leaderboard", user)); } catch (e) {}
            await window.logAdminAudit(`Öğrenci kaydı silindi: ${user}`);
        };

        window.cloudPublishNotice = async function(txt) {
            const now = new Date();
            const t = now.toLocaleDateString("tr-TR") + " " + now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
            const nextHistory = [{ text: txt, time: t }, ...noticeHistory].slice(0, 8);
            await setDoc(doc(db, "system", "notice"), { text: txt, history: nextHistory, updatedAt: Date.now() });
            await window.logAdminAudit(`Komuta duyurusu yayınlandı: "${txt.slice(0, 40)}"`);
        };

        window.cloudClearNotice = async function() {
            await setDoc(doc(db, "system", "notice"), { text: "", history: noticeHistory, updatedAt: Date.now() });
            await window.logAdminAudit("Aktif duyuru yayından kaldırıldı.");
        };

        window.cloudSaveExamDate = async function(dateStr, labelStr) {
            await setDoc(doc(db, "system", "exam_date"), {
                date: dateStr,
                label: labelStr.slice(0, 60),
                updatedAt: Date.now()
            });
            await window.logAdminAudit(`Sınav sayacı ayarlandı: ${dateStr}`);
        };

        window.cloudClearExamDate = async function() {
            await deleteDoc(doc(db, "system", "exam_date"));
            await window.logAdminAudit("Sınav sayacı kaldırıldı.");
        };

        window.cloudAddLessonCard = async function(cardObj) {
            await addDoc(collection(db, "lesson_cards"), { ...cardObj, createdAt: Date.now() });
            await window.logAdminAudit(`Yeni ders kartı eklendi: ${cardObj.title}`);
        };

        window.cloudUpdateLessonCard = async function(id, cardObj) {
            await updateDoc(doc(db, "lesson_cards", id), { ...cardObj, updatedAt: Date.now() });
            await window.logAdminAudit(`Ders kartı düzenlendi: ${cardObj.title}`);
        };

        window.cloudDeleteLessonCard = async function(id) {
            await deleteDoc(doc(db, "lesson_cards", id));
            await window.logAdminAudit("Bir ders kartı silindi.");
        };

        window.cloudAddQuestion = async function(qObj) {
            await addDoc(collection(db, "questions"), { ...qObj, createdAt: Date.now() });
            await window.logAdminAudit(`Yeni sınav sorusu eklendi: "${qObj.q.slice(0, 35)}"`);
        };

        window.cloudUpdateQuestion = async function(id, qObj) {
            await updateDoc(doc(db, "questions", id), { ...qObj, updatedAt: Date.now() });
            await window.logAdminAudit(`Sınav sorusu düzenlendi: "${qObj.q.slice(0, 35)}"`);
        };

        window.cloudDeleteQuestion = async function(id) {
            await deleteDoc(doc(db, "questions", id));
            await window.logAdminAudit("Bir sınav sorusu silindi.");
        };

        window.cloudSendFeedback = async function(senderName, senderUser, message) {
            if (!auth.currentUser) throw new Error("Oturum kapalı");
            const now = new Date();
            const t = now.toLocaleDateString("tr-TR") + " " + now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
            await addDoc(collection(db, "feedbacks"), {
                type: "feedback",
                senderUid: auth.currentUser.uid,
                senderName: senderName.slice(0, 60),
                senderUser: senderUser.slice(0, 20),
                message: message.slice(0, 500),
                adminReply: "",
                time: t,
                createdAt: Date.now()
            });
        };

        window.cloudReplyFeedback = async function(id, replyText) {
            await updateDoc(doc(db, "feedbacks", id), {
                adminReply: String(replyText || "").slice(0, 500),
                repliedAt: Date.now()
            });
            await window.logAdminAudit("Öğrenci bildirimine yanıt verildi.");
        };

        window.cloudDeleteFeedback = async function(id) {
            await deleteDoc(doc(db, "feedbacks", id));
        };
