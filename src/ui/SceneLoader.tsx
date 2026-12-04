import { LoadingOrb } from './LoadingOrb'

export function SceneLoader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      <LoadingOrb />
    </div>
  )
}
