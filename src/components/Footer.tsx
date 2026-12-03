import { usePortfolio } from '../hooks/usePortfolio'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const { profile } = usePortfolio()
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <p className="accent-text text-lg font-semibold">{profile.fullName}</p>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
        </div>
        <SocialLinks variant="icons" />
      </div>
    </footer>
  )
}
