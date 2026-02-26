# 🚀 Guía de Configuración - Social Content Generator

## 📋 Requisitos Previos

1. **Cuenta Stripe:** https://stripe.com
2. **Claves de API de Stripe:**
   - STRIPE_SECRET_KEY (clave_secreta)
   - STRIPE_PUBLIC_KEY (clave_publica)

## 🎯 Pasos para Configurar

### Paso 1: Obtener Claves de Stripe
1. Ve a https://dashboard.stripe.com
2. En modo Test, ve a "Developers" → "API keys"
3. Copia:
   - **Secret key** (comienza con sk_...)
   - **Publishable key** (comienza con pk_...)

### Paso 2: Configurar Variables de Entorno
Crea un archivo `.env` (local) o configúralas en tu hosting:

```
STRIPE_SECRET_KEY=tu_clave_secreta_aqui
STRIPE_PUBLIC_KEY=tu_clave_publica_aqui
NODE_ENV=production
PORT=10000
```

### Paso 3: Probar Localmente
```bash
npm install
npm start
```
Visita: http://localhost:10000

### Paso 4: Desplegar en Producción

#### Opción A: Render.com (Recomendado)
1. Ve a https://render.com
2. "New +" → "Web Service"
3. Conecta este repositorio GitHub
4. Configura variables de entorno
5. Plan: Free
6. ¡Listo!

#### Opción B: Railway.app
1. Ve a https://railway.app
2. "New Project" → "Deploy from GitHub"
3. Configura variables
4. ¡Listo!

#### Opción C: Fly.io
```bash
flyctl launch
flyctl secrets set STRIPE_SECRET_KEY=tu_clave
flyctl deploy
```

## 🧪 Probar Pagos

**Usa tarjeta de prueba de Stripe:**
- **Número:** `4242 4242 4242 4242`
- **Fecha:** Cualquier futura
- **CVC:** Cualquier 3 dígitos
- **Nombre:** Cualquier nombre

**Verificar en:** https://dashboard.stripe.com/test/dashboard

## 🔧 Solución de Problemas

### Problema: Stripe no funciona
**Solución:** Verifica que las claves de API sean correctas y estén en modo test.

### Problema: Error al iniciar
**Solución:** Asegúrate de que PORT=10000 y NODE_ENV=production.

### Problema: Build falla en Render
**Solución:** Revisa logs en Render Dashboard.

## 📈 Próximos Pasos

1. **Personalizar** la aplicación para tu nicho
2. **Añadir más plantillas** de contenido
3. **Integrar con APIs** de redes sociales
4. **Crear landing page** profesional
5. **Implementar analytics**

## 🎉 ¡Éxito!

Tu herramienta SaaS está lista para generar ingresos. ¡Buena suerte!

---

*Para más ayuda, consulta la documentación o contacta al soporte.*