'use client';
import { useEffect , useState } from 'react';
import { Playfair_Display } from '@next/font/google';

const playfair = Playfair_Display({
	subsetd: ["latin"],
	weight: ["400", "700"]
})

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
    <div className='min-w-full min-h-full lg:h-screen bg-[#FCCBD9]'>
      <div className='text-3xl'><h1 className={playfair.className}>Translator</h1></div>
      <form className='w-full flex flex-col items-center justify-between'>
        <div className='lg:w-[95%] relative'>
          <svg
            viewBox='0 0 600 400' xmlns='http://www.w3.org/2000/svg' fill='#ECCBD9' stroke='#fff' 
            className='stroke-4 drop-shadow-lg w-full h-64 lg:h-auto lg:w-[45%] lg:absolute lg:top-0 lg:right-0 animate-pulse'>
            <path d='M50,120 Q50,10 300,10 Q420,-20 500,80 Q580,160 500,240 Q600,320 400,380 Q200,400 150,300 Q10,220 50,120 Z' />
          </svg>
          <textarea value={outputText} className='absolute top-20 left-24 lg:top-14 left-52 md:left-96 lg:left-auto lg:right-32 bg-transparent w-[40%] md:w-[20%] lg:w-[25%] h-28 outline-none'></textarea>
        </div>
        <div className='mb-8 md:my-10 lg:my-0 flex text-base md:text-lg'>
          {loading === false && 
            <select onChange={handleSelectedLanguage} defaultValue={selectedLanguage} 
              className='border border-[#fff] drop-shadow-lg w-20 h-20 md:w-24 md:h-24 p-1 lg:absolute lg:top-32 lg:left-1/2 rounded-full bg-[#ECCBD9] outline-none appearance-none text-center cursor-pointer'>
              <option value='en'>English</option>
              <option value='pt'>Portuguese</option>
              <option value='es'>Spanish</option>
              <option value='ru'>Russian</option>
              <option value='tr'>Turkish</option>
              <option value='fr'>French</option>
            </select>}
          {loading 
            ? <div>
                <svg viewBox='0 0 1200 200' xmlns='http://www.w3.org/2000/svg' fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg lg:absolute lg:top-60 lg:left-[630px] animate-startPulse'><circle cx='40' cy='160' r='25' /></svg>
                <svg viewBox='0 0 1200 200' xmlns='http://www.w3.org/2000/svg' fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg lg:absolute lg:top-[220px] lg:left-[720px] animate-startPulse'><circle cx='40' cy='160' r='25' /></svg>
                <svg viewBox='0 0 1200 200' xmlns='http://www.w3.org/2000/svg' fill='#ECCBD9' className='stroke-white stroke-4 drop-shadow-lg lg:absolute lg:top-[200px] lg:left-[810px] animate-startPulse'><circle cx='40' cy='160' r='25' /></svg>
              </div>
            : <button className='border border-[#fff] drop-shadow-lg w-20 h-20 md:w-24 md:h-24 p-1 lg:absolute lg:top-64 lg:left-1/2 rounded-full bg-[#ECCBD9] outline-none mx-4 md:mx-6 lg:mx-0' onClick={handleLanguageTranslation}>Translate</button>}
          {loading === false && 
            <button className='border border-[#fff] drop-shadow-lg w-20 h-20 md:w-24 md:h-24 p-1 lg:absolute lg:top-96 lg:left-1/2 rounded-full overflow-hidden bg-[#ECCBD9] outline-none' onClick={handleLanguageSummarizing}>Summarize</button>}
        </div>
        <div className='lg:absolute lg:bottom-0 lg:left-0 lg:w-[100%] flex lg:flex-row-reverse'>
          <svg
            viewBox='0 0 600 400' xmlns='http://www.w3.org/2000/svg' fill='#ECCBD9' stroke='#fff' 
            className='stroke-4 drop-shadow-lg h-64 lg:h-auto lg:w-[45%] lg:absolute lg:bottom-0 lg:left-0 animate-float mt-10 md:mt-0'>
            <path d='M50,120 Q50,10 300,10 Q420,-20 500,80 Q580,160 500,240 Q600,320 400,380 Q200,400 150,300 Q10,220 50,120 Z' />
          </svg>
          <textarea placeholder='Enter Text...' className='absolute left-36 bottom-16 md:bottom-38 md:left-72 w-[34%] md:w-[21%] lg:left-36 lg:bottom-36 bg-transparent h-40 outline-none' onChange={handleLanguageDetection}></textarea>
        </div>
      </form>
    </div>
  );
}
