
import { useState } from 'react'
import type { SceneName } from '../App'
import './scene-hat.css'

const EMAIL = 'valeriagonz1002@gmail.com'

type HouseName = 'Gryffindor' | 'Slytherin' | 'Ravenclaw' | 'Hufflepuff'

const houses: Record<HouseName, {
  name: string
  motto: string
  description: string
}> = {
  Gryffindor: {
    name: 'Gryffindor',
    motto: 'Donde habitan el valor y la valentía.',
    description: 'Tu espíritu valiente, tu determinación y tu disposición a defender lo que crees te acercan a Gryffindor.',
  },
  Slytherin: {
    name: 'Slytherin',
    motto: 'Donde la ambición encuentra su camino.',
    description: 'Tu astucia, ambición y capacidad para encontrar oportunidades te acercan a Slytherin.',
  },
  Ravenclaw: {
    name: 'Ravenclaw',
    motto: 'Donde la sabiduría y la creatividad brillan.',
    description: 'Tu curiosidad, imaginación y amor por aprender te acercan a Ravenclaw.',
  },
  Hufflepuff: {
    name: 'Hufflepuff',
    motto: 'Donde la lealtad y la bondad hacen la diferencia.',
    description: 'Tu paciencia, generosidad y lealtad te acercan a Hufflepuff.',
  },
}

const houseNames: HouseName[] = [
  'Gryffindor',
  'Slytherin',
  'Ravenclaw',
  'Hufflepuff',
]

type Question = {
  question: string
  answers: {
    text: string
    house: HouseName
  }[]
}

const questions: Question[] = [
  {
    question: 'Si encuentras un objeto mágico que parece peligroso, ¿qué haces?',
    answers: [
      { text: 'Investigo cómo funciona antes de tocarlo.', house: 'Ravenclaw' },
      { text: 'Lo pruebo; no voy a dejar que el miedo me detenga.', house: 'Gryffindor' },
      { text: 'Pienso cómo podría utilizarlo a mi favor.', house: 'Slytherin' },
      { text: 'Busco a alguien que pueda ayudarme a examinarlo.', house: 'Hufflepuff' },
    ],
  },
  {
    question: '¿Qué cualidad valoras más en una amistad?',
    answers: [
      { text: 'La lealtad, incluso en los momentos difíciles.', house: 'Hufflepuff' },
      { text: 'La honestidad, aunque a veces sea incómoda.', house: 'Gryffindor' },
      { text: 'La inteligencia y las conversaciones interesantes.', house: 'Ravenclaw' },
      { text: 'La ambición de crecer y alcanzar grandes cosas.', house: 'Slytherin' },
    ],
  },
  {
    question: 'Durante una excursión por Hogwarts, te separas de tu grupo. ¿Qué haces?',
    answers: [
      { text: 'Exploro por mi cuenta; quizá descubra algo extraordinario.', house: 'Ravenclaw' },
      { text: 'Busco una manera inteligente de regresar sin perder tiempo.', house: 'Slytherin' },
      { text: 'Intento encontrar a mis amigos antes de continuar.', house: 'Hufflepuff' },
      { text: 'Me adentro en el castillo, aunque implique correr riesgos.', house: 'Gryffindor' },
    ],
  },
  {
    question: 'Si pudieras dominar una habilidad mágica, ¿cuál elegirías?',
    answers: [
      { text: 'Leer la mente y comprender los pensamientos de otros.', house: 'Slytherin' },
      { text: 'Dominar hechizos poderosos para proteger a quienes quiero.', house: 'Gryffindor' },
      { text: 'Crear pociones y descubrir conocimientos olvidados.', house: 'Ravenclaw' },
      { text: 'Curar heridas y ayudar a quienes lo necesitan.', house: 'Hufflepuff' },
    ],
  },
  {
    question: 'En un trabajo en equipo, ¿qué papel sueles tomar?',
    answers: [
      { text: 'Organizo al grupo para que logremos el objetivo.', house: 'Slytherin' },
      { text: 'Me aseguro de que todos participen y se sientan incluidos.', house: 'Hufflepuff' },
      { text: 'Propongo ideas originales y soluciones diferentes.', house: 'Ravenclaw' },
      { text: 'Tomo la iniciativa cuando nadie se atreve.', house: 'Gryffindor' },
    ],
  },
  {
    question: '¿Qué harías si descubrieras que alguien está haciendo trampa para ganar un concurso?',
    answers: [
      { text: 'Lo confronto directamente.', house: 'Gryffindor' },
      { text: 'Reúno pruebas antes de actuar.', house: 'Ravenclaw' },
      { text: 'Busco una solución justa para todos.', house: 'Hufflepuff' },
      { text: 'Aprovecho la información estratégicamente para evitar que vuelva a suceder.', house: 'Slytherin' },
    ],
  },
  {
    question: '¿Qué lugar de Hogwarts te gustaría explorar primero?',
    answers: [
      { text: 'La biblioteca, especialmente la sección prohibida.', house: 'Ravenclaw' },
      { text: 'El bosque prohibido, lleno de criaturas desconocidas.', house: 'Gryffindor' },
      { text: 'Las cocinas, donde siempre hay algo que descubrir y compartir.', house: 'Hufflepuff' },
      { text: 'Las mazmorras, donde seguramente se esconden secretos.', house: 'Slytherin' },
    ],
  },
  {
    question: 'Si pudieras dejar una huella en el mundo mágico, ¿qué te gustaría que recordaran de ti?',
    answers: [
      { text: 'Que nunca tuve miedo de defender lo que era correcto.', house: 'Gryffindor' },
      { text: 'Que descubrí cosas que nadie más se atrevió a investigar.', house: 'Ravenclaw' },
      { text: 'Que construí algo extraordinario y alcancé mis metas.', house: 'Slytherin' },
      { text: 'Que siempre fui alguien en quien podían confiar.', house: 'Hufflepuff' },
    ],
  },
  {
    question: 'Recibes una invitación para participar en una competencia mágica. ¿Qué te motiva a aceptar?',
    answers: [
      { text: 'Demostrar de lo que soy capaz.', house: 'Gryffindor' },
      { text: 'La oportunidad de aprender algo nuevo.', house: 'Ravenclaw' },
      { text: 'El desafío de superar a los demás.', house: 'Slytherin' },
      { text: 'Compartir la experiencia con mis amigos.', house: 'Hufflepuff' },
    ],
  },
  {
    question: '¿Qué harías si un profesor te acusara injustamente de algo que no hiciste?',
    answers: [
      { text: 'Defendería mi postura sin importar las consecuencias.', house: 'Gryffindor' },
      { text: 'Buscaría pruebas para demostrar mi inocencia.', house: 'Ravenclaw' },
      { text: 'Intentaría resolverlo con calma y respeto.', house: 'Hufflepuff' },
      { text: 'Averiguaría por qué me acusó antes de actuar.', house: 'Slytherin' },
    ],
  },
  {
    question: '¿Qué encontrarías más interesante en un libro de magia?',
    answers: [
      { text: 'Hechizos antiguos y conocimientos desconocidos.', house: 'Ravenclaw' },
      { text: 'Historias de grandes magos y sus hazañas.', house: 'Gryffindor' },
      { text: 'Estrategias para dominar la magia más avanzada.', house: 'Slytherin' },
      { text: 'Pociones y remedios para ayudar a otros.', house: 'Hufflepuff' },
    ],
  },
  {
    question: 'Si pudieras elegir un compañero para una aventura, ¿qué buscarías en él?',
    answers: [
      { text: 'Que sea valiente y decidido.', house: 'Gryffindor' },
      { text: 'Que sea inteligente y observador.', house: 'Ravenclaw' },
      { text: 'Que sea confiable y leal.', house: 'Hufflepuff' },
      { text: 'Que sea ingenioso y tenga grandes ambiciones.', house: 'Slytherin' },
    ],
  },
  {
    question: '¿Cuál sería tu mayor temor en el mundo mágico?',
    answers: [
      { text: 'No ser capaz de proteger a quienes quiero.', house: 'Gryffindor' },
      { text: 'No descubrir nunca todo lo que deseo aprender.', house: 'Ravenclaw' },
      { text: 'No alcanzar aquello por lo que tanto he trabajado.', house: 'Slytherin' },
      { text: 'Perder a las personas que son importantes para mí.', house: 'Hufflepuff' },
    ],
  },
  {
    question: 'Descubres que tienes una habilidad mágica excepcional. ¿Qué haces?',
    answers: [
      { text: 'La perfecciono hasta convertirme en el mejor.', house: 'Slytherin' },
      { text: 'La utilizo para ayudar y proteger a otros.', house: 'Hufflepuff' },
      { text: 'Investigo todo lo que puedo hacer con ella.', house: 'Ravenclaw' },
      { text: 'La pongo a prueba en situaciones difíciles.', house: 'Gryffindor' },
    ],
  },
  {
    question: '¿Qué harías si tuvieras que tomar una decisión difícil y nadie pudiera aconsejarte?',
    answers: [
      { text: 'Seguiría mi intuición y asumiría las consecuencias.', house: 'Gryffindor' },
      { text: 'Analizaría todas las posibilidades.', house: 'Ravenclaw' },
      { text: 'Pensaría en cómo afectaría a las personas involucradas.', house: 'Hufflepuff' },
      { text: 'Elegiría la opción que me acerque más a mis objetivos.', house: 'Slytherin' },
    ],
  },
  {
    question: '¿Qué tipo de reconocimiento te haría sentir más orgulloso?',
    answers: [
      { text: 'Ser recordado por haber hecho algo extraordinario.', house: 'Gryffindor' },
      { text: 'Ser reconocido por mis conocimientos y descubrimientos.', house: 'Ravenclaw' },
      { text: 'Saber que las personas confían en mí.', house: 'Hufflepuff' },
      { text: 'Haber conseguido algo que parecía imposible.', house: 'Slytherin' },
    ],
  },
  {
    question: 'Si encuentras una puerta secreta en Hogwarts, ¿qué haces?',
    answers: [
      { text: 'Entro inmediatamente.', house: 'Gryffindor' },
      { text: 'Investigo qué puede haber detrás antes de abrirla.', house: 'Ravenclaw' },
      { text: 'Busco a alguien de confianza para explorarla juntos.', house: 'Hufflepuff' },
      { text: 'Intento descubrir si esconde algo que pueda ser útil.', house: 'Slytherin' },
    ],
  },
  {
    question: '¿Qué situación te resultaría más frustrante?',
    answers: [
      { text: 'Que alguien no reconozca mi esfuerzo.', house: 'Slytherin' },
      { text: 'Que me impidan descubrir o aprender algo.', house: 'Ravenclaw' },
      { text: 'Que alguien traicione mi confianza.', house: 'Hufflepuff' },
      { text: 'No tener la oportunidad de defender lo que considero correcto.', house: 'Gryffindor' },
    ],
  },
  {
    question: 'Si formaras parte de un grupo que debe resolver un misterio, ¿qué aportarías?',
    answers: [
      { text: 'Ideas y conexiones que nadie más había considerado.', house: 'Ravenclaw' },
      { text: 'La determinación para seguir adelante aunque sea complicado.', house: 'Gryffindor' },
      { text: 'La capacidad de organizar y dirigir al equipo.', house: 'Slytherin' },
      { text: 'La paciencia para escuchar y reunir todas las pistas.', house: 'Hufflepuff' },
    ],
  },
  {
    question: '¿Qué frase representa mejor tu manera de vivir?',
    answers: [
      { text: '«El conocimiento es una de las mayores formas de poder».', house: 'Ravenclaw' },
      { text: '«La verdadera fuerza está en hacer lo correcto».', house: 'Gryffindor' },
      { text: '«El éxito se construye con determinación».', house: 'Slytherin' },
      { text: '«Nunca dejes atrás a quienes estuvieron contigo».', house: 'Hufflepuff' },
    ],
  },
]

type Stage = 'welcome' | 'name' | 'quiz' | 'sending' | 'sent'

export default function SceneHat({ goTo }: { goTo: (s: SceneName) => void }) {
  const [stage, setStage] = useState<Stage>('welcome')
  const [guestName, setGuestName] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  )
  const [error, setError] = useState('')

  function selectAnswer(answerIndex: number) {
    const updated = [...answers]
    updated[currentQuestion] = answerIndex
    setAnswers(updated)
  }

  function calculateScores() {
    const scores: Record<HouseName, number> = {
      Gryffindor: 0,
      Slytherin: 0,
      Ravenclaw: 0,
      Hufflepuff: 0,
    }

    questions.forEach((question, index) => {
      const selectedAnswer = question.answers[answers[index]]
      if (selectedAnswer) {
        scores[selectedAnswer.house] += 1
      }
    })

    return scores
  }

  async function submitQuiz() {
    if (!guestName.trim()) {
      setError('Escribe tu nombre para continuar.')
      setStage('name')
      return
    }

    if (answers.some((answer) => answer === -1)) {
      setError('Parece que falta responder alguna pregunta.')
      return
    }

    setError('')
    setStage('sending')

    const scores = calculateScores()
    const highestScore = Math.max(...Object.values(scores))
    const winners = houseNames.filter(
      (house) => scores[house] === highestScore
    )

    const resultText = winners.join(' / ')

    const answerDetails = questions.map((question, index) => {
      const selected = question.answers[answers[index]]
      return `${index + 1}. ${question.question}\nRespuesta: ${String.fromCharCode(65 + answers[index])}) ${selected.text}\n`
    }).join('\n')

    const message = `
NUEVA SELECCIÓN DEL SOMBRERO

Nombre del invitado: ${guestName.trim()}

RESPUESTAS:
${answerDetails}

PUNTUACIÓN:
Gryffindor: ${scores.Gryffindor}
Slytherin: ${scores.Slytherin}
Ravenclaw: ${scores.Ravenclaw}
Hufflepuff: ${scores.Hufflepuff}

RESULTADO:
${resultText}
${winners.length > 1 ? 'Hay un empate entre las casas indicadas.' : 'Casa con mayor puntuación.'}
    `

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: guestName.trim(),
          _subject: `Selección del Sombrero - ${guestName.trim()}`,
          message,
          _captcha: 'false',
        }),
      })

      const data = await response.json()

      console.log('Respuesta de FormSubmit:', data)

      const accepted = data.success === true || data.success === 'true'

      if (!response.ok || !accepted) {
        throw new Error(
          data.message || 'FormSubmit no pudo aceptar el envío.'
        )
      }

      setStage('sent')
    } catch (err) {
      console.error('Error al enviar las respuestas:', err)

      setError(
        err instanceof Error
          ? err.message
          : 'No pudimos enviar tus respuestas. Revisa tu conexión e inténtalo nuevamente.'
      )

      setStage('quiz')
    }
  }

  function startOver() {
    setGuestName('')
    setAnswers(Array(questions.length).fill(-1))
    setCurrentQuestion(0)
    setError('')
    setStage('welcome')
  }

  const selectedAnswer = answers[currentQuestion]
  const current = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <section className="scene hat-scene">
      <div className="hat-scene__background" />

      <div className="hat-scene__content">

        {stage === 'welcome' && (
          <div className="hat-welcome">
            <p className="hat-eyebrow">Colegio Hogwarts de Magia y Hechicería</p>

            <div className="hat-symbol" aria-hidden="true">✦</div>

            <h1>El Sombrero Seleccionador</h1>

            <p className="hat-welcome__text">
              Cuatro casas, cuatro formas de ver el mundo.
              Responde las preguntas y deja que el Sombrero descubra
              dónde pertenece tu magia.
            </p>

            <div className="house-crests">
              {houseNames.map((house) => (
                <span className={`house-name house-name--${house.toLowerCase()}`} key={house}>
                  {house}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="hat-button"
              onClick={() => setStage('name')}
            >
              Comenzar selección
            </button>
          </div>
        )}

        {stage === 'name' && (
          <div className="hat-panel hat-name-panel">
            <div className="hat-symbol hat-panel__symbol" aria-hidden="true">✦</div>

            <p className="hat-eyebrow">Antes de comenzar</p>

            <h1>¿Cómo te llamas?</h1>

            <p>
              El Sombrero necesita saber quién está frente a él.
            </p>

            <input
              className="hat-name-input"
              type="text"
              placeholder="Escribe tu nombre"
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && guestName.trim()) {
                  setError('')
                  setStage('quiz')
                }
              }}
              maxLength={80}
              autoComplete="name"
            />

            {error && <p className="hat-error">{error}</p>}

            <button
              type="button"
              className="hat-button"
              disabled={!guestName.trim()}
              onClick={() => {
                setError('')
                setStage('quiz')
              }}
            >
              Continuar
            </button>
          </div>
        )}

        {stage === 'quiz' && (
          <div className="hat-panel hat-quiz-panel">
            <div className="quiz-top">
              <p className="hat-eyebrow">El Sombrero está pensando...</p>
              <span>
                {currentQuestion + 1} / {questions.length}
              </span>
            </div>

            <div className="quiz-progress">
              <div style={{ width: `${progress}%` }} />
            </div>

            <div className="quiz-crests" aria-hidden="true">
              <span>✦</span>
              <span>✧</span>
              <span>✦</span>
            </div>

            <h2 className="quiz-question">
              {currentQuestion + 1}. {current.question}
            </h2>

            <div className="quiz-answers">
              {current.answers.map((answer, answerIndex) => (
                <button
                  type="button"
                  key={answerIndex}
                  className={
                    selectedAnswer === answerIndex
                      ? 'quiz-answer is-selected'
                      : 'quiz-answer'
                  }
                  aria-pressed={selectedAnswer === answerIndex}
                  onClick={() => selectAnswer(answerIndex)}
                >
                  <span className="quiz-answer__letter">
                    {String.fromCharCode(65 + answerIndex)}
                  </span>
                  <span>{answer.text}</span>
                </button>
              ))}
            </div>

            {error && <p className="hat-error">{error}</p>}

            <div className="quiz-navigation">
              <button
                type="button"
                className="hat-button hat-button--secondary"
                disabled={currentQuestion === 0}
                onClick={() => {
                  setError('')
                  setCurrentQuestion((previous) => previous - 1)
                }}
              >
                Anterior
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button
                  type="button"
                  className="hat-button"
                  disabled={selectedAnswer === -1}
                  onClick={() => {
                    setError('')
                    setCurrentQuestion((previous) => previous + 1)
                  }}
                >
                  Siguiente
                </button>
              ) : (
                <button
                  type="button"
                  className="hat-button"
                  disabled={selectedAnswer === -1}
                  onClick={submitQuiz}
                >
                  Enviar respuestas
                </button>
              )}
            </div>
          </div>
        )}

        {stage === 'sending' && (
          <div className="hat-panel hat-finish">
            <div className="hat-symbol" aria-hidden="true">✦</div>

            <p className="hat-eyebrow">Un momento...</p>

            <h1>El Sombrero está decidiendo</h1>

            <p>
              Estamos preparando tu destino mágico.
            </p>

            <div className="magic-loader" />
          </div>
        )}

        {stage === 'sent' && (
          <div className="hat-panel hat-finish">
            <div className="hat-symbol" aria-hidden="true">✦</div>

            <p className="hat-eyebrow">Selección completada</p>

            <h1>¡El Sombrero ha hablado!</h1>

            <p>
              Tus respuestas han sido recibidas correctamente.
            </p>

            <p className="hat-finish__small">
              Tu destino mágico se revelará muy pronto...
            </p>

            <button
              type="button"
              className="hat-button"
              onClick={() => goTo('invitation')}
            >
              Volver a la invitación
            </button>
          </div>
        )}

      </div>
    </section>
  )
}
