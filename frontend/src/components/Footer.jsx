export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/10 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="jp-panel px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-semibold text-lg">Job Portal</div>
            <div className="text-white/60 text-sm">
              Built to help people find real roles at real companies.
            </div>
          </div>
          <div className="text-white/60 text-sm">
            Pratham Rao Sirsath — {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  )
}

