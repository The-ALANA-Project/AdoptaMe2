import { Helmet } from "react-helmet-async";

const FAVICON =
  "https://teal-united-parrot-418.mypinata.cloud/ipfs/bafybeihscx6ivorazotnxpzv3gaz2p3a3fdnbs2x6lss6vpp5kmfa3tdai/AdoptaMe%20Favicon.png";
const OG_IMAGE =
  "https://teal-united-parrot-418.mypinata.cloud/ipfs/bafybeihscx6ivorazotnxpzv3gaz2p3a3fdnbs2x6lss6vpp5kmfa3tdai/AdoptaMe%20Social%20Crawler.png";
const SITE_URL = "https://adoptame.pe";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function SEO({
  title,
  description = "Encuentra a tu companero ideal. Plataforma comunitaria de adopcion animal en Peru.",
  path = "",
  image = OG_IMAGE,
}: SEOProps) {
  const fullTitle = title ? `${title} | AdoptaMe` : "AdoptaMe — Adopta un animal en Peru";
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="icon" type="image/png" href={FAVICON} />
      <link rel="apple-touch-icon" href={FAVICON} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="AdoptaMe" />
      <meta property="og:locale" content="es_PE" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Misc */}
      <meta name="theme-color" content="#E2664A" />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />
      <html lang="es" />
    </Helmet>
  );
}
