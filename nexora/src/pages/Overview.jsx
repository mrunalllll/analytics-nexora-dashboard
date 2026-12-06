import ActivityFeed from '../components/dashboard/ActivityFeed'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import StatGrid from '../components/dashboard/StatGrid'
import UserAnalyticsCard from '../components/dashboard/UserAnalyticsCard'
import RevenueChart from '../components/charts/RevenueChart'
import PageHeader from '../components/ui/PageHeader'
import { useApp } from '../context/AppContext'
import { useReport } from '../hooks/useReport'
import { getGreeting } from '../utils/format'

export default function Overview() {
  const { profile } = useApp()
  const { series, previousSeries, granularity } = useReport()
  const firstName = profile.name.split(' ')[0]

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${getGreeting()}, ${firstName}`}
        description="Revenue, signups and orders for the period you've selected."
      />

      <StatGrid />

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <RevenueChart series={series} previousSeries={previousSeries} granularity={granularity} />
        </div>
        <div className="xl:col-span-4">
          <UserAnalyticsCard />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <RecentTransactions />
        </div>
        <div className="xl:col-span-4">
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
