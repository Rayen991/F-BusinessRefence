"use client";
import Link from "next/link";
import blogs from "../../data/blogs";
import Image from "next/image";

const Blogs = () => {
  return (
    <>
      {blogs.slice(0, 3).map((item) => (
        <div className="col-md-6 col-lg-4 col-xl-4" key={item.id}>
          <div className="for_blog feat_property">
            <div className="thumb">
              <Link href={`/blog-details/${item.id}`}>
                <Image
                  width={343}
                  height={220}
                  className="img-whp w-100 h-100 cover"
                  src={item.img}
                  alt="bh1.jpg"
                />
              </Link>
            </div>
            <div className="details">
              <div className="tc_content">
                <p className="text-thm">{item.postMeta}</p>
                <h4>
                  <Link href={`/blog-details/${item.id}`}>{item.title}</Link>
                </h4>
              </div>
              <div className="fp_footer d-flex justify-content-between align-items-center">
                <div className="fp_meta d-flex align-items-center blog-link">
                  <span className="flaticon-calendar me-2"></span>
                  <a href="#" className="me-3 text-dark blog-link">
                    January 16, 2020
                  </a>

                  {/* <Link href="/agent-v2" className="ms-2 text-dark blog-link">{item.posterName}</Link> */}
                </div>
                <div className="fp_meta d-flex align-items-center blog-link">
                  <span className="flaticon-pin me-2 "></span>
                  <a href="#" className="text-dark blog-link">
                    online (zoom)
                  </a>
                </div>
              </div>
              <style jsx>{`
                .blog-link {
                  transition: color 0.3s ease;
                }
                .blog-link:hover {
                  color: #cde724 !important;
                }
              `}</style>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Blogs;
