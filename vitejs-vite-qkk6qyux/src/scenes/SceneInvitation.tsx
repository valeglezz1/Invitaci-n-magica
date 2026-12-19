
import { useEffect, useState } from 'react'
import { invitation } from '../config'
import type { SceneName } from '../App'
import './scene-invitation.css'

function getTimeLeft(target: string) {
  const difference = new Date(target).getTime() - Date.now()

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export default function SceneInvitation({ goTo }: { goTo: (s: SceneName) => void }) {
  const countdown = invitation.scene3.countdown
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(countdown.target))

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(countdown.target))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [countdown.target])

  return (
    <section className="scene invitation-scene">
      <div className="invitation-scene__background" />
      <div className="invitation-scene__content">
        <article className="parchment">
          <div className="parchment__ornament">H</div>

          <h1 className="parchment__heading">
            {invitation.scene3.heading}
          </h1>

          <div className="parchment__body">
            {invitation.scene3.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="parchment__date">
            {invitation.scene3.date}
          </p>

          <div className="parchment__countdown">
            <p>{countdown.label}</p>

            <div className="countdown-grid">
              <div>
                <strong>{timeLeft.days}</strong>
                <span>{countdown.units.days}</span>
              </div>
              <div>
                <strong>{timeLeft.hours}</strong>
                <span>{countdown.units.hours}</span>
              </div>
              <div>
                <strong>{timeLeft.minutes}</strong>
                <span>{countdown.units.minutes}</span>
              </div>
              <div>
                <strong>{timeLeft.seconds}</strong>
                <span>{countdown.units.seconds}</span>
              </div>
            </div>
          </div>

          <p className="parchment__closing">
            {invitation.scene3.closing}
          </p>

          <div className="parchment__divider">✦</div>

          <h2 className="parchment__hat-title">
            {invitation.scene3.hat.title}
          </h2>

          <p className="parchment__hat-text">
            {invitation.scene3.hat.text}
          </p>

          <button
            type="button"
            className="parchment__button"
            onClick={() => goTo('hat')}
          >
            Descubre tu casa
          </button>
        </article>
      </div>
    </section>
  )
}
