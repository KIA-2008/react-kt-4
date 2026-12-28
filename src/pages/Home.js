import products from "../data/products";

function Home({ onSelectProduct }) {
  return (
    <div className="home-page">
      <div className="top-categories">
        <p>MEN</p>
        <p>WOMEN</p>
        <p>KIDS</p>
      </div>

      <div className="search-bar">
        <span>Search</span>
      </div>

      <div className="hero-section">
        <div className="hero-left">
          <h1>NEW COLLECTION</h1>
          <p>Summer 2024</p>
          <button className="go-to-shop">Go To Shop</button>
        </div>
        <div className="hero-images">
          <img src="/images/model1.jpg" alt="model1" />
          <img src="/images/model2.jpg" alt="model2" />
        </div>
        <div className="hero-arrows">
          <button>{"<"}</button>
          <button>{">"}</button>
        </div>
      </div>

      <div className="new-week">
        <div className="section-header">
          <h2>NEW THIS WEEK <span>(50)</span></h2>
          <span>See All</span>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <div key={p.id} className="product-card" onClick={() => onSelectProduct(p.id)}>
              <img src={p.image} alt={p.name} />
              <span className="plus">+</span>
              <h3>{p.name}</h3>
              <p className="price">$ {p.price}</p>
            </div>
          ))}
        </div>
        <div className="pagination-arrows">
          <button>{"<"}</button>
          <button>{">"}</button>
        </div>
      </div>

      <div className="collections">
        <h2>XIV COLLECTIONS 23-24</h2>
        <div className="filters">
          <span>Filters(+)</span>
          <span>Sorts(-)</span>
        </div>
        <div className="tabs">
          <span>(ALL)</span>
          <span>Men</span>
          <span>Women</span>
          <span>KID</span>
        </div>
        <div className="product-grid">
          {products.slice(4, 7).map((p) => (
            <div key={p.id} className="product-card" onClick={() => onSelectProduct(p.id)}>
              <img src={p.image} alt={p.name} />
              <span className="plus">+</span>
              <h3>{p.name}</h3>
              <p className="price">$ {p.price}</p>
            </div>
          ))}
        </div>
        <div className="more-btn">More</div>
      </div>

      <div className="approach">
        <h2>OUR APPROACH TO FASHION DESIGN</h2>
        <p>
          at elegant vogue , we blend creativity with craftsmanship to create
          fashion that transcends trends and stands the test of time each
          design is meticulously crafted, ensuring the highest quality
          exquisite finish
        </p>
        <div className="approach-images">
          <img src="/images/model1.jpg" alt="approach1" />
          <img src="/images/model2.jpg" alt="approach2" />
          <img src="/images/collection1.jpg" alt="approach3" />
        </div>
      </div>
    </div>
  );
}

export default Home;