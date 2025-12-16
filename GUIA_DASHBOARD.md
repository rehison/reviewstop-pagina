# 🎯 Guía Rápida - Dashboard Admin ReviewsTop

## 1️⃣ Acceso al Dashboard

### Opción A: Acceso Automático
```
1. Click en "Iniciar Sesión"
2. Ingresar credenciales admin:
   📧 Email: admin@reviewstop.com
   🔐 Contraseña: Admin123456
3. Dashboard abre automáticamente
```

### Opción B: Acceso desde Header
```
1. Ir al botón "Dashboard" en el header
2. Click en el botón verde con ícono de gráfico
```

---

## 2️⃣ Estructura del Dashboard

```
┌─────────────────────────────────────────────┐
│  Dashboard Admin - ReviewsTop         [X]   │
├─────────────────────────────────────────────┤
│                                             │
│  Bienvenido, Admin (Admin)                 │
│                                             │
│  ┌──────────┬──────────┬──────────┬──────┐ │
│  │ Ingresos │ Órdenes  │ Trans.   │ Prom │ │
│  │ €0.00    │    0     │    0     │€0.00 │ │
│  └──────────┴──────────┴──────────┴──────┘ │
│                                             │
│  ┌─────────────────┬─────────────────┐     │
│  │ Planes Vendidos │ Métodos de Pago │     │
│  ├─────────────────┼─────────────────┤     │
│  │ Básico    : 0   │ PayPal     : 0  │     │
│  │ Profesional: 0  │ Cripto     : 0  │     │
│  │ Empresarial: 0  │ Tarjeta    : 0  │     │
│  └─────────────────┴─────────────────┘     │
│                                             │
│  Órdenes Recientes                         │
│  ┌─────────────────────────────────────┐   │
│  │ ID │ Fecha │ Monto │ Método │ Est  │   │
│  ├─────────────────────────────────────┤   │
│  │ (sin órdenes aún)                  │   │
│  └─────────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 3️⃣ Características Principales

### 📊 Tarjetas de Estadísticas
- **Ingresos Totales**: Suma de todos los pedidos realizados
- **Órdenes**: Número total de transacciones
- **Transacciones**: Total de compras procesadas
- **Ticket Promedio**: Gasto promedio por orden

### 📈 Gráficos de Datos
- **Planes Vendidos**: Desglose por plan (Básico, Profesional, Empresarial)
- **Métodos de Pago**: Distribución entre PayPal, Criptomonedas y Tarjeta

### 📋 Tabla de Órdenes
| Campo | Descripción |
|-------|-------------|
| ID | Identificador único de la orden |
| Fecha | Cuando se realizó la compra |
| Monto | Precio total pagado |
| Método | PayPal, Bitcoin, Ethereum, USDC, USDT o Tarjeta |
| Estado | Siempre "pagado" |
| Acciones | Botón 👁️ para ver detalles |

### 🔍 Modal de Detalles
Click en el ícono de ojo (👁️) para ver:
- ID completo de la orden
- Fecha y hora
- Monto total
- Método de pago
- Estado
- Desglose de artículos con precios

---

## 4️⃣ Datos del Sistema

### Ubicación de Datos
```javascript
localStorage.getItem('orders')
// Retorna: [
//   {
//     id: "order-1234",
//     date: "2024-01-15 14:30:00",
//     amount: 250,
//     method: "paypal",
//     items: [
//       {name: "Plan Profesional", price: 250, quantity: 1}
//     ],
//     status: "pagado"
//   }
// ]
```

### Métodos de Pago Soportados
- 💳 PayPal
- ₿ Bitcoin
- Ξ Ethereum
- $ USDC (USD Coin)
- ⊕ USDT (Tether)
- 🏦 Tarjeta de Crédito

---

## 5️⃣ Flujo Completo

```
Usuario Final
    ↓
Compra un plan (click "Elegir Plan")
    ↓
Se abre carrito
    ↓
Click "Proceder al Pago"
    ↓
Selecciona método de pago
    ↓
Completa pago (obligatorio)
    ↓
Orden se guarda en localStorage
    ↓
    ├─→ [Usuario] Puede ver su compra
    │
    └─→ [Admin] Ve en Dashboard
        ↓
        - Estadísticas actualizadas
        - Orden en tabla
        - Detalles disponibles
```

---

## 6️⃣ Restricciones de Seguridad

✅ **Solo Admin puede:**
- Ver dashboard
- Acceder a todas las órdenes
- Ver detalles de transacciones

❌ **Usuarios regulares:**
- No pueden acceder a `/dashboard`
- No ven botón Dashboard
- Redirigidos si intentan acceder

❌ **Sin autenticar:**
- Pueden navegar la web
- Pueden hacer compras
- No pueden ver datos de admin

---

## 7️⃣ Responsive Design

### 🖥️ Desktop (1024px+)
- Todas las columnas visibles
- Tabla completa
- Diseño de 6 columnas

### 📱 Tablet (768px - 1024px)
- Tabla adaptada
- Columnas importantes visibles
- Scroll horizontal si necesario

### 📱 Mobile (320px - 767px)
- Vista simplificada
- Solo ID, Monto, Estado visibles
- Scroll en tabla

---

## 8️⃣ Tips y Trucos

### 💡 Para Probar
1. Haz una compra con un plan
2. Selecciona cualquier método de pago
3. Completa el pago
4. Inicia sesión como admin
5. Verás la orden en el dashboard

### 🔄 Para Resetear Datos
```javascript
// En consola del navegador:
localStorage.removeItem('orders');
location.reload();
```

### 📱 Para Loguearte Múltiples Veces
- Cierra sesión (Cerrar Sesión)
- Los datos del carrito se limpian
- Datos de órdenes persisten en dashboard

---

## 9️⃣ Seguridad de Credenciales

**⚠️ IMPORTANTE**: Estas credenciales son para DESARROLLO SOLAMENTE

```
👤 Usuario: admin@reviewstop.com
🔐 Contraseña: Admin123456
```

Para producción:
- [ ] Usar base de datos
- [ ] Hash de contraseñas con bcrypt
- [ ] Tokens JWT
- [ ] Variables de entorno

---

## 🔟 Errores Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| Dashboard no abre | Email/contraseña incorrecta | Verifica credenciales exactas |
| No se ve el botón Dashboard | Usuario no es admin | Inicia como admin@reviewstop.com |
| Las órdenes no aparecen | No hay órdenes guardadas | Haz una compra primero |
| Datos desaparecen | localStorage fue limpiada | Los datos se guardan por sesión |

---

## 📞 Soporte

Para más información:
- 📧 Email: info@reviewstop.es
- 📱 Teléfono: +34 (91) 234-5678
- 📍 Ubicación: Madrid, España

---

**¡Versión 1.0 del Dashboard - Completado y Funcional!** ✅
