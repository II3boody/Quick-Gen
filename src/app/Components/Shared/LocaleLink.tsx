'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { localizePath, useLocale, type Locale } from '@/context/Locale/LocaleProvider';

interface Props extends Omit<ComponentProps<typeof Link>, 'href' | 'locale'> {
  href: string;
  locale?: Locale;
}

export default function LocaleLink({ href, locale: targetLocale, ...props }: Props) {
  const { locale } = useLocale();
  return <Link href={localizePath(href, targetLocale ?? locale)} {...props} />;
}
