📌 Celler de Vins Joan Seijo — Proyecto React

        Este proyecto es una página web creada con React para presentar el catálogo, historia y servicios del Celler de Vins Joan Seijo.
        Incluye navegación, selector de idioma, modo oscuro, filtrado de vinos, carrusel de imágenes, vídeos personalizados y un formulario de contacto funcional.

🌐 Deploy en Netlify
👉 https://celler-de-vins-joan-seijo.netlify.app/

🗂️ Contenido del proyecto
🏠 Home
Carrusel de imágenes del viñedo y del celler.

            Texto introductorio en dos idiomas (ES / CA).

            Tres vinos destacados, cada uno con su botella correspondiente.

            Vídeo de presentación donde uso un avatar basado en mi imagen, con versiones en castellano y catalán.
            Esto se ha añadido para dar una presentación más personalizada y coherente con la temática del proyecto.

    📜 Nuestra Historia
            Hero con imagen de fondo y overlay.

            Texto traducido a ambos idiomas.

    🍷 Nuestra Selección (Pricing)
            Tabla completa de vinos.

            Filtros por tipo de comida y ocasión.

            Nombres y descripciones traducibles.

            Cada vino muestra una imagen de botella personalizada según su tipo (tinto, blanco o rosado).

            Para dar más realismo a la interfaz, algunas de las imágenes se han adaptado con etiquetas personalizadas con mi nombre, manteniendo la estética y coherencia de la página.

    📩 Contacto
            Formulario con validación.

            Envío mediante Formspree.

            Mensaje de confirmación al enviar.

    🌍 Selector de Idioma (ES / CA)
            Gestionado con react-i18next.

            Cambio de idioma sin recargar la página.

            Botones con banderas catalana y española y estado activo.

            Traducción completa de todo el contenido.

    🌙 Modo Oscuro (Dark Mode)
            Incluye:
                Fondo adaptado.

                Cards y formularios estilizados.

                Textos claros sobre fondo oscuro.

                Botón de cambio ☀️ / 🌙 en el header.

    🎠 Carrusel en la Home
            Transición suave.

            Permite añadir tantas imágenes como se quiera.

            Incluye texto traducido por encima.

    🍷 Sistema de vinos + filtrado
            Filtro por comida.

            Filtro por ocasión.

            Cada vino tiene su nombre, descripción, tipo y precio.

    🖼️ Detalles adicionales añadidos al proyecto
            Para mejorar la experiencia visual y darle un toque más profesional:
            Se han utilizado imágenes personalizadas, incluyendo botellas etiquetadas con mi nombre, para aportar coherencia visual.

            Las imágenes generadas por IA se han ajustado para mantener una estética uniforme en toda la web.

            El vídeo del Home se ha generado usando un avatar basado en mi imagen, con narración adaptada a los dos idiomas.

            Popup de Cookies (Cookie Consent):

                        Se ha implementado un aviso de cookies completamente funcional:

                        Aparece la primera vez que el usuario visita la web.

                        Ofrece opciones de Aceptar o Rechazar.

                        La elección se guarda en localStorage para no volver a mostrarlo innecesariamente.

                        Totalmente traducido a ES / CA mediante i18next.

                        Estilo integrado con el diseño visual de la página.

    🧱 Tecnologías utilizadas
            React 18

            React Router

            React i18next

            Material UI

            Vite

            Netlify

            CSS personalizado

    🚀 Cómo ejecutar el proyecto en local
            Descargar el ZIP sin la carpeta node_modules.

            Instalar dependencias:

                npm install

            Ejecutar en modo desarrollo:

                npm run dev

            Abrir en:
                http://localhost:5173

    🌐 Cómo hacer deploy en Netlify
            Generar build:

                npm run build

                Subir la carpeta dist en Netlify → Deploy site → Upload folder.

    📁 Estructura principal del proyecto
                src/
                ├─ assets/
                │ ├─ images/
                │ └─ videos/
                ├─ components/
                │ ├─ home/
                │ ├─ pricing/
                │ ├─ contact/
                │ ├─ history/
                │ └─ shared/
                ├─ layouts/
                ├─ pages/
                │ ├─ home/
                │ ├─ history/
                │ ├─ pricing/
                │ └─ contact/
                ├─ services/
                │ └─ i18n.js
                ├─ custom-styles.css
                └─ main.jsx

    📝 Notas para la práctica
            ✔️ No se incluye node_modules.
            ✔️ Se entrega README + Deploy activo + ZIP.
            ✔️ Traducción completa (punto extra).
            ✔️ Modo oscuro (punto extra).
            ✔️ Carrusel en Home (punto extra).
            ✔️ Diseño responsive.
            ✔️ Personalización de imágenes y vídeo (detalle añadido).
            ✔️ Popup de Cookies (Cookie Consent) (punto extra)
