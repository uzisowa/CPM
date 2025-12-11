import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>CATCH PHRASE MAKER - あなたを一言で表すキャッチフレーズ</title>
        <meta name="description" content="長所も短所も、すべてがあなた〝らしさ〟をつくる。AIがあなただけのキャッチフレーズを提案します。" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
