
### 🎨 Análisis y Extracción de la Paleta del Logo

1.  **Azul Oscuro (Isla):** Es el color de anclaje, transmite confianza y profesionalismo. Ideal para títulos principales y textos fuertes.
2.  **Azul Brillante (Kits):** Es un azul más vibrante, tecnológico y moderno. Perfecto para enlaces, iconos secundarios o detalles de interfaz.
3.  **Amarillo/Dorado (El arco superior):** Coincide exactamente con el botón flotante (FAB) y los acentos de tu app. Es el color de acción por excelencia (Descargas, botones principales).

---

### 🎯 Guía de Estilos Actualizada (Para tu Agente)

Copia y pega esta versión actualizada en tu agente de IA. He ajustado los colores y la tipografía para alinearlos perfectamente con el logo.

#### 1. Paleta de Colores (Tailwind Config)
La web debe usar el azul oscuro para los textos principales en lugar del gris casi negro.

*   **Fondo Principal:** `#F8FAFC` (Gris azulado muy claro, para dar un toque más limpio).
*   **Superficie (Tarjetas):** `#FFFFFF` (Blanco).
*   **Marca - Azul Oscuro (Títulos):** `#0F2A5C` (Extraído del texto "Isla").
*   **Marca - Azul Brillante (Enlaces/Detalles):** `#0066E4` (Extraído del texto "Kits").
*   **Acento - Amarillo (Botón Descarga):** `#FFD100` (Extraído del arco del logo).
*   **Texto Secundario:** `#64748B` (Gris medio).
*   **Colores de Estado:** Verde `#22C55E` (Éxito), Rojo `#EF4444` (Alertas).

**Código para el Agente (Tailwind config):**
```javascript
theme: {
  extend: {
    colors: {
      background: '#F8FAFC',
      surface: '#FFFFFF',
      brand: {
        dark: '#0F2A5C',
        light: '#0066E4',
      },
      primary: '#FFD100',
      'text-muted': '#64748B',
      success: '#22C55E',
      danger: '#EF4444',
    }
  }
}
```

#### 2. Tipografía (Actualizada)
Para reflejar la tipografía redondeada y amigable del logo:
*   **Fuente Recomendada:** **Poppins** (para títulos) o **Nunito** (si quieres algo aún más redondeado). Usar **Inter** o **Roboto** para el cuerpo del texto.
*   **Títulos (H1, H2):** Usar la fuente redondeada en **Azul Oscuro (`brand.dark`)**, con peso `Bold` o `ExtraBold`.
*   **Botones:** Fuente redondeada, peso `SemiBold`.

#### 3. Uso del Logo en la Web
*   **Header:** Ubicar el logo a la izquierda. Asegúrate de que el fondo del header sea blanco (`surface`).
*   **Hero (Portada):** En la sección principal, puedes jugar con el "arco amarillo" del logo. Por ejemplo, poner un fondo sutil con un degradado radial desde arriba que evoque ese arco amarillo, o usarlo como un elemento decorativo detrás del título.
*   **Favicon:** Usar el arco amarillo o la letra "I" para el icono de la pestaña del navegador.

#### 4. Estilos de Componentes (Basados en el logo y la app)
*   **Botón Principal (Descargar APK):** Fondo Amarillo (`primary`), texto en Azul Oscuro (`brand.dark`), bordes muy redondeados (`rounded-full` o `rounded-2xl`). *Efecto hover: un tono de amarillo ligeramente más oscuro.*
*   **Tarjetas de Capturas:** Fondo blanco, sombra suave, bordes redondeados (`rounded-xl`). Al lado de cada captura, si pones texto descriptivo, usa el **Azul Brillante (`brand.light`)** para resaltar palabras clave.
*   **Sección "Sobre la App":** Usa iconos de estilo outline (contorno) pintados en el **Azul Brillante**. Enmarca cada característica en una tarjeta con un borde superior o izquierdo sutil en color amarillo para darle un toque de marca.

#### 5. Mockup del Teléfono (Hero)
*   En la sección principal (Hero), coloca una imagen de un teléfono celular. Dentro, pon la captura de pantalla de "Bienvenido / Mantenimientos". Añade una sombra difusa azulada (`shadow-blue-900/20`) al teléfono para que resalte sobre el fondo claro.


