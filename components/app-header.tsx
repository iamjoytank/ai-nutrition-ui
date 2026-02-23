'use client';
import { GitFork } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AppHeader({ session }: { session: any }) {
	const router = useRouter();

	return (
		<header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
			<div className="flex h-16 items-center justify-between px-8 shadow-md">
				<Link className="flex items-center space-x-2 font-bold" href="/">
					<div className="flex items-center gap-2">
						<div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
							<GitFork className="size-5 text-primary" />
						</div>
						<h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
							BioFork
						</h1>
					</div>
				</Link>
				<div className="flex items-center space-x-4">
					<Link
						className="hidden text-sm hover:text-cyan-400 sm:block"
						href="/nutrition-facts"
					>
						Nutrition Facts
					</Link>

					{/* {session?.user ? (
						<Button
							className="border rounded-lg border-violet-500 hover:bg-violet-500"
							onClick={() => {
								signOut({
									redirectTo: '/',
								});
							}}
							variant="outline"
						>
							Logout
						</Button>
					) : (
						<Button
							className="bg-gradient-to-r from-green-400 to-violet-500 text-black hover:from-green-500 hover:to-violet-600"
							onClick={() => {
								router.push('/login');
							}}
						>
							Login
						</Button>
					)} */}
				</div>
			</div>
		</header>
	);
}
