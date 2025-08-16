'use client';
import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link href="/" className="text-white text-lg font-bold">
            ava
          </Link>
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/about" className="text-gray-300 hover:text-white">
              Dashboard
            </Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white">
              ABOUT
            </Link>
          </div>
        </div>
        <div className="flex items-center">
          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}
