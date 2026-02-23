import { GitFork } from 'lucide-react';
import React from 'react';

const AppFooter = () => {
	return (
		<footer className="border-t border-white/10 bg-black py-8">
			<div className="container flex flex-col items-center justify-between space-y-4 px-4 md:flex-row md:space-y-0">
				<div className="flex items-center gap-2">
					<div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
						<GitFork className="size-5 text-primary" />
					</div>
					<h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
						BioFork
					</h1>
				</div>
				<p className="text-sm text-gray-400">
					Designed & Developed with ❤️ by Love
				</p>
			</div>
		</footer>
	);
};

export default AppFooter;
