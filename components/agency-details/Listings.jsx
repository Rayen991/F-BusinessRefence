import Link from "next/link";
import properties from "../../data/properties";
import Image from "next/image";

const Listings = () => {
  return (
    <div className="container mt-3">
      <div className="row">
        {properties.slice(0,6).map((item) => (
          <div className="col-4 mb-4" key={item.id}>
            <div className="position-relative" style={{ width: '100%', paddingTop: '100%' }}>
              <Link href={`/listing-details-v1/${item.id}`}>
                <Image
                  src={item.img}
                  alt={item.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded w-100 h-100"
                />
              </Link>

              {/* Title pill at bottom of image */}
              <div
                className="position-absolute start-0 bottom-0 m-2 bg-white d-inline-flex align-items-center px-2 py-1 rounded-pill shadow-sm"
                style={{ zIndex: 2 }}
              >
                 <span role="img" aria-label="medal" className="mr-2">🏅</span>
                <span className="small text-muted ml-2">{item.title}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listings;
