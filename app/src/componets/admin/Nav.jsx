const navItems = ['Home', 'Issues', 'Map', 'Leaderboard', 'Dashboard', 'Admin']

const Nav = () => {
    return (
        <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-5 rounded-[20px] border border-[#18525914] bg-[rgba(245,251,252,0.92)] px-4 py-2.5 shadow-[0_12px_32px_rgba(13,60,66,0.08)] backdrop-blur-[14px] max-[980px]:flex-wrap max-[980px]:justify-center max-[640px]:rounded-[18px] max-[640px]:p-3">
            <div
                className="flex min-w-0 items-center gap-3 max-[980px]:w-full max-[980px]:justify-center"
                aria-label="Civic Routes home"
            >
                <div className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[14px] bg-[linear-gradient(135deg,#19bbb4_0%,#00a1a7_100%)] text-white shadow-[0_10px_18px_rgba(25,187,180,0.26)]">
                    <svg viewBox="0 0 24 24" role="presentation" focusable="false" className="h-5 w-5 fill-current">
                        <path d="M12 2C7.03 2 3 5.86 3 10.61c0 5.49 4.46 9.15 8.04 11.19.57.33 1.28.33 1.85 0C16.54 19.76 21 16.1 21 10.61 21 5.86 16.97 2 12 2Zm0 12.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Z" />
                    </svg>
                </div>

                <div className="flex min-w-0 flex-col leading-none">
                    <span className="text-base font-bold tracking-[-0.02em] text-[#14323a]">
                        Civic Routes
                    </span>
                    <span className="mt-0.5 text-[0.72rem] font-semibold tracking-[0.14em] text-[#57757b]">
                        SMART CITY PLATFORM
                    </span>
                </div>
            </div>

            <nav
                className="flex items-center justify-center gap-2 rounded-full bg-[rgba(226,240,240,0.8)] p-1.5 max-[980px]:w-full max-[640px]:w-full max-[640px]:justify-start max-[640px]:overflow-x-auto max-[640px]:whitespace-nowrap max-[640px]:[scrollbar-width:none] max-[640px]:[&::-webkit-scrollbar]:hidden"
                aria-label="Primary navigation"
            >
                {navItems.map((item) => (
                    <a
                        key={item}
                        href="#"
                        className={
                            item === 'Home'
                                ? 'inline-flex items-center justify-center rounded-full bg-[#e7f7f6] px-[0.9rem] py-[0.65rem] text-[0.96rem] font-medium text-[#0f5e66] shadow-[inset_0_0_0_1px_rgba(15,94,102,0.1)] transition-transform duration-200 hover:-translate-y-px'
                                : 'inline-flex items-center justify-center rounded-full px-[0.9rem] py-[0.65rem] text-[0.96rem] font-medium text-[#4b6870] transition duration-200 hover:-translate-y-px hover:bg-white/80 hover:text-[#14323a]'
                        }
                    >
                        {item}
                    </a>
                ))}
            </nav>

            <div className="flex flex-none items-center gap-2.5 max-[980px]:w-full max-[980px]:justify-center max-[640px]:flex-wrap">
                <button
                    className="relative grid h-[38px] w-[38px] place-items-center rounded-full border-0 bg-transparent text-[#2d4e55] transition duration-200 hover:-translate-y-px hover:bg-white/85"
                    type="button"
                    aria-label="Notifications"
                >
                    <svg viewBox="0 0 24 24" role="presentation" focusable="false" className="h-5 w-5 fill-current">
                        <path d="M12 22a2.25 2.25 0 0 0 2.18-1.7h-4.36A2.25 2.25 0 0 0 12 22Zm8-6.5V14a6 6 0 0 0-4-5.66V7a4 4 0 1 0-8 0v1.34A6 6 0 0 0 4 14v1.5l-1 1V18h18v-1.5l-1-1Zm-2 0H6V14a6 6 0 0 1 12 0v1.5Z" />
                    </svg>
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#ff9a3d] shadow-[0_0_0_2px_#f5fbfc]" aria-hidden="true" />
                </button>

                <button
                    className="grid h-[38px] w-[38px] place-items-center rounded-full border-0 bg-transparent text-[#2d4e55] transition duration-200 hover:-translate-y-px hover:bg-white/85"
                    type="button"
                    aria-label="Theme toggle"
                >
                    <svg viewBox="0 0 24 24" role="presentation" focusable="false" className="h-5 w-5 fill-current">
                        <path d="M12 3a1 1 0 0 1 1 1v1.05a7.95 7.95 0 0 1 4.95 2.05H19a1 1 0 0 1 0 2h-.05A7.95 7.95 0 0 1 17 14.05V15a1 1 0 0 1-2 0v-.25a7.97 7.97 0 0 1-4 .95 8.1 8.1 0 0 1-1-.06A8 8 0 0 1 11 4.18V4a1 1 0 0 1 1-1Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
                    </svg>
                </button>

                <a
                    className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#17b7b2_0%,#00a5aa_100%)] px-[18px] font-bold text-white shadow-[0_10px_20px_rgba(0,165,170,0.22)] transition duration-200 hover:-translate-y-px hover:shadow-[0_14px_24px_rgba(0,165,170,0.28)] max-[640px]:w-full"
                    href="#"
                >
                    Report Issue
                </a>
            </div>
        </header>
    )
}

export default Nav