'use client';
import { useEffect , useState} from 'react';

export default function Home() {
	const [ inputText, setInputText ] = useState('');
	const [ outputText, setOutputText ] = useState('');
	const [ loading, setLoading ] = useState(false);
	const [ detectedLanguage, setDetectedLanguage ] = useState('');
	const [ selectedLanguage, setSelectedLanguage ] = useState('');

	useEffect(() => {
		const detectionToken = process.env.NEXT_PUBLIC_DETECTION_API;
		const translationToken = process.env.NEXT_PUBLIC_TRANSLATION_API;
		if (typeof window !== 'undefined') {
			if ('ai' in self && 'languageDetector' in self.ai && 'translator' in self.ai) {
				alert('yes')
			} else {
				alert('no');
			}
		}
	}, []);

	let detector;
	const initializer = async () => {
		try {
			if (typeof window !== 'undefined' && 'ai' in self && self.ai.languageDetector) {
				// Download Language Detector model
				const languageDetectorCapabilities = await self.ai.languageDetector.capabilities();
				const canDetect = languageDetectorCapabilities.capabilities;
				if (canDetect === 'no') {
					// The language detector isn't usable.
					// Server error
				}
				if (canDetect === 'readily') {
					// The language detector can immediately be used.
					detector = await self.ai.languageDetector.create();
				} else {
					// The language detector can be used after model download.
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
		} catch (err) {
			alert(err)
			console.error('Error initializing detection model: ', err)
		}
	}
	initializer();

	const handleLanguageDetection = async (e) => {
		e.preventDefault();
		try {
			const userText = e.target.value;
			setInputText(userText);
			const results = await detector.detect(userText);
			setDetectedLanguage(results[0].detectedLanguage)
			/*for (const result of results) {
				console.log(result.detectedLanguage, result.confidence);
			}*/
		} catch(err) {
			console.error('Error detecting language: ', err);
		}
	}
	const handleSelectedLanguage = (e) => {
		setSelectedLanguage(e.target.value);
		console.log(selectedLanguage);
	}
	const handleLanguageTranslation = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			let translator
			if (typeof window !== 'undefined') {
				// Download translator model
				try {
					translator = await self.ai.translator.create({
						sourceLanguage: detectedLanguage,
						targetLanguage: selectedLanguage,
						monitor(m) {
							m.addEventListener('downloadprogress', (e) => {
								console.log(`A Downloaded ${e.loaded} of ${e.total} bytes.`);
							});
						},
					})
				} catch (err) {
					setOutputText('Cannot Translate unknown Language')
				}
			}
			const translatorCapabilities = await self.ai.translator.capabilities();
			if (translatorCapabilities.languagePairAvailable(detectedLanguage, selectedLanguage) === 'no') {
				setOutputText(inputText);
			} else {
				setOutputText(await translator.translate(inputText));
			}
		} catch (err) {
			setOutputText('Error translating: ', err)
		}
		setLoading(false);
	}

	const handleLanguageSummarizing = (e) => {
		e.preventDefault();
		alert('active!')
	}

	return (
		<div className='w-full bg-[#FCCBD9]'>
			<form className='relative w-full h-screen'>
				<h1 className='font-poppins text-3xl'>Translator</h1>
				<div className='w-[50%]'>
					<svg
						viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" fill='#ECCBD9' stroke='#fff' className="stroke-4 drop-shadow-lg absolute right-14 top-2 w-[45%] animate-pulse">
						{/* Main Thought Bubble */}
						<path d="M50,120 Q50,10 300,10 Q420,-20 500,80 Q580,160 500,240 Q600,320 400,380 Q200,400 150,300 Q10,220 50,120 Z" />
					</svg>
					<textarea value={outputText} className='absolute right-52 top-14 bg-transparent w-[25%] h-72 outline-none'>
					</textarea>
					{/*<button className='border border-[#000] w-15 h-15 p-1'>{detectedLanguage}</button>*/}
				</div>
				{loading === false && 
					<select onChange={handleSelectedLanguage} defaultValue={selectedLanguage} className='border border-[#fff] drop-shadow-lg w-24 h-24 p-1 absolute top-48 left-[700px] rounded-full text-lg bg-[#ECCBD9] outline-none appearance-none text-center cursor-pointer'>
						<option value='en'>English</option>
						<option value='pt'>Portuguese</option>
						<option value='es'>Spanish</option>
						<option value='ru'>Russian</option>
						<option value='tr'>Turkish</option>
						<option value='fr'>French</option>
					</select>}
				{loading 
				? <div>
					<svg viewBox="0 0 1200 200" xmlns="http://www.w3.org/2000/svg" fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg absolute top-60 left-[630px] animate-startPulse'><circle cx="40" cy="160" r="25" /></svg>
					<svg viewBox="0 0 1200 200" xmlns="http://www.w3.org/2000/svg" fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg absolute top-[220px] left-[720px] animate-startPulse'><circle cx="40" cy="160" r="25" /></svg>
					<svg viewBox="0 0 1200 200" xmlns="http://www.w3.org/2000/svg" fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg absolute top-[200px] left-[810px] animate-startPulse'><circle cx="40" cy="160" r="25" /></svg>
				</div>
				: <button className='border border-[#fff] drop-shadow-lg w-24 h-24 p-1 absolute top-80 left-[700px] rounded-full text-lg bg-[#ECCBD9] outline-none' onClick={handleLanguageTranslation}>Translate</button>}
				{loading === false && 
					<button className='border border-[#fff] drop-shadow-lg w-24 h-24 p-1 absolute top-[440px] left-[700px] rounded-full text-lg bg-[#ECCBD9] outline-none' onClick={handleLanguageSummarizing}>Summarize</button>}
				<div className='absolute bottom-0 left-2 w-[90%]'>
					<div className='inline-block w-[50%]'>
						<svg
							viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" fill='#ECCBD9' stroke='#fff' className="stroke-4 drop-shadow-lg absolute left-0 bottom-0 w-[50%] animate-float">
							{/* Main Thought Bubble */}
							<path d="M50,120 Q50,10 300,10 Q420,-20 500,80 Q580,160 500,240 Q600,320 400,380 Q200,400 150,300 Q10,220 50,120 Z" />
						</svg>
						<textarea placeholder='Enter Text...' className='absolute bottom-28 left-48 w-[25%] bg-transparent h-72 outline-none' onChange={handleLanguageDetection}>
						</textarea>
					</div>
				</div>
			</form>
		</div>
  );
}
