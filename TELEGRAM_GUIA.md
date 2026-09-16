# 📲 Cómo configurar Telegram para recibir mensajes directo

Esta guía te explica cómo hacer que las cotizaciones, citas y pedidos de tu web lleguen **directamente a tu celular** vía Telegram, sin que el cliente sea redirigido a ninguna página.

**Es 100% GRATIS** y los mensajes llegan instantáneamente.

---

## ✅ Requisitos

1. Tener Telegram instalado en tu celular (https://telegram.org)
2. Crear una cuenta si no tienes (es gratis)

---

## 🚀 Paso 1: Crear tu bot en Telegram

1. Abre Telegram y busca el usuario **@BotFather** (verificado con ✅)
2. Inicia una conversación y envía: `/newbot`
3. BotFather te pedirá:
   - **Nombre del bot:** Ej: `El Proletario Notificaciones`
   - **Username del bot:** Debe terminar en "bot". Ej: `el_proletario_bot`
4. BotFather te responderá con un mensaje que contiene tu **TOKEN**
   - Se ve algo así: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567890`
5. **Copia ese token** - lo necesitarás en el Paso 3

---

## 📩 Paso 2: Obtener tu Chat ID

1. En Telegram, busca tu bot recién creado (por el username que le pusiste)
2. Envíale un mensaje cualquiera (ej: "hola")
   - **Importante:** Si no le envías un mensaje, no podrás obtener tu Chat ID
3. Abre en tu navegador esta URL (reemplaza TU_TOKEN):
   ```
   https://api.telegram.org/botTU_TOKEN/getUpdates
   ```
   Ejemplo:
   ```
   https://api.telegram.org/bot1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567890/getUpdates
   ```
4. Verás un JSON con información. Busca el campo `"chat":{"id":XXXXXXXXX`
   - El número es tu **CHAT_ID** (ej: `987654321`)
5. **Copia ese número** - lo necesitarás en el Paso 3

---

## ⚙️ Paso 3: Configurar tu web

1. Abre el archivo `src/lib/notifications.ts` en VS Code
2. Busca esta sección al inicio:

```typescript
export const TELEGRAM_CONFIG = {
  botToken: "TU_TOKEN_AQUI",
  chatId: "TU_CHAT_ID_AQUI",
};
```

3. Reemplaza por tus valores:

```typescript
export const TELEGRAM_CONFIG = {
  botToken: "1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567890", // Tu token real
  chatId: "987654321", // Tu Chat ID real
};
```

4. Guarda el archivo
5. Sube los cambios a GitHub:
   ```bash
   git add .
   git commit -m "Telegram configurado para recibir notificaciones"
   git push
   ```

6. En 1-2 minutos, Vercel publicará los cambios

---

## 🧪 Paso 4: Probar que funciona

1. Entra a tu web: https://el-proletario.vercel.app
2. Ve al formulario de contacto
3. Llena los datos y envía
4. **Deberías recibir un mensaje en tu Telegram** con todos los datos del cliente
5. El cliente solo verá "¡Gracias!" sin ser redirigido a WhatsApp

**Prueba también:**
- El configurador de mampara
- El quiz recomendador
- El agendamiento de citas
- La tienda online (carrito)

---

## 🎯 ¿Qué mensajes recibirás?

Cada vez que un cliente haga una acción, recibirás un mensaje formateado en Telegram con:

### 🆕 Cotización (formulario de contacto)
```
🆕 Nueva Cotización - El Proletario

Nombre: Juan Pérez
Teléfono: 944 123 456
Email: juan@email.com
Tipo de proyecto: Mampara de baño
Zona: Huaraz Centro
Mensaje: Necesito una mampara...

---
Enviado desde: el-proletario.vercel.app
Fecha: 27/7/2026, 15:30:45
```

### 📅 Cita agendada
```
📅 Nueva Cita - Medición Técnica El Proletario

Fecha: lunes, 5 de agosto de 2026
Horario: 10:00 - 11:00
Nombre: María García
Teléfono: 944 987 654
Zona: Carhuaz
Tipo de proyecto: Ventana de aluminio
Notas: Casa de 2 pisos

---
Enviado desde: el-proletario.vercel.app
```

### 🛒 Pedido de tienda
```
🛒 Nuevo Pedido - Tienda Online El Proletario

Items: Bisagra cromada 4" - 5 unidad; Perfil Serie 20 - 6m - 3 barra
Total de items: 8
Detalle:
• Bisagra cromada 4" (5 unidad)
• Perfil Serie 20 - 6m (3 barra)

---
Enviado desde: el-proletario.vercel.app
```

### 🛁 Configuración de mampara
```
🛁 Configuración de Mampara - El Proletario

Tipo: Abatible - Puerta que abre como las puertas normales.
Medidas solicitadas: 120 × 200 cm
Medidas a fabricar: 120 × 200 cm
Área total: 2.4 m²
Vidrio: Templado 8mm (8mm templado)
Color de perfil: Negro
Herrajes: Premium - Acero inoxidable pulido

---
Enviado desde: el-proletario.vercel.app
```

### 🎯 Quiz recomendador
```
🎯 Quiz Recomendador - El Proletario

Vidrio recomendado: Vidrio Catedral
Razón: Perfecto para baños y divisiones donde necesitas privacidad total.
Ideal para: Baños, divisiones interiores, puertas
Beneficios: Privacidad total, Luz natural filtrada, Decorativo, Variedad de texturas

---
Enviado desde: el-proletario.vercel.app
```

---

## 🔧 Solución de problemas

### "No me llegan los mensajes"
1. Verifica que el token sea correcto (sin espacios extras)
2. Verifica que el Chat ID sea correcto
3. Asegúrate de haber enviado al menos 1 mensaje al bot desde tu Telegram
4. Verifica en la consola del navegador si hay errores

### "Error 401 Unauthorized"
- El token es incorrecto. Vuelve a copiarlo de BotFather

### "Error 400 chat not found"
- El Chat ID es incorrecto o no enviaste mensaje al bot

### "Funciona en desarrollo pero no en Vercel"
- Verifica que hiciste `git push` después de cambiar `notifications.ts`
- Espera 2-3 minutos a que Vercel compile
- Prueba abrir tu web en modo incógnito

---

## 🆚 Telegram vs WhatsApp

| Característica | Telegram Bot | WhatsApp Business API |
|---------------|--------------|----------------------|
| Costo | Gratis | $0.005-0.08 por mensaje |
| Configuración | 5 minutos | Compleja, requiere aprobación |
| Límite mensajes | 30/segundo | 1000/conversación |
| Multi-dispositivo | Sí | Sí |
| Soporte Perú | Sí | Sí |
| Estadísticas | No | Sí |
| Confirmación de lectura | Sí | Sí |

**Recomendación:** Para tu fase alpha, Telegram es perfecto. Cuando escales a muchos clientes, considera WhatsApp Business API.

---

## 💡 Alternativa: EmailJS

Si prefieres recibir notificaciones por email en vez de Telegram:

1. Crea cuenta en https://www.emailjs.com (gratis 200 emails/mes)
2. Conecta tu Gmail/Outlook → copia Service ID
3. Crea template → copia Template ID
4. Copia tu Public Key
5. Edita `src/lib/email.ts` → reemplaza los 3 valores en `EMAILJS_CONFIG`
6. `git push`

**Puedes tener AMBOS activos** (Telegram + EmailJS) - el sistema intenta Telegram primero y EmailJS como respaldo.

---

## 📞 Soporte

Si tienes problemas:
- Telegram Bot API docs: https://core.telegram.org/bots/api
- O escríbeme y te ayudo a configurarlo

---

**¡Con esto tu web estará 100% funcional para recibir notificaciones directas!** 🎉
