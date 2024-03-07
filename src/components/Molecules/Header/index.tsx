'use client';

import { ModeToggle } from '@/components/Atoms/ModeToggle';
import {
  NavigationMenu,
  NavigationMenuLink,
} from '@/components/Atoms/ui/navigation-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();

  return (
    <div className="fixed w-screen bg-white z-10 dark:bg-black">
      <div className="flex items-center justify-between px-16">
        <Link href="/" legacyBehavior passHref>
          <p
            className={
              'text-black font-bold m-0 cursor-pointer text-2xl dark:text-white'
            }
          >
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
          <Link href="/about" legacyBehavior passHref>
            <NavigationMenuLink
              className={`text-xl px-4 py-2 rounded-md ${
                pathname === '/about' ? 'bg-slate-700 text-white' : 'text-black'
              }`}
            >
              About
            </NavigationMenuLink>
          </Link>
          <div className="ml-5">
            <ModeToggle />
          </div>
        </NavigationMenu>
      </div>
    </div>
  );
};

export default Header;
