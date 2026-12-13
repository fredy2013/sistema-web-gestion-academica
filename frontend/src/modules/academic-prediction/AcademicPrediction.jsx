
import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import "./AcademicPrediction.css";

// Datos sintéticos para demostrar el entrenamiento.
// Características: promedio, porcentaje aprobado y variación de notas.
// La variación representa el cambio entre resultados recientes y anteriores.
const trainingData = [
  // Desempeño satisfactorio
  { features: [4.8, 100, 0.4], label: 0 },
  { features: [4.5, 90, 0.3], label: 0 },
  { features: [4.2, 88, 0.2], label: 0 },
  { features: [4.0, 85, 0.1], label: 0 },
  { features: [3.8, 80, 0.4], label: 0 },
  { features: [3.6, 80, 0.2], label: 0 },
  { features: [4.7, 95, 0.5], label: 0 },
  { features: [4.3, 90, 0.1], label: 0 },
  { features: [4.1, 85, 0.3], label: 0 },
  { features: [3.9, 80, 0.2], label: 0 },

  // Requiere refuerzo académico
  { features: [3.4, 70, -0.3], label: 1 },
  { features: [3.2, 65, -0.4], label: 1 },
  { features: [3.1, 60, -0.5], label: 1 },
  { features: [3.0, 60, -0.2], label: 1 },
  { features: [2.9, 55, 0.1], label: 1 },
  { features: [3.3, 70, -0.6], label: 1 },
  { features: [3.1, 65, -0.3], label: 1 },
  { features: [2.8, 55, -0.4], label: 1 },
  { features: [3.4, 70, -0.2], label: 1 },
  { features: [2.9, 60, -0.5], label: 1 },

  // Requiere acompañamiento prioritario
  { features: [2.5, 45, -0.8], label: 2 },
  { features: [2.2, 40, -1.0], label: 2 },
  { features: [2.0, 35, -0.9], label: 2 },
  { features: [1.8, 30, -1.2], label: 2 },
  { features: [2.4, 42, -0.7], label: 2 },
  { features: [2.1, 38, -1.1], label: 2 },
  { features: [1.5, 25, -1.3], label: 2 },
  { features: [2.6, 48, -0.8], label: 2 },
  { features: [1.9, 32, -1.0], label: 2 },
  { features: [2.3, 40, -0.9], label: 2 },
];

const categories = [
  {
    name: "Desempeño satisfactorio",
    recommendation:
      "El estudiante presenta un desempeño favorable. Se recomienda mantener los hábitos de estudio y continuar con las actividades académicas.",
  },
  {
    name: "Requiere refuerzo académico",
    recommendation:
      "Se recomienda reforzar los temas con dificultades, realizar ejercicios adicionales y solicitar acompañamiento docente.",
  },
  {
    name: "Requiere acompañamiento prioritario",
    recommendation:
      "Se recomienda programar acompañamiento docente, revisar las dificultades de aprendizaje y establecer un plan de mejoramiento académico.",
  },
];

// Normalización de las tres características.
const normalizeFeatures = ([average, approved, variation]) => [
  average / 5,
  approved / 100,
  (variation + 4) / 8,
];

async function trainModel() {
  await tf.ready();

  // Se reserva el 20 % de cada categoría para prueba.
  // Así se garantiza que las tres categorías estén representadas.
  const trainingSet = trainingData.filter(
    (_, index) => index % 10 < 8,
  );

  const testingSet = trainingData.filter(
    (_, index) => index % 10 >= 8,
  );

  const trainX = tf.tensor2d(
    trainingSet.map((item) => normalizeFeatures(item.features)),
  );

  const trainYIndices = tf.tensor1d(
    trainingSet.map((item) => item.label),
    "int32",
  );

  const trainY = tf.oneHot(trainYIndices, 3);
  trainYIndices.dispose();

  const testX = tf.tensor2d(
    testingSet.map((item) => normalizeFeatures(item.features)),
  );

  const testY = tf.tensor1d(
    testingSet.map((item) => item.label),
    "int32",
  );

  const testYOneHot = tf.oneHot(testY, 3);

  const model = tf.sequential();

  model.add(
    tf.layers.dense({
      inputShape: [3],
      units: 12,
      activation: "relu",
    }),
  );

  model.add(
    tf.layers.dense({
      units: 8,
      activation: "relu",
    }),
  );

  model.add(
    tf.layers.dense({
      units: 3,
      activation: "softmax",
    }),
  );

  model.compile({
    optimizer: tf.train.adam(0.01),
    loss: "categoricalCrossentropy",
    metrics: ["accuracy"],
  });

  try {
    const history = await model.fit(trainX, trainY, {
      epochs: 100,
      batchSize: 8,
      shuffle: true,
      verbose: 0,
    });

    const evaluation = model.evaluate(testX, testYOneHot, {
      verbose: 0,
    });

    const accuracy = (await evaluation[1].data())[0] * 100;

    evaluation.forEach((tensor) => tensor.dispose());

    return {
      model,
      accuracy,
      epochs: history.epoch.length,
    };
  } catch (error) {
    model.dispose();
    throw error;
  } finally {
    trainX.dispose();
    trainY.dispose();
    testX.dispose();
    testY.dispose();
    testYOneHot.dispose();
  }
}

export default function AcademicPrediction() {
  const [model, setModel] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [training, setTraining] = useState(true);
  const [error, setError] = useState("");

  const [average, setAverage] = useState("3.5");
  const [approved, setApproved] = useState("75");
  const [variation, setVariation] = useState("-0.3");

  const [prediction, setPrediction] = useState(null);
  const [confidence, setConfidence] = useState(null);

  useEffect(() => {
    let active = true;
    let trainedModel = null;

    async function initializeModel() {
      try {
        setTraining(true);

        const result = await trainModel();
        trainedModel = result.model;

        if (active) {
          setModel(result.model);
          setAccuracy(result.accuracy);
        } else {
          result.model.dispose();
        }
      } catch (err) {
        console.error("Error al entrenar el modelo:", err);

        if (active) {
          setError(
            "No fue posible entrenar el modelo. Intenta recargar la página.",
          );
        }
      } finally {
        if (active) {
          setTraining(false);
        }
      }
    }

    initializeModel();

    return () => {
      active = false;
      trainedModel?.dispose();
    };
  }, []);

  const handlePrediction = async (event) => {
    event.preventDefault();

    if (!model) return;

    const averageValue = Number(average);
    const approvedValue = Number(approved);
    const variationValue = Number(variation);

    if (
      !Number.isFinite(averageValue) ||
      !Number.isFinite(approvedValue) ||
      !Number.isFinite(variationValue) ||
      averageValue < 0 ||
      averageValue > 5 ||
      approvedValue < 0 ||
      approvedValue > 100 ||
      variationValue < -4 ||
      variationValue > 4
    ) {
      setError("Verifica los valores ingresados antes de generar la predicción.");
      return;
    }

    setError("");

    const inputTensor = tf.tensor2d([
      normalizeFeatures([
        averageValue,
        approvedValue,
        variationValue,
      ]),
    ]);

    let outputTensor;

    try {
      outputTensor = model.predict(inputTensor);
      const probabilities = await outputTensor.data();

      const predictedClass = probabilities.indexOf(
        Math.max(...probabilities),
      );

      setPrediction(categories[predictedClass]);
      setConfidence(
        (probabilities[predictedClass] * 100).toFixed(1),
      );
    } catch (err) {
      console.error("Error al generar la recomendación:", err);
      setError("No fue posible generar la recomendación.");
    } finally {
      inputTensor.dispose();
      outputTensor?.dispose();
    }
  };

  return (
    <main className="academic-prediction">
      <header className="prediction-header">
        <div>
          <span className="prediction-tag">
            INTELIGENCIA ARTIFICIAL
          </span>

          <h1>Predicción y apoyo académico</h1>

          <p>
            Sistema de recomendaciones de apoyo académico mediante
            Machine Learning.
          </p>
        </div>
      </header>

      <section className="prediction-notice">
        <strong>Prototipo académico:</strong> este módulo utiliza
        información ficticia para demostrar el funcionamiento del modelo.
        No consulta ni modifica los registros de la base de datos.
      </section>

      <section className="model-status">
        <div>
          <span className="status-label">Estado del modelo</span>
          <strong>
            {training
              ? "Entrenando modelo..."
              : model
                ? "Modelo entrenado"
                : "No disponible"}
          </strong>
        </div>

        <div>
          <span className="status-label">
            Exactitud en muestra sintética
          </span>
          <strong>
            {accuracy !== null
              ? `${accuracy.toFixed(1)} %`
              : "--"}
          </strong>
        </div>

        <div>
          <span className="status-label">Algoritmo</span>
          <strong>Red neuronal</strong>
        </div>
      </section>

      {error && (
        <div className="prediction-error">
          {error}
        </div>
      )}

      <section className="prediction-card">
        <h2>Evaluación del desempeño académico</h2>

        <p>
          Ingresa datos académicos ficticios para obtener una
          recomendación del modelo.
        </p>

        <form onSubmit={handlePrediction}>
          <div className="prediction-fields">
            <label>
              Promedio académico (0 a 5)

              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={average}
                onChange={(event) => setAverage(event.target.value)}
                required
              />
            </label>

            <label>
              Evaluaciones aprobadas (0 a 100 %)

              <input
                type="number"
                min="0"
                max="100"
                step="1"
                value={approved}
                onChange={(event) => setApproved(event.target.value)}
                required
              />
            </label>

            <label>
              Variación de calificaciones (-4 a +4)

              <input
                type="number"
                min="-4"
                max="4"
                step="0.1"
                value={variation}
                onChange={(event) => setVariation(event.target.value)}
                required
              />

              <small>
                Valor positivo: mejora. Valor negativo: disminución.
                Cero: rendimiento estable.
              </small>
            </label>
          </div>

          <button
            type="submit"
            disabled={!model || training}
          >
            {training
              ? "Entrenando..."
              : "Generar recomendación"}
          </button>
        </form>
      </section>

      {prediction && (
        <section className="prediction-result">
          <span className="result-label">
            Resultado del modelo
          </span>

          <h2>{prediction.name}</h2>

          <p>{prediction.recommendation}</p>

          <div className="confidence">
            Confianza del modelo:{" "}
            <strong>{confidence}%</strong>
          </div>

          <small>
            La confianza representa la probabilidad asignada por el modelo
            a la clase seleccionada. No garantiza que la recomendación
            sea correcta.
          </small>
        </section>
      )}

      <footer className="prediction-footer">
        Las recomendaciones son orientativas y deben ser revisadas por
        el personal docente. No sustituyen una evaluación académica.
        Los resultados de esta demostración no representan una validación
        con datos históricos reales.
      </footer>
    </main>
  );
}
