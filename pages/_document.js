import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
	render() {
		return (
			<Html lang='en'>
				<Head>
					<script dangerouslySetInnerHTML={{
						__html: `
							window.API_TOKEN = "${process.env.NEXT_PUBLIC_API_TOKEN}";
						`,
					}}
					/>
				</Head>
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		);
	}
}

export default MyDocument;