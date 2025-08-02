import Link from "next/link";

const Policy = () => {
  const policyContent = [
    {
      id: "introduction",
      title: "Introduction",
      text: `Business Reference ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share information about you when you use our mobile application and related services.`,
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      text: `- Personal information (name, email address, phone number)\n- Location data\n- Device information\n- Usage data`,
    },
    {
      id: "how-we-use-info",
      title: "How We Use Your Information",
      text: `- To provide and improve our services\n- To communicate with you\n- To personalize your experience\n- To ensure platform safety and security`,
    },
    {
      id: "info-sharing",
      title: "Information Sharing",
      text: `We do not sell your personal information. We may share your information with:\n\n- Service providers\n- Business partners\n- Law enforcement when required`,
    },
    {
      id: "your-rights",
      title: "Your Rights",
      text: `You have the right to:\n\n- Access your personal information\n- Correct inaccurate information\n- Request deletion of your information\n- Opt-out of certain data sharing`,
    },
    {
      id: "contact",
      title: "Contact Us",
      text: `If you have any questions about this Privacy Policy, please contact us at:\n\nEmail: privacy@businessreference.ca`,
    },
  ];

  const navigationList = [
    { id: "introduction", name: "Introduction" },
    { id: "information-we-collect", name: "Information We Collect" },
    { id: "how-we-use-info", name: "How We Use Your Information" },
    { id: "info-sharing", name: "Information Sharing" },
    { id: "your-rights", name: "Your Rights" },
    { id: "contact", name: "Contact Us" },
  ];

  return (
    <div className="row">
      <div className="col-lg-8 col-xl-8">
        <div className="terms_condition_grid">
          {policyContent.map((item) => (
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

export default Policy;
