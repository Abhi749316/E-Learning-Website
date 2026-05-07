import React from 'react'

export default function Onebook({ book }) {

  const image = book.volumeInfo?.imageLinks?.thumbnail ||
  "https://via.placeholder.com/128x180.png?text=No+Image";

  const title = book.volumeInfo?.title || "No Title";

  const sale = book.saleInfo?.saleability;

  return (
    <div className="card shadow-sm bookCart text-center">

      <img
        src={image}
        className="card-img-top pt-3"
        alt={title}
        style={{ height: "200px", objectFit: "contain" }}
      />

      <div className="card-body">

        <h6
          className="card-title"
          style={{ color: "red", minHeight: "40px" }}
        >
          {title}
        </h6>

        <h6>{sale}</h6>

        {sale === "FREE" ? (
          <a
            href={book.accessInfo?.pdf?.downloadLink || "#"}
            className="btn btn-success btn-sm"
          >
            Download PDF
          </a>
        ) : (
          <a
            href={book.saleInfo?.buyLink}
            className="btn btn-info btn-sm"
          >
            Buy Now
          </a>
        )}

      </div>

    </div>
  )
}