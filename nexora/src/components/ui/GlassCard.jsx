export default function GlassCard({ as: Tag = 'section', className = '', children, ...props }) {
  return (
    <Tag className={`glass rounded-panel ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export function CardHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-mute">{description}</p>}
      </div>
      {action}
    </div>
  )
}
