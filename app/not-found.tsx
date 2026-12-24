import Link from 'next/link';
export default function NotFound() { return <div className="wrap inner"><h1>This page isn’t here</h1><p className="lead">The link may be old or typed wrong.</p><Link href="/" className="btn main fit">Go to Home</Link></div>; }
