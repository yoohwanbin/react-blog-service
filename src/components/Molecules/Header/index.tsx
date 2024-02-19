'use client';

import {
  NavigationMenu,
  NavigationMenuLink,
} from '@/components/Atoms/ui/navigation-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();
  return (
    <div className="flex items-center justify-around shadow-md mb-10">
      <Link href="/" legacyBehavior passHref>
        <p className={'text-black font-bold text-2xl m-0 cursor-pointer'}>
          React Blog
        </p>
      </Link>
      <NavigationMenu className="w-[650px] flex h-16 justify-evenly">
        <Link href="/" legacyBehavior passHref>
          <NavigationMenuLink
            className={`text-xl px-4 py-2 rounded-md ${
              pathname === '/' ? 'bg-slate-700 text-white' : 'text-black'
            }`}
          >
            Home
          </NavigationMenuLink>
        </Link>
        <Link href="/create" legacyBehavior passHref>
          <NavigationMenuLink
            className={`text-xl px-4 py-2 rounded-md ${
              pathname === '/create' ? 'bg-slate-700 text-white' : 'text-black'
            }`}
          >
            Create
          </NavigationMenuLink>
        </Link>
      </NavigationMenu>
    </div>
  );
};

export default Header;
