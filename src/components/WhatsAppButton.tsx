import { WhatsApp } from './icons'

export function WhatsAppButton({ link, label }: { link: string | null; label: string }) {
  if (!link) return null
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <WhatsApp className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">{label}</span>
    </a>
  )
}
