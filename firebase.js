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
    updateProfile,
    deleteUser,
    onAuthStateChanged,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    getFirestore,
    doc,
    getDocFromServer,
    getDocsFromServer,
    setDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    collection,
    query,
    where,
    orderBy,
    limit,
    increment,
    onSnapshot,
    writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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
// Yöneticinin kim olduğu burada yazmaz; yetkiyi Firestore kurallarındaki isAdmin() verir.
const MODULE_COUNT = 7;
const LEADERBOARD_LIMIT = 100;

const esc = (s) => window.escapeHTML(s);

// ================= YARDIMCILAR =================
function mapAuthError(code) {
    switch (code) {
        case "auth/email-already-in-use":
            return "Bu e-posta adresi ile daha önce kayıt oluşturulmuş.";
        case "auth/invalid-email":
        case "auth/missing-email":
            return "Lütfen geçerli bir e-posta adresi girin.";
        case "auth/weak-password":
            return "Şifre çok zayıf. En az 6 karakter belirleyin.";
        case "auth/invalid-credential":
        case "auth/invalid-login-credentials":
        case "auth/wrong-password":
        case "auth/user-not-found":
            return "E-posta adresi veya şifre hatalı.";
        case "auth/user-disabled":
            return "Bu hesap kapatılmış. Yöneticinize başvurun.";
        case "auth/expired-action-code":
        case "auth/invalid-action-code":
            return "Şifre sıfırlama bağlantısının süresi dolmuş veya daha önce kullanılmış.";
        case "auth/too-many-requests":
            return "Çok fazla başarısız deneme yapıldı. Lütfen birkaç dakika bekleyin.";
        case "auth/requires-recent-login":
            return "Güvenlik gereği çıkış yapıp yeniden giriş yaptıktan sonra tekrar deneyin.";
        case "auth/network-request-failed":
        case "unavailable":
        case "timeout":
            return "Bağlantı kurulamadı veya çok yavaş. İnternetinizi kontrol edip tekrar deneyin.";
        case "permission-denied":
            return "Bu işlem için yetkiniz yok.";
        case "resource-exhausted":
            return "Sunucunun günlük kullanım sınırı doldu. Lütfen daha sonra tekrar deneyin.";
        default:
            return "İşlem tamamlanamadı: " + (code || "Bilinmeyen hata");
    }
}
window.mapCloudError = (e) => mapAuthError(e && e.code);

// Firestore yazmaları bağlantı yokken hata vermeden bekler; ekranın kilitlenmemesi için süre sınırı koyar.
function withTimeout(promise, ms) {
    let timer = null;
    const guard = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Object.assign(new Error("Zaman aşımı"), { code: "timeout" })), ms);
    });
    return Promise.race([promise, guard]).finally(() => clearTimeout(timer));
}

function setButton(id, busy, busyText, idleText) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.disabled = busy;
    btn.innerText = busy ? busyText : idleText;
}

function nowStamp() {
    const now = new Date();
    return now.toLocaleDateString("tr-TR") + " " +
        now.getHours().toString().padStart(2, "0") + ":" +
        now.getMinutes().toString().padStart(2, "0");
}

function clampInt(value, lo, hi) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, Math.floor(n))) : lo;
}

function chunk(list, size) {
    const out = [];
    for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    return out;
}

// ================= DURUM =================
let cloudCadets = [];
let cloudLeaderboard = [];
let leaderboardError = "";
let cloudQuestions = [];
let cloudFeedbacks = [];
let cloudLessonCards = [];
let cloudQuestionStats = [];
let myStudentFeedbacks = [];
let cloudAuditLogs = [];
let noticeHistory = [];
let feedbackFetchError = "";
let myCadet = null;            // Sunucudan doğrulanmış kendi kaydımız
let leaderboardChecked = false;

// ================= BAĞLANTI ROZETİ =================
function updateNetworkStatusBadge() {
    const dot = document.getElementById("cloud-dot");
    const statusText = document.getElementById("cloud-status-text");
    const online = navigator.onLine;
    if (dot) dot.style.backgroundColor = online ? "var(--success)" : "var(--danger)";
    if (statusText) {
        statusText.innerText = online
            ? "Bağlantı hazır"
            : "Çevrimdışı. Giriş için internet gerekir.";
    }
}
window.addEventListener("online", updateNetworkStatusBadge);
window.addEventListener("offline", updateNetworkStatusBadge);
updateNetworkStatusBadge();

// ================= DİNLEYİCİ YÖNETİMİ =================
// Bütün dinleyiciler giriş yapıldıktan sonra başlar, çıkışta topluca kapanır.
let sessionNo = 0;
const unsubs = {};
const retryTimers = {};

function stopListener(key) {
    clearTimeout(retryTimers[key]);
    delete retryTimers[key];
    if (unsubs[key]) {
        unsubs[key]();
        delete unsubs[key];
    }
}

function stopAllListeners() {
    sessionNo++;
    new Set([...Object.keys(unsubs), ...Object.keys(retryTimers)]).forEach(stopListener);
}

// Bağlantı yokken Firestore "belge yok / liste boş" diye önbellek yanıtı üretir. Bu gerçek veri değildir.
function isBlankFromCache(snap) {
    if (!snap.metadata || !snap.metadata.fromCache) return false;
    return typeof snap.exists === "function" ? !snap.exists() : snap.empty;
}

function listen(key, ref, onData, onFail, attempt = 0) {
    stopListener(key);
    const session = sessionNo;
    unsubs[key] = onSnapshot(ref, (snap) => {
        if (session !== sessionNo || isBlankFromCache(snap)) return;
        onData(snap);
    }, (err) => {
        if (session !== sessionNo) return;
        delete unsubs[key];
        if (attempt < 3) {
            retryTimers[key] = setTimeout(
                () => listen(key, ref, onData, onFail, attempt + 1),
                1500 * (attempt + 1)
            );
            return;
        }
        console.error("Dinleyici durdu:", key, err && err.code);
        if (onFail) onFail(err);
    });
}

function rowsOf(snapshot) {
    const rows = [];
    snapshot.forEach((d) => rows.push({ ...d.data(), id: d.id }));
    return rows;
}

// ================= DUYURU & SINAV SAYACI =================
function renderNoticeBanner(data) {
    noticeHistory = data && Array.isArray(data.history) ? data.history : [];
    const banner = document.getElementById("notice-banner");
    if (banner) {
        banner.innerHTML = data && data.text
            ? `<div class="content-box notice-box">
                   <h3>Duyuru</h3>
                   <p style="margin:0;">${esc(data.text)}</p>
               </div>`
            : "";
    }
    if (window.renderNoticeHistory) window.renderNoticeHistory();
}

// Saat farkına değil takvim gününe göre sayar: yarınki sınav her saatte "1 GÜN KALDI" görünür.
function daysUntil(dateStr) {
    const parts = String(dateStr).split("-").map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
    const now = new Date();
    const target = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / 86400000);
}

function renderExamBanner(data) {
    const banner = document.getElementById("exam-countdown-banner");
    if (!banner) return;
    const diff = data && data.date ? daysUntil(data.date) : null;
    if (diff === null) {
        banner.innerHTML = "";
        return;
    }
    const label = data.label || "Hedef sınav";
    const dayText = diff > 0 ? `${diff} gün kaldı` : (diff === 0 ? "Bugün!" : "Tamamlandı");
    banner.innerHTML = `
        <div class="countdown-bar">
            <span>${esc(label)}</span>
            <strong>${dayText}</strong>
        </div>
    `;
}

function listenSystemDocs() {
    listen("notice", doc(db, "system", "notice"), (s) => renderNoticeBanner(s.exists() ? s.data() : null));
    listen("examDate", doc(db, "system", "exam_date"), (s) => renderExamBanner(s.exists() ? s.data() : null));
}

// ================= SORU HAVUZU & MODÜL KARTLARI (ÖNBELLEKLİ) =================
// Öğrenci cihazı yalnızca sürüm belgesini dinler; sorular ve kartlar sürüm değişince indirilir.
// Böylece hem içerik çevrimdışı açılır hem de her açılışta bütün havuz yeniden okunmaz.
const CONTENT_KEY = "tp_content_v1";
const CONTENT_MAX_AGE = 24 * 60 * 60 * 1000;

function readContentCache() {
    try {
        const c = JSON.parse(localStorage.getItem(CONTENT_KEY) || "null");
        if (c && Array.isArray(c.questions) && Array.isArray(c.cards)) return c;
    } catch (_) {}
    return { questions: [], cards: [], qv: -1, cv: -1, at: 0 };
}

function sortCards(list) {
    return [...list].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
}

let contentCache = readContentCache();
let contentRun = 0;

function applyContent() {
    cloudQuestions = contentCache.questions;
    cloudLessonCards = sortCards(contentCache.cards);
    if (window.syncQuestionPool) window.syncQuestionPool(cloudQuestions);
}

async function refreshContent(version, attempt = 0) {
    const run = ++contentRun;
    const session = sessionNo;
    const qv = Number(version.questions) || 0;
    const cv = Number(version.cards) || 0;
    const stale = Date.now() - (Number(contentCache.at) || 0) > CONTENT_MAX_AGE;
    const needQ = stale || contentCache.qv !== qv;
    const needC = stale || contentCache.cv !== cv;
    if (!needQ && !needC) return;
    try {
        const [qSnap, cSnap] = await Promise.all([
            needQ ? getDocsFromServer(collection(db, "questions")) : null,
            needC ? getDocsFromServer(collection(db, "lesson_cards")) : null
        ]);
        if (run !== contentRun || session !== sessionNo) return;
        contentCache = {
            questions: qSnap ? rowsOf(qSnap) : contentCache.questions,
            cards: cSnap ? rowsOf(cSnap) : contentCache.cards,
            qv,
            cv,
            at: Date.now()
        };
        try { localStorage.setItem(CONTENT_KEY, JSON.stringify(contentCache)); } catch (_) {}
        applyContent();
    } catch (_) {
        if (run !== contentRun || session !== sessionNo || attempt >= 4) return;
        setTimeout(() => {
            if (run === contentRun && session === sessionNo) refreshContent(version, attempt + 1);
        }, 3000 * (attempt + 1));
    }
}

function listenContentVersion() {
    listen("content", doc(db, "system", "content"), (s) => refreshContent(s.exists() ? s.data() : {}));
}

function bumpContent(batch, kind) {
    batch.set(doc(db, "system", "content"), { [kind]: Date.now() }, { merge: true });
}

// ================= ÖĞRENCİ OTURUMU =================
// Kurallar, okul numarasını kimlik belirtecindeki "name" alanından okuyup cadets kaydıyla karşılaştırır.
async function ensureIdentity(user) {
    const fbUser = auth.currentUser;
    if (!fbUser) return;
    try {
        if (fbUser.displayName !== user) await updateProfile(fbUser, { displayName: user });
        const token = await fbUser.getIdTokenResult();
        if (token.claims.name !== user) await fbUser.getIdToken(true);
    } catch (_) {}
}

function kickStudent(status) {
    const msg = status === "frozen"
        ? "Hesabınız yönetici tarafından geçici olarak donduruldu."
        : (status === "pending"
            ? "Hesabınız yeniden yönetici onayı bekliyor."
            : "Hesabınıza erişim kapatıldı. Yöneticinize başvurun.");
    if (window.forceLogoutFromGuard) window.forceLogoutFromGuard(msg);
}

function listenOwnCadet(user, attempt = 0) {
    stopListener("guard");
    const session = sessionNo;
    let ready = false;
    unsubs.guard = onSnapshot(doc(db, "cadets", user), { includeMetadataChanges: true }, async (snap) => {
        // Yalnızca sunucunun onayladığı bilgiyle karar ver. Çevrimdışı yanıt oturumu kapatmaz.
        if (session !== sessionNo || snap.metadata.fromCache) return;
        if (!snap.exists()) return kickStudent("removed");
        const data = snap.data();
        if (data.status !== "approved") return kickStudent(data.status);
        myCadet = data;
        if (ready) return;
        ready = true;
        await ensureIdentity(user);
        if (session !== sessionNo) return;
        listenSystemDocs();
        listenContentVersion();
        listenMyFeedbacks();
        if (window.onCloudSessionReady) window.onCloudSessionReady(data);
    }, (err) => {
        if (session !== sessionNo) return;
        delete unsubs.guard;
        if (attempt < 2) {
            retryTimers.guard = setTimeout(() => listenOwnCadet(user, attempt + 1), 3000);
        } else if (err && err.code === "permission-denied") {
            kickStudent("removed");
        }
    });
}

window.startStudentSession = function(user) {
    stopAllListeners();
    myCadet = null;
    leaderboardChecked = false;
    if (!user) return;
    applyContent();
    listenOwnCadet(user);
};

function listenMyFeedbacks() {
    if (!auth.currentUser) return;
    const q = query(collection(db, "feedbacks"), where("senderUid", "==", auth.currentUser.uid));
    listen("myFeedbacks", q, (snapshot) => {
        myStudentFeedbacks = rowsOf(snapshot).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        if (window.renderStudentFeedbacks) window.renderStudentFeedbacks();
    });
}

// Sıralama yalnızca ekranı açıkken dinlenir.
window.openLeaderboardFeed = function() {
    leaderboardError = "";
    const q = query(collection(db, "leaderboard"), orderBy("bestScore", "desc"), limit(LEADERBOARD_LIMIT));
    listen("leaderboard", q, (snapshot) => {
        leaderboardError = "";
        cloudLeaderboard = rowsOf(snapshot);
        if (window.renderLeaderboard) window.renderLeaderboard();
    }, (err) => {
        leaderboardError = mapAuthError(err && err.code);
        if (window.renderLeaderboard) window.renderLeaderboard();
    });
};
window.closeLeaderboardFeed = () => stopListener("leaderboard");

// ================= YÖNETİCİ DİNLEYİCİLERİ & AUDIT LOG =================
async function logAdminAudit(actionText) {
    try {
        await addDoc(collection(db, "audit_logs"), {
            action: String(actionText || "").slice(0, 200),
            time: nowStamp(),
            createdAt: Date.now()
        });
    } catch (_) {}
}

function listenAdminFeedbacks() {
    feedbackFetchError = "";
    const q = query(collection(db, "feedbacks"), orderBy("createdAt", "desc"), limit(200));
    listen("adminFeedbacks", q, (snapshot) => {
        feedbackFetchError = "";
        cloudFeedbacks = rowsOf(snapshot);
        if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
    }, (err) => {
        feedbackFetchError = mapAuthError(err && err.code);
        if (window.renderAdminFeedbacks) window.renderAdminFeedbacks();
    });
}
window.fetchFeedbacksDirect = listenAdminFeedbacks;
window.getFeedbackError = () => feedbackFetchError;

function startAdminListeners() {
    stopAllListeners();
    listenSystemDocs();
    listen("cadets", collection(db, "cadets"), (snapshot) => {
        cloudCadets = [];
        snapshot.forEach((d) => cloudCadets.push({ ...d.data(), user: d.id }));
        if (window.renderAdminCadets) window.renderAdminCadets();
    });
    listen("questions", collection(db, "questions"), (snapshot) => {
        cloudQuestions = rowsOf(snapshot);
        if (window.renderAdminQuestions) window.renderAdminQuestions();
    });
    listen("cards", collection(db, "lesson_cards"), (snapshot) => {
        cloudLessonCards = sortCards(rowsOf(snapshot));
        if (window.renderAdminLessonCards) window.renderAdminLessonCards();
    });
    listen("stats", query(collection(db, "question_stats"), orderBy("wrongCount", "desc"), limit(10)), (snapshot) => {
        cloudQuestionStats = rowsOf(snapshot);
        if (window.renderHardestQuestions) window.renderHardestQuestions();
    });
    listen("audit", query(collection(db, "audit_logs"), orderBy("createdAt", "desc"), limit(12)), (snapshot) => {
        cloudAuditLogs = rowsOf(snapshot);
        if (window.renderAuditLogs) window.renderAuditLogs();
    });
    listenAdminFeedbacks();
}

// ================= KAYIT =================
async function findCadetByUid(uid) {
    const snap = await withTimeout(
        getDocsFromServer(query(collection(db, "cadets"), where("uid", "==", uid))),
        12000
    );
    const rows = [];
    snap.forEach((d) => rows.push({ ...d.data(), user: d.id }));
    return rows[0] || null;
}

window.cloudRegister = async function(name, user, email, pass) {
    const cleanUser = String(user || "").trim().toLowerCase();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!/^[a-z0-9_-]{3,20}$/.test(cleanUser) || cleanUser === "komuta") {
        return { ok: false, msg: "Okul numarası 3-20 karakter olmalı; yalnızca harf (a-z), rakam, tire ve alt çizgi içerebilir." };
    }
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail) || cleanEmail.length > 80 || cleanEmail.endsWith(AUTH_DOMAIN_SUFFIX)) {
        return { ok: false, msg: "Geçerli bir e-posta adresi girin." };
    }

    setButton("btn-reg-submit", true, "Gönderiliyor...", "");
    let createdNow = false;
    try {
        await setPersistence(auth, browserSessionPersistence);
        try {
            await createUserWithEmailAndPassword(auth, cleanEmail, pass);
            createdNow = true;
        } catch (e) {
            if (e.code !== "auth/email-already-in-use") throw e;
            // E-posta kayıtlı ama öğrenci kaydı yarım kalmış veya silinmiş olabilir: şifre doğruysa tamamla.
            try {
                await signInWithEmailAndPassword(auth, cleanEmail, pass);
            } catch (e2) {
                if (e2.code === "auth/network-request-failed" || e2.code === "auth/too-many-requests") throw e2;
                return {
                    ok: false,
                    msg: "Bu e-posta adresi zaten kayıtlı. Hesap sizinse ilk kayıttaki şifrenizi yazın veya Giriş ekranından \"Şifremi Unuttum\" ile yenileyin."
                };
            }
            const existing = await findCadetByUid(auth.currentUser.uid);
            if (existing) {
                return {
                    ok: false,
                    msg: existing.status === "pending"
                        ? "Kayıt talebiniz zaten alınmış, yönetici onayı bekleniyor."
                        : "Bu e-posta ile kayıtlı hesabınız var. Giriş Yap sekmesini kullanın."
                };
            }
        }

        await withTimeout(setDoc(doc(db, "cadets", cleanUser), {
            uid: auth.currentUser.uid,
            name: String(name || "").trim().slice(0, 60),
            user: cleanUser,
            email: cleanEmail,
            status: "pending",
            time: nowStamp(),
            bestScore: 0,
            completedCount: 0,
            wrongIds: [],
            favorites: [],
            lastLesson: -1,
            examHistory: [],
            streak: 1,
            badges: [],
            createdAt: Date.now()
        }), 15000);

        return { ok: true, msg: "Kayıt talebiniz oluşturuldu. Yönetici onayından sonra e-posta adresiniz ve şifrenizle giriş yapabilirsiniz." };
    } catch (e) {
        if (e.code === "permission-denied") {
            // Okul numarası dolu: az önce açılan hesabı geri al ki e-posta kilitli kalmasın.
            if (createdNow && auth.currentUser) {
                try { await deleteUser(auth.currentUser); } catch (_) {}
            }
            return { ok: false, msg: "Bu okul numarası zaten kayıtlı. Numaranızı kontrol edin; doğruysa yöneticinize başvurun." };
        }
        if (createdNow) {
            return { ok: false, msg: "Bağlantı koptuğu için kayıt tamamlanamadı. Aynı bilgilerle tekrar gönderin, kaldığı yerden devam eder." };
        }
        return { ok: false, msg: mapAuthError(e.code) };
    } finally {
        try { await signOut(auth); } catch (_) {}
        setButton("btn-reg-submit", false, "", "Kayıt talebi gönder");
    }
};

// ================= ŞİFRE SIFIRLAMA =================
// Adreste şifre sıfırlama kodu (oobCode) varsa uygulama içi ekranı açar
window.checkIncomingResetLink = async function() {
    const params = new URLSearchParams(window.location.search);
    const oobCode = params.get("oobCode");
    if (params.get("mode") !== "resetPassword" || !oobCode) return false;
    try {
        const email = await verifyPasswordResetCode(auth, oobCode);
        window.openInAppPasswordReset(oobCode, email);
        return true;
    } catch (e) {
        try { history.replaceState(null, document.title, window.location.pathname); } catch (_) {}
        window.showAuthMsgExternal(mapAuthError(e.code), false);
        return false;
    }
};

window.cloudConfirmPasswordReset = (oobCode, newPass) => confirmPasswordReset(auth, oobCode, newPass);

window.cloudRequestPasswordReset = async function(emailInput) {
    const cleanEmail = emailInput.trim().toLowerCase();
    auth.languageCode = "tr";
    try {
        await sendPasswordResetEmail(auth, cleanEmail, {
            url: window.location.origin + window.location.pathname,
            handleCodeInApp: false
        });
    } catch (e) {
        // Site adresi Firebase'de yetkili alan adları listesinde değilse dönüş adresi olmadan gönder
        if (e.code === "auth/unauthorized-continue-uri" || e.code === "auth/invalid-continue-uri") {
            await sendPasswordResetEmail(auth, cleanEmail);
            return;
        }
        throw e;
    }
};

// ================= GİRİŞ =================
window.cloudLogin = async function(loginIdentifier, pass, remember) {
    const input = loginIdentifier.trim().toLowerCase();
    if (!input || input === "komuta" || input === "komuta" + AUTH_DOMAIN_SUFFIX) {
        return { ok: false, msg: "Yönetici girişi için YÖNETİCİ sekmesini kullanın." };
    }
    const byEmail = input.includes("@");

    setButton("btn-login-submit", true, "Doğrulanıyor...", "");
    try {
        await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
        const cred = await signInWithEmailAndPassword(auth, byEmail ? input : input + AUTH_DOMAIN_SUFFIX, pass);
        const cadet = await findCadetByUid(cred.user.uid);

        if (cadet && cadet.status === "approved") return { ok: true, cadet };
        await signOut(auth);
        if (!cadet) {
            return { ok: false, msg: "Öğrenci kaydınız bulunamadı veya silinmiş. Kayıt Ol sekmesinden aynı e-posta ve şifreyle yeniden başvurabilirsiniz." };
        }
        return {
            ok: false,
            msg: cadet.status === "frozen"
                ? "Hesabınız yönetici tarafından geçici olarak dondurulmuştur."
                : "Hesabınız henüz yönetici tarafından onaylanmadı."
        };
    } catch (e) {
        try { await signOut(auth); } catch (_) {}
        const wrongLogin = mapAuthError(e.code) === mapAuthError("auth/invalid-credential");
        if (wrongLogin && !byEmail) {
            return { ok: false, msg: "Giriş yapılamadı. Kayıt olurken yazdığınız e-posta adresiyle giriş yapın." };
        }
        return { ok: false, msg: mapAuthError(e.code) };
    } finally {
        setButton("btn-login-submit", false, "", "Giriş yap");
    }
};

function waitForAuthUser() {
    return new Promise((resolve) => {
        const unsub = onAuthStateChanged(auth, (fbUser) => {
            setTimeout(() => unsub(), 0);
            resolve(fbUser);
        }, () => resolve(null));
    });
}

// Dönüş: öğrenci kaydı | { __offline } (bağlantı yok, telefondaki veriyle devam) | null (oturum geçersiz)
window.cloudVerifySavedSession = async function(user, savedUid) {
    const fbUser = await waitForAuthUser();
    if (!fbUser || (savedUid && fbUser.uid !== savedUid)) return null;
    try {
        const snap = await withTimeout(getDocFromServer(doc(db, "cadets", user)), 5000);
        if (!snap.exists() || snap.data().uid !== fbUser.uid || snap.data().status !== "approved") return null;
        return { ...snap.data(), user: snap.id };
    } catch (err) {
        if (err && err.code === "permission-denied") return null;
        return { __offline: true, uid: fbUser.uid };
    }
};

// "Beni Hatırla" kapalıyken veya yönetici çıkış yapmadan kapattığında geride kalan oturumu temizler
window.cloudDropStaleSession = async function() {
    const fbUser = await waitForAuthUser();
    if (fbUser) {
        try { await signOut(auth); } catch (_) {}
    }
};

// ================= İLERLEME SENKRONU =================
function uniqueInts(list, lo, hi, max) {
    return Array.from(new Set(list.filter((n) => Number.isInteger(n) && n >= lo && n <= hi))).slice(0, max);
}

function uniqueStrings(list, maxLen, max) {
    return Array.from(new Set(
        list.filter((s) => typeof s === "string").map((s) => s.trim().slice(0, maxLen)).filter(Boolean)
    )).slice(-max);
}

function cleanExamHistory(list) {
    const text = (v, max) => typeof v === "string" && v.length > 0 && v.length <= max;
    return list.filter((e) =>
        e && typeof e === "object" && text(e.date, 40) && text(e.label, 80) &&
        Number.isInteger(e.score) && Number.isInteger(e.total) && Number.isInteger(e.pct) &&
        e.total > 0 && e.total <= 500 && e.score >= 0 && e.score <= e.total &&
        Math.abs(e.pct - Math.round((e.score / e.total) * 100)) <= 1
    ).map(({ date, label, score, total, pct }) => ({ date, label, score, total, pct })).slice(0, 20);
}

function buildProgress(p, existing) {
    const completed = uniqueInts(
        [...(Array.isArray(existing.completedModules) ? existing.completedModules : []), ...p.completedModules],
        0, MODULE_COUNT - 1, MODULE_COUNT
    ).sort((a, b) => a - b);
    const next = {
        bestScore: Math.max(clampInt(existing.bestScore, 0, 100), clampInt(p.bestScore, 0, 100)),
        completedModules: completed,
        completedCount: Math.max(clampInt(existing.completedCount, 0, MODULE_COUNT), completed.length),
        examCount: Math.max(clampInt(existing.examCount, 0, 1000000), clampInt(p.examCount, 0, 1000000)),
        studyMinutes: Math.max(clampInt(existing.studyMinutes, 0, 500000), clampInt(p.studyMinutes, 0, 500000)),
        streak: clampInt(p.streak, 1, 3650),
        lastLesson: clampInt(p.lastLesson, -1, MODULE_COUNT - 1),
        wrongIds: uniqueStrings(p.wrongIds, 80, 100),
        favorites: uniqueInts(p.favorites, 0, MODULE_COUNT - 1, MODULE_COUNT),
        examHistory: cleanExamHistory(p.examHistory),
        badges: uniqueStrings(p.badges, 40, 30)
    };
    if (p.lastStreakDate) next.lastStreakDate = String(p.lastStreakDate).slice(0, 20);
    return next;
}

const sameValue = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sameExam = (a, b) => Array.isArray(a) && a.length === b.length && b.every((e, i) =>
    ["date", "label", "score", "total", "pct"].every((k) => a[i] && a[i][k] === e[k]));

window.cloudSyncStudentProfile = async function(user, payload) {
    try {
        const cadetRef = doc(db, "cadets", user);
        let existing = myCadet;
        if (!existing) {
            const snap = await withTimeout(getDocFromServer(cadetRef), 10000);
            if (!snap.exists()) return { ok: false, code: "not-found" };
            existing = snap.data();
        }

        const next = buildProgress(payload, existing);
        const changes = {};
        Object.keys(next).forEach((k) => {
            const same = k === "examHistory" ? sameExam(existing[k], next[k]) : sameValue(existing[k], next[k]);
            if (!same) changes[k] = next[k];
        });

        const board = {
            name: existing.name,
            user,
            bestScore: next.bestScore,
            completedCount: next.completedCount
        };
        let writeBoard = "bestScore" in changes || "completedCount" in changes;
        if (!writeBoard && !leaderboardChecked) {
            const snap = await withTimeout(getDocFromServer(doc(db, "leaderboard", user)), 10000);
            const cur = snap.exists() ? snap.data() : {};
            writeBoard = Object.keys(board).some((k) => cur[k] !== board[k]);
        }

        if (Object.keys(changes).length > 0 || writeBoard) {
            const nowTs = Date.now();
            const batch = writeBatch(db);
            batch.update(cadetRef, { ...changes, lastActive: nowTs });
            if (writeBoard) batch.set(doc(db, "leaderboard", user), { ...board, updatedAt: nowTs });
            await withTimeout(batch.commit(), 12000);
        }
        leaderboardChecked = true;
        return { ok: true };
    } catch (err) {
        console.error("Bulut ilerleme senkronizasyonu başarısız:", err);
        return { ok: false, code: (err && err.code) || "unknown" };
    }
};

window.cloudRecordWrongQuestionStat = async function(qKey, qText) {
    if (!auth.currentUser || !qKey || !navigator.onLine) return;
    const ref = doc(db, "question_stats", String(qKey).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60));
    try {
        await updateDoc(ref, { wrongCount: increment(1), updatedAt: Date.now() });
    } catch (_) {
        // Bu soru için henüz sayaç yok
        try {
            await setDoc(ref, { qText: String(qText || "").slice(0, 220), wrongCount: 1, updatedAt: Date.now() });
        } catch (_) {}
    }
};

// ================= YÖNETİCİ GİRİŞİ =================
window.verifyAdminPass = async function(plainPass, emailInput) {
    setButton("btn-admin-submit", true, "Doğrulanıyor...", "");
    try {
        await setPersistence(auth, browserSessionPersistence);
        await signInWithEmailAndPassword(auth, String(emailInput || "").trim().toLowerCase(), plainPass);
        try {
            await withTimeout(getDocsFromServer(query(collection(db, "audit_logs"), limit(1))), 12000);
        } catch (e) {
            await signOut(auth);
            return { ok: false, msg: e.code === "permission-denied" ? "Bu hesap yönetici olarak yetkilendirilmemiş." : mapAuthError(e.code) };
        }
        startAdminListeners();
        return { ok: true };
    } catch (e) {
        return { ok: false, msg: mapAuthError(e.code) };
    } finally {
        setButton("btn-admin-submit", false, "", "Yönetici paneline gir");
    }
};

window.cloudUpdateAdminPass = async function(newPlainPass) {
    if (!auth.currentUser) throw Object.assign(new Error("Oturum kapalı"), { code: "auth/requires-recent-login" });
    await updatePassword(auth.currentUser, newPlainPass);
    await logAdminAudit("Yönetici giriş şifresi güncellendi.");
};

window.cloudSignOutUser = async function() {
    stopAllListeners();
    contentRun++;
    myCadet = null;
    leaderboardChecked = false;
    cloudCadets = [];
    cloudFeedbacks = [];
    cloudLeaderboard = [];
    cloudAuditLogs = [];
    cloudQuestionStats = [];
    myStudentFeedbacks = [];
    renderNoticeBanner(null);
    renderExamBanner(null);
    if (window.renderStudentFeedbacks) window.renderStudentFeedbacks();
    try { await signOut(auth); } catch (_) {}
};

window.getCloudCadets = () => cloudCadets;
window.getCloudLeaderboard = () => cloudLeaderboard;
window.getLeaderboardError = () => leaderboardError;
window.getLeaderboardLimit = () => LEADERBOARD_LIMIT;
window.getCloudQuestions = () => cloudQuestions;
window.getCloudFeedbacks = () => cloudFeedbacks;
window.getCloudLessonCards = () => cloudLessonCards;
window.getCloudQuestionStats = () => cloudQuestionStats;
window.getMyStudentFeedbacks = () => myStudentFeedbacks;
window.getCloudAuditLogs = () => cloudAuditLogs;
window.getNoticeHistory = () => noticeHistory;

// ================= YÖNETİCİ İŞLEMLERİ: ÖĞRENCİ =================
function boardFor(cadet, name) {
    return {
        name: String(name || cadet.name || "").slice(0, 60),
        user: cadet.user,
        bestScore: clampInt(cadet.bestScore, 0, 100),
        completedCount: clampInt(cadet.completedCount, 0, MODULE_COUNT),
        updatedAt: Date.now()
    };
}

window.cloudApproveCadets = async function(users) {
    const list = cloudCadets.filter((c) => users.includes(c.user));
    for (const part of chunk(list, 200)) {
        const batch = writeBatch(db);
        part.forEach((c) => {
            batch.update(doc(db, "cadets", c.user), { status: "approved" });
            batch.set(doc(db, "leaderboard", c.user), boardFor(c));
        });
        await batch.commit();
    }
    await logAdminAudit(list.length === 1
        ? `Öğrenci onaylandı/aktifleştirildi: ${list[0].user}`
        : `${list.length} öğrenci toplu olarak onaylandı.`);
    return list.length;
};

window.cloudFreezeCadet = async function(user) {
    const batch = writeBatch(db);
    batch.update(doc(db, "cadets", user), { status: "frozen" });
    batch.delete(doc(db, "leaderboard", user));
    await batch.commit();
    await logAdminAudit(`Öğrenci hesabı donduruldu: ${user}`);
};

window.cloudEditCadetName = async function(user, newName) {
    const cleanName = String(newName || "").trim().slice(0, 60);
    const cadet = cloudCadets.find((c) => c.user === user);
    if (!cleanName || !cadet) return;
    const batch = writeBatch(db);
    batch.update(doc(db, "cadets", user), { name: cleanName });
    if (cadet.status === "approved") batch.set(doc(db, "leaderboard", user), boardFor(cadet, cleanName));
    await batch.commit();
    await logAdminAudit(`Öğrenci adı güncellendi (${user} -> ${cleanName})`);
};

window.cloudDeleteCadet = async function(user) {
    const batch = writeBatch(db);
    batch.delete(doc(db, "cadets", user));
    batch.delete(doc(db, "leaderboard", user));
    await batch.commit();
    await logAdminAudit(`Öğrenci kaydı silindi: ${user}`);
};

// ================= YÖNETİCİ İŞLEMLERİ: DUYURU & SAYAÇ =================
window.cloudPublishNotice = async function(txt) {
    const nextHistory = [{ text: txt, time: nowStamp() }, ...noticeHistory].slice(0, 8);
    await setDoc(doc(db, "system", "notice"), { text: txt, history: nextHistory, updatedAt: Date.now() });
    await logAdminAudit(`Komuta duyurusu yayınlandı: "${txt.slice(0, 40)}"`);
};

window.cloudClearNotice = async function() {
    await setDoc(doc(db, "system", "notice"), { text: "", history: noticeHistory, updatedAt: Date.now() });
    await logAdminAudit("Aktif duyuru yayından kaldırıldı.");
};

window.cloudSaveExamDate = async function(dateStr, labelStr) {
    await setDoc(doc(db, "system", "exam_date"), {
        date: dateStr,
        label: labelStr.slice(0, 60),
        updatedAt: Date.now()
    });
    await logAdminAudit(`Sınav sayacı ayarlandı: ${dateStr}`);
};

window.cloudClearExamDate = async function() {
    await deleteDoc(doc(db, "system", "exam_date"));
    await logAdminAudit("Sınav sayacı kaldırıldı.");
};

// ================= YÖNETİCİ İŞLEMLERİ: KART & SORU =================
// Her değişiklik içerik sürümünü aynı işlemde artırır; öğrenci cihazları bunu görünce yenilenir.
// Aynı öğe için hep aynı belge kullanılır: kopan yükleme tekrar denenince kopya oluşmaz.
const contentRefs = new WeakMap();

async function addContent(colName, kind, list) {
    const batch = writeBatch(db);
    const base = Date.now();
    list.forEach((item, i) => {
        if (!contentRefs.has(item)) contentRefs.set(item, doc(collection(db, colName)));
        batch.set(contentRefs.get(item), { ...item, createdAt: base + i });
    });
    bumpContent(batch, kind);
    await batch.commit();
}

window.cloudAddLessonCards = async function(list) {
    await addContent("lesson_cards", "cards", list);
    await logAdminAudit(list.length === 1
        ? `Yeni ders kartı eklendi: ${list[0].title}`
        : `${list.length} ders kartı toplu olarak eklendi.`);
};

window.cloudUpdateLessonCard = async function(id, cardObj) {
    const batch = writeBatch(db);
    batch.update(doc(db, "lesson_cards", id), { ...cardObj, updatedAt: Date.now() });
    bumpContent(batch, "cards");
    await batch.commit();
    await logAdminAudit(`Ders kartı düzenlendi: ${cardObj.title}`);
};

window.cloudDeleteLessonCard = async function(id) {
    const batch = writeBatch(db);
    batch.delete(doc(db, "lesson_cards", id));
    bumpContent(batch, "cards");
    await batch.commit();
    await logAdminAudit("Bir ders kartı silindi.");
};

window.cloudAddQuestions = async function(list) {
    await addContent("questions", "questions", list);
    await logAdminAudit(list.length === 1
        ? `Yeni sınav sorusu eklendi: "${list[0].q.slice(0, 35)}"`
        : `${list.length} sınav sorusu toplu olarak eklendi.`);
};

window.cloudUpdateQuestion = async function(id, qObj) {
    const batch = writeBatch(db);
    batch.update(doc(db, "questions", id), { ...qObj, updatedAt: Date.now() });
    bumpContent(batch, "questions");
    await batch.commit();
    try { await updateDoc(doc(db, "question_stats", id), { qText: qObj.q.slice(0, 220) }); } catch (_) {}
    await logAdminAudit(`Sınav sorusu düzenlendi: "${qObj.q.slice(0, 35)}"`);
};

window.cloudDeleteQuestion = async function(id) {
    const batch = writeBatch(db);
    batch.delete(doc(db, "questions", id));
    batch.delete(doc(db, "question_stats", id));
    bumpContent(batch, "questions");
    await batch.commit();
    await logAdminAudit("Bir sınav sorusu silindi.");
};

// ================= BİLDİRİMLER =================
window.cloudSendFeedback = async function(senderName, senderUser, message) {
    if (!auth.currentUser) throw Object.assign(new Error("Oturum kapalı"), { code: "permission-denied" });
    await withTimeout(addDoc(collection(db, "feedbacks"), {
        type: "feedback",
        senderUid: auth.currentUser.uid,
        senderName: String((myCadet && myCadet.name) || senderName),
        senderUser,
        message: message.slice(0, 500),
        adminReply: "",
        time: nowStamp(),
        createdAt: Date.now()
    }), 15000);
};

window.cloudReplyFeedback = async function(id, replyText) {
    await updateDoc(doc(db, "feedbacks", id), {
        adminReply: String(replyText || "").slice(0, 500),
        repliedAt: Date.now()
    });
    await logAdminAudit("Öğrenci bildirimine yanıt verildi.");
};

window.cloudDeleteFeedback = async function(id) {
    await deleteDoc(doc(db, "feedbacks", id));
    await logAdminAudit("Bir öğrenci bildirimi silindi.");
};
