import DateRangePicker from '../filters/DateRangePicker'
import ExportMenu from '../filters/ExportMenu'

export default function PageHeader({ title, description, showFilters = true, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-xl text-mute">{description}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {children}
        {showFilters && (
          <>
            <DateRangePicker />
            <ExportMenu />
          </>
        )}
      </div>
    </div>
  )
}
