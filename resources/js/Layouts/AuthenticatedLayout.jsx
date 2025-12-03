import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 flex justify-between h-16 items-center">
                    <div className="flex items-center space-x-8">
                        <Link href="/" className="text-lg font-bold text-gray-700">
                            Project Tracker
                        </Link>
                        <Link href={route('dashboard')} className="text-gray-600 hover:text-gray-900">
                            Dashboard
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                            Halo, {user ? user.name : 'User'}
                        </span>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-red-600 text-sm"
                        >
                            Logout
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Header */}
            {header && (
                <header className="bg-white shadow">
                    <div className="max-w-7xl mx-auto py-6 px-4">{header}</div>
                </header>
            )}

            {/* Main content */}
            <main className="p-6">{children}</main>
        </div>
    );
}
