'use client';
import { useEffect , useState} from 'react';

export default function Home() {
	const [ inputText, setInputText ] = useState('');
	const [ detectedLanguage, setDetectedLanguage ] = useState('');

	useEffect(() => {
		const apiToken = process.env.NEXT_PUBLIC_API_TOKEN;
	});

	let detector;
	const initializer = async () => {
		try {
			alert(process.env.NEXT_PUBLIC_API_TOKEN);
			if (typeof window !== 'undefined') {
				alert('not equal to undefined')
				if ('ai' in self) {
					alert('ai in self')
					if (self.ai.languageDetector) {
						alert('self.ai.languageDetector')
						//const languages = ['en', 'pt', 'es', 'ru', 'tr', 'fr'];
						const languageDetectorCapabilities = await self.ai.languageDetector.capabilities();
						const canDetect = languageDetectorCapabilities.capabilities;
						if (canDetect === 'no') {
							// The language detector isn't usable.
							alert('Cannot download...')
							// Server error
						}
						if (canDetect === 'readily') {
							// The language detector can immediately be used.
							alert('ready!')
							detector = await self.ai.languageDetector.create();
						} else {
							// The language detector can be used after model download.
							alert('downloading...')
							detector = await self.ai.languageDetector.create({
								monitor(m) {
									m.addEventListener('downloadprogress', (e) => {
										console.log(`Downloaded ${e.loaded} of ${e.total} bytes.`);
									});
								},
							});
							await detector.ready;
						}
					}
				}
			}
			alert('done');
		} catch (err) {
			alert(err)
			console.error('Error initializing detection model: ', err)
		}
	}
	initializer()

	if (typeof window !== 'undefined') {
		if ('ai' in self && 'languageDetector' in self.ai) {
			alert('yes')
		} else {
			alert('no');
			initializer();
		}
	}

	const handleLanguageDetection = async (e) => {
		e.preventDefault()
		try {
			const userText = e.target.value;
			const results = await detector.detect(userText);
			setDetectedLanguage(results[0].detectedLanguage)
			/*for (const result of results) {
				console.log(result.detectedLanguage, result.confidence);
			}*/
		} catch(err) {
			console.error('Error detecting language: ', err);
		}
	}


	return (
		<form>
			<textarea className='border border-[#000]' onChange={handleLanguageDetection} rows='4' cells='5'>
			</textarea>
			<br/>
			<button className='border border-[#000] w-15 h-15 p-1'>{detectedLanguage}</button>
			<br/>
			<textarea className='border border-[#000] w-64 h-15 mt-2'>
			</textarea>
		</form>
  );
}
