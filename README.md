# 🏋️ FitVida - Aplicación de Rutinas de Entrenamiento

Una aplicación web completa para rutinas de entrenamiento, ejercicios, información muscular y planes nutricionales saludables.

## ✨ Características Principales

### 🎯 **Rutinas de Entrenamiento**
- Rutinas profesionales diseñadas por expertos
- Filtros por objetivo (fuerza, hipertrofia, resistencia, tonificación)
- Instrucciones detalladas y progresión
- Equipamiento necesario especificado

### 💪 **Ejercicios Detallados**
- Biblioteca completa de ejercicios
- Instrucciones paso a paso con imágenes
- Consejos profesionales para cada ejercicio
- Filtros por grupo muscular y dificultad

### 🧠 **Anatomía Muscular**
- Información detallada sobre cada grupo muscular
- Funciones y anatomía de los músculos
- Ejercicios relacionados por grupo muscular
- Consejos de entrenamiento específicos

### 🍎 **Nutrición Inteligente**
- Planes nutricionales por objetivo
- Desglose de macronutrientes
- Horarios de comidas optimizados
- Consejos nutricionales profesionales

### 👤 **Sistema de Usuarios**
- Registro e inicio de sesión
- Dashboard personalizado
- Seguimiento de progreso
- Estadísticas de entrenamiento

## 🎨 Diseño y UX

### Paleta de Colores
- **Verde menta** `#34D399` - Frescura, salud, naturaleza
- **Verde oscuro** `#065F46` - Confianza y estabilidad
- **Naranja** `#F97316` - Energía, motivación, movimiento
- **Gris claro** `#F3F4F6` - Fondo limpio, moderno
- **Blanco** `#FFFFFF` - Equilibrio y claridad
- **Gris carbón** `#111827` - Texto principal, contraste

### Características de UX/UI
- ✅ Animaciones sutiles con Framer Motion
- ✅ Diseño responsivo (móvil y escritorio)
- ✅ Navegación intuitiva y moderna
- ✅ Componentes con esquinas redondeadas
- ✅ Sombras suaves y estética limpia
- ✅ Transiciones fluidas y agradables

## 🚀 Tecnologías Utilizadas

### Frontend
- **React 18** - Framework principal
- **Vite** - Herramienta de construcción
- **TailwindCSS** - Framework de estilos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconografía
- **React Router DOM** - Navegación

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **CORS** - Configuración de CORS
- **Helmet** - Seguridad

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/fitvida.git
cd fitvida
```

### 2. Instalar dependencias del frontend
```bash
npm install
```

### 3. Instalar dependencias del backend
```bash
cd backend
npm install
```

### 4. Configurar variables de entorno
```bash
# En la carpeta backend, copia el archivo de ejemplo
cp env.example .env

# Edita el archivo .env con tus configuraciones
```

### 5. Ejecutar la aplicación

#### Desarrollo
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev
```

#### Producción
```bash
# Construir frontend
npm run build

# Ejecutar backend
cd backend
npm start
```

## 🌐 URLs de Acceso

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Documentación API**: http://localhost:5000/

## 📚 API Endpoints

### Rutinas
- `GET /api/routines` - Obtener todas las rutinas
- `GET /api/routines/:id` - Obtener rutina específica
- `POST /api/routines` - Crear nueva rutina
- `PUT /api/routines/:id` - Actualizar rutina
- `DELETE /api/routines/:id` - Eliminar rutina

### Ejercicios
- `GET /api/exercises` - Obtener todos los ejercicios
- `GET /api/exercises/:id` - Obtener ejercicio específico
- `GET /api/exercises/muscle/:muscle` - Ejercicios por músculo
- `POST /api/exercises` - Crear nuevo ejercicio

### Músculos
- `GET /api/muscles` - Obtener grupos musculares
- `GET /api/muscles/:muscle` - Información de músculo específico
- `GET /api/muscles/:muscle/exercises` - Ejercicios relacionados

### Nutrición
- `GET /api/nutrition` - Obtener planes nutricionales
- `GET /api/nutrition/:plan` - Plan específico
- `GET /api/nutrition/:plan/meals` - Comidas del plan
- `POST /api/nutrition` - Crear plan personalizado

### Usuarios
- `POST /api/users/register` - Registrar usuario
- `POST /api/users/login` - Iniciar sesión
- `GET /api/users/profile` - Obtener perfil
- `PUT /api/users/profile` - Actualizar perfil
- `GET /api/users/stats` - Obtener estadísticas
- `PUT /api/users/stats` - Actualizar estadísticas

## 🏗️ Estructura del Proyecto

```
fitvida/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Routines.jsx
│   │   ├── Exercises.jsx
│   │   ├── Muscles.jsx
│   │   ├── Nutrition.jsx
│   │   ├── Dashboard.jsx
│   │   └── ...
│   ├── data/               # Datos estáticos
│   │   ├── routines.js
│   │   ├── exercises.js
│   │   ├── muscles.js
│   │   └── nutrition.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── routes/             # Rutas de la API
│   │   ├── routines.js
│   │   ├── exercises.js
│   │   ├── muscles.js
│   │   ├── nutrition.js
│   │   └── users.js
│   ├── server.js
│   ├── package.json
│   └── env.example
├── public/
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## ✨ Nuevas Funcionalidades Implementadas

### 🎯 **Guía de Tipos de Cuerpo**
- **Identificación Visual**: Guía interactiva para identificar tipo de cuerpo (Ectomorfo, Mesomorfo, Endomorfo)
- **Características Detalladas**: Descripción completa de cada tipo con fortalezas y desafíos
- **Recomendaciones Personalizadas**: Entrenamiento y nutrición específicos por tipo de cuerpo
- **Selección Guiada**: Proceso paso a paso para identificar el tipo correcto

### ⏱️ **Temporizador de Rutinas Mejorado**
- **Temporizador Interactivo**: Cronómetro con controles de pausa, reinicio y navegación
- **Guía Paso a Paso**: Instrucciones detalladas durante cada ejercicio
- **Indicador de Progreso**: Barra visual del progreso de la rutina
- **Sonidos Opcionales**: Notificaciones audibles para cambios de fase
- **Pantalla de Felicitación**: Celebración automática al completar rutinas con:
  - Mensajes motivacionales personalizados
  - Cálculo de calorías quemadas (basado en METs y duración)
  - Lista de músculos trabajados
  - Opciones para repetir o compartir logros

### 🎬 **Animaciones de Ejercicios Avanzadas**
- **Figura Humana Detallada**: Muñeco SVG con anatomía mejorada
- **Animaciones Específicas**: Movimientos únicos para cada tipo de ejercicio
- **Indicador de Respiración**: Guía visual de cuándo inhalar/exhalar
- **Resaltado Muscular**: Los músculos trabajados se iluminan durante la animación
- **Equipamiento Visual**: Representación de barras, mancuernas, bandas y kettlebells
- **Controles Avanzados**: Toggle para respiración y resaltado muscular
- **Múltiples Ejercicios**: Animaciones específicas para sentadillas, press de banca, dominadas, peso muerto

### 💡 **Consejos Prácticos Mejorados**
- **Categorías Organizadas**: Qué hacer, qué evitar, respiración y seguridad
- **Consejos Específicos**: Tips personalizados por ejercicio
- **Consejos Generales**: Progresión, escucha del cuerpo, calentamiento y técnica
- **Iconografía Visual**: Iconos distintivos para cada categoría de consejos

### 🍎 **Formulario de Nutrición Personalizado**
- **Calculadora Completa**: BMR y TDEE basados en fórmulas científicas
- **Perfil Personal**: Peso, altura, edad, género, tipo de cuerpo y nivel de actividad
- **Objetivos Específicos**: Déficit calórico, mantenimiento o superávit
- **Macronutrientes**: Distribución automática de proteínas, carbohidratos y grasas
- **Plan de Comidas**: Distribución calórica por comidas del día
- **Proceso Guiado**: 3 pasos con validación en cada etapa

### 📱 **Diseño Completamente Responsivo**
- **Mobile-First**: Optimizado para dispositivos móviles
- **Breakpoints Inteligentes**: Adaptación perfecta a tablets y desktop
- **Accesibilidad**: Soporte para modo de alto contraste y movimiento reducido
- **Animaciones Fluidas**: Framer Motion para transiciones profesionales
- **Navegación Intuitiva**: Pestañas y modales optimizados para touch

## 🎯 Funcionalidades Futuras

- [ ] Base de datos MongoDB
- [ ] Sistema de notificaciones push
- [ ] Integración con wearables
- [ ] Planes de entrenamiento personalizados con IA
- [ ] Comunidad y redes sociales
- [ ] Tienda de suplementos
- [ ] Aplicación móvil nativa
- [ ] Integración con calendarios
- [ ] Sistema de logros y gamificación

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

- **Desarrollador Principal**: Tu Nombre
- **Diseño UX/UI**: Tu Nombre
- **Especialista en Fitness**: Tu Nombre

## 📞 Contacto

- **Email**: contacto@fitvida.com
- **Website**: https://fitvida.com
- **Twitter**: @fitvida_app

---

**¡Gracias por usar FitVida! 💚**

*Transforma tu cuerpo y tu vida con rutinas profesionales y nutrición inteligente.*
