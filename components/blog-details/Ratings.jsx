const Ratings = ({ stars = 4 }) => {
  // stars is between 0 and 5
  const normalizedStars = Math.min(5, Math.max(0, stars));
  
  return (
    <>
      {[...Array(5)].map((_, index) => (
        <li className="list-inline-item" key={index}>
          <a href="#">
            <i 
              className={`fa ${index < normalizedStars ? 'fa-star' : 'fa-star-o'}`}
              style={{ color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}
            ></i>
          </a>
        </li>
      ))}
    </>
  );
};

export default Ratings;
