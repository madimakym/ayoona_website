import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

export default function SectionHeader({
  title,
  description,
  linkText,
  linkHref,
  className = ''
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 ${className}`}>
      <div className="flex-1">
        <h2 className="text-lg sm:text-xl lg:text-[35px] font-bold">{title}</h2>
        {description && (
          <p className="text-xs sm:text-sm lg:text-[16px] text-gray-500 mt-1">{description}</p>
        )}
      </div>
      {linkText && linkHref && (
        <Link href={linkHref} className="text-sm sm:text-base lg:text-[16px] text-primary flex items-center whitespace-nowrap">
          <span className="hidden sm:inline">{linkText}</span>
          <span className="sm:hidden">Voir plus</span>
          <ArrowRight className='w-4 sm:w-5 ml-1 sm:ml-2' />
        </Link>
      )}
    </div>
  );
}
