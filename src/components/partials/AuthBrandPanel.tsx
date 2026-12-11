const AuthBrandPanel = () => (
  <aside className="relative hidden min-h-screen w-1/2 overflow-hidden bg-[#3971FF] p-12 text-white md:flex md:flex-col md:justify-between lg:p-16">
    <div className="relative flex items-center gap-3">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white p-2">
        <img
          src="/logo/logo-velonexa.png"
          alt="Velonexa logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="text-2xl font-semibold tracking-tight">Velonexa</span>
    </div>

    <div className="relative max-w-lg py-12">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
        Your moments, your community
      </p>
      <h2 className="text-4xl font-semibold leading-tight lg:text-5xl">
        Share the moments that bring us closer.
      </h2>
      <p className="mt-5 max-w-md text-base leading-7 text-blue-50">
        Post what inspires you, discover new perspectives, and stay connected
        with the people who matter.
      </p>
    </div>

    <p className="relative text-sm text-blue-100">
      A little more connected, every day.
    </p>
  </aside>
);

export default AuthBrandPanel;
