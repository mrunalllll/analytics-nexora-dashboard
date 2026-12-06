const styles = {
  completed: { label: 'Completed', tone: 'bg-mint/15 text-mint', dot: 'bg-mint' },
  pending: { label: 'Pending', tone: 'bg-apricot/15 text-apricot', dot: 'bg-apricot' },
  failed: { label: 'Failed', tone: 'bg-rose/15 text-rose', dot: 'bg-rose' },
  refunded: { label: 'Refunded', tone: 'bg-iris/15 text-iris', dot: 'bg-iris' },
}

export default function StatusBadge({ status }) {
  const { label, tone, dot } = styles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${tone}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
