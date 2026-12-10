import { FiLayers } from 'react-icons/fi'

export default function VisualPlaceholder({ name }) {
  return (
    <div className="visual-placeholder">
      <FiLayers aria-hidden="true" />
      <span className="visual-placeholder__name">{name}</span>
      <span>Animation coming soon</span>
    </div>
  )
}
