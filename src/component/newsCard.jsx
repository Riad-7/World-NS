

function NewsCard({ news }) {
    return <>
        <div className="justify-content-center align-items-center">
                <div className="card my-4 mx-auto" style={{ width: "18rem", height: "35rem" }}>
                    <img src={news.image_url} className="card-img-top" />
                    <div className="card-body mh-5">
                        <h5 className="card-title fs-6">{news.title}</h5>
                        <h5 className="card-title fs-6">Caterory : {news.category[1]}</h5>
                        <p className="card-text">{news.description.slice(0-75)}</p>
                        <a href={news.link} target="_blanck" className="btn btn-primary">Visite link</a>
                    </div>
                </div>
            </div>
    </>
        


    
}

export default NewsCard;