'use client';
import { useEffect } from 'react';

export default function Home() {
	useEffect(() => {
		const apiToken = process.env.API_TOKEN;
		if ('ai' in self && 'translator' in self.ai) {
			alert('True');
		} else {
			alert(false);
		}
	});

	return (
		<form>
			<textarea className='border border-[#000] w-64 h-15'>
			</textarea>
			<br/>
			<button className='border border-[#000] w-15 h-15 p-1'>Translate</button>
			<br/>
			<textarea className='border border-[#000] w-64 h-15 mt-2'>
			</textarea>
		</form>
  );
}
