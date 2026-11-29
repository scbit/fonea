import { extraModules } from './content-extra';
export type Item = [string, string, string, string, string, string, string, string, string[]];
export type Module = [string, string, string, string, "free" | "premium", Item[]];
// Reviewed course content, served from D1. The lesson text is never generated on each visit.
export const modules: Module[] = [
  ["a1-hola", "A1", "Empezá a hablar", "Saludos y primeras palabras", "free", [
    ["saludo", "Escuchá y elegí la palabra que falta", "Hello, my name is Ana.", "Hola, me llamo Ana.", "/həˈloʊ, maɪ neɪm ɪz ˈænə/", "jelóu, mái néim iz ána", "Hello", "La fuerza de hello cae en LÓU.", ["Hello", "Goodbye", "Please"]],
    ["precio", "Escuchá y elegí la palabra que falta", "I need a quote.", "Necesito una cotización.", "/aɪ niːd ə kwoʊt/", "ái níid a kuot", "quote", "quote suena aproximadamente kuot, en una sílaba.", ["quote", "question", "cost"]],
    ["gracias", "Escribí la palabra que falta", "Thank you for your help.", "Gracias por tu ayuda.", "/θæŋk juː fər jʊr hɛlp/", "zánk iú fer iór jelp", "help", "La última palabra es ayuda.", []],
    ["frase", "Escribí las palabras que faltan", "I speak a little English.", "Hablo un poco de inglés.", "/aɪ spiːk ə ˈlɪtəl ˈɪŋɡlɪʃ/", "ái spík a lítol ínglish", "a little English", "Son tres palabras: un poco de inglés.", []],
  ]],
  ["a1-dia", "A1", "En la vida real", "Preguntas que podés usar hoy", "free", [
    ["where", "Escuchá y elegí la palabra que falta", "Where are you from?", "¿De dónde sos?", "/wɛr ɑr ju frʌm/", "uér ar iú fram", "Where", "Where pregunta por un lugar.", ["Where", "When", "What"]],
    ["ready", "Escribí la palabra que falta", "Are you ready?", "¿Estás listo?", "/ɑr ju ˈrɛdi/", "ar iú rédi", "ready", "Pensá en listo o preparado.", []],
    ["repeat", "Escribí las palabras que faltan", "Could you say that again?", "¿Podés decir eso otra vez?", "/kʊd ju seɪ ðæt əˈɡɛn/", "kud iú séi dát aguén", "say that again", "Una frase útil cuando no entendés.", []],
  ]],
  ["a2-viajes", "A2", "Moverte con confianza", "Viajes, horarios y decisiones", "premium", [
    ["flight", "Escuchá y elegí la palabra que falta", "My flight leaves tomorrow.", "Mi vuelo sale mañana.", "/maɪ flaɪt liːvz təˈmɑroʊ/", "mái fláit líivz tamárou", "flight", "Vuelo en inglés.", ["flight", "friend", "food"]],
    ["early", "Escribí la palabra que falta", "We arrived early.", "Llegamos temprano.", "/wi əˈraɪvd ˈɜrli/", "uí aráivd érli", "early", "La palabra significa temprano.", []],
    ["checkin", "Escribí las palabras que faltan", "I need to check in.", "Necesito registrarme.", "/aɪ niːd tə tʃɛk ɪn/", "ái níid ta chékin", "check in", "Dos palabras que se usan al llegar.", []],
  ]],
  ["b1-trabajo", "B1", "Inglés para trabajar", "Clientes, plazos y cotizaciones", "premium", [
    ["shipment", "Escuchá y elegí la palabra que falta", "The shipment is ready.", "El envío está listo.", "/ðə ˈʃɪpmənt ɪz ˈrɛdi/", "da shípment iz rédi", "shipment", "Un envío de mercadería.", ["shipment", "payment", "meeting"]],
    ["confirm", "Escribí la palabra que falta", "Please confirm the delivery date.", "Confirmá la fecha de entrega, por favor.", "/pliːz kənˈfɜrm ðə dɪˈlɪvəri deɪt/", "plíiz kanférm da dilíveri déit", "confirm", "Verbo: confirmar.", []],
    ["followup", "Escribí las palabras que faltan", "I will follow up tomorrow.", "Voy a hacer seguimiento mañana.", "/aɪ wɪl ˈfɑloʊ ʌp təˈmɑroʊ/", "ái uíl fálou ap tamárou", "follow up", "Dos palabras: hacer seguimiento.", []],
  ]],
  ["b2-negocios", "B2", "Negociaciones", "Condiciones, alternativas y acuerdos", "premium", [
    ["terms", "Escuchá y elegí la palabra que falta", "Let's discuss the payment terms.", "Hablemos de las condiciones de pago.", "/lɛts dɪˈskʌs ðə ˈpeɪmənt tɜrmz/", "lets diskás da péiment térmz", "terms", "Condiciones o términos.", ["terms", "teams", "turns"]],
    ["alternative", "Escribí la palabra que falta", "We can offer an alternative.", "Podemos ofrecer una alternativa.", "/wi kæn ˈɔfər ən ɔlˈtɜrnətɪv/", "uí kan ófer an oltérnativ", "alternative", "Se parece al español.", []],
    ["unless", "Escribí las palabras que faltan", "We can ship unless there is a delay.", "Podemos enviar salvo que haya una demora.", "/wi kæn ʃɪp ənˈlɛs ðɛr ɪz ə dɪˈleɪ/", "uí kan ship anlés der iz a diléi", "there is a delay", "Cuatro palabras: haya una demora.", []],
  ]],
  ["c1-presentaciones", "C1", "Ideas con precisión", "Presentar y matizar argumentos", "premium", [
    ["however", "Escuchá y elegí la palabra que falta", "However, the figures suggest otherwise.", "Sin embargo, las cifras indican lo contrario.", "/haʊˈɛvər, ðə ˈfɪɡjərz səˈdʒɛst ˈʌðərwaɪz/", "jauéver, da fíguiers sagést áderuáiz", "However", "Conector de contraste.", ["However", "Therefore", "Moreover"]],
    ["evidence", "Escribí la palabra que falta", "The evidence supports our conclusion.", "La evidencia respalda nuestra conclusión.", "/ði ˈɛvɪdəns səˈpɔrts aʊər kənˈkluʒən/", "di évidens sapórts áuer canclúshon", "evidence", "Pruebas o evidencia.", []],
    ["assumption", "Escribí las palabras que faltan", "This is based on an assumption.", "Esto se basa en una suposición.", "/ðɪs ɪz beɪst ɑn ən əˈsʌmpʃən/", "dis iz béist an an asámp-shon", "an assumption", "Dos palabras al final.", []],
  ]],
  ["c2-matices", "C2", "Sonar natural", "Matices, tono y decisiones complejas", "premium", [
    ["albeit", "Escuchá y elegí la palabra que falta", "The plan is viable, albeit costly.", "El plan es viable, aunque costoso.", "/ðə plæn ɪz ˈvaɪəbəl, ɔlˈbiɪt ˈkɔstli/", "da plan iz váiabol, olbíit cóstli", "albeit", "Una forma formal de decir aunque.", ["albeit", "besides", "unless"]],
    ["nuance", "Escribí la palabra que falta", "That distinction adds nuance.", "Esa distinción aporta matices.", "/ðæt dɪˈstɪŋkʃən ædz ˈnuːɑns/", "dat distínkshon ádz núans", "nuance", "Matiz.", []],
    ["contingency", "Escribí las palabras que faltan", "We need a contingency plan in place.", "Necesitamos un plan de contingencia preparado.", "/wi niːd ə kənˈtɪndʒənsi plæn ɪn pleɪs/", "uí níid a cantínyensi plan in pléis", "contingency plan", "Dos palabras: plan de contingencia.", []],
  ]],
];


export function normalize(value: string) { return value.normalize("NFKC").trim().toLowerCase().replace(/[.!?,]/g, "").replace(/\s+/g, " "); }

modules.push(...extraModules);
const levels = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
modules.sort((a, b) => levels.indexOf(a[1]) - levels.indexOf(b[1]));
