// import BreadCrumb from "../common/BreadCrumb";

// const BreadCrumbBlog = () => {
//   return (
//     <div className="breadcrumb_content style2">
//       <BreadCrumb title="Agency Single" />
//       <h2 className="breadcrumb_title">Agency Single</h2>
//     </div>
//   );
// };

// export default BreadCrumbBlog;
import Link from "next/link";

const BreadCrumb2 = ({ companyName = "Agency Details" }) => {
  return (
    <div className="breadcrumb_content style2 mb30-991">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link href="/">Home</Link>
        </li>
        <li className="breadcrumb-item">
          <Link href="/agencies">Agencies</Link>
        </li>
        <li className="breadcrumb-item active" aria-current="page">
          {companyName}
        </li>
      </ol>
      <h2 className="breadcrumb_title">{companyName}</h2>
    </div>
  );
};

export default BreadCrumb2;
