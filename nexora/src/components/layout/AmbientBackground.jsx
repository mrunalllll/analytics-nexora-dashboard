export default function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-48 h-[44rem] w-[44rem] animate-drift rounded-full bg-iris/20 blur-[130px] dark:bg-iris/[0.17]" />
      <div className="absolute -right-48 top-1/3 h-[38rem] w-[38rem] animate-drift rounded-full bg-mint/15 blur-[130px] [animation-delay:-14s] dark:bg-mint/[0.10]" />
      <div className="absolute -bottom-56 left-1/4 h-[34rem] w-[34rem] animate-drift rounded-full bg-rose/10 blur-[130px] [animation-delay:-26s] dark:bg-rose/[0.07]" />
    </div>
  )
}
