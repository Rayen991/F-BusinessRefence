import Link from "next/link";

const TermsCondions = () => {
  const termsContent = [
    {
      id: "Agreement",
      title: "Agreement to Terms",
      text: `By accessing or using Business Reference, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the service.`,
    },
    {
      id: "licence",
      title: "Use License",
      text: `Permission is granted to temporarily download one copy of the mobile application for personal, non-commercial transitory viewing only.\n This license shall automatically terminate if you violate any of these restrictions and may be terminated by Business Reference at any time.`,
    },
    {
      id: "user-responsibilities",
      title: "User Responsibilities",
      text: `- Provide accurate information\n-Maintain the security of your account\n- Comply with all applicable laws and regulations\n- Respect other users and businesses`,
    },
    {
      id: "business-listings",
      title: "Business Listings",
      text: `Businesses listed on our platform must:\n\n- Provide accurate business information\n- Maintain current contact details\n- Respond to customer inquiries promptly\n- Comply with all applicable laws and regulations `,
    },
    {
      id: "disclaimer",
      title: "Disclaimer",
      text: `Business Reference is provided on an "as is" and "as available" basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.`,
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      text: `In no event shall Business Reference be liable for any damages arising out of the use or inability to use the materials on our platform, even if Business Reference or a Business Reference authorized representative has been notified orally or in writing of the possibility of such damage.`,
    },
    {
      id: "changes-to-terms",
      title: "Changes to Terms",
      text: `We reserve the right to modify these terms at any time. We will notify users of any material changes to these terms.`,
    },
    {
      id: "contact-information",
      title: "Contact Information",
      text: `Questions about the Terms of Service should be sent to us at:\n\nEmail: privacy@businessreference.ca`,
    },
  ];

  const navigationList = [
    { id: "Agreement", name: "Agreement" },
    { id: "licence", name: "Use License" },
    { id: "user-responsibilities", name: "User Responsibilities" },
    { id: "business-listings", name: "Business Listings" },
    { id: "disclaimer", name: "Disclaimer" },
    { id: "limitation-of-liability", name: "Limitation of Liability" },
    { id: "changes-to-terms", name: "Changes to Terms" },
    { id: "contact-information", name: "Contact Information" },
  ];

  return (
    <div className="row">
      <div className="col-lg-8 col-xl-8">
        <div className="terms_condition_grid">
          {termsContent.map((item) => (
            <div className="grids mb30" key={item.id} id={item.id}>
              <h4>{item.title}</h4>
              {item.text.split("\n").map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="col-lg-4 col-xl-4">
        <div className="terms_condition_widget">
          <h4 className="title">Navigation</h4>
          <div className="widget_list">
            <ul className="list_details">
              {navigationList.map((link) => (
                <li key={link.id}>
                  <Link href={`#${link.id}`}>
                    <i className="fa fa-caret-right mr10"></i>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsCondions;
