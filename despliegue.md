# Proceso de Despliegue - Recuperacion U4

## 1. Requisitos previos
- Node.js (versión 18 o superior) y npm instalados.
- Acceso al repositorio `https://github.com/AldoOrejas/Recuperacion-U4` y rama `main` actualizada tras superar las pruebas de CI.

## 2. Pasos de despliegue
1. **Clonar o actualizar el código en el servidor o entorno de destino:**
   ```bash
   git clone [https://github.com/AldoOrejas/Recuperacion-U4.git](https://github.com/AldoOrejas/Recuperacion-U4.git)
   cd Recuperacion-U4
   git checkout main
   git pull origin main