# FONEA

Curso de inglés con audio, IPA y español fonético. La beta contiene ejercicios de escuchar y elegir, escribir una palabra y completar frases. Contenido y progreso se guardan en Firestore; no hay llamadas de IA para las lecciones.

## Configuración

1. Crear un proyecto Firebase/Google Cloud con Firebase Authentication (Email/Password) y una base Firestore con ID **fonea**. Si el ID real es `(default)`, configurar `FIRESTORE_DATABASE_ID=(default)`.
2. Configurar las variables de `.env.example` en Cloud Run. Las cuatro `NEXT_PUBLIC_*` son la configuración pública de la Web App Firebase. El servidor usa Application Default Credentials del service account de Cloud Run; no subir claves JSON al repositorio.
3. Conceder al service account acceso a la base Firestore. Configurar `FONEA_BUCKET=fonea-bucket` para archivos multimedia futuros. La beta usa la voz del navegador y todavía no guarda audios en el bucket.
4. `npm ci && npm run build && npm start`. En Cloud Run usar el `Dockerfile`; puerto `8080`.

La primera solicitud carga 7 módulos y 22 ejercicios de muestra en Firestore mediante un batch atómico. El marcador `courseMeta/v1` evita repetir las escrituras. Los cambios posteriores del curso deben tener un proceso de versionado y revisión editorial; no modificar el batch inicial sobre una instalación ya poblada.

## Producto

- A1 gratuito: dos módulos. A2, B1, B2, C1 y C2 están estructurados como Premium, con tres ejercicios de ejemplo por módulo.
- El progreso se guarda por UID de Firebase y las respuestas se comprueban en el servidor.
- `subscriptions/{uid}` con `status: active` y `periodEnd` (Firestore Timestamp, opcional) permite Premium. Solo un webhook verificado del proveedor de pago debería actualizar esta colección. No hay pagos ni tutor IA habilitados en la beta.
- Antes de vender suscripciones faltan: pasarela y webhooks, precio/moneda, términos y privacidad, contenido completo por nivel y tutor IA con límite mensual aplicado en servidor.
