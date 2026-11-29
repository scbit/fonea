# FONEA

Plataforma de inglés americano para hispanohablantes. Cada ejercicio une audio, frase en inglés, significado en español, IPA y una aproximación escrita en español fonético. Las aproximaciones son una ayuda para empezar: el audio y el IPA enseñan los sonidos que no existen en español.

## Curso y experiencia

- 29 módulos y 88 ejercicios originales de Pre-A1, A1, A2, B1, B2, C1 y C2. Cada módulo avanza de opciones a escribir una palabra y después varias. La primera publicación es un recorrido representativo por todos los niveles; para un curso comercial completo aún hay que ampliar y revisar editorialmente cada tramo.
- Frases y tarjetas de vocabulario con inglés, español, IPA y español fonético. Voz `en-US` del navegador, con reproducción lenta. El navegador y sistema operativo determinan la voz disponible.
- Sesión de prueba con cookie segura de 30 días: progreso, errores y objetivo se guardan en Firestore. Botón para alternar Gratis/Premium en la sesión demo sin cobrar. Premium abre los módulos superiores.
- Perfil con objetivo y confianza; recomendación de repaso basada en errores guardados. Lecciones precargadas en Firestore, sin llamadas a IA para cada ejercicio.
- Tutor Premium: 30 consultas por mes y por usuario, aplicado con transacción de Firestore. Solo se muestra cuando `OPENAI_API_KEY` está configurada; se usa Responses API y `store: false`. No habilitar una clave pública en el navegador.

## Cloud Run y datos

El `Dockerfile` configura `GOOGLE_CLOUD_PROJECT=ia-sentire-customs-broker`, `FIRESTORE_DATABASE_ID=fonea` y `FONEA_BUCKET=fonea-bucket`. Cambiar las variables para otro proyecto. La primera solicitud siembra `lessons`, `exercises` y `courseMeta/v2` en la base nombrada `fonea` mediante un batch. El endpoint `/api/health` verifica la base y la existencia del bucket. Dar al service account de Cloud Run acceso a Firestore y permiso para consultar el bucket. La voz del navegador no requiere almacenar audios; el bucket está conectado para multimedia posterior.

`npm ci && npm run check && npm run build`; Cloud Run sirve en puerto 8080. No subir claves JSON ni `OPENAI_API_KEY` al repositorio. En Cloud Run, configurar esa clave como secreto si se desea el tutor.

## Cuentas y cobros

La sesión demo permite probar el curso sin login. Para cuentas sincronizadas entre dispositivos, registrar una Web App en Firebase del mismo proyecto, habilitar Email/Password y proporcionar las cuatro variables `NEXT_PUBLIC_FIREBASE_*` de `.env.example`. El servidor verifica los ID tokens de Firebase Admin.

La colección `subscriptions/{uid}` habilita Premium solo con `status: active` y `periodEnd` opcional (Firestore Timestamp). El botón de prueba modifica exclusivamente la sesión demo y nunca la suscripción. Todavía no hay pasarela, webhook, precio, moneda, condiciones comerciales ni cobros; se deben definir y verificar antes de vender mensualidades. También faltan revisión humana de pronunciaciones, más contenido por nivel, audio editorial y una política de privacidad para el tutor.
