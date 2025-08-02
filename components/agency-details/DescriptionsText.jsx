const DescriptionsText = () => {
  return (
    <>
      {/* <h3 className="title mb-3">Elegantly appointed condominium</h3> */}
      <p className="mb25">
        Mega Agency is a full-service marketing and event management firm dedicated to helping businesses grow while fostering community engagement. We specialize in branding, digital marketing, and large-scale event planning.
      </p>
      <p className="mb25">
        We create modern, responsive, and tailored websites to showcase your brand and meet your business needs. From e-commerce to booking systems, we deliver solutions that stand out.
      </p>

      {/* Operating Hours */}
      <h4 className="font-semibold mt-6 mb-2">Operating Hours</h4>
      <p className="flex items-center text-sm text-gray-700 mb-4">
        <span role="img" aria-label="clock" className="mr-2">🕒</span>
        Monday to Friday: 9:00 AM – 6:00 PM
      </p>

      {/* Services Offered */}
      <h4 className="font-semibold mb-2">Services Offered</h4>
      <ul className="list-none mb-4">
        <li className="flex items-center mb-1">
          <span role="img" aria-label="medal" className="mr-2">🏅</span> Brand Strategy and Identity
        </li>
        <li className="flex items-center mb-1">
          <span role="img" aria-label="medal" className="mr-2">🏅</span> Social Media Management
        </li>
        <li className="flex items-center mb-1">
          <span role="img" aria-label="medal" className="mr-2">🏅</span> Digital Marketing Campaigns
        </li>
        <li className="flex items-center">
          <span role="img" aria-label="medal" className="mr-2">🏅</span> SEO and Content Creation
        </li>
      </ul>

      {/* Certifications or Award */}
      <h4 className="font-semibold mb-2">Certifications or Award</h4>
      <p className="flex items-center text-sm text-gray-700">
        <span role="img" aria-label="star" className="mr-2">⭐</span>
        Certified Google Ads Partner, 2023 Marketing Excellence Award Winner.
      </p>
    </>
  );
};

export default DescriptionsText;
