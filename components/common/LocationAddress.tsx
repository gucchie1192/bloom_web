const googleMapsUrl =
  "https://www.google.com/maps/search/140-0014+東京都品川区大井1-6-3";

export default function LocationAddress() {
  return (
    <address className="text-sm not-italic leading-7">
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-sm underline decoration-current/40 underline-offset-4 transition hover:text-[#F26A1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26A1B]"
      >
        〒140-0014<br />
        東京都品川区大井1-6-3<br />
        アゴラ大井町ビル3F<br />
        シェアオフィス Mican
        <span className="sr-only">（Google Mapsを別タブで開きます）</span>
      </a>
    </address>
  );
}
