
import { useEffect, useState, type ReactElement } from 'react'
import SceneLetter from './scenes/SceneLetter'
import SceneInvitation from './scenes/SceneInvitation'
import SceneHat from './scenes/SceneHat'
import './app-shell.css'

export type SceneName = 'letter' | 'invitation' | 'hat'

type SceneComponent = (props: {
  goTo: (scene: SceneName) => void
}) => ReactElement

const scenes: Record<SceneName, SceneComponent> = {
  letter: SceneLetter,
  invitation: SceneInvitation,
  hat: SceneHat,
}

export default function App() {
  const [scene, setScene] = useState<SceneName>('letter')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [scene])

  const Scene = scenes[scene]

  return (
    <main className="app">
      <div key={scene} className="app__scene scene-enter">
        <Scene goTo={setScene} />
      </div>
    </main>
  )
}
