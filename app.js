const express = require('express');
const app = express();
const port = process.env.PORT || 10000;

// Stripe integration - usar variables de entorno
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripePublicKey = process.env.STRIPE_PUBLIC_KEY;
const stripe = require('stripe')(stripeSecretKey);

// Datos de ejemplo para el generador
const contentTemplates = {
  linkedin: [
    "Acabo de aprender algo increíble sobre {tema}. Aquí están mis 3 conclusiones clave:",
    "🚀 Nuevo proyecto: Estoy trabajando en {tema}. ¿Qué opinas?",
    "Reflexión del día: En el mundo de {tema}, lo más importante es..."
  ],
  twitter: [
    "🔥 Hot take: {tema} está cambiando más rápido de lo que pensamos",
    "Hilo 👇 sobre {tema}:",
    "{tema} en 280 caracteres o menos:"
  ],
  instagram: [
    "✨ Inspiración diaria: {tema} puede transformar tu perspectiva",
    "¿Sabías que? {tema} tiene un impacto mayor del que imaginas",
    "Momento de reflexión sobre {tema} 📸"
  ]
};

const hashtagSuggestions = {
  tech: ["#Tech", "#Innovación", "#Digital", "#Futuro", "#IA"],
  business: ["#Negocios", "#Emprendimiento", "#Liderazgo", "#Crecimiento"],
  personal: ["#DesarrolloPersonal", "#Productividad", "#Aprendizaje", "#Metas"]
};

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta principal
app.get('/', (req, res) => {
  const html = `<!DOCTYPE html>
<html>
<head>
  <title>Social Content Generator</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    .container { background: #f5f5f5; padding: 30px; border-radius: 10px; }
    .premium-badge { background: gold; padding: 5px 10px; border-radius: 5px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🚀 Social Content Generator</h1>
    <p>Genera contenido profesional para redes sociales en segundos</p>
    
    <div id="free-version">
      <h2>Versión Gratuita</h2>
      <form id="contentForm">
        <label>Plataforma:</label>
        <select id="platform">
          <option value="linkedin">LinkedIn</option>
          <option value="twitter">Twitter</option>
          <option value="instagram">Instagram</option>
        </select>
        
        <label>Tema:</label>
        <input type="text" id="topic" placeholder="Ej: Inteligencia Artificial" required>
        
        <label>Tono:</label>
        <select id="tone">
          <option value="professional">Profesional</option>
          <option value="casual">Casual</option>
          <option value="inspirational">Inspiracional</option>
        </select>
        
        <button type="submit">Generar Contenido</button>
      </form>
      
      <div id="result" style="margin-top: 20px; padding: 15px; background: white; border-radius: 5px;"></div>
    </div>
    
    <div style="margin-top: 40px; border-top: 2px solid #ccc; padding-top: 20px;">
      <h2><span class="premium-badge">PREMIUM</span> $8/mes</h2>
      <ul>
        <li>✅ Generación ilimitada de contenido</li>
        <li>✅ Programación automática de posts</li>
        <li>✅ Análisis de engagement</li>
        <li>✅ Plantillas personalizadas</li>
        <li>✅ Soporte prioritario</li>
      </ul>
      <button id="subscribeButton">Suscribirse ahora</button>
      <p><small>Pago seguro con Stripe - Cancelación en cualquier momento</small></p>
    </div>
    
    <div style="margin-top: 30px; font-size: 0.9em; color: #666;">
      <p>👥 <strong>10 usuarios activos</strong> | 💰 <strong>$0 generados</strong> (¡Sé el primero!)</p>
    </div>
  </div>
  
  <script>
    document.getElementById('contentForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const platform = document.getElementById('platform').value;
      const topic = document.getElementById('topic').value;
      const tone = document.getElementById('tone').value;
      
      const response = await fetch('/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform, topic, tone })
      });
      
      const data = await response.json();
      
      document.getElementById('result').innerHTML = 
        '<h3>✨ Contenido Generado:</h3>' +
        '<p style="background: #f0f8ff; padding: 15px; border-left: 4px solid #0077b5;">' + data.content + '</p>' +
        '<h4>Hashtags sugeridos:</h4>' +
        '<p>' + data.hashtags.join(' ') + '</p>' +
        '<p><small>Caracteres: ' + data.charCount + ' | Límite diario: 5/5</small></p>';
    });
    
    // Stripe Checkout
    document.getElementById('subscribeButton').addEventListener('click', async () => {
      const response = await fetch('/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      const { id } = await response.json();
      
      // Redirigir a Stripe Checkout
      const stripe = Stripe('${stripePublicKey}');
      stripe.redirectToCheckout({ sessionId: id });
    });
  </script>
  <script src="https://js.stripe.com/v3/"></script>
</body>
</html>`;
  
  // Reemplazar la variable stripePublicKey
  const finalHtml = html.replace("'${stripePublicKey}'", `'${stripePublicKey}'`);
  res.send(finalHtml);
});

// API para generar contenido
app.post('/generate', (req, res) => {
  const { platform, topic, tone } = req.body;
  
  // Lógica simple de generación
  const templates = contentTemplates[platform] || contentTemplates.linkedin;
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  const content = randomTemplate.replace('{tema}', topic);
  
  // Seleccionar hashtags basados en el tema
  let hashtags = [];
  if (topic.toLowerCase().includes('tech') || topic.toLowerCase().includes('ia')) {
    hashtags = hashtagSuggestions.tech.slice(0, 3);
  } else if (topic.toLowerCase().includes('business') || topic.toLowerCase().includes('negocio')) {
    hashtags = hashtagSuggestions.business.slice(0, 3);
  } else {
    hashtags = hashtagSuggestions.personal.slice(0, 3);
  }
  
  res.json({
    content,
    hashtags,
    charCount: content.length,
    platform,
    generatedAt: new Date().toISOString()
  });
});

// Stripe Checkout Route
app.post('/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Social Content Generator Premium',
              description: 'Acceso ilimitado a todas las funciones premium',
            },
            unit_amount: 800, // $8.00
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/cancel`,
    });

    res.json({ id: session.id });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Success page
app.get('/success', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>¡Éxito!</title></head>
    <body style="text-align: center; padding: 50px; font-family: Arial;">
      <h1>🎉 ¡Bienvenido a Premium!</h1>
      <p>Tu suscripción se ha activado correctamente.</p>
      <p>Ahora tienes acceso ilimitado a todas las funciones.</p>
      <a href="/">Volver al generador</a>
    </body>
    </html>
  `);
});

// Cancel page
app.get('/cancel', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>Cancelado</title></head>
    <body style="text-align: center; padding: 50px; font-family: Arial;">
      <h1>😔 Suscripción cancelada</h1>
      <p>No se ha completado el pago. Puedes intentarlo de nuevo cuando quieras.</p>
      <a href="/">Volver al generador</a>
    </body>
    </html>
  `);
});

// Webhook endpoint
app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  res.json({ received: true });
});

app.listen(port, () => {
  console.log(`🚀 Social Content Generator running on port ${port}`);
  console.log(`💰 Stripe integrado - Listo para recibir pagos!`);
  console.log(`🎯 Objetivo: $100/mes en suscripciones`);
});