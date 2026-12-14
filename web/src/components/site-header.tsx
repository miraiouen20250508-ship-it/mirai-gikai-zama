import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（ひまわりと相模川を模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="ひまわりと相模川のマーク"
            className="brand-mark"
          >
            <circle cx="24" cy="15" r="5" fill="var(--primary)" />
            <g fill="#e8a812">
              <ellipse cx="24" cy="5" rx="2.5" ry="4" /><ellipse cx="24" cy="25" rx="2.5" ry="4" />
              <ellipse cx="14" cy="15" rx="4" ry="2.5" /><ellipse cx="34" cy="15" rx="4" ry="2.5" />
              <ellipse cx="17" cy="8" rx="3.5" ry="2.5" transform="rotate(-45 17 8)" />
              <ellipse cx="31" cy="22" rx="3.5" ry="2.5" transform="rotate(-45 31 22)" />
              <ellipse cx="31" cy="8" rx="3.5" ry="2.5" transform="rotate(45 31 8)" />
              <ellipse cx="17" cy="22" rx="3.5" ry="2.5" transform="rotate(45 17 22)" />
            </g>
            <path d="M6 36 Q14 29 24 36 Q34 43 42 36 L42 42 Q34 48 24 42 Q14 36 6 42 Z" fill="var(--accent)" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会議ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
