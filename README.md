<div align="center">

# 💊 Salud Nova — Gestión de Botica

**Plataforma integral de gestión farmacéutica con IA y análisis de datos en tiempo real**

[![React][React-badge]][React-url]
[![TypeScript][TS-badge]][TS-url]
[![Vite][Vite-badge]][Vite-url]
[![Tailwind][Tailwind-badge]][Tailwind-url]
[![Zustand][Zustand-badge]][Zustand-url]
[![GSAP][GSAP-badge]][GSAP-url]
[![Motion][Motion-badge]][Motion-url]

![Status][Status-badge]
![Version][Version-badge]
![TypeScript][TypeScript-strict-badge]

</div>

---

## 📋 Contenido Rápido

| Sección | Descripción |
|---------|-------------|
| 🚀 [Inicio Rápido](#-inicio-rápido) | Clona, instala, corre en 3 minutos |
| 🛠️ [Tech Stack](#-stack-tecnológico) | React 18, TypeScript, Tailwind, GSAP, Motion |
| 📁 [Estructura](#-estructura-del-proyecto) | Arquitectura features-based |
| 🎨 [Diseño](#-sistema-de-diseño) | Temas claro/oscuro, paleta semántica |
| 📦 [Features](#-características-principales) | 10 módulos completos |
| 🏗️ [Arquitectura](#-arquitectura-general) | Componentes, hooks, servicios |

---

## 🎯 ¿Qué es Salud Nova?

**Sistema SPA de gestión farmacéutica** que centraliza ventas, inventario, clientes, reportes, auditoría y administración. Diseñado para boticas de trabajo rápido con:

✅ **Control de acceso granular** — Permisos por módulo, creación, edición, eliminación  
✅ **Gestión de inventario** — Alertas de stock bajo y vencimientos  
✅ **Sistema de ventas** — Búsqueda ágil, carrito, descuentos automáticos, PDFs  
✅ **Fidelización** — Puntos por compra, canjeables  
✅ **Reportes** — Ventas, productos, clientes, exportación PDF/CSV  
✅ **Auditoría** — Registro completo de todas las acciones  
✅ **Temas dinámicos** — Claro/Oscuro con preferencia guardada

---

## 🚀 Inicio Rápido

```bash
# 1. Clonar
git clone https://github.com/tu-usuario/salud-nova-frontend.git
cd salud-nova-frontend

# 2. Instalar dependencias
npm install

# 3. Variables de entorno
cp .env.example .env.local
# Editar VITE_API_URL y VITE_APP_NAME

# 4. Correr en desarrollo
npm run dev
# Abre http://localhost:5173
```

---

## 🛠️ Stack Tecnológico

<div align="center">

| Categoría | Tecnología | Versión | Razón |
|-----------|-----------|---------|-------|
| **Framework** | React + TypeScript | 18/6 | Type-safe, componentes modernos |
| **Empaquetador** | Vite | 8.0 | HMR instant, build ultra-rápido |
| **Estilos** | Tailwind CSS | 3.4 | Utilidades, temas dinámicos |
| **Estado Global** | Zustand | 5.0 | Minimalista, sin boilerplate |
| **Formularios** | React Hook Form + Zod | 7.75/4.4 | Performante, validación robusta |
| **HTTP** | Axios | 1.16 | Interceptores, manejo centralizado |
| **Animaciones** | GSAP + Motion | 3.15/12.38 | Alta performance, precisión |
| **Gráficos** | Recharts | 3.8 | Componentes React, temas custom |
| **Iconos** | Lucide React | 1.14 | Ligero, consistente |
| **Router** | React Router DOM | 6.30 | Rutas anidadas, loaders |
| **Toast/Alert** | React Hot Toast | 2.6 | Notificaciones no-invasivas |
| **Fechas** | Date-fns | 4.1 | Funcional, formato flexible |

</div>

---

## 📁 Estructura del Proyecto

```
src/
├── features/              # 10 módulos autónomos
│   ├── auth/             # Login, cambio contraseña
│   ├── dashboard/        # Dashboard principal, KPIs
│   ├── inventory/        # Gestión de productos
│   ├── sales/            # Punto de venta, carrito, ventas
│   ├── clients/          # Clientes, puntos, historial
│   ├── reports/          # Reportes, gráficos, exportación
│   ├── audit/            # Auditoría, logs
│   ├── users/            # Gestión usuarios, permisos
│   ├── settings/         # Configuración, descuentos
│   └── profile/          # Perfil personal
│
├── components/           # Componentes reutilizables
│   ├── ui/              # Button, Input, Modal, Table, etc.
│   ├── layout/          # AppLayout, Sidebar, Header
│   └── feedback/        # Spinner, EmptyState, ErrorBoundary
│
├── hooks/               # useDebounce, usePermission, etc.
├── stores/              # Zustand (auth, ui, alerts)
├── services/            # api.client, interceptores
├── types/               # TypeScript interfaces
├── utils/               # formatDate, formatCurrency
├── constants/           # routes, permissions, endpoints
├── context/             # ThemeContext
└── router/              # AppRouter, rutas protegidas
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores

#### 🌞 Tema Claro
| Elemento | Color | Hex |
|----------|-------|-----|
| Fondo | Beige cálido | `#F7F2EA` |
| Cards | Blanco puro | `#FFFFFF` |
| Sidebar | Gris cálido | `#EDE8DF` |
| Activo | Negro | `#2C2C2A` |
| Acento | Ámbar | `#D97706` |

#### 🌙 Tema Oscuro
| Elemento | Color | Hex |
|----------|-------|-----|
| Fondo | Negro profundo | `#0E0E0E` |
| Cards | Semitransparentes | `rgba(255,255,255,0.05)` |
| Sidebar | Solo iconos | `#1A1A1A` |
| Acento | Gold | `#F4C775` |
| Border | Glass | `rgba(255,255,255,0.1)` |

#### 🎯 Estados Semánticos
- **✅ Éxito**: Verde `#10B981`
- **⚠️ Warning**: Ámbar `#F59E0B`
- **❌ Error**: Rojo `#EF4444`
- **ℹ️ Info**: Cian `#06B6D4`

### Tipografía
- **Headings**: Plus Jakarta Sans (moderno, legible)
- **Body**: DM Sans (geométrica, clara)
- **Monospace**: JetBrains Mono (códigos, SKU)

### Componentes Principales
- **Button**: Primary, Secondary, Ghost, Danger (4 variantes)
- **Input**: GlassInput para búsquedas con expansión animada
- **Badge**: Estados semánticos con colores
- **Modal/Drawer**: Transiciones suaves con Motion
- **Table**: Glass styling, hover states, columnas fijas
- **Bento Grid**: Dashboard con stagger animation

---

## 📦 Características Principales

| Feature | Descripción | Responsable |
|---------|-------------|-------------|
| 🔐 **Auth** | Login, cambio contraseña obligatorio, permisos granulares | Admin/User |
| 📊 **Dashboard** | KPIs, bento grid animado, alertas, ventas del día | User |
| 📦 **Inventario** | Búsqueda ágil, alertas stock/vencimiento, CRUD productos | Admin/Manager |
| 💳 **Ventas** | Carrito, búsqueda rápida, descuentos, PDFs, puntos | User |
| 👥 **Clientes** | Búsqueda DNI, historial, puntos de fidelización | User |
| 📈 **Reportes** | Gráficos, filtros, exportación PDF/CSV | User |
| 📋 **Auditoría** | Logs completos, before/after, filtros | Admin |
| 👤 **Usuarios** | CRUD usuarios, gestión permisos, reset password | Admin |
| ⚙️ **Configuración** | Reglas descuento, impuestos, puntos, sistema | Admin |
| 💬 **Perfil** | Datos personales, cambio contraseña | User |

---

## 🏗️ Arquitectura General

### Patrón: Features-Based Organization

```
Feature = Módulo completo y autónomo
├── components/    (componentes específicos del feature)
├── hooks/         (lógica de negocio)
├── pages/         (páginas del feature)
├── services/      (HTTP calls)
├── stores/        (estado local si aplica)
├── types/         (TypeScript interfaces)
├── utils/         (funciones helper)
├── validations/   (Zod schemas)
└── constants/     (datos estáticos)
```

**Ventaja**: Cambiar/remover un módulo = borrar 1 carpeta. Todo está junto.

### Componentes Globales

| Carpeta | Contenido |
|---------|-----------|
| `ui/` | Button, Input, Modal, Table, Badge, Select, DatePicker, etc. |
| `layout/` | AppLayout, Sidebar, Header, PageWrapper, AlertsBell |
| `feedback/` | Spinner, SkeletonCard, EmptyState, ErrorBoundary, NotFound |

### Flujo de Datos

```
Component (UI)
    ↓
Hook (useProduct, useSales, etc.)
    ↓
Service (HTTP)
    ↓
Zustand Store (estado global si aplica)
    ↓
localStorage (persistencia)
```

---

## 🎬 Sistema de Animaciones

| Herramienta | Caso de Uso | Ejemplo |
|-------------|-----------|---------|
| **GSAP** | Animaciones complejas, precisas | Entrada bento grid con stagger |
| **Motion** | Micro-interacciones, transiciones | Respiración alertas críticas, modales |
| **CSS Transitions** | Cambios simples | Hover buttons, cambios de color |

---

## 📜 Scripts Disponibles

```bash
npm run dev          # 🚀 Desarrollo (HMR activo)
npm run build        # 📦 Build para producción
npm run preview      # 👀 Previsualizar build
npm run lint         # 🔍 Verificar código
npm run lint -- --fix # 🔧 Arreglar automáticamente
```

---

## 🔒 Seguridad y Permisos

### Control de Acceso

```typescript
// En rutas protegidas:
<PermissionRoute module="inventory" />  // Solo si usuario tiene permisos
<ProtectedRoute />                       // Solo si está autenticado
```

### Permisos Granulares

| Módulo | Ver | Crear | Editar | Eliminar |
|--------|-----|-------|--------|----------|
| Inventario | ✅ | ✅ | ✅ | ✅ |
| Ventas | ✅ | ✅ | ❌ | ❌ |
| Usuarios | ✅ | ✅ | ✅ | ✅ |
| Auditoría | ✅ | ❌ | ❌ | ❌ |

*El administrador asigna permisos individuales por usuario*

---

## 🧠 Gestión de Estado

| Store | Responsabilidad | Persiste |
|-------|-----------------|----------|
| `auth.store` | Usuario, token, permisos | ✅ localStorage |
| `ui.store` | Sidebar abierto/cerrado, modales | ❌ Sesión |
| `alerts.store` | Alertas activas del sistema | ❌ Sesión |
| `cart.store` (sales) | Carrito de compra activo | ✅ localStorage |

---

## 🌐 Manejo de Errores

```
Errores HTTP (Axios)
    ↓
401 → Logout automático
4xx → Toast rojo (validación)
5xx → Toast rojo (servidor)
    ↓
ErrorBoundary (React errors)
    ↓
EmptyState (sin datos)
```

---

## 📋 Validación de Datos

**Frontend**: Zod schemas en `features/*/validations/`  
**Backend**: Mismos schemas (replicado)  
**Resultado**: Validación consistente end-to-end

---

## 🎯 Convenciones y Estándares

### Nomenclatura

| Tipo | Formato | Ejemplo |
|------|---------|---------|
| Componentes | PascalCase + .tsx | `ProductForm.tsx` |
| Hooks | useXxx + .ts | `useProducts.ts` |
| Stores | camelCase + .store.ts | `auth.store.ts` |
| Servicios | camelCase + .service.ts | `inventory.service.ts` |
| Types | camelCase + .types.ts | `product.types.ts` |
| Schemas | camelCase + .schemas.ts | `product.schemas.ts` |
| Constantes | camelCase + .constants.ts | `inventory.constants.ts` |

### Importaciones

```typescript
// 1. Librerías externas
import React from 'react'
import { useForm } from 'react-hook-form'

// 2. Globales con alias @/
import { Button } from '@/components/ui/Button'
import { usePermission } from '@/hooks/usePermission'

// 3. Locales del feature
import { ProductForm } from './ProductForm'
import { useProducts } from '../hooks/useProducts'
```

---

## 🚀 Deployment

```bash
# Build para producción
npm run build

# Esto genera la carpeta dist/
# Deploy a: Vercel, Netlify, Docker, AWS, etc.
```

---

## 📚 Recursos y Enlaces

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [GSAP](https://gsap.com/)
- [Motion](https://motion.dev/)
- [Recharts](https://recharts.org/)
- [React Router](https://reactrouter.com/)

---

## 🤝 Contribuir

1. Fork el repo
2. Crea una rama: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Abre un Pull Request

### Checklist antes de PR

- ✅ ESLint pasa sin errores
- ✅ TypeScript no tiene errores
- ✅ Componentes son reutilizables
- ✅ Nombres descriptivos en inglés/español consistentes
- ✅ Documentación actualizada si aplica

---

## 📄 Licencia

MIT License — ver [LICENSE](LICENSE)

---

## 👥 Equipo y Contacto

**Desarrollador**: Sebastián  
**Email**: [tu-email@ejemplo.com](mailto:tu-email@ejemplo.com)  
**Issues**: [GitHub Issues](https://github.com/tu-usuario/salud-nova-frontend/issues)

---

## 🙌 Changelog

### v1.0 (2026-05-08)
- ✅ Sistema de autenticación con permisos granulares
- ✅ Dashboard con bento grid animado
- ✅ Módulo de inventario con alertas
- ✅ Sistema de ventas con carrito y descuentos
- ✅ Gestión de clientes con fidelización
- ✅ Reportes con gráficos interactivos
- ✅ Auditoría completa del sistema
- ✅ Temas claro/oscuro dinámicos
- ✅ Validación frontend/backend sincronizada

---

<div align="center">

### Hecho con 💊 para la salud

⭐ Si te gusta, déjanos una estrella en GitHub

[Volver arriba ↑](#-salud-nova--gestión-de-botica)

</div>

---

<!-- BADGES CONFIGURATION -->

[React-badge]: https://img.shields.io/badge/React-18.2.5-61DAFB?style=for-the-badge&logo=react&logoColor=white
[React-url]: https://react.dev

[TS-badge]: https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TS-url]: https://www.typescriptlang.org

[Vite-badge]: https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev

[Tailwind-badge]: https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com

[Zustand-badge]: https://img.shields.io/badge/Zustand-5.0-brown?style=for-the-badge
[Zustand-url]: https://github.com/pmndrs/zustand

[GSAP-badge]: https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge
[GSAP-url]: https://gsap.com

[Motion-badge]: https://img.shields.io/badge/Motion-12.38-000000?style=for-the-badge
[Motion-url]: https://motion.dev

[Status-badge]: https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge
[Version-badge]: https://img.shields.io/badge/Version-1.0-blue?style=for-the-badge
[TypeScript-strict-badge]: https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge
