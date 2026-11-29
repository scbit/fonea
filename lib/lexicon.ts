// English (US) -> Spanish, IPA, learner-friendly Spanish phonetic guide.
// Guides are approximate and always paired with audio and IPA.
export type WordCard = { english: string; spanish: string; ipa: string; phonetic: string };
const words: Record<string, [string,string,string]> = {
  hello:['hola','/həˈloʊ/','jelóu'], quote:['cotización','/kwoʊt/','kuot'], hi:['hola','/haɪ/','jái'],
  i:['yo','/aɪ/','ái'], my:['mi','/maɪ/','mái'], you:['vos / tú','/juː/','iú'], your:['tu','/jʊr/','iór'], we:['nosotros','/wiː/','uí'],
  he:['él','/hiː/','jí'], she:['ella','/ʃiː/','shí'], they:['ellos','/ðeɪ/','déi'], it:['eso','/ɪt/','it'],
  a:['un / una','/ə/','a (breve)'], the:['el / la','/ðə/','da'], and:['y','/ænd/','and'], or:['o','/ɔr/','or'],
  name:['nombre','/neɪm/','néim'], am:['soy / estoy','/æm/','am'], is:['es / está','/ɪz/','iz'], are:['son / están','/ɑr/','ar'],
  need:['necesitar','/niːd/','níid'], have:['tener','/hæv/','jav'], yes:['sí','/jɛs/','iés'], no:['no','/noʊ/','nóu'],
  please:['por favor','/pliːz/','plíiz'], thank:['agradecer','/θæŋk/','zank (aprox.)'], help:['ayuda','/hɛlp/','jelp'],
  this:['esto','/ðɪs/','dis (aprox.)'], that:['eso','/ðæt/','dat (aprox.)'], book:['libro','/bʊk/','buk'], phone:['teléfono','/foʊn/','fóun'],
  friend:['amigo','/frɛnd/','frend'], sister:['hermana','/ˈsɪstər/','síster'], parents:['padres','/ˈpɛrənts/','pérents'],
  where:['dónde','/wɛr/','uér'], when:['cuándo','/wɛn/','uén'], what:['qué','/wʌt/','uát'], who:['quién','/huː/','jú'],
  ready:['listo','/ˈrɛdi/','rédi'], day:['día','/deɪ/','déi'], today:['hoy','/təˈdeɪ/','tadéi'],
  tomorrow:['mañana','/təˈmɑroʊ/','tamárou'], yesterday:['ayer','/ˈjɛstərdeɪ/','iésterdei'],
  ticket:['boleto / entrada','/ˈtɪkɪt/','tíket'], tickets:['boletos / entradas','/ˈtɪkɪts/','tíkets'],
  two:['dos','/tuː/','tú'], six:['seis','/sɪks/','siks'], time:['tiempo / hora','/taɪm/','táim'],
  work:['trabajar','/wɜrk/','uérk'], study:['estudiar','/ˈstʌdi/','stádi'], every:['cada / todos','/ˈɛvri/','évri'],
  speak:['hablar','/spiːk/','spík'], slowly:['despacio','/ˈsloʊli/','slóuli'], say:['decir','/seɪ/','séi'],
  little:['poco','/ˈlɪtəl/','lítol'], english:['inglés','/ˈɪŋɡlɪʃ/','ínglish'],
  flight:['vuelo','/flaɪt/','fláit'], travel:['viajar','/ˈtrævəl/','trávol'], arrived:['llegamos','/əˈraɪvd/','aráivd'],
  cheaper:['más barato','/ˈtʃiːpər/','chíiper'], better:['mejor','/ˈbɛtər/','béter'], expensive:['caro','/ɪkˈspɛnsɪv/','ekspénsiv'],
  agree:['estar de acuerdo','/əˈɡriː/','agrí'], because:['porque','/bɪˈkɔz/','bikóz'],
  maybe:['tal vez','/ˈmeɪbi/','méibi'], probably:['probablemente','/ˈprɑbəbli/','prábabli'],
  shipment:['envío de mercadería','/ˈʃɪpmənt/','shípment'], shipping:['envío','/ˈʃɪpɪŋ/','shíping'],
  cargo:['carga','/ˈkɑrɡoʊ/','kárgou'], cost:['costo','/kɔst/','kost'], price:['precio','/praɪs/','práis'],
  payment:['pago','/ˈpeɪmənt/','péiment'], terms:['condiciones','/tɜrmz/','térmz'],
  confirm:['confirmar','/kənˈfɜrm/','kanférm'], delivery:['entrega','/dɪˈlɪvəri/','dilíveri'],
  delay:['demora','/dɪˈleɪ/','diléi'], alternative:['alternativa','/ɔlˈtɜrnətɪv/','oltérnativ'],
  if:['si','/ɪf/','if'], unless:['a menos que','/ənˈlɛs/','anlés'], however:['sin embargo','/haʊˈɛvər/','jauéver'],
  therefore:['por lo tanto','/ˈðɛrfɔr/','dérfor'], already:['ya','/ɔlˈrɛdi/','olrédi'],
  evidence:['evidencia','/ˈɛvɪdəns/','évidens'], suggests:['sugiere','/səˈdʒɛsts/','sagyésts'],
  nevertheless:['aun así','/ˌnɛvərðəˈlɛs/','neverdalés'], concern:['preocupación','/kənˈsɜrn/','kansérn'],
  subtle:['sutil','/ˈsʌtəl/','sátil'], compelling:['convincente','/kəmˈpɛlɪŋ/','kampéling'],
  ultimately:['en definitiva','/ˈʌltəmətli/','áltametli'], trust:['confianza','/trʌst/','trast'],
};
export function wordCards(english: string): WordCard[] {
  const found = new Set<string>();
  return (english.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).flatMap(original => {
    const key = original.toLowerCase();
    if (found.has(key) || !words[key]) return [];
    found.add(key);
    const [spanish,ipa,phonetic] = words[key];
    return [{ english: original, spanish, ipa, phonetic }];
  });
}
