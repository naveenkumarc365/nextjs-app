export default function Loading() {
  return (
    <article
      className="book-detail"
      aria-busy="true"
      aria-label="Loading book details"
    >
      <div className="detail-cover skeleton" aria-hidden="true" />
      <div aria-hidden="true">
        <div className="line wide skeleton" />
        <div className="description">
          <div className="line skeleton" />
          <div className="line skeleton" style={{ width: "88%" }} />
          <div className="line skeleton" style={{ width: "68%" }} />
        </div>
        <ul className="subjects">
          <li className="skeleton" style={{ width: "4.5rem", height: "1.65rem" }} />
          <li className="skeleton" style={{ width: "5.5rem", height: "1.65rem" }} />
          <li className="skeleton" style={{ width: "4rem", height: "1.65rem" }} />
          <li className="skeleton" style={{ width: "6rem", height: "1.65rem" }} />
        </ul>
        <div className="back line skeleton" style={{ width: "8rem" }} />
      </div>
    </article>
  )
}
