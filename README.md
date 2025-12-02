TechnoGym Frontend – React + Vite

Este repositorio contiene el frontend de TechnoGym, una aplicación web de entrenamiento, nutrición, planes personalizados, rutinas y herramientas corporales.
Desarrollada con React, Vite, React Router, Context API, Axios, y desplegada en Vercel.

La aplicación se conecta al backend desarrollado en NestJS, permitiendo manejar usuarios, planes, pagos, rutinas, alimentos y más.

🌐 Características principales

La aplicación está organizada en diferentes módulos y componentes que cubren toda la experiencia del usuario:

🧭 Dashboard

Incluye secciones clave para el usuario:

👤 Perfil

Administrar Plan

Cuenta

Editar Perfil

📝 Planes

Plan Gratuito

Plan Pro

ProLock → Protege rutas exclusivas para usuarios Pro (rutinas premium, funciones avanzadas)

🧮 Calculadoras

Calculadora de Alimentos:
Lista de alimentos precargados con valores nutricionales.
Permite calcular calorías aproximadas según combinación de ingredientes.

Calculadora Corporal:
El usuario ingresa peso, altura, edad y género.
Se calcula:

TMB(Tasa Metabólica Basal)

Calorías recomendadas

Rangos según objetivo

🏡 Componentes de la app

Incluye componentes para:

Home

Planes

Contacto

Registro

Login

Recuperación de contraseña

Términos y condiciones

Testimonios

Navegación

Layouts públicos y privados

Todo modularizado para mantenimiento fácil.

🎨 BTNTM – Tema Claro/Oscuro

Botón exclusivo del proyecto que permite cambiar entre tema claro y oscuro en toda la app.

🧠 Context API

Se usa para manejar estados globales:

Autenticación

Datos del usuario

Planes

Estados del Dashboard

JWT

Control de rutas privadas

Tambien disponemos de:

CheckoutForm → para contratar el plan Pro

Contact

Create (Registro)

Login

Dashboard privado

ProLog para proteger contenido Pro

Rutas públicas y privadas separadas

🔧 Utils

Carpeta con funcionalidades útiles:

Preguntas frecuentes

Funciones de rutas principales

Testimonios

Configuración de la API → conexión con el backend NestJS

🧩 App.jsx & Main.jsx

Configuran todas las rutas con (React-router)

Renderizan layouts privados y públicos

Enlazan Context Providers

Definen navegación principal

🛠️ Instalación y uso
1️⃣ Clonar el repositorio
git clone [https://github.com/TuUsuario/TuFrontend.git](https://github.com/MateoPane/TechnoGym.git)
cd tcngym

2️⃣ Instalar dependencias
npm install

3️⃣ Configurar .env

Ejemplo:

VITE_API_URL=http://localhost:3000

🔐 Si está desplegado:

Colocar:

VITE_API_URL=(La URL que te da Render)

El frontend tomará esa API para registrarse, loguearse, obtener alimentos, rutinas, contratar plan, etc.

▶️ 4️⃣ Ejecutar la aplicación
Modo desarrollo
npm run dev

💡 Requisitos adicionales para uso local

Para usar todas las funciones (rutinas, alimentos, planes, contrataciones, pagos):

✔️ Debés tener el backend funcionando
✔️ Debés tener MySQL activo (Workbench)
✔️ Los endpoints deben coincidir con el .env del frontend

Si el backend está desplegado (Render), solo necesitás el token que genere el login.

🚀 Deployment

Este frontend está desplegado en Vercel.

Pasos para deploy (resumen):

Subir repo a GitHub

Importarlo desde Vercel

Agregar VITE_API_URL en las Environment Variables

Deploy automático

Con gusto nos despedimos, un saludo, Vivinetto Franco, Pane Mateo.
