# Plan de implementación: tracking y preparación para Google Ads

## Objetivo

Preparar la web y la medición de Estime's Café para campañas independientes de **catering, eventos privados y visitas al restaurante**. El trabajo incluye cambios en el sitio, configuración de medición, pruebas, publicación y verificación posterior. La captación de clientes habituales y los códigos para el POS quedarán como propuesta pendiente de validación con el dueño.

## Cambios de medición y atribución

### 1. Indicaciones y llamadas

- Registrar `click_directions` únicamente en botones cuya intención sea obtener indicaciones. Identificar por separado los enlaces para leer o dejar reseñas.
- Añadir un identificador de ubicación a todos los enlaces telefónicos y de indicaciones, y registrar la dimensión correspondiente en GA4.
- Marcar `click_directions` como evento clave para observación. No interpretar clics como visitas o llamadas conectadas.

### 2. Formularios

- Mantener `contact_form_submit` y su parámetro `contact_type` para conservar la continuidad de los informes.
- Añadir eventos diferenciados `catering_lead`, `private_event_lead` y `contact_lead`, únicamente después de que Formspree acepte el envío. Configurarlos como eventos clave para poder usarlos por separado.
- Una vez verificados los nuevos eventos, retirar la marca de evento clave del evento genérico para evitar contar dos veces el mismo envío. Conservarlo como evento de diagnóstico.
- Guardar en `sessionStorage` las UTM disponibles, `gclid` y la ruta de entrada sin parámetros personales; enviarlos como campos ocultos a los tres formularios. Una nueva llegada etiquetada en la misma pestaña reemplazará el conjunto anterior.
- Si el almacenamiento no está disponible, permitir el envío normal y dejar los campos de atribución vacíos. Documentar que este método no garantiza atribución entre sesiones, dispositivos o navegadores.

### 3. Google Ads

- Confirmar que la cuenta `2237666733` corresponde a Estime's Café, verificar sus accesos y vincularla con la propiedad GA4 `556917509`.
- Revisar el etiquetado automático y crear conversiones desde los eventos de GA4, evitando instalar etiquetas adicionales sin necesidad o duplicar conversiones.
- Preparar objetivos separados: `catering_lead` para catering, `private_event_lead` para eventos y `click_call` como señal principal inicial para campañas locales. Mantener indicaciones, contacto general y clics a plataformas como señales de observación, sujetas a revisión según los datos.
- No crear ni activar campañas como parte de este trabajo. Si falta acceso o permiso, dejar el paso documentado como bloqueado.

## Cambios en la web

- Corregir en catering las referencias al borrador de correo, eliminar el import sin uso y mostrar la confirmación de éxito junto al botón, con aviso accesible.
- Cambiar los cuatro botones “Inquire” de la Home para que lleven al formulario de catering, conservando la opción visible de llamar.
- Sustituir las descripciones genéricas y completar los nombres de los platos con información comprobada en el menú vigente.
- Destacar la recogida directa por teléfono antes de las plataformas de entrega.
- Verificar el destino oficial HTTPS de Grubhub con el dueño. Cuando esté confirmado, actualizar tanto el enlace visible como el de datos estructurados; mientras tanto, registrar el cambio como pendiente.
- Actualizar `analytics/MEASUREMENT.md` con los eventos, parámetros, objetivos, pruebas y límites de atribución.

## Pruebas y publicación

- Compilar el sitio y revisar los recorridos de Home, catering, eventos, contacto y pedidos en móvil y escritorio.
- Probar cada formulario con un envío claramente identificado como prueba: comprobar éxito, error, recepción de campos de atribución y un solo evento de lead por envío. Verificar también navegación desde la Home y comportamiento sin almacenamiento disponible.
- Comprobar que llamadas, indicaciones y reseñas disparen el evento correcto con su ubicación; revisar en GA4 DebugView o Realtime sin sumar el clic saliente automático como otra conversión.
- Verificar la vinculación y las conversiones en GA4 y Google Ads, teniendo en cuenta el tiempo de procesamiento de las plataformas.
- Publicar el sitio por el procedimiento disponible del proyecto y repetir las comprobaciones esenciales en producción. Registrar cualquier prueba que requiera acceso a Formspree o a Ads y no pueda completarse.

## Supuestos y dependencias

- Se respetarán los cambios existentes en el proyecto, incluido el archivo de catering ya modificado.
- Las conversiones de formularios representan **envíos aceptados por Formspree**, no leads calificados ni ventas.
- La propuesta de club, incentivo y código de tienda se preparará por separado; no se publicará hasta que el dueño defina la oferta y el proceso de registro en caja.
- La cuenta de Ads, el enlace definitivo de Grubhub y la disponibilidad de acceso para publicar se verificarán durante la implementación.
