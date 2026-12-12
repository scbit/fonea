"use client";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, Headphones, LockKeyhole, Mic2, Play, Sparkles, Volume2, Check, X, ArrowRight, RotateCcw } from "lucide-react";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, type Auth } from "firebase/auth";
import { firebaseAuth } from "@/lib/firebase-client";
import type { WordCard } from "@/lib/lexicon";

type Lesson = { id: string; level: string; title: string; subtitle: string; sort: number; tier: string; count: number };
type Exercise = { id: string; lessonId: string; stage: number; prompt: string; english: string; masked: string; spanish: string; ipa: string; phonetic: string; options: string[]; hint: string; vocabulary?: WordCard[] };
type Course = { user: { name: string } | null; premium: boolean; demo: boolean; profile: { goal: string; confidence: string } | null; mistakes: Record<string,number>; lessons: Lesson[]; exercises: Exercise[]; completed: string[]; tutor: { includedMonthly: number; used: number; available: boolean } };
type Result = { correct: boolean; answer: string; ipa: string; phonetic: string; hint: string };

function speak(text: string, slow = false) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const message = new SpeechSynthesisUtterance(text);
  message.lang = "en-US"; message.rate = slow ? 0.76 : 0.93;
  const voice = window.speechSynthesis.getVoices().find(v => v.lang === "en-US");
  if (voice) message.voice = voice;
  window.speechSynthesis.speak(message);
}

export default function Home() {
  const [course, setCourse] = useState<Course | null>(null);
  const [error, setError] = useState("");
  const [lessonId, setLessonId] = useState("pre-a1-sonidos");
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [showPronunciation, setShowPronunciation] = useState(false);
  const [sending, setSending] = useState(false);
  const [view, setView] = useState<"learn" | "plan" | "ipa">("learn");
  const [auth, setAuth] = useState<Auth | null>(null);
  const [identity, setIdentity] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [goal, setGoal] = useState("daily");
  const [confidence, setConfidence] = useState("starting");
  const [tutorQuestion, setTutorQuestion] = useState("");
  const [tutorAnswer, setTutorAnswer] = useState("");
  const [tutorBusy, setTutorBusy] = useState(false);
  async function refreshCourse(firebase: Auth | null = auth) {
    try {
      const token = firebase?.currentUser ? await firebase.currentUser.getIdToken() : null;
      const r = await fetch('/api/course', { headers: token ? { Authorization: `Bearer ${token}` } : {}, credentials: 'same-origin' });
      const data = await r.json() as Course & { error?: string };
      if (data.error) setError(data.error); else { setCourse(data); setGoal(data.profile?.goal ?? "daily"); setConfidence(data.profile?.confidence ?? "starting"); }
    } catch { setError('No se pudo cargar el curso.'); }
  }
  useEffect(() => {
    const firebase = firebaseAuth(); setAuth(firebase);
    if (firebase) return onAuthStateChanged(firebase, u => { setIdentity(u?.email ?? null); void refreshCourse(firebase); });
    void refreshCourse(null);
  }, []);
  async function toggleDemoPremium() {
    if (!course?.demo || switching) return;
    setSwitching(true); setError('');
    try {
      const r = await fetch('/api/demo-plan', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ premium: !course.premium }) });
      if (!r.ok) throw new Error('No se pudo cambiar el plan de prueba.');
      await refreshCourse(); setIndex(0); setResult(null); setShowPronunciation(false); setValue('');
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo cambiar el plan.'); }
    finally { setSwitching(false); }
  }
  async function saveProfile() {
    setError('');
    try {
      const token = auth?.currentUser ? await auth.currentUser.getIdToken() : null;
      const r = await fetch('/api/profile', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ goal, confidence }) });
      if (!r.ok) throw new Error('No se pudo guardar tu objetivo.');
      await refreshCourse();
    } catch (e) { setError(e instanceof Error ? e.message : 'Error al guardar.'); }
  }
  async function askTutor() {
    if (!tutorQuestion.trim() || tutorBusy) return;
    setTutorBusy(true); setError('');
    try {
      const token = auth?.currentUser ? await auth.currentUser.getIdToken() : null;
      const response = await fetch('/api/tutor', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ question: tutorQuestion }) });
      const data = await response.json() as { answer?: string; error?: string; used?: number };
      if (!response.ok) throw new Error(data.error || 'No se pudo consultar al tutor.');
      setTutorAnswer(data.answer || ''); setCourse(c => c && ({ ...c, tutor: { ...c.tutor, used: data.used ?? c.tutor.used } }));
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo consultar al tutor.'); }
    finally { setTutorBusy(false); }
  }
  async function login(create: boolean) {
    if (!auth) return;
    setLoginBusy(true); setError("");
    try { if (create) await createUserWithEmailAndPassword(auth, email, password); else await signInWithEmailAndPassword(auth, email, password); setShowLogin(false); setPassword(""); }
    catch (e) { setError(e instanceof Error ? `No se pudo ingresar: ${e.message}` : "No se pudo ingresar."); }
    finally { setLoginBusy(false); }
  }
  const currentLesson = course?.lessons.find(l => l.id === lessonId);
  const items = useMemo(() => course?.exercises.filter(e => e.lessonId === lessonId) ?? [], [course, lessonId]);
  const item = items[index];
  const done = course?.completed.length ?? 0;
  const total = course?.lessons.reduce((a, b) => a + b.count, 0) ?? 0;
  const missedExercise = Object.entries(course?.mistakes || {}).filter(([id]) => !course?.completed.includes(id)).sort((a,b) => b[1]-a[1])[0];
  const reviewLesson = course?.lessons.find(l => (course.premium || l.tier === 'free') && course.exercises.some(e => e.id === missedExercise?.[0] && e.lessonId === l.id));
  const goalLessonId = { travel: 'a2-viajes', work: 'b1-comex', daily: 'a1-dia', exam: 'pre-a1-sonidos' }[course?.profile?.goal ?? 'daily'];
  const goalLesson = course?.lessons.find(l => l.id === goalLessonId && (course.premium || l.tier === 'free') && course.exercises.some(e => e.lessonId === l.id && !course.completed.includes(e.id)));
  const suggested = reviewLesson || goalLesson || course?.lessons.find(l => (course.premium || l.tier === 'free') && course.exercises.some(e => e.lessonId === l.id && !course.completed.includes(e.id)));

  function selectLesson(lesson: Lesson) { setLessonId(lesson.id); setIndex(0); setValue(""); setResult(null); setShowPronunciation(false); setView("learn"); }
  async function submit(answer: string) {
    if (!item || !answer.trim() || sending || result) return;
    setValue(answer); setSending(true);
    try {
      const token = auth?.currentUser ? await auth.currentUser.getIdToken() : null;
      const response = await fetch("/api/answer", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ id: item.id, answer }) });
      const data = await response.json() as Result & { error?: string };
      if (!response.ok) { setError(data.error ?? "No se pudo comprobar la respuesta."); return; }
      setResult(data); setShowPronunciation(true);
      if (data.correct) setCourse(c => c && ({ ...c, completed: [...new Set([...c.completed, item.id])] }));
    } catch { setError("No pudimos guardar la respuesta. Intentá de nuevo."); }
    finally { setSending(false); }
  }
  function next() { setValue(""); setResult(null); setShowPronunciation(false); if (index + 1 < items.length) setIndex(index + 1); else setView("plan"); }
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><img className="brand-logo" src="/fonea-logo.png" alt="FONEA"/><small>Hablá como lo escuchás</small></div>
      <nav className="side-nav" aria-label="Navegación"><button className={view === "learn" ? "nav-link active" : "nav-link"} onClick={() => setView("learn")}><BookOpen size={19}/> Aprender</button><button className={view === "plan" ? "nav-link active" : "nav-link"} onClick={() => setView("plan")}><Sparkles size={19}/> Mi camino</button><button className={view === "ipa" ? "nav-link active" : "nav-link"} onClick={() => setView("ipa")}><Volume2 size={19}/> Guía IPA</button></nav>
      <div className="side-divider"/><p className="side-label">TUS NIVELES</p><div className="lesson-list">{course?.lessons.map(lesson => <button key={lesson.id} onClick={() => selectLesson(lesson)} className={`lesson-link ${lessonId === lesson.id && view === "learn" ? "selected" : ""}`}><span className="level-pill">{lesson.level}</span><span className="lesson-name">{lesson.title}</span>{lesson.tier === "premium" && !course.premium ? <LockKeyhole size={15}/> : <span className="lesson-check">{course.completed.filter(id => course.exercises.some(e => e.id === id && e.lessonId === lesson.id)).length}/{lesson.count}</span>}</button>)}</div>
      <div className="sidebar-bottom"><div className="small-orb">✦</div><strong>La pronunciación se aprende escuchando.</strong><p>Con IPA, español fonético y práctica real.</p></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">MI CURSO <span>/</span> {view === "plan" ? "MI CAMINO" : view === "ipa" ? "GUÍA IPA" : currentLesson?.level ?? "A1"}</div><div className="topright"><span className="planbadge">{course?.premium ? "PREMIUM EN PRUEBA" : "PLAN GRATIS"}</span>{course?.demo && <button className="demo-toggle" disabled={switching} onClick={toggleDemoPremium}>{course.premium ? "Probar Gratis" : "Probar Premium"}</button>}{identity ? <button className="auth-button" onClick={() => auth && signOut(auth)} title={identity}>Salir</button> : auth ? <button className="auth-button" onClick={() => setShowLogin(true)}>Ingresar</button> : <span className="guest-label">Sesión de prueba</span>}<span className="avatar">{identity?.[0]?.toUpperCase() ?? "F"}</span></div></header>
      {showLogin && auth && <div className="modal-backdrop" role="presentation" onClick={() => setShowLogin(false)}><form className="login-modal" onClick={e => e.stopPropagation()} onSubmit={e => {e.preventDefault(); void login(false);}}><button type="button" className="close-modal" onClick={() => setShowLogin(false)} aria-label="Cerrar">×</button><img src="/fonea-logo.png" alt="FONEA"/><h2>Tu progreso empieza acá.</h2><p>Ingresá para guardar tus respuestas y continuar en cualquier dispositivo.</p>{auth ? <><label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email"/></label><label>Contraseña<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} autoComplete="current-password"/></label><button className="dark-button" disabled={loginBusy} type="submit">Ingresar</button><button className="create-account" type="button" disabled={loginBusy || !email || password.length < 6} onClick={() => void login(true)}>Crear cuenta gratis</button></> : <p>La autenticación estará disponible cuando se configure Firebase en este despliegue.</p>}</form></div>}
      {error && <div className="error" role="alert">{error}<button onClick={() => setError("")}>Cerrar</button></div>}
      {!course ? <div className="loading">Preparando tu clase…</div> : view === "ipa" ? <div className="content"><div className="eyebrow">PRONUNCIACIÓN SIN MISTERIOS</div><h1>Aprendé a leer <em>el IPA.</em></h1><p className="intro">El IPA representa sonidos, no letras. Tocá cada ejemplo, escuchá y compará con la ayuda en español fonético.</p><div className="ipa-list">{[
        ["ˈ", "Acento principal", "Va antes de la sílaba fuerte.", "hello", "/həˈloʊ/", "je-LÓU"],
        ["/h/", "Aire suave", "Como un soplido; más suave que nuestra j.", "hello", "/həˈloʊ/", "jelóu"],
        ["/ə/", "Vocal relajada", "Una vocal muy breve y sin fuerza.", "about", "/əˈbaʊt/", "abáut"],
        ["/w/", "Deslizamiento", "Los labios hacen una u muy rápida.", "quote", "/kwoʊt/", "kuot"],
        ["/oʊ/", "O que se desliza", "La o termina acercándose suavemente a u.", "quote", "/kwoʊt/", "kuot"],
        ["/iː/", "I larga", "Sostené la i un poquito más.", "need", "/niːd/", "níid"],
        ["/ɪ/", "I corta", "Más breve y relajada que /iː/.", "ship", "/ʃɪp/", "ship"],
        ["/θ/", "TH sin voz", "Punta de la lengua entre los dientes; sale aire.", "think", "/θɪŋk/", "zink (aprox.)"],
        ["/ð/", "TH con voz", "Misma posición de la lengua, pero hacé vibrar la voz.", "this", "/ðɪs/", "dis (aprox.)"],
      ].map(([symbol, name, note, word, ipa, phonetic]) => <div className="ipa-row" key={symbol}><div className="ipa-symbol">{symbol}</div><div className="ipa-explain"><strong>{name}</strong><p>{note}</p></div><div className="ipa-example"><strong>{word}</strong><span>{ipa} · {phonetic}</span></div><button aria-label={`Escuchar ${word}`} onClick={() => speak(word)}><Volume2 size={19}/></button></div>)}</div><div className="ipa-footnote">El español fonético es un puente. Cuando un sonido no existe en español, el IPA y el audio te muestran el detalle que falta.</div></div> : view === "plan" ? <div className="content"><div className="eyebrow">TU RECORRIDO PERSONAL</div><h1>Aprendé a tu ritmo.<br/><em>Hablá de verdad.</em></h1><p className="intro">Desde tu primera palabra hasta una conversación compleja. Tu progreso queda guardado para que siempre sepas dónde seguir.</p><div className="progress-card"><div><span>Tu progreso</span><strong>{done} de {total} ejercicios</strong></div><div className="progress-track"><span style={{ width: `${total ? done / total * 100 : 0}%` }}/></div></div><div className="student-card"><div><span className="eyebrow">FONEA TE CONOCE</span><h2>Tu forma de aprender</h2><p>Decinos qué necesitás. Usamos tus respuestas y errores para elegir qué repasar, sin generar cada ejercicio con IA.</p></div><div className="student-fields"><label>Quiero aprender para<select value={goal} onChange={e=>setGoal(e.target.value)}><option value="daily">Conversar en la vida diaria</option><option value="travel">Viajar</option><option value="work">Trabajar y vender</option><option value="exam">Prepararme para un examen</option></select></label><label>Hoy me siento<select value={confidence} onChange={e=>setConfidence(e.target.value)}><option value="starting">Empezando desde cero</option><option value="understand">Entiendo, pero me cuesta hablar</option><option value="speak">Hablo y quiero mejorar</option></select></label><button className="dark-button" onClick={saveProfile}>Guardar mi objetivo</button></div></div>{suggested && <div className="suggestion"><div><span className="eyebrow">{reviewLesson ? 'REPASO PARA VOS' : 'TU SIGUIENTE PASO'}</span><strong>{suggested.title}</strong><p>{reviewLesson ? 'Acá encontré una respuesta para reforzar.' : suggested.subtitle}</p></div><button onClick={()=>selectLesson(suggested)}>Practicar <ArrowRight size={16}/></button></div>}<div className="module-grid">{course.lessons.map(l => <button key={l.id} className="module-card" onClick={() => selectLesson(l)}><div className="module-head"><span>{l.level}</span>{l.tier === "premium" && !course.premium && <LockKeyhole size={16}/>}</div><strong>{l.title}</strong><p>{l.subtitle}</p><small>{l.count} ejercicios · {l.tier === "free" ? "Gratis" : "Premium"}</small></button>)}</div><div className="premium-note"><div className="premium-icon"><Sparkles/></div><div><strong>Tutor IA Premium · {course.tutor.used}/{course.tutor.includedMonthly} consultas este mes</strong><p>{course.tutor.available ? "Preguntá por una frase, un sonido o una duda de gramática. El tutor te responde con inglés, español, IPA y español fonético." : "El tutor se habilita al configurar la clave de IA en Cloud Run. El curso y tus ejercicios siguen funcionando sin IA."}</p></div></div>{course.tutor.available && <div className="tutor-card"><label htmlFor="tutor-question">¿Qué querés practicar?</label><div className="answer-line"><input id="tutor-question" value={tutorQuestion} maxLength={800} onChange={e=>setTutorQuestion(e.target.value)} placeholder="Por ejemplo: ¿Cómo se pronuncia quote?"/><button className="dark-button" disabled={tutorBusy || !tutorQuestion.trim() || course.tutor.used >= course.tutor.includedMonthly} onClick={askTutor}>{tutorBusy ? 'Pensando…' : 'Preguntar'}</button></div>{tutorAnswer && <div className="tutor-answer" role="status">{tutorAnswer}</div>}</div>}</div> : <div className="content learn-content">
        <div className="eyebrow">{currentLesson?.level} · {currentLesson?.subtitle}</div><div className="heading-row"><div><h1>{currentLesson?.title ?? "Aprendamos juntos"}<span className="heading-dot">.</span></h1><p className="intro">Primero escuchás. Después entendés. Y finalmente lo decís vos.</p></div><div className="step-counter">{currentLesson?.tier === "premium" && !course.premium ? "PREMIUM" : `EJERCICIO ${Math.min(index + 1, items.length)} DE ${items.length}`}</div></div>
        {currentLesson?.tier === "premium" && !course.premium ? <div className="locked"><div className="locked-icon"><LockKeyhole size={27}/></div><span className="eyebrow">SIGUIENTE ETAPA</span><h2>Más lejos, a tu manera.</h2><p>Las lecciones de {currentLesson.level} estarán disponibles con Premium. Podés seguir practicando gratis en A1 mientras preparamos las suscripciones.</p><button className="dark-button" onClick={() => selectLesson(course.lessons[0])}>Volver a las lecciones gratis <ArrowRight size={17}/></button></div> : item ? <>
          <div className="exercise-card"><div className="exercise-top"><span className="exercise-type"><Headphones size={18}/> ESCUCHÁ Y COMPLETÁ</span><span className="stage">{item.stage === 1 ? "Elegí una opción" : item.stage === 2 ? "Escribí una palabra" : "Completá la frase"}</span></div><div className="audio-block"><button className="audio-button" onClick={() => speak(item.english)} aria-label="Escuchar frase"><Volume2 size={29}/></button><div><strong>Escuchá la frase</strong><span>Podés escucharla las veces que necesites.</span></div><button className="slow-button" onClick={() => speak(item.english, true)}>Más lento <Play size={14}/></button></div><div className="question"><span className="question-label">COMPLETÁ EN INGLÉS</span><h2>{item.masked}</h2><p className="translation">“{item.spanish}”</p></div>
          {item.stage === 1 ? <div className="options">{item.options.map(option => <button className={`option ${result && value === option ? result.correct ? "right" : "wrong" : ""}`} disabled={!!result || sending} key={option} onClick={() => submit(option)}>{option}</button>)}</div> : <form className="answer-form" onSubmit={e => { e.preventDefault(); submit(value); }}><label htmlFor="answer">{item.stage === 2 ? "Escribí la palabra que falta" : "Escribí las palabras que faltan"}</label><div className="answer-line"><input id="answer" value={value} onChange={e => setValue(e.target.value)} disabled={!!result || sending} autoComplete="off" placeholder={item.stage === 2 ? "Tu respuesta…" : "Escribí la frase…"}/><button className="dark-button" type="submit" disabled={!value.trim() || sending || !!result}>Comprobar <ArrowRight size={18}/></button></div></form>}
          {result && <div className={`feedback ${result.correct ? "success" : "retry"}`} role="status"><span className="feedback-symbol">{result.correct ? <Check size={21}/> : <X size={21}/>}</span><div><strong>{result.correct ? "¡Bien hecho!" : `Era: ${result.answer}`}</strong><p>{result.hint}</p></div><button onClick={next}>{index + 1 === items.length ? "Ver mi camino" : "Siguiente"} <ArrowRight size={17}/></button></div>}
          </div><button className="pronunciation-reveal" type="button" aria-expanded={showPronunciation} onClick={() => setShowPronunciation(open => !open)}><Volume2 size={20}/><span><strong>{showPronunciation ? "Ocultar pronunciación" : "Ver cómo se pronuncia"}</strong><small>Inglés · Español · IPA · Español fonético</small></span><ArrowRight className={showPronunciation ? "reveal-open" : ""} size={18}/></button>{showPronunciation && <div className="phonetic-card"><div className="phonetic-top"><span className="eyebrow">INGLÉS ESCRITO COMO SUENA EN ESPAÑOL</span><button onClick={() => speak(item.english, true)}><Volume2 size={17}/> Escuchar despacio</button></div><div className="phonetic-grid"><div><span>INGLÉS</span><strong>{item.english}</strong><small>{item.spanish}</small></div><div><span>IPA</span><strong className="ipa">{item.ipa}</strong></div><div><span>ESPAÑOL FONÉTICO</span><strong className="phonetic">{item.phonetic}</strong></div></div><p>La escritura fonética te ayuda a empezar; el audio y el IPA te muestran el sonido exacto.</p>{item.vocabulary && item.vocabulary.length > 0 && <div className="word-cards"><h3>Palabra por palabra</h3><div className="word-table"><div className="word-table-head"><span>INGLÉS</span><span>ESPAÑOL</span><span>IPA</span><span>ESPAÑOL FONÉTICO</span></div>{item.vocabulary.map(word => <button key={word.english} className="word-row" onClick={() => speak(word.english)} title="Escuchar palabra"><strong>{word.english}</strong><span>{word.spanish}</span><span>{word.ipa}</span><strong>{word.phonetic} <Volume2 size={14}/></strong></button>)}</div></div>}</div>}
          <div className="bottom-hint"><Mic2 size={20}/><span>Decilo en voz alta después de escuchar. Hablar también es practicar.</span></div>
        </> : <div className="loading">Cargando ejercicios…</div>}
      </div>}
    </main>
  </div>;
}
