import React, { useState } from 'react';
import { Github } from 'lucide-react';

type TrustBadge = {
  id: string;
  href: string;
  label: string;
  content: React.ReactNode;
};

const BADGE_TILE_CLASS =
  'flex min-h-[76px] min-w-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] px-3 py-3 transition-colors hover:border-[#14F195]/25 hover:bg-white/[0.055] sm:min-h-[82px] sm:px-4';

const BadgeImage: React.FC<{ src: string; alt: string; fallback: string; width: number; height: number }> = ({ src, alt, fallback, width, height }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="px-2 text-center text-[10px] font-black leading-4 text-slate-300">{fallback}</span>;
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" onError={() => setFailed(true)} className="block h-auto max-h-[48px] max-w-full object-contain" />;
};

const BADGES: TrustBadge[] = [
  {
    id: 'product-hunt',
    href: 'https://www.producthunt.com/products/solmint-3?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-solmint-2',
    label: 'Solmint on Product Hunt',
    content: <BadgeImage src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1218856&theme=light&t=1786302074692" alt="solmint - solana web3 wallet | Product Hunt" fallback="Product Hunt · Solmint" width={250} height={54} />,
  },
  {
    id: 'github',
    href: 'https://github.com/azad2022/solsite',
    label: 'Solmint on GitHub',
    content: <Github className="h-9 w-9 text-slate-200" aria-hidden="true" />,
  },
  {
    id: 'checkweb',
    href: 'https://chkweb.com/report/solmint.ir',
    label: 'Solmint website security report by CheckWeb',
    content: <BadgeImage src="https://chkweb.com/badge/solmint.ir.svg" alt="Website security checked by CheckWeb" fallback="CheckWeb · Security" width={200} height={95} />,
  },
  {
    id: 'green-web',
    href: 'https://www.thegreenwebfoundation.org/green-web-check/?url=solmint.ir',
    label: 'Solmint green hosting verification by The Green Web Foundation',
    content: <BadgeImage src="https://app.greenweb.org/api/v3/greencheckimage/solmint.ir" alt="This website runs on green hosting - verified by thegreenwebfoundation.org" fallback="Green Web Foundation" width={200} height={95} />,
  },
];

export const TrustBadges: React.FC = () => (
  <section className="w-full" aria-label="نشان‌ها و منابع عمومی Solmint" dir="ltr">
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
      {BADGES.map(badge => (
        <a
          key={badge.id}
          href={badge.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={badge.label}
          className={BADGE_TILE_CLASS}
        >
          {badge.content}
        </a>
      ))}
    </div>
  </section>
);
