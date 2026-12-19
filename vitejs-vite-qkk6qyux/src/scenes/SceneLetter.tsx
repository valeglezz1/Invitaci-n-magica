
import { useState } from 'react'
import type { SceneName } from '../App'
import { invitation } from '../config'
import './scene-letter.css'

export default function SceneLetter({
  goTo,
}: {
  goTo: (scene: SceneName) => void
}) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <section className="scene letter-scene">
      <div
        className="letter-scene__background"
        style={{
          backgroundImage: `url(${invitation.images.castle})`,
        }}
      />

      <div className="letter-scene__shade" />

      <div className="letter-scene__content">
        <h1 className="letter-scene__title">
          {invitation.scene1.title}
        </h1>

        <div className="letter-card">
          <div
            className={`letter-card__inner ${
              isFlipped ? 'is-flipped' : ''
            }`}
          >
            <div className="letter-card__face letter-card__front">
              <img
                src={invitation.images.parchment}
                alt="Carta de aceptación de Hogwarts"
              />
            </div>

            <div className="letter-card__face letter-card__back">
              <img
                src={invitation.images.parchmentInner}
                alt="Reverso de la carta con sello de lacre"
              />

              {isFlipped && (
                <button
                  type="button"
                  className="letter-card__seal"
                  aria-label="Abrir el sobre"
                  onClick={() => goTo('invitation')}
                />
              )}
            </div>
          </div>
        </div>

        {!isFlipped && (
          <button
            type="button"
            className="letter-scene__button"
            onClick={() => setIsFlipped(true)}
          >
            {invitation.scene1.flipButton}
          </button>
        )}

        {isFlipped && (
          <p className="letter-scene__instruction">
            {invitation.scene2.instruction}
          </p>
        )}
      </div>
    </section>
  )
}
