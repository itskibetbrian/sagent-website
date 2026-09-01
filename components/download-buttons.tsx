import Link from "next/link"

interface DownloadButtonsProps {
  /** "lg" = hero size (h-14), "md" = default (h-12), "sm" = compact below pricing (h-10) */
  size?: "sm" | "md" | "lg"
  className?: string
}

export function DownloadButtons({ size = "md", className = "" }: DownloadButtonsProps) {
  const heights: Record<string, string> = {
    lg: "h-14",
    md: "h-12",
    sm: "h-10",
  }
  const h = heights[size]

  return (
    <div className={`flex flex-row justify-center items-center gap-3 w-full max-w-md sm:max-w-none ${className}`}>
      {/* Google Play */}
      <Link
        href="https://play.google.com/store/apps/details?id=com.sagent.app"
        className={`${h} px-4 sm:px-6 min-w-0 flex-1 sm:flex-none sm:w-auto relative overflow-hidden rounded-xl flex justify-center items-center gap-2 sm:gap-3 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(0,0,0,0.20)] transition-all duration-300 bg-black border border-white/10`}
        aria-label="Get it on Google Play"
      >
        {/* Google Play official badge mark */}
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0.431 0.358C0.163 0.643 0 1.085 0 1.659V22.34C0 22.914 0.163 23.357 0.431 23.641L0.507 23.715L11.743 12.48V12.23V11.519L0.507 0.283L0.431 0.358Z" fill="url(#gp_a)"/>
          <path d="M15.516 16.257L11.743 12.48V11.519L15.516 7.743L15.609 7.796L20.083 10.332C21.36 11.055 21.36 12.244 20.083 12.968L15.609 15.504L15.516 16.257Z" fill="url(#gp_b)"/>
          <path d="M15.609 15.504L11.743 11.999L0.431 23.641C0.852 24.09 1.545 24.145 2.326 23.697L15.609 15.504Z" fill="url(#gp_c)"/>
          <path d="M15.609 7.796L2.326 0.303C1.545 -0.145 0.852 -0.09 0.431 0.359L11.743 12L15.609 7.796Z" fill="url(#gp_d)"/>
          <defs>
            <linearGradient id="gp_a" x1="10.754" y1="1.426" x2="-4.611" y2="16.792" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00A0FF"/>
              <stop offset="0.007" stopColor="#00A1FF"/>
              <stop offset="0.26" stopColor="#00BEFF"/>
              <stop offset="0.512" stopColor="#00D2FF"/>
              <stop offset="0.76" stopColor="#00DFFF"/>
              <stop offset="1" stopColor="#00E3FF"/>
            </linearGradient>
            <linearGradient id="gp_b" x1="21.826" y1="11.999" x2="-0.272" y2="11.999" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE000"/>
              <stop offset="0.409" stopColor="#FFBD00"/>
              <stop offset="0.775" stopColor="#FFA500"/>
              <stop offset="1" stopColor="#FF9C00"/>
            </linearGradient>
            <linearGradient id="gp_c" x1="13.422" y1="14.105" x2="-6.852" y2="34.379" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF3A44"/>
              <stop offset="1" stopColor="#C31162"/>
            </linearGradient>
            <linearGradient id="gp_d" x1="-1.896" y1="-5.765" x2="7.919" y2="4.05" gradientUnits="userSpaceOnUse">
              <stop stopColor="#32A071"/>
              <stop offset="0.069" stopColor="#2DA771"/>
              <stop offset="0.476" stopColor="#15CF74"/>
              <stop offset="0.801" stopColor="#06E775"/>
              <stop offset="1" stopColor="#00F076"/>
            </linearGradient>
          </defs>
        </svg>
        <div className="flex flex-col items-start">
          <span className="text-white/70 text-[9px] font-normal leading-none tracking-wide uppercase">Get it on</span>
          <span className="text-white text-[15px] font-semibold leading-tight tracking-tight">Google Play</span>
        </div>
      </Link>

      {/* App Store */}
      <button
        type="button"
        className={`${h} px-4 sm:px-6 min-w-0 flex-1 sm:flex-none sm:w-auto bg-black border border-white/10 overflow-hidden rounded-xl flex justify-center items-center gap-2 sm:gap-3 cursor-default opacity-70`}
        aria-label="Download on the App Store (coming soon)"
        title="Coming soon to the App Store"
      >
        {/* Apple logo mark */}
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M16.365 12.763c-.027-3.12 2.55-4.635 2.666-4.71-1.455-2.127-3.717-2.417-4.516-2.447-1.916-.194-3.742 1.132-4.713 1.132-.975 0-2.475-1.105-4.067-1.075-2.088.031-4.017 1.212-5.088 3.075-2.163 3.759-.556 9.32 1.558 12.374 1.035 1.495 2.267 3.175 3.883 3.115 1.562-.062 2.152-1.006 4.04-1.006 1.886 0 2.42 1.006 4.076.97 1.677-.03 2.744-1.52 3.775-3.017 1.192-1.726 1.683-3.407 1.708-3.493-.038-.015-3.275-1.254-3.302-4.918zM13.24 3.675C14.087 2.647 14.664 1.23 14.5 0c-1.22.051-2.697.814-3.573 1.839C10.12 2.804 9.443 4.25 9.636 5.454c1.363.106 2.754-.694 3.604-1.779z" fill="white"/>
        </svg>
        <div className="flex flex-col items-start">
          <span className="text-white/70 text-[9px] font-normal leading-none tracking-wide uppercase">Download on the</span>
          <span className="text-white text-[15px] font-semibold leading-tight tracking-tight">App Store</span>
        </div>
      </button>
    </div>
  )
}
