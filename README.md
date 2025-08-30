# 🎮 La Mesa Criolla Client

Cliente web para el servidor de juegos de mesa criollos argentinos, construido con React, TypeScript y Vite.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Configuración](#-configuración)
- [Desarrollo](#-desarrollo)
- [Contribución](#-contribución)

## ✨ Características

- **Interfaz Moderna**: Diseño responsive con Tailwind CSS y componentes personalizados
- **Conexión en Tiempo Real**: Integración completa con Socket.IO para comunicación en vivo
- **Sistema de Usuarios**: Gestión de conexión/desconexión con estado persistente
- **Sistema de Salas**: Creación y unión a salas de juego por tipo de juego
- **Chat Integrado**: Sistema de mensajería en tiempo real entre jugadores
- **Juegos Múltiples**: Soporte para Uno, Generala, Truco, Chinchón y Escoba
- **Arquitectura Escalable**: Diseño modular y extensible para nuevos juegos
- **TypeScript**: Código completamente tipado para mayor robustez

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18.x
- **Build Tool**: Vite 5.x
- **Lenguaje**: TypeScript 5.x
- **Styling**: Tailwind CSS 3.x
- **WebSockets**: Socket.IO Client 4.x
- **Routing**: React Router DOM 6.x
- **Iconos**: Lucide React
- **Estado**: React Context API + Hooks

## 🚀 Instalación

### Prerrequisitos

- Node.js 18.x o superior
- npm o yarn
- Servidor La Mesa Criolla ejecutándose en `http://localhost:3000`

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd la_mesa_criolla_client
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno** (opcional)
   ```bash
   # Crear archivo .env si es necesario
   VITE_SERVER_URL=http://localhost:3000
   VITE_APP_NAME="La Mesa Criolla"
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

## 🎯 Uso

### Desarrollo

Para ejecutar el cliente en modo desarrollo:

```bash
npm run dev
```

El cliente estará disponible en `http://localhost:5173`

### Producción

Para construir y ejecutar en producción:

```bash
# Construir el proyecto
npm run build

# Previsualizar la versión de producción
npm run preview
```

### Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo con hot reload
- `npm run build` - Construir para producción
- `npm run preview` - Previsualizar build de producción
- `npm run lint` - Ejecutar linter (ESLint)
- `npm run type-check` - Verificar tipos TypeScript

## 📁 Estructura del Proyecto

```
la_mesa_criolla_client/
├── public/                     # Archivos estáticos
├── src/                        # Código fuente
│   ├── components/             # Componentes reutilizables
│   ├── contexts/               # Contextos de React
│   │   └── SocketContext.tsx   # Contexto de Socket.IO
│   ├── pages/                  # Páginas de la aplicación
│   │   ├── HomePage.tsx        # Página principal
│   │   ├── LobbyPage.tsx       # Lobby de juegos
│   │   └── GamePage.tsx        # Página del juego
│   ├── types/                  # Definiciones de tipos TypeScript
│   │   └── game.ts            # Tipos del sistema de juegos
│   ├── App.tsx                 # Componente principal
│   ├── main.tsx                # Punto de entrada
│   ├── index.css               # Estilos globales
│   └── App.css                 # Estilos de la aplicación
├── dist/                       # Código compilado (generado)
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración de TypeScript
├── tailwind.config.js          # Configuración de Tailwind CSS
├── postcss.config.js           # Configuración de PostCSS
└── README.md                   # Este archivo
```

## ⚙️ Configuración

### TypeScript

El proyecto está configurado con TypeScript estricto:

- Target: ES2020
- Módulos: ES6
- Strict mode habilitado
- JSX: React-jsx

### Tailwind CSS

Configuración personalizada con colores criollos:

- Paleta de colores personalizada (`criollo`, `mate`)
- Componentes CSS reutilizables
- Animaciones y transiciones personalizadas
- Responsive design optimizado

### Socket.IO

Configuración del cliente:

- Conexión automática al servidor
- Manejo de eventos en tiempo real
- Reconexión automática
- Estado de conexión persistente

## 🎮 Juegos Disponibles

### Juegos Implementados

- **Uno**: Juego de cartas clásico (interfaz básica)
- **Generala**: Juego de dados argentino (interfaz básica)
- **Truco**: Juego de cartas argentino (interfaz básica)
- **Chinchón**: Juego de cartas español (interfaz básica)

### Estado de Desarrollo

- ✅ **Interfaz de Usuario**: Completamente implementada
- ✅ **Sistema de Conexión**: Funcional con Socket.IO
- ✅ **Gestión de Salas**: Crear, unirse y gestionar salas
- ✅ **Sistema de Chat**: Básico implementado
- 🚧 **Lógica de Juegos**: En desarrollo
- 📋 **Tests**: Pendiente de implementar

## 🔧 Desarrollo

### Agregar Nuevos Juegos

1. **Definir tipos** en `src/types/game.ts`
2. **Crear componente** del tablero en `src/pages/GamePage.tsx`
3. **Implementar lógica** del juego
4. **Agregar estilos** específicos del juego

### Estructura de un Juego

```typescript
interface GameData {
  // Datos específicos del juego
  players: Player[];
  currentTurn: string;
  gameState: 'waiting' | 'active' | 'finished';
  // ... otros campos específicos
}
```

### Agregar Nuevas Funcionalidades

1. **Crear componente** en `src/components/`
2. **Definir tipos** en `src/types/`
3. **Implementar lógica** en el contexto apropiado
4. **Agregar tests** (cuando esté implementado)

## 🧪 Testing

### Próximas Implementaciones

- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Testing de flujos completos
- **E2E Tests**: Playwright o Cypress
- **Socket.IO Tests**: Mocking de WebSockets

## 📱 Responsive Design

El cliente está optimizado para:

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

### Breakpoints Tailwind

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🌐 Navegadores Soportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Subir carpeta dist/ a Netlify
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de Código

- Usar TypeScript para todo el código nuevo
- Seguir las convenciones de nomenclatura existentes
- Documentar funciones y tipos complejos
- Mantener la arquitectura modular
- Usar Prettier para formateo de código

## 📄 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Nicolas Faure** - _Desarrollo inicial del cliente_

## 🙏 Agradecimientos

- **Equipo de React** por el framework increíble
- **Equipo de Vite** por la herramienta de build rápida
- **Equipo de Tailwind CSS** por el sistema de utilidades
- **Comunidad de Socket.IO** por la excelente documentación
- **Comunidad de desarrolladores argentinos** por mantener vivos los juegos criollos

## 📞 Contacto

- **GitHub**: [@Nicolas-David-Faure](https://github.com/Nicolas-David-Faure)
- **Proyecto**: [La Mesa Criolla Server](https://github.com/Nicolas-David-Faure/la_mesa_criolla_server)

---

**¡Que disfrutes jugando a los juegos de mesa criollos argentinos! 🇦🇷**
