// Variables de estado global de la aplicación
let currentQuestions = [];
let currentIndex = 0;
let consecutiveFails = 0;
let topicScores = {};

// ==========================================
// 1. NAVEGACIÓN Y CAMBIO DE VISTAS
// ==========================================
function switchView(viewName) {
  // Ocultar todas las secciones
  const views = document.querySelectorAll('.view');
  views.forEach(v => v.classList.remove('active'));

  // Desactivar el estado activo en los botones del menú
  const navButtons = document.querySelectorAll('.nav-links button');
  navButtons.forEach(btn => btn.classList.remove('active'));

  // Activar la vista solicitada
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) {
    targetView.classList.add('active');
  }

  // Activar el botón de navegación correspondiente si existe
  const targetNav = document.getElementById(`nav-${viewName}`);
  if (targetNav) {
    targetNav.classList.add('active');
  }

  // Actualizar árbol de conocimientos al entrar a la vista 'tree'
  if (viewName === 'tree') {
    renderKnowledgeTree();
  }
}

// ==========================================
// 2. LÓGICA DEL TEST ADAPTATIVO
// ==========================================
function startTest() {
  if (typeof questionBank === 'undefined' || questionBank.length === 0) {
    alert("Error: No se encontró el banco de preguntas. Revisa que 'preguntas.js' esté cargado.");
    return;
  }

  // Clonar y mezclar las preguntas (Algoritmo Fisher-Yates)
  let shuffled = [...questionBank];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Tomar hasta 20 preguntas aleatorias
  currentQuestions = shuffled.slice(0, 20);

  // Reiniciar estado
  currentIndex = 0;
  consecutiveFails = 0;
  topicScores = {};

  // Cambiar a la vista del examen e iniciar
  switchView('quiz');
  renderQuestion();
}

function renderQuestion() {
  if (currentIndex >= currentQuestions.length) {
    finishTest();
    return;
  }

  const q = currentQuestions[currentIndex];

  // Actualizar información en pantalla
  document.getElementById('quiz-topic').innerText = `Área: ${q.topic} (Nivel ${q.level})`;
  document.getElementById('quiz-step').innerText = `Pregunta ${currentIndex + 1} de ${currentQuestions.length}`;
  
  // Actualizar barra de progreso
  const progressPercent = (currentIndex / currentQuestions.length) * 100;
  document.getElementById('quiz-progress').style.width = `${progressPercent}%`;

  // Renderizar la pregunta
  document.getElementById('question-text').innerText = q.question;

  // Renderizar opciones de respuesta
  const container = document.getElementById('options-container');
  container.innerHTML = '';

  q.options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerText = optText;
    btn.onclick = () => selectOption(index);
    container.appendChild(btn);
  });
}

function selectOption(selectedIndex) {
  const q = currentQuestions[currentIndex];
  const isCorrect = (selectedIndex === q.correct);

  // Registrar el puntaje por tema
  if (!topicScores[q.topic]) {
    topicScores[q.topic] = { correct: 0, total: 0 };
  }
  topicScores[q.topic].total += 1;

  if (isCorrect) {
    topicScores[q.topic].correct += 1;
    consecutiveFails = 0; // Reiniciar contador de fallos
  } else {
    consecutiveFails += 1;
  }

  // Mecanismo Adaptativo: Si falla 3 veces seguidas, salta al resultado
  if (consecutiveFails >= 3) {
    alert("Hemos detectado varias dificultades seguidas. Finalizaremos la prueba para generar tu diagnóstico actual.");
    finishTest();
    return;
  }

  // Avanzar a la siguiente pregunta
  currentIndex++;
  renderQuestion();
}

// ==========================================
// 3. FINALIZACIÓN Y DIAGNÓSTICO
// ==========================================
function finishTest() {
  let totalCorrect = 0;
  let totalAnswered = 0;

  for (let topic in topicScores) {
    totalCorrect += topicScores[topic].correct;
    totalAnswered += topicScores[topic].total;
  }

  const percentage = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  
  // Determinar Nivel del Estudiante
  let levelName = "Nivel 1: Principiante";
  if (percentage >= 85) levelName = "Nivel 4: Avanzado / Universitario";
  else if (percentage >= 65) levelName = "Nivel 3: Intermedio";
  else if (percentage >= 40) levelName = "Nivel 2: Básico";

  // Mostrar resultados en la Vista 3
  document.getElementById('result-level').innerText = levelName;
  document.getElementById('result-score').innerText = `Acertaste ${totalCorrect} de ${totalAnswered} preguntas (${percentage}%).`;

  // Generar recomendaciones
  const recBox = document.getElementById('recommendations-box');
  let recHTML = `<strong>Resumen de Rendimiento:</strong><br><br><ul>`;
  
  for (let topic in topicScores) {
    const t = topicScores[topic];
    const tRatio = Math.round((t.correct / t.total) * 100);
    recHTML += `<li><strong>${topic}:</strong> ${t.correct}/${t.total} (${tRatio}%)</li>`;
  }
  recHTML += `</ul><br>`;

  if (percentage < 50) {
    recHTML += `⚠️ <strong>Recomendación:</strong> Refuerza los conceptos clave en Aritmética y Álgebra antes de continuar con Cálculo.`;
  } else {
    recHTML += `🚀 <strong>¡Buen trabajo!</strong> Estás listo para abordar temas de mayor complejidad como Trigonometría y Cálculo Diferencial.`;
  }

  recBox.innerHTML = recHTML;

  // Actualizar el Dashboard (Vista 1)
  updateDashboard(levelName, percentage);

  // Cambiar a la vista de resultados
  switchView('results');
}

// ==========================================
// 4. ACTUALIZACIÓN DEL DASHBOARD Y ÁRBOL
// ==========================================
function updateDashboard(levelName, percentage) {
  document.getElementById('user-level-text').innerText = levelName;
  document.getElementById('dashboard-progress').style.width = `${percentage}%`;
  document.getElementById('user-score-text').innerText = `Diagnóstico global: ${percentage}% de dominio registrado.`;

  const topicListContainer = document.getElementById('dashboard-topics');
  topicListContainer.innerHTML = '';

  for (let topic in topicScores) {
    const t = topicScores[topic];
    const ratio = t.correct / t.total;
    let badgeClass = 'badge-weak';
    let badgeText = 'A reforzar';

    if (ratio >= 0.75) {
      badgeClass = 'badge-mastered';
      badgeText = 'Dominado';
    } else if (ratio >= 0.4) {
      badgeClass = 'badge-learning';
      badgeText = 'En proceso';
    }

    const item = document.createElement('div');
    item.className = 'topic-item';
    item.innerHTML = `
      <span>${topic} (${t.correct}/${t.total})</span>
      <span class="status-badge ${badgeClass}">${badgeText}</span>
    `;
    topicListContainer.appendChild(item);
  }
}

function renderKnowledgeTree() {
  const treeContainer = document.getElementById('tree-container');
  treeContainer.innerHTML = '';

  // Lista de temas principales
  const allTopics = ["Aritmética", "Álgebra", "Funciones", "Geometría", "Trigonometría", "Geometría Analítica", "Vectores", "Límites", "Derivadas", "Integrales"];

  allTopics.forEach(topic => {
    const node = document.createElement('div');
    node.className = 'tree-node';

    if (topicScores[topic]) {
      const ratio = topicScores[topic].correct / topicScores[topic].total;
      if (ratio >= 0.75) node.classList.add('mastered');
      else if (ratio >= 0.4) node.classList.add('learning');
      else node.classList.add('weak');
    }

    node.innerText = topic;
    treeContainer.appendChild(node);
  });
}

// ==========================================
// 5. INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  switchView('dashboard');
});