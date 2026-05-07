import React from 'react'

export default function Coursecart({ link, title, desc }) {

    const isYouTube = link.includes("youtube");

    return (
        <div className="col-lg-4 col-md-6 wow fadeInUp">
            <div className="course-item bg-light text-center">
                <div className="position-relative overflow-hidden">

                    {isYouTube ? (
                        <iframe
                            width="100%"
                            height="240"
                            src={link}
                            title={title}
                            frameBorder="0"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <video width="100%" height="240" controls>
                            <source src={link} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    )}

                </div>

                <div className="text-center p-4 pb-0">
                    <h3 className="mb-0">{title}</h3>
                    <p className="mb-4">{desc}</p>
                </div>
            </div>
        </div>
    )
}
