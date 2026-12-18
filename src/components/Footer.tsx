import { company, footerNav } from "@/data/company";
import { container } from "@/lib/ui";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer data-site-content className="border-t border-line bg-ink">
      <div className={`${container} flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between lg:py-12`}>
        <div>
          <p className="font-serif text-base font-semibold text-mist">{company.name}</p>
          <p className="mt-2 text-xs leading-[1.6] text-lilac/85">
            © {currentYear} {company.name} ({company.listing}). Seluruh hak cipta dilindungi.
          </p>
        </div>

        {/* Mengikuti desain: di ponsel navigasi cukup lewat menu hamburger. */}
        <nav aria-label="Navigasi kaki halaman" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {footerNav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-[13px] font-medium text-lilac transition-colors duration-200 hover:text-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
