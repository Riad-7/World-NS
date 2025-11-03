import { useEffect, useState } from "react";
import NewsCard from "./newsCard";



function News() {

    const [article, setArticle] = useState([]);

    const URL = 'https://newsdata.io/api/1/latest?apikey=pub_1b85747b69b04eff8042d967f33ea89e&q=news%20English%20';

    useEffect(() => {
        fetch(URL).then(response => response.json())
            .then(response => { setArticle(response.results) });



    }, []);

    const displayNews = () => {
        if (article.length > 0) {
            return article.map((art, key) => {
                return <NewsCard news={art} key={key} />
            })
        } else {
            return <p className="text-center">Chargement des articles...</p>
        }
    }

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container">
                    <a className="navbar-brand" href="">World News Space</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="navbar-nav">
                        <p className="nav-link active" aria-current="page" href="#">News</p>
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Categories
                            </a>
                            <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                                <li><a class="dropdown-item" href="#">categorie</a></li>
                            </ul>
                        </li>
                    </div>

                </div>
            </nav>
            <div className="container mt-4 d-flex flex-wrap justify-content-around">
                {displayNews()}
            </div>


        </>

    )

}
export default News;




