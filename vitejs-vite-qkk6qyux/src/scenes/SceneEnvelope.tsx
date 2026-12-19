
import { invitation } from '../config'
import type { SceneName } from '../App'
import './scene-envelope.css'

export default function SceneEnvelope({ goTo }: { goTo: (s: SceneName) => void }) {
  return (
    <section className="scene envelope-scene">
      <div
        className="envelope-scene__background"
        style={{ backgroundImage: `url(${invitation.images.castle})` }}
      />
      <div className="envelope-scene__shade" />

      <div className="envelope-scene__content">
        <p className="envelope-scene__instruction">
          {invitation.scene2.instruction}
        </p>

        <div className="envelope-scene__image">
          <img
            src={invitation.images.parchmentInner}
            alt="Sobre de Hogwarts cerrado con sello"
          />

          <button
            type="button"
            className="envelope-scene__seal"
            onClick={() => goTo('invitation')}
            aria-label="Abrir la invitación"
          />
        </div>
      </div>
    </section>
  )
}
