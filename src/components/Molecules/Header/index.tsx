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
    <div className="fixed w-screen bg-white z-10">
      <div className="flex items-center shadow-md justify-between px-16">
        <Link href="/" legacyBehavior passHref>
          <p className={'text-black font-bold m-0 cursor-pointer text-2xl'}>
            Rblog
          </p>
        </Link>
        <NavigationMenu className="w-[650px] flex h-20 justify-evenly">
          <Link href="/" legacyBehavior passHref>
            <NavigationMenuLink
              className={`text-xl px-4 py-2 rounded-md ${
                pathname === '/' ? 'bg-slate-700 text-white' : 'text-black'
              }`}
            >
              Home
            </NavigationMenuLink>
          </Link>
          <Link href="/write" legacyBehavior passHref>
            <NavigationMenuLink
              className={`text-xl px-4 py-2 rounded-md ${
                pathname === '/write' ? 'bg-slate-700 text-white' : 'text-black'
              }`}
            >
              Create
            </NavigationMenuLink>
          </Link>
        </NavigationMenu>
      </div>
    </div>
  );
};

export default Header;
