'use client';

import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { stripLocalePrefix } from '@/context/Locale/LocaleProvider';

interface Props extends Omit<ComponentProps<typeof LocaleLink>, 'href' | 'locale'> {
  href: string;
  end?: boolean;
}

export default function ActiveLink({ href, end = false, className = '', ...props }: Props) {
  const pathname = usePathname() ?? '/';
  const target = stripLocalePrefix(href);
  const currentPath = stripLocalePrefix(pathname);
  const active = end ? currentPath === target : currentPath === target || currentPath.startsWith(`${target}/`);
  return <LocaleLink href={target} className={`${className} ${active ? 'active' : ''}`.trim()} {...props} />;
}
