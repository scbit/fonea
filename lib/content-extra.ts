import type { Module, Item } from './content';
const make = (id: string, level: string, title: string, subtitle: string, tier: 'free' | 'premium', rows: Array<[string,string,string,string,string,string,string,string[]]>): Module => [id,level,title,subtitle,tier,rows.map(([key,english,spanish,ipa,phonetic,answer,hint,options]) => [key,'Escuchá y completá',english,spanish,ipa,phonetic,answer,hint,options] as Item)];
// Original CEFR-aligned examples. Phonetic hints approximate American English for Rioplatense Spanish speakers.
export const extraModules: Module[] = [
  make('pre-a1-sonidos','Pre-A1','Tus primeros sonidos','Empezá desde cero con saludos y palabras cortas','free',[
    ['hi','Hi, I am Sam.','Hola, soy Sam.','/haɪ, aɪ æm sæm/','jái, ái am sam','Hi','Hi suena jái; la h es aire suave.',['Hi','He','Hey']],
    ['name','My name is Leo.','Me llamo Leo.','/maɪ neɪm ɪz ˈliːoʊ/','mái néim iz líou','name','La palabra name tiene una sola sílaba.',[]],
    ['my-name','My name is Mia.','Me llamo Mia.','/maɪ neɪm ɪz ˈmiːə/','mái néim iz mí-a','My name','Dos palabras para presentarte.',[]],
  ]),
  make('pre-a1-objetos','Pre-A1','Lo que ves','Señalá, nombrá y describí objetos','free',[
    ['book','This is a book.','Esto es un libro.','/ðɪs ɪz ə bʊk/','dis iz a buk','book','La doble o de book suena como una u corta.',['book','bag','bike']],
    ['phone','This is my phone.','Este es mi teléfono.','/ðɪs ɪz maɪ foʊn/','dis iz mái fóun','phone','La ph suena f, y la e final no se pronuncia.',[]],
    ['a-red-bag','I have a red bag.','Tengo una mochila roja.','/aɪ hæv ə rɛd bæɡ/','ái jav a red bag','a red bag','Tres palabras: una mochila roja.',[]],
  ]),
  make('pre-a1-numeros','Pre-A1','Números y tiempo','Cantidades, días y horarios','free',[
    ['two','I have two tickets.','Tengo dos entradas.','/aɪ hæv tuː ˈtɪkɪts/','ái jav tú tíkets','two','Two tiene una t inicial y una u larga.',['two','ten','twelve']],
    ['today','Today is Monday.','Hoy es lunes.','/təˈdeɪ ɪz ˈmʌndeɪ/','tadéi iz mándei','Today','La fuerza está en dei: ta-DÉI.',[]],
    ['at-six','We meet at six.','Nos encontramos a las seis.','/wi miːt æt sɪks/','uí míit at siks','at six','Dos palabras para decir la hora.',[]],
  ]),
  make('pre-a1-escucha','Pre-A1','Entendé una respuesta','Sí, no y pedidos simples','free',[
    ['yes','Yes, I understand.','Sí, entiendo.','/jɛs, aɪ ˌʌndərˈstænd/','iés, ái anderstánd','Yes','Yes comienza con una i muy breve.',['Yes','No','Maybe']],
    ['please','Please speak slowly.','Por favor, hablá despacio.','/pliːz spiːk ˈsloʊli/','plíiz spík slóuli','Please','Please empieza pl, sin vocal entre las consonantes.',[]],
    ['one-more-time','Say it one more time.','Decilo una vez más.','/seɪ ɪt wʌn mɔr taɪm/','séi it uán mor táim','one more time','Tres palabras para pedir que repitan.',[]],
  ]),
  make('a1-familia','A1','Personas y familia','Presentá a quienes conocés','free',[
    ['sister','My sister lives here.','Mi hermana vive acá.','/maɪ ˈsɪstər lɪvz hɪr/','mái síster livz jíer','sister','Sister tiene el acento al comienzo.',['sister','teacher','neighbor']],
    ['friend','She is my friend.','Ella es mi amiga.','/ʃi ɪz maɪ frɛnd/','shi iz mái frend','friend','Friend tiene una sola sílaba.',[]],
    ['my-parents','My parents are here.','Mis padres están acá.','/maɪ ˈpɛrənts ɑr hɪr/','mái pérents ar jíer','My parents','Dos palabras: mis padres.',[]],
  ]),
  make('a1-rutinas','A1','Tu día','Presente simple y actividades','free',[
    ['work','I work in the morning.','Trabajo a la mañana.','/aɪ wɜrk ɪn ðə ˈmɔrnɪŋ/','ái uérk in da mórning','work','La w de work suena como una u rápida.',['work','walk','wait']],
    ['every','I study every day.','Estudio todos los días.','/aɪ ˈstʌdi ˈɛvri deɪ/','ái stádi évri déi','every','Every suele pronunciarse évri.',[]],
    ['in-the-evening','We cook in the evening.','Cocinamos por la tarde.','/wi kʊk ɪn ði ˈiːvnɪŋ/','uí kuk in di íivning','in the evening','Tres palabras para ubicar la acción en el día.',[]],
  ]),
  make('a1-preguntas','A1','Preguntá sin miedo','What, when y preguntas sencillas','free',[
    ['what','What is your name?','¿Cómo te llamás?','/wʌt ɪz jʊr neɪm/','uát iz iór néim','What','What pregunta qué o cuál.',['What','Where','When']],
    ['when','When do you leave?','¿Cuándo salís?','/wɛn du ju liːv/','uén du iú líiv','When','When pregunta por el momento.',[]],
    ['do-you-like','Do you like coffee?','¿Te gusta el café?','/du ju laɪk ˈkɔfi/','du iú láik cófi','Do you like','Tres palabras para preguntar si algo gusta.',[]],
  ]),
  make('a2-pasado','A2','Contá lo que pasó','Pasado simple y experiencias','premium',[
    ['yesterday','I called yesterday.','Llamé ayer.','/aɪ kɔld ˈjɛstərdeɪ/','ái kóld iésterdei','yesterday','Yesterday empieza iés, no yes-ter-dei.',['yesterday','tomorrow','today']],
    ['went','We went to Miami.','Fuimos a Miami.','/wi wɛnt tə maɪˈæmi/','uí uént ta maiámi','went','Went es el pasado de go.',[]],
    ['last-week','I saw him last week.','Lo vi la semana pasada.','/aɪ sɔ hɪm læst wiːk/','ái só jim last uíik','last week','Dos palabras para la semana pasada.',[]],
  ]),
  make('a2-planes','A2','Hablá del futuro','Planes y compromisos','premium',[
    ['tomorrow','I will call you tomorrow.','Te llamaré mañana.','/aɪ wɪl kɔl ju təˈmɑroʊ/','ái uil kol iú tamárou','tomorrow','Tomorrow lleva la fuerza en má.',['tomorrow','yesterday','tonight']],
    ['going','She is going to travel.','Ella va a viajar.','/ʃi ɪz ˈɡoʊɪŋ tə ˈtrævəl/','shi iz góuing ta trávol','going','Going suele contraerse en habla rápida.',[]],
    ['next-month','We are leaving next month.','Salimos el mes que viene.','/wi ɑr ˈliːvɪŋ nɛkst mʌnθ/','uí ar líiving nekst manz','next month','Dos palabras para el mes siguiente.',[]],
  ]),
  make('a2-comparaciones','A2','Compará opciones','Tamaños, precios y preferencias','premium',[
    ['cheaper','This ticket is cheaper.','Esta entrada es más barata.','/ðɪs ˈtɪkɪt ɪz ˈtʃiːpər/','dis tíket iz chíiper','cheaper','Cheaper significa más barato.',['cheaper','faster','bigger']],
    ['better','This option is better.','Esta opción es mejor.','/ðɪs ˈɑpʃən ɪz ˈbɛtər/','dis áp-shon iz béter','better','Better es la comparación de good.',[]],
    ['more-expensive','The second one is more expensive.','La segunda es más cara.','/ðə ˈsɛkənd wʌn ɪz mɔr ɪkˈspɛnsɪv/','da sékend uán iz mor ekspénsiv','more expensive','Dos palabras: más caro.',[]],
  ]),
  make('b1-conversacion','B1','Sostené una charla','Opiniones y preguntas de seguimiento','premium',[
    ['because','I agree because it saves time.','Estoy de acuerdo porque ahorra tiempo.','/aɪ əˈɡri bɪˈkɔz ɪt seɪvz taɪm/','ái agrí bikóz it séivz táim','because','Because conecta una idea con su motivo.',['because','although','unless']],
    ['probably','She will probably join us.','Probablemente se sume.','/ʃi wɪl ˈprɑbəbli dʒɔɪn ʌs/','shi uil prá-babli yóin as','probably','La primera sílaba es la fuerte.',[]],
    ['what-do-you-think','What do you think about it?','¿Qué pensás al respecto?','/wʌt du ju θɪŋk əˈbaʊt ɪt/','uát du iú zink abáut it','What do you think','Cuatro palabras para pedir una opinión.',[]],
  ]),
  make('b1-problemas','B1','Resolvé problemas','Incidentes y alternativas prácticas','premium',[
    ['delay','There is a delay.','Hay una demora.','/ðɛr ɪz ə dɪˈleɪ/','der iz a diléi','delay','Delay lleva fuerza en léi.',['delay','discount','deadline']],
    ['replace','We can replace the item.','Podemos reemplazar el artículo.','/wi kæn rɪˈpleɪs ði ˈaɪtəm/','uí kan ripléis di áitem','replace','La fuerza de replace cae en pléis.',[]],
    ['another-way','Let us try another way.','Intentemos de otra manera.','/lɛt ʌs traɪ əˈnʌðər weɪ/','let as trái anáder uéi','another way','Dos palabras para otra manera.',[]],
  ]),
  make('b1-comex','B1','Llamadas comerciales','Fletes, mercadería y cotizaciones','premium',[
    ['cargo','Is your cargo ready?','¿Tu carga está lista?','/ɪz jʊr ˈkɑrɡoʊ ˈrɛdi/','iz iór kárgou rédi','cargo','Cargo se pronuncia kárgou.',['cargo','carpet','carton']],
    ['estimate','I can send an estimate.','Puedo enviarte un presupuesto.','/aɪ kæn sɛnd ən ˈɛstəmət/','ái kan send an éstamet','estimate','Como sustantivo, lleva fuerza al principio.',[]],
    ['shipping-cost','What is the shipping cost?','¿Cuál es el costo de envío?','/wʌt ɪz ðə ˈʃɪpɪŋ kɔst/','uát iz da shíping kost','shipping cost','Dos palabras: costo de envío.',[]],
  ]),
  make('b2-hipotesis','B2','Condiciones reales','If y alternativas razonables','premium',[
    ['if','If it rains, we will wait.','Si llueve, esperaremos.','/ɪf ɪt reɪnz, wi wɪl weɪt/','if it réinz, uí uil uéit','If','If inicia la condición.',['If','When','While']],
    ['unless','We cannot leave unless they confirm.','No podemos salir a menos que confirmen.','/wi ˈkænɑt liːv ənˈlɛs ðeɪ kənˈfɜrm/','uí kánat líiv anlés déi kanférm','unless','Unless significa a menos que.',[]],
    ['provided-that','We can proceed provided that you agree.','Podemos avanzar siempre que estés de acuerdo.','/wi kæn prəˈsiːd prəˈvaɪdɪd ðæt ju əˈɡri/','uí kan prasíid praváided dat iú agrí','provided that','Dos palabras para expresar una condición formal.',[]],
  ]),
  make('b2-argumentos','B2','Defendé tu idea','Evidencia y conectores','premium',[
    ['however','However, the price is too high.','Sin embargo, el precio es demasiado alto.','/haʊˈɛvər, ðə praɪs ɪz tu haɪ/','jauéver, da práis iz tú jái','However','However contrasta con lo anterior.',['However','Because','Perhaps']],
    ['therefore','The shipment is late; therefore, we need a new date.','El envío está demorado; por lo tanto, necesitamos otra fecha.','/ðə ˈʃɪpmənt ɪz leɪt; ˈðɛrfɔr, wi niːd ə nu deɪt/','da shípment iz léit; dérfor, uí níid a nú déit','therefore','Therefore indica una consecuencia.',[]],
    ['on-the-other-hand','On the other hand, it is faster.','Por otro lado, es más rápido.','/ɑn ði ˈʌðər hænd, ɪt ɪz ˈfæstər/','an di áder jand, it iz fáster','On the other hand','Expresión de cuatro palabras para contrastar.',[]],
  ]),
  make('b2-narracion','B2','Contá con detalle','Duración y hechos anteriores','premium',[
    ['already','They had already left.','Ya se habían ido.','/ðeɪ hæd ɔlˈrɛdi lɛft/','déi jad olrédi left','already','Already lleva fuerza en ré.',['already','almost','always']],
    ['since','I have lived here since 2020.','Vivo acá desde 2020.','/aɪ hæv lɪvd hɪr sɪns ˈtwɛnti ˈtwɛnti/','ái jav livd jíer sins tuénti tuénti','since','Since marca el comienzo en el tiempo.',[]],
    ['by-the-time','By the time we arrived, it had closed.','Para cuando llegamos, ya había cerrado.','/baɪ ðə taɪm wi əˈraɪvd, ɪt hæd kloʊzd/','bái da táim uí aráivd, it jad klóuzd','By the time','Expresión de tres palabras para ordenar hechos.',[]],
  ]),
  make('c1-matices','C1','Elegí el matiz','Conectores y reservas','premium',[
    ['nevertheless','Nevertheless, I would recommend it.','Aun así, lo recomendaría.','/ˌnɛvərðəˈlɛs, aɪ wʊd ˌrɛkəˈmɛnd ɪt/','neverdalés, ái uúd rekoménd it','Nevertheless','Nevertheless introduce una concesión.',['Nevertheless','Therefore','Similarly']],
    ['arguably','This is arguably our best option.','Podría decirse que es nuestra mejor opción.','/ðɪs ɪz ˈɑrɡjuəbli aʊər bɛst ˈɑpʃən/','dis iz árguiabli áuer best áp-shon','arguably','Arguably suaviza una afirmación.',[]],
    ['to-some-extent','I agree to some extent.','Estoy de acuerdo hasta cierto punto.','/aɪ əˈɡri tə sʌm ɪkˈstɛnt/','ái agrí ta sam ekstént','to some extent','Tres palabras para limitar tu acuerdo.',[]],
  ]),
  make('c1-presentar','C1','Presentá con claridad','Datos y conclusiones profesionales','premium',[
    ['indicates','The data indicates a clear trend.','Los datos indican una tendencia clara.','/ðə ˈdeɪtə ˈɪndɪkeɪts ə klɪr trɛnd/','da déita índikeits a klíer trend','indicates','Indicates tiene el acento al principio.',['indicates','ignores','invents']],
    ['outweigh','The benefits outweigh the risks.','Los beneficios superan los riesgos.','/ðə ˈbɛnəfɪts ˌaʊtˈweɪ ðə rɪsks/','da bénifits aut-uéi da risks','outweigh','Outweigh compara el peso de dos cosas.',[]],
    ['taking-into-account','Taking into account the costs, we should wait.','Teniendo en cuenta los costos, deberíamos esperar.','/ˈteɪkɪŋ ˈɪntu əˈkaʊnt ðə kɔsts, wi ʃʊd weɪt/','téiking ínto akáunt da kosts, uí shud uéit','Taking into account','Tres palabras para considerar factores.',[]],
  ]),
  make('c1-diplomacia','C1','Tono diplomático','Discrepá sin sonar brusco','premium',[
    ['concern','I understand your concern.','Entiendo tu preocupación.','/aɪ ˌʌndərˈstænd jʊr kənˈsɜrn/','ái anderstánd iór kansérn','concern','Concern lleva la fuerza al final.',['concern','contract','conclusion']],
    ['reconsider','Could we reconsider the timeline?','¿Podríamos reconsiderar los plazos?','/kʊd wi ˌrikənˈsɪdər ðə ˈtaɪmlaɪn/','kud uí rikansíder da táimlain','reconsider','Pedí reconsiderar sin ordenar.',[]],
    ['might-be-worth','It might be worth reviewing the plan.','Tal vez valga la pena revisar el plan.','/ɪt maɪt bi wɜrθ rɪˈvjuɪŋ ðə plæn/','it máit bi uérz rivíuing da plan','might be worth','Tres palabras para proponer con tacto.',[]],
  ]),
  make('c2-precision','C2','Precisión al hablar','Diferencias finas de significado','premium',[
    ['subtle','That is a subtle distinction.','Esa es una distinción sutil.','/ðæt ɪz ə ˈsʌtəl dɪˈstɪŋkʃən/','dat iz a sátil distínkshon','subtle','La b de subtle no se pronuncia.',['subtle','simple','sudden']],
    ['undermine','That may undermine our position.','Eso podría debilitar nuestra posición.','/ðæt meɪ ˌʌndərˈmaɪn aʊər pəˈzɪʃən/','dat méi andermáin áuer pazíshon','undermine','Undermine significa socavar o debilitar.',[]],
    ['for-all-intents','For all intents and purposes, it is finished.','A todos los efectos prácticos, está terminado.','/fər ɔl ɪnˈtɛnts ænd ˈpɜrpəsɪz, ɪt ɪz ˈfɪnɪʃt/','fer ol inténts and pérposes, it iz fínisht','For all intents and purposes','Expresión fija: a todos los efectos prácticos.',[]],
  ]),
  make('c2-negociacion','C2','Negociá lo difícil','Concesiones y condiciones complejas','premium',[
    ['contingent','The agreement is contingent on approval.','El acuerdo depende de la aprobación.','/ði əˈɡrimənt ɪz kənˈtɪndʒənt ɑn əˈpruvəl/','di agríment iz kantínyent an aprúval','contingent','Contingent on significa supeditado a.',['contingent','convenient','consistent']],
    ['notwithstanding','Notwithstanding the delay, we can proceed.','A pesar de la demora, podemos avanzar.','/ˌnɑtwɪθˈstændɪŋ ðə dɪˈleɪ, wi kæn prəˈsid/','natuidstánding da diléi, uí kan prasíid','Notwithstanding','Registro formal para a pesar de.',[]],
    ['subject-to-review','This offer is subject to review.','Esta oferta está sujeta a revisión.','/ðɪs ˈɔfər ɪz ˈsʌbdʒɛkt tə rɪˈvju/','dis ófer iz sábyekt ta rivíu','subject to review','Tres palabras para indicar una condición pendiente.',[]],
  ]),
  make('c2-persuasión','C2','Persuadí con naturalidad','Retórica y conclusiones convincentes','premium',[
    ['compelling','She made a compelling case.','Presentó un argumento convincente.','/ʃi meɪd ə kəmˈpɛlɪŋ keɪs/','shi méid a kampéling kéis','compelling','Compelling describe algo muy convincente.',['compelling','confusing','complete']],
    ['ultimately','Ultimately, the decision is yours.','En definitiva, la decisión es tuya.','/ˈʌltəmətli, ðə dɪˈsɪʒən ɪz jʊrz/','áltametli, da disíshon iz iórz','Ultimately','Ultimately ayuda a cerrar un argumento.',[]],
    ['what-it-comes-down-to','What it comes down to is trust.','En el fondo, todo se reduce a la confianza.','/wʌt ɪt kʌmz daʊn tə ɪz trʌst/','uát it kamz dáun ta iz trast','What it comes down to','Cinco palabras para expresar lo esencial.',[]],
  ]),
];
