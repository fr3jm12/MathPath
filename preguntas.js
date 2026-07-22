const questionBank = [
  // ==========================================
  // 🟢 ARITMÉTICA (20 Preguntas)
  // ==========================================
  { id: 1, topic: "Aritmética", level: 1, question: "¿Cuál es el resultado de (3/4 + 2/5)?", options: ["11/20", "23/20", "5/9", "15/20"], correct: 1 },
  { id: 2, topic: "Aritmética", level: 1, question: "Simplifica la expresión: (2³ × 2⁴) / 2²", options: ["16", "32", "64", "128"], correct: 1 },
  { id: 3, topic: "Aritmética", level: 1, question: "Calcula el resultado de: (-5) × (-3) + (-8) / 2", options: ["11", "19", "-11", "-19"], correct: 0 },
  { id: 4, topic: "Aritmética", level: 1, question: "¿A qué fracción equivale el número decimal periódico 0.333...?", options: ["1/3", "3/10", "33/100", "1/30"], correct: 0 },
  { id: 5, topic: "Aritmética", level: 1, question: "¿Cuál es el resultado de (2/3) ÷ (4/5)?", options: ["8/15", "10/12", "5/6", "6/5"], correct: 2 },
  { id: 6, topic: "Aritmética", level: 1, question: "Resuelve: (-3)³ + (-2)²", options: ["-23", "-31", "31", "-19"], correct: 0 },
  { id: 7, topic: "Aritmética", level: 1, question: "Convierte 0.125 a fracción irreducible:", options: ["1/8", "1/4", "1/5", "3/8"], correct: 0 },
  { id: 8, topic: "Aritmética", level: 1, question: "El resultado de | -7 | - | 4 | + | -2 | es:", options: ["5", "1", "9", "-5"], correct: 0 },
  { id: 9, topic: "Aritmética", level: 1, question: "¿A cuánto equivale el 15% de 240?", options: ["36", "24", "30", "42"], correct: 0 },
  { id: 10, topic: "Aritmética", level: 1, question: "Calcula: (1/2 + 1/3) × 6", options: ["5", "6", "1", "2.5"], correct: 0 },
  { id: 11, topic: "Aritmética", level: 2, question: "Simplifica el radical: √(72)", options: ["6√2", "8√3", "3√8", "12√2"], correct: 0 },
  { id: 12, topic: "Aritmética", level: 2, question: "Si un artículo pasa de $80 a $96, ¿cuál fue el porcentaje de aumento?", options: ["16%", "18%", "20%", "25%"], correct: 2 },
  { id: 13, topic: "Aritmética", level: 2, question: "Calcula el Máximo Común Divisor (MCD) de 24, 36 y 60:", options: ["6", "12", "18", "24"], correct: 1 },
  { id: 14, topic: "Aritmética", level: 2, question: "Resuelve: 5 - 2 × (3 - 7) + 4²", options: ["29", "21", "13", "37"], correct: 0 },
  { id: 15, topic: "Aritmética", level: 2, question: "¿Cuál es el Mínimo Común Múltiplo (MCM) de 8, 12 y 15?", options: ["60", "90", "120", "240"], correct: 2 },
  { id: 16, topic: "Aritmética", level: 2, question: "Racionaliza el denominador de: 3 / √3", options: ["√3", "3√3", "1", "1/3"], correct: 0 },
  { id: 17, topic: "Aritmética", level: 2, question: "Si 5 obreros tardan 12 días en hacer una obra, ¿cuánto tardarán 6 obreros al mismo ritmo?", options: ["10 días", "14.4 días", "8 días", "9 días"], correct: 0 },
  { id: 18, topic: "Aritmética", level: 2, question: "Calcula: 2^(-3) × 4²", options: ["2", "1", "4", "1/2"], correct: 0 },
  { id: 19, topic: "Aritmética", level: 2, question: "Expresa 0.000045 en notación científica:", options: ["4.5 × 10⁻⁵", "4.5 × 10⁻⁴", "45 × 10⁻⁶", "0.45 × 10⁻⁴"], correct: 0 },
  { id: 20, topic: "Aritmética", level: 2, question: "Simplifica: ∛(64 / 27)", options: ["4/3", "8/3", "16/9", "2/3"], correct: 0 },

  // ==========================================
  // 🔵 ÁLGEBRA (25 Preguntas)
  // ==========================================
  { id: 21, topic: "Álgebra", level: 2, question: "Factoriza la expresión: x² - 9", options: ["(x - 3)²", "(x + 3)(x - 3)", "(x + 9)(x - 1)", "x(x - 9)"], correct: 1 },
  { id: 22, topic: "Álgebra", level: 2, question: "Resuelve para x: 3(x - 2) = 2x + 5", options: ["x = 7", "x = 11", "x = 1", "x = -1"], correct: 1 },
  { id: 23, topic: "Álgebra", level: 2, question: "Factoriza el trinomio: x² - 5x + 6", options: ["(x - 2)(x - 3)", "(x + 2)(x + 3)", "(x - 1)(x - 6)", "(x + 1)(x - 5)"], correct: 0 },
  { id: 24, topic: "Álgebra", level: 2, question: "Desarrolla el binomio al cuadrado: (3x - 2)²", options: ["9x² - 12x + 4", "9x² - 4", "9x² + 12x + 4", "6x² - 12x + 4"], correct: 0 },
  { id: 25, topic: "Álgebra", level: 2, question: "Simplifica: (2x³y²) / (4xy⁵)", options: ["x² / (2y³)", "x²y³ / 2", "2x² / y³", "x³ / (2y³)"], correct: 0 },
  { id: 26, topic: "Álgebra", level: 3, question: "Raíces de la ecuación cuadrática: x² - 4x - 5 = 0", options: ["x = 5, x = -1", "x = -5, x = 1", "x = 2, x = -3", "x = 5, x = 1"], correct: 0 },
  { id: 27, topic: "Álgebra", level: 3, question: "Desarrolla el producto notable: (2x + 3)³", options: ["8x³ + 27", "8x³ + 36x² + 54x + 27", "8x³ + 18x + 27", "6x³ + 12x² + 18x + 27"], correct: 1 },
  { id: 28, topic: "Álgebra", level: 3, question: "Resuelve el sistema de ecuaciones: { x + y = 10, x - y = 4 }", options: ["x = 7, y = 3", "x = 6, y = 4", "x = 8, y = 2", "x = 5, y = 5"], correct: 0 },
  { id: 29, topic: "Álgebra", level: 3, question: "Simplifica la fracción algebraica: (x² - 16) / (x - 4)", options: ["x - 4", "x + 4", "x + 16", "1"], correct: 1 },
  { id: 30, topic: "Álgebra", level: 3, question: "Resuelve la inecuación: 2x - 4 > 6", options: ["x > 5", "x < 5", "x > 1", "x > 2"], correct: 0 },
  { id: 31, topic: "Álgebra", level: 3, question: "Factoriza la suma de cubos: x³ + 8", options: ["(x + 2)(x² - 2x + 4)", "(x + 2)(x² + 2x + 4)", "(x - 2)(x² + 2x + 4)", "(x + 2)³"], correct: 0 },
  { id: 32, topic: "Álgebra", level: 3, question: "Si x + 1/x = 3, ¿cuánto vale x² + 1/x²?", options: ["7", "9", "11", "6"], correct: 0 },
  { id: 33, topic: "Álgebra", level: 3, question: "Factoriza por agrupación: ax + ay + bx + by", options: ["(a + b)(x + y)", "(a + x)(b + y)", "ab(x + y)", "(a - b)(x - y)"], correct: 0 },
  { id: 34, topic: "Álgebra", level: 3, question: "Resuelve el sistema: { 2x + 3y = 12, x - y = 1 }", options: ["x = 3, y = 2", "x = 2, y = 1", "x = 4, y = 3", "x = 5, y = 4"], correct: 0 },
  { id: 35, topic: "Álgebra", level: 3, question: "¿Cuál es el tercer término de (x + 2)⁴ en el binomio de Newton?", options: ["24x²", "12x²", "8x³", "16x"], correct: 0 },
  { id: 36, topic: "Álgebra", level: 4, question: "Resuelve para x: 2^(x+1) = 16", options: ["3", "4", "5", "2"], correct: 0 },
  { id: 37, topic: "Álgebra", level: 4, question: "Determina el valor del discriminante (Δ) de 2x² - 3x + 5 = 0:", options: ["-31", "49", "31", "-49"], correct: 0 },
  { id: 38, topic: "Álgebra", level: 4, question: "Despeja t de la fórmula: S = v0·t + (1/2)a·t² cuando v0 = 0", options: ["t = √(2S/a)", "t = 2S/a", "t = √(S/2a)", "t = S/a"], correct: 0 },
  { id: 39, topic: "Álgebra", level: 4, question: "Resuelve la inecuación cuadrática: x² - 9 ≤ 0", options: ["[-3, 3]", "(-∞, -3] ∪ [3, ∞)", "[0, 3]", "(-3, 3)"], correct: 0 },
  { id: 40, topic: "Álgebra", level: 4, question: "Halla la suma de las raíces de 3x² - 12x + 5 = 0 sin resolver:", options: ["4", "-4", "5/3", "-5/3"], correct: 0 },
  { id: 41, topic: "Álgebra", level: 4, question: "Resuelve: | 2x - 3 | = 7", options: ["x = 5, x = -2", "x = 5, x = 2", "x = -5, x = 2", "x = 7, x = -3"], correct: 0 },
  { id: 42, topic: "Álgebra", level: 4, question: "Simplifica: log(100) + log₂(8)", options: ["5", "6", "11", "24"], correct: 0 },
  { id: 43, topic: "Álgebra", level: 4, question: "Si x³ - 2x² + ax + 6 es divisible por (x - 1), ¿cuánto vale 'a'?", options: ["-5", "5", "-3", "1"], correct: 0 },
  { id: 44, topic: "Álgebra", level: 4, question: "Efectúa la división polinómica (x³ - 1) ÷ (x - 1):", options: ["x² + x + 1", "x² - x + 1", "x² + 1", "x² - 1"], correct: 0 },
  { id: 45, topic: "Álgebra", level: 4, question: "Resuelve para x: 3^(2x - 1) = 27", options: ["2", "1.5", "3", "1"], correct: 0 },

  // ==========================================
  // 🟣 FUNCIONES (20 Preguntas)
  // ==========================================
  { id: 46, topic: "Funciones", level: 3, question: "¿Dominio real de la función f(x) = √(x - 4)?", options: ["x > 0", "x ≥ 4", "Todos los reales excepto 4", "x ≤ 4"], correct: 1 },
  { id: 47, topic: "Funciones", level: 3, question: "¿Rango de la función cuadrática f(x) = x² + 2?", options: ["(-∞, ∞)", "[0, ∞)", "[2, ∞)", "(2, ∞)"], correct: 2 },
  { id: 48, topic: "Funciones", level: 3, question: "Si f(x) = 3x - 5, calcula f⁻¹(x) (la inversa):", options: ["(x + 5)/3", "(x - 5)/3", "3x + 5", "1/(3x - 5)"], correct: 0 },
  { id: 49, topic: "Funciones", level: 3, question: "Dadas f(x) = x + 2 y g(x) = x², halla la composición (g ∘ f)(3):", options: ["25", "11", "21", "15"], correct: 0 },
  { id: 50, topic: "Funciones", level: 3, question: "¿Dominio de f(x) = (x + 1) / (x² - 9)?", options: ["Reales excepto x = ±3", "Reales excepto x = 3", "x > 9", "Reales excepto x = -1"], correct: 0 },
  { id: 51, topic: "Funciones", level: 3, question: "¿En qué punto corta al eje Y la función f(x) = 2x² - 5x + 3?", options: ["(0, 3)", "(3, 0)", "(0, -5)", "(0, 2)"], correct: 0 },
  { id: 52, topic: "Funciones", level: 3, question: "Si f(x) = x² - 2x, halla f(x + 1):", options: ["x² - 1", "x² + 2x - 1", "x² - 2x + 1", "x² + 1"], correct: 0 },
  { id: 53, topic: "Funciones", level: 3, question: "¿Cuál es el período de la función f(x) = sin(x)?", options: ["2π", "π", "π/2", "4π"], correct: 0 },
  { id: 54, topic: "Funciones", level: 4, question: "Si f(x) = 2ˣ, ¿cuál es el valor de f(-3)?", options: ["-8", "-6", "1/8", "1/6"], correct: 2 },
  { id: 55, topic: "Funciones", level: 4, question: "Resuelve la ecuación logarítmica: log₂(x) = 5", options: ["x = 10", "x = 25", "x = 32", "x = 64"], correct: 2 },
  { id: 56, topic: "Funciones", level: 4, question: "¿A qué es igual ln(e⁴)?", options: ["e", "4", "1", "14"], correct: 1 },
  { id: 57, topic: "Funciones", level: 4, question: "¿Cuál es el vértice de la parábola f(x) = (x - 3)² + 5?", options: ["(3, 5)", "(-3, 5)", "(3, -5)", "(-3, -5)"], correct: 0 },
  { id: 58, topic: "Funciones", level: 4, question: "¿Asíntota vertical de la función f(x) = (2x + 1) / (x - 3)?", options: ["x = 3", "x = -3", "x = 2", "y = 2"], correct: 0 },
  { id: 59, topic: "Funciones", level: 4, question: "¿Una función f(x) es par si cumple cuál condición?", options: ["f(-x) = f(x)", "f(-x) = -f(x)", "f(x) = -f(x)", "f(1/x) = f(x)"], correct: 0 },
  { id: 60, topic: "Funciones", level: 4, question: "¿Asíntota horizontal de f(x) = (4x² + 1) / (2x² - 3)?", options: ["y = 2", "y = 4", "y = 0", "No tiene"], correct: 0 },
  { id: 61, topic: "Funciones", level: 4, question: "Una función es inyectiva si:", options: ["A cada elemento del rango le corresponde un único elemento del dominio", "Su gráfica es una parábola", "Es siempre creciente", "Su dominio son todos los reales"], correct: 0 },
  { id: 62, topic: "Funciones", level: 4, question: "¿Rango de f(x) = |x - 2| + 1?", options: ["[1, ∞)", "[2, ∞)", "[0, ∞)", "(-∞, ∞)"], correct: 0 },
  { id: 63, topic: "Funciones", level: 4, question: "Si f(x) = log₃(x), f(27) equivale a:", options: ["3", "9", "81", "1"], correct: 0 },
  { id: 64, topic: "Funciones", level: 4, question: "¿En qué intervalo es creciente f(x) = (x - 2)²?", options: ["(2, ∞)", "(-∞, 2)", "(0, ∞)", "(-2, ∞)"], correct: 0 },
  { id: 65, topic: "Funciones", level: 4, question: "Si f(x) es impar y f(3) = 5, ¿cuánto vale f(-3)?", options: ["-5", "5", "1/5", "0"], correct: 0 },

  // ==========================================
  // 🟢 GEOMETRÍA (15 Preguntas)
  // ==========================================
  { id: 66, topic: "Geometría", level: 2, question: "Si los catetos miden 6 cm y 8 cm, ¿cuánto mide la hipotenusa?", options: ["10 cm", "12 cm", "14 cm", "100 cm"], correct: 0 },
  { id: 67, topic: "Geometría", level: 2, question: "¿Área de un círculo cuyo diámetro mide 10 cm?", options: ["25π cm²", "100π cm²", "50π cm²", "10π cm²"], correct: 0 },
  { id: 68, topic: "Geometría", level: 2, question: "¿Cuánto mide el ángulo complementario de 35°?", options: ["55°", "145°", "65°", "45°"], correct: 0 },
  { id: 69, topic: "Geometría", level: 2, question: "Área de un triángulo rectángulo de base 8 cm y altura 5 cm:", options: ["20 cm²", "40 cm²", "13 cm²", "26 cm²"], correct: 0 },
  { id: 70, topic: "Geometría", level: 2, question: "Perímetro de un rectángulo de lados 7 cm y 3 cm:", options: ["20 cm", "21 cm", "10 cm", "14 cm"], correct: 0 },
  { id: 71, topic: "Geometría", level: 3, question: "Suma de los ángulos internos de un hexágono convexo:", options: ["360°", "540°", "720°", "900°"], correct: 2 },
  { id: 72, topic: "Geometría", level: 3, question: "¿Perímetro de un triángulo equilátero de área 9√3 cm²?", options: ["18 cm", "12 cm", "24 cm", "9 cm"], correct: 0 },
  { id: 73, topic: "Geometría", level: 3, question: "Volumen de una esfera de radio r = 3 cm:", options: ["36π cm³", "108π cm³", "12π cm³", "27π cm³"], correct: 0 },
  { id: 74, topic: "Geometría", level: 3, question: "¿Suplemento de un ángulo que mide 65°?", options: ["115°", "25°", "125°", "35°"], correct: 0 },
  { id: 75, topic: "Geometría", level: 3, question: "¿Área de un trapecio con bases de 8 cm y 12 cm y altura de 5 cm?", options: ["50 cm²", "100 cm²", "40 cm²", "25 cm²"], correct: 0 },
  { id: 76, topic: "Geometría", level: 3, question: "Volumen de un cilindro de radio 2 cm y altura 5 cm:", options: ["20π cm³", "10π cm³", "40π cm³", "100π cm³"], correct: 0 },
  { id: 77, topic: "Geometría", level: 3, question: "Diagonales que se pueden trazar desde un solo vértice en un octágono:", options: ["5", "8", "6", "20"], correct: 0 },
  { id: 78, topic: "Geometría", level: 4, question: "En un triángulo rectángulo, si la altura relativa a la hipotenusa divide a esta en segmentos de 4 y 9 cm, ¿cuánto mide la altura?", options: ["6 cm", "6.5 cm", "36 cm", "13 cm"], correct: 0 },
  { id: 79, topic: "Geometría", level: 4, question: "Área lateral de un cono de radio 3 cm y generatriz 5 cm:", options: ["15π cm²", "30π cm²", "45π cm²", "9π cm²"], correct: 0 },
  { id: 80, topic: "Geometría", level: 4, question: "Si dos triángulos son semejantes con escala 1:3, la razón de sus áreas es:", options: ["1:9", "1:3", "1:6", "1:27"], correct: 0 },

  // ==========================================
  // 🔷 TRIGONOMETRÍA (18 Preguntas)
  // ==========================================
  { id: 81, topic: "Trigonometría", level: 3, question: "Identidad fundamental: 1 - cos²(x) equivale a:", options: ["sec²(x)", "sin²(x)", "tan²(x)", "csc²(x)"], correct: 1 },
  { id: 82, topic: "Trigonometría", level: 3, question: "¿A cuántos radianes equivalen 135°?", options: ["3π/4 rad", "2π/3 rad", "5π/4 rad", "π/2 rad"], correct: 0 },
  { id: 83, topic: "Trigonometría", level: 3, question: "Valor exacto de tan(45°):", options: ["1", "0", "√3", "1/2"], correct: 0 },
  { id: 84, topic: "Trigonometría", level: 3, question: "Si cos(x) = 1/2 en el I cuadrante, ¿cuánto vale x?", options: ["60°", "30°", "45°", "90°"], correct: 0 },
  { id: 85, topic: "Trigonometría", level: 3, question: "¿A qué es igual sec(x)?", options: ["1 / cos(x)", "1 / sin(x)", "1 / tan(x)", "cos(x) / sin(x)"], correct: 0 },
  { id: 86, topic: "Trigonometría", level: 4, question: "Valor exacto de: sin(30°) + cos(60°)", options: ["1/2", "1", "√3/2", "√2"], correct: 1 },
  { id: 87, topic: "Trigonometría", level: 4, question: "Si tan(θ) = 3/4 en el I Cuadrante, ¿cuánto vale cos(θ)?", options: ["4/5", "3/5", "5/4", "5/3"], correct: 0 },
  { id: 88, topic: "Trigonometría", level: 4, question: "Simplifica: tan(x) · cos(x)", options: ["sin(x)", "sec(x)", "cot(x)", "1"], correct: 0 },
  { id: 89, topic: "Trigonometría", level: 4, question: "¿Período de la función f(x) = sin(2x)?", options: ["2π", "π", "π/2", "4π"], correct: 1 },
  { id: 90, topic: "Trigonometría", level: 4, question: "Fórmula del seno del ángulo doble sin(2x):", options: ["2·sin(x)·cos(x)", "sin²(x) - cos²(x)", "2·sin(x)", "cos²(x) - sin²(x)"], correct: 0 },
  { id: 91, topic: "Trigonometría", level: 4, question: "Ley de Senos establece que en todo triángulo:", options: ["a/sin(A) = b/sin(B) = c/sin(C)", "a² = b² + c²", "a·cos(A) = b·cos(B)", "sin(A) + sin(B) = sin(C)"], correct: 0 },
  { id: 92, topic: "Trigonometría", level: 4, question: "Valor exacto de sin(90°) + cos(180°):", options: ["0", "2", "-1", "1"], correct: 0 },
  { id: 93, topic: "Trigonometría", level: 4, question: "Simplifica 1 + tan²(x):", options: ["sec²(x)", "csc²(x)", "cot²(x)", "cos²(x)"], correct: 0 },
  { id: 94, topic: "Trigonometría", level: 4, question: "En un triángulo con a = 5, b = 7 y C = 60°, usa la Ley de Cosenos para c²:", options: ["39", "74", "39 - 35√3", "19"], correct: 0 },
  { id: 95, topic: "Trigonometría", level: 4, question: "Amplitud de la función y = -3 cos(2x):", options: ["3", "-3", "2", "6"], correct: 0 },
  { id: 96, topic: "Trigonometría", level: 4, question: "Valor exacto de cos(120°):", options: ["-1/2", "1/2", "-√3/2", "√3/2"], correct: 0 },
  { id: 97, topic: "Trigonometría", level: 4, question: "Resuelve en [0, 2π]: 2 sin(x) - 1 = 0", options: ["π/6, 5π/6", "π/3, 2π/3", "π/4, 3π/4", "π/2"], correct: 0 },
  { id: 98, topic: "Trigonometría", level: 4, question: "Expresa cos(2x) en términos de cos²(x):", options: ["2 cos²(x) - 1", "1 - 2 cos²(x)", "cos²(x) + 1", "2 cos(x)"], correct: 0 },

  // ==========================================
  // 🟠 GEOMETRÍA ANALÍTICA (17 Preguntas)
  // ==========================================
  { id: 99, topic: "Geometría Analítica", level: 3, question: "Pendiente de la recta que pasa por (2, 3) y (6, 11):", options: ["m = 2", "m = 1/2", "m = 4", "m = -2"], correct: 0 },
  { id: 100, topic: "Geometría Analítica", level: 3, question: "Distancia entre los puntos A(1, 2) y B(4, 6):", options: ["5", "7", "√7", "25"], correct: 0 },
  { id: 101, topic: "Geometría Analítica", level: 3, question: "¿Cuál es la pendiente de una recta horizontal?", options: ["0", "Indefinida", "1", "-1"], correct: 0 },
  { id: 102, topic: "Geometría Analítica", level: 3, question: "Pendiente de una recta perpendicular a y = 2x + 5:", options: ["-1/2", "2", "-2", "1/2"], correct: 0 },
  { id: 103, topic: "Geometría Analítica", level: 4, question: "Centro y radio de la circunferencia x² + y² = 49:", options: ["(0,0), r = 49", "(0,0), r = 7", "(1,1), r = 7", "(7,7), r = 49"], correct: 1 },
  { id: 104, topic: "Geometría Analítica", level: 4, question: "Ecuación de la recta con pendiente m = 3 que pasa por (0, -2):", options: ["y = 3x - 2", "y = -2x + 3", "y = 3x + 2", "3x + y = 2"], correct: 0 },
  { id: 105, topic: "Geometría Analítica", level: 4, question: "¿Condición para que dos rectas sean perpendiculares?", options: ["m1 · m2 = -1", "m1 = m2", "m1 + m2 = 0", "m1 · m2 = 1"], correct: 0 },
  { id: 106, topic: "Geometría Analítica", level: 4, question: "Vértice de la parábola y = (x - 2)² + 3:", options: ["(2, 3)", "(-2, 3)", "(2, -3)", "(-2, -3)"], correct: 0 },
  { id: 107, topic: "Geometría Analítica", level: 4, question: "Punto medio del segmento delimitado por P1(-2, 4) y P2(6, 8):", options: ["(2, 6)", "(4, 6)", "(2, 12)", "(4, 12)"], correct: 0 },
  { id: 108, topic: "Geometría Analítica", level: 4, question: "Ecuación general de la circunferencia con centro en (2,-3) y radio 4:", options: ["(x - 2)² + (y + 3)² = 16", "(x + 2)² + (y - 3)² = 16", "(x - 2)² + (y + 3)² = 4", "x² + y² = 16"], correct: 0 },
  { id: 109, topic: "Geometría Analítica", level: 4, question: "Excentricidad de una circunferencia:", options: ["0", "1", "Mayor que 1", "Entre 0 y 1"], correct: 0 },
  { id: 110, topic: "Geometría Analítica", level: 4, question: "Ecuación de la parábola con vértice (0,0) y foco en (0, 2):", options: ["x² = 8y", "y² = 8x", "x² = 2y", "y² = 4x"], correct: 0 },
  { id: 111, topic: "Geometría Analítica", level: 4, question: "Distancia del punto (3, 4) a la recta 3x + 4y - 5 = 0:", options: ["4", "20", "5", "2"], correct: 0 },
  { id: 112, topic: "Geometría Analítica", level: 4, question: "¿Qué cónica representa x²/16 + y²/9 = 1?", options: ["Elipse", "Parábola", "Hipérbola", "Circunferencia"], correct: 0 },
  { id: 113, topic: "Geometría Analítica", level: 4, question: "¿Qué cónica representa x² - y² = 16?", options: ["Hipérbola", "Elipse", "Parábola", "Circunferencia"], correct: 0 },
  { id: 114, topic: "Geometría Analítica", level: 4, question: "Asíntotas de la hipérbola x² - y² = 9:", options: ["y = ±x", "y = ±3x", "y = ±(1/3)x", "y = ±2x"], correct: 0 },
  { id: 115, topic: "Geometría Analítica", level: 4, question: "Ecuación simétrica de la recta que corta los ejes en (3,0) y (0,4):", options: ["x/3 + y/4 = 1", "3x + 4y = 1", "x/4 + y/3 = 1", "4x + 3y = 1"], correct: 0 },

  // ==========================================
  // 🔴 VECTORES (12 Preguntas)
  // ==========================================
  { id: 116, topic: "Vectores", level: 4, question: "Producto escalar de A = (2, 3) y B = (4, -1):", options: ["5", "11", "8", "-2"], correct: 0 },
  { id: 117, topic: "Vectores", level: 4, question: "Módulo del vector u = (-3, 4):", options: ["1", "5", "7", "25"], correct: 1 },
  { id: 118, topic: "Vectores", level: 4, question: "Suma de los vectores u = (1, 5) y v = (-3, 2):", options: ["(-2, 7)", "(4, 3)", "(2, -7)", "(-3, 10)"], correct: 0 },
  { id: 119, topic: "Vectores", level: 4, question: "¿Ángulo entre dos vectores si su producto escalar es 0?", options: ["90°", "0°", "180°", "45°"], correct: 0 },
  { id: 120, topic: "Vectores", level: 5, question: "Producto cruz (vectorial) de i × j en R³:", options: ["k", "-k", "0", "1"], correct: 0 },
  { id: 121, topic: "Vectores", level: 5, question: "Vector unitario en la dirección de v = (3, 4):", options: ["(3/5, 4/5)", "(1/5, 1/5)", "(3, 4)", "(5/3, 5/4)"], correct: 0 },
  { id: 122, topic: "Vectores", level: 5, question: "Si u = (2, -1) y v = (k, 4) son ortogonales, k vale:", options: ["2", "-2", "4", "0"], correct: 0 },
  { id: 123, topic: "Vectores", level: 5, question: "El producto escalar de un vector consigo mismo u · u es igual a:", options: ["||u||²", "||u||", "1", "0"], correct: 0 },
  { id: 124, topic: "Vectores", level: 5, question: "Magnitud del vector v = (1, 2, 2) en R³:", options: ["3", "5", "9", "√5"], correct: 0 },
  { id: 125, topic: "Vectores", level: 5, question: "Si u × v = 0 para vectores no nulos, entonces u y v son:", options: ["Paralelos", "Ortogonales", "Unitarios", "Cero"], correct: 0 },
  { id: 126, topic: "Vectores", level: 5, question: "Resta de vectores u - v con u = (5, 2) y v = (2, 8):", options: ["(3, -6)", "(7, 10)", "(-3, 6)", "(3, 6)"], correct: 0 },
  { id: 127, topic: "Vectores", level: 5, question: "Proyección escalar de u = (3, 0) sobre v = (1, 1):", options: ["3 / √2", "3", "0", "√2"], correct: 0 },

  // ==========================================
  // 🟡 LÍMITES (11 Preguntas)
  // ==========================================
  { id: 128, topic: "Límites", level: 5, question: "Calcula: lim (x→3) de (x² - 9) / (x - 3)", options: ["0", "3", "6", "Indeterminado"], correct: 2 },
  { id: 129, topic: "Límites", level: 5, question: "Calcula: lim (x→∞) de (3x² + 2x) / (x² - 5)", options: ["0", "3", "∞", "1/3"], correct: 1 },
  { id: 130, topic: "Límites", level: 5, question: "Calcula el límite trigonométrico fundamental: lim (x→0) de sin(x) / x", options: ["1", "0", "∞", "No existe"], correct: 0 },
  { id: 131, topic: "Límites", level: 5, question: "Calcula: lim (x→2) de (x³ - 8) / (x - 2)", options: ["12", "8", "4", "0"], correct: 0 },
  { id: 132, topic: "Límites", level: 5, question: "Calcula: lim (x→0) de (1 - cos(x)) / x", options: ["0", "1", "1/2", "∞"], correct: 0 },
  { id: 133, topic: "Límites", level: 5, question: "Valor del límite notable: lim (x→∞) de (1 + 1/x)ˣ", options: ["e", "1", "0", "∞"], correct: 0 },
  { id: 134, topic: "Límites", level: 5, question: "Calcula: lim (x→1) de (x - 1) / (√(x) - 1)", options: ["2", "1", "0", "1/2"], correct: 0 },
  { id: 135, topic: "Límites", level: 5, question: "lim (x→0⁺) de 1/x es:", options: ["+∞", "-∞", "0", "1"], correct: 0 },
  { id: 136, topic: "Límites", level: 5, question: "Calcula: lim (x→∞) de (5x³ + 1) / (2x⁴ - x)", options: ["0", "5/2", "∞", "1"], correct: 0 },
  { id: 137, topic: "Límites", level: 5, question: "lim (x→2) de (x² - 4) / (x² - 2x) es:", options: ["2", "0", "1", "4"], correct: 0 },
  { id: 138, topic: "Límites", level: 5, question: "Calcula: lim (x→0) de tan(x) / x", options: ["1", "0", "∞", "No existe"], correct: 0 },

  // ==========================================
  // 🟣 DERIVADAS (12 Preguntas)
  // ==========================================
  { id: 139, topic: "Derivadas", level: 5, question: "Derivada de f(x) = 5x⁴ - 3x² + 7:", options: ["20x³ - 6x", "5x³ - 3x", "20x³ - 6x + 7", "20x⁴ - 6x²"], correct: 0 },
  { id: 140, topic: "Derivadas", level: 6, question: "Aplica la regla de la cadena para derivar g(x) = sin(3x²):", options: ["cos(3x²)", "6x · cos(3x²)", "-6x · cos(3x²)", "3x² · cos(x)"], correct: 1 },
  { id: 141, topic: "Derivadas", level: 5, question: "¿Derivada de f(x) = e^(2x)?", options: ["2e^(2x)", "e^(2x)", "2e^x", "e^x / 2"], correct: 0 },
  { id: 142, topic: "Derivadas", level: 5, question: "Derivada de f(x) = ln(x):", options: ["1/x", "e^x", "1/x²", "x"], correct: 0 },
  { id: 143, topic: "Derivadas", level: 6, question: "Derivada del producto f(x) = x · sin(x):", options: ["sin(x) + x·cos(x)", "cos(x)", "x·cos(x)", "sin(x) - x·cos(x)"], correct: 0 },
  { id: 144, topic: "Derivadas", level: 6, question: "Segunda derivada de f(x) = x³ - 6x²:", options: ["6x - 12", "3x² - 12x", "6x", "6"], correct: 0 },
  { id: 145, topic: "Derivadas", level: 5, question: "Derivada de f(x) = cos(x):", options: ["-sin(x)", "sin(x)", "sec²(x)", "-cos(x)"], correct: 0 },
  { id: 146, topic: "Derivadas", level: 6, question: "Derivada de f(x) = tan(x):", options: ["sec²(x)", "csc²(x)", "-sec²(x)", "cot(x)"], correct: 0 },
  { id: 147, topic: "Derivadas", level: 6, question: "Derivada del cociente f(x) = x / (x + 1):", options: ["1 / (x + 1)²", "-1 / (x + 1)²", "1", "(2x + 1)/(x + 1)²"], correct: 0 },
  { id: 148, topic: "Derivadas", level: 6, question: "Pendiente de la recta tangente a y = x² en x = 3:", options: ["6", "9", "3", "1"], correct: 0 },
  { id: 149, topic: "Derivadas", level: 6, question: "Punto crítico de f(x) = x² - 4x + 5:", options: ["x = 2", "x = 4", "x = 0", "x = -2"], correct: 0 },
  { id: 150, topic: "Derivadas", level: 6, question: "Derivada de f(x) = √(x):", options: ["1 / (2√(x))", "1 / √(x)", "2√(x)", "-1 / (2x)"], correct: 0 },

  // ==========================================
  // ⚫ INTEGRALES (10 Preguntas)
  // ==========================================
  { id: 151, topic: "Integrales", level: 6, question: "Integral indefinida: ∫ (3x² + 2x) dx", options: ["x³ + x² + C", "6x + 2 + C", "x³ + 2x² + C", "3x³ + x² + C"], correct: 0 },
  { id: 152, topic: "Integrales", level: 6, question: "Integral definida: ∫₀² (2x) dx", options: ["2", "4", "8", "16"], correct: 1 },
  { id: 153, topic: "Integrales", level: 6, question: "Integral de f(x) = 1/x dx:", options: ["ln|x| + C", "-1/x² + C", "e^x + C", "x² / 2 + C"], correct: 0 },
  { id: 154, topic: "Integrales", level: 6, question: "Integral indefinida: ∫ e^(3x) dx", options: ["(1/3)e^(3x) + C", "3e^(3x) + C", "e^(3x) + C", "(1/3)e^x + C"], correct: 0 },
  { id: 155, topic: "Integrales", level: 6, question: "Integral indefinida: ∫ cos(x) dx", options: ["sin(x) + C", "-sin(x) + C", "tan(x) + C", "-cos(x) + C"], correct: 0 },
  { id: 156, topic: "Integrales", level: 6, question: "Integral indefinida por sustitución simple: ∫ 2x · √(x² + 1) dx", options: ["(2/3)(x² + 1)^(3/2) + C", "(1/2)(x² + 1)² + C", "(3/2)(x² + 1)^(1/2) + C", "2√(x² + 1) + C"], correct: 0 },
  { id: 157, topic: "Integrales", level: 6, question: "Integral definida: ∫₁³ (3) dx", options: ["6", "3", "9", "2"], correct: 0 },
  { id: 158, topic: "Integrales", level: 6, question: "Integral indefinida: ∫ sin(x) dx", options: ["-cos(x) + C", "cos(x) + C", "sec(x) + C", "-sin(x) + C"], correct: 0 },
  { id: 159, topic: "Integrales", level: 6, question: "Integral indefinida: ∫ sec²(x) dx", options: ["tan(x) + C", "sec(x) + C", "-cot(x) + C", "tan²(x) + C"], correct: 0 },
  { id: 160, topic: "Integrales", level: 6, question: "Área bajo la curva y = x desde x = 0 hasta x = 4:", options: ["8", "16", "4", "12"], correct: 0 }
];