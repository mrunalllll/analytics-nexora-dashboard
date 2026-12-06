import { getInitials } from '../../utils/format'

function hueFromName(name) {
  return [...name].reduce((total, character) => total + character.charCodeAt(0) * 7, 0) % 360
}

export default function Avatar({ name, size = 36 }) {
  const hue = hueFromName(name)
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full font-display font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(140deg, hsl(${hue} 70% 58%), hsl(${(hue + 50) % 360} 65% 42%))`,
      }}
    >
      {getInitials(name)}
    </span>
  )
}
