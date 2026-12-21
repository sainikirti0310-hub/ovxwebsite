const shades = [
  {
    number: "01",
    name: "Nude Dream",
    colour: "#B97978",
    description: "A soft, muted nude pink.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782921/file_0000000065ec821183586d38b566626b.png",
  },
  {
    number: "02",
    name: "Espresso Nude",
    colour: "#98533D",
    description: "A warm, rich brown nude.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782679/file_00000000f1f08211a779f6451af6a975.png",
  },
  {
    number: "03",
    name: "Rose Velvet",
    colour: "#994D60",
    description: "A sophisticated rosewood shade.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782957/file_00000000a988821194249b8ee3b55d67.png",
  },
  {
    number: "04",
    name: "Ruby Code",
    colour: "#941D3B",
    description: "A bold, deep ruby red.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782922/file_0000000055748207b35dcf91f01ce563.png",
  },
  {
    number: "05",
    name: "Plum Obsession",
    colour: "#572536",
    description: "A deep, dramatic plum.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782872/file_0000000042748211a573d664972932b2.png",
  },
];

const packagingStyles = [
  {
    name: "Signature Curve",
    description: "A refined silhouette with a fluid, curved casing.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782958/file_0000000012b48211879e8b28948a3197.png",
  },
  {
    name: "Sculpted Twist",
    description: "A bold sculptural form with a distinctive chrome detail.",
    image:
      "https://res.cloudinary.com/n6pdcepj/image/upload/v1797782872/file_0000000042748211a573d664972932b2.png",
  },
];

function Lipsticks({ onAdd }) {
  return (
    <section className="lips-section" id="lips">
      <div className="lips-heading">
        <p className="lips-overline">OVX BEAUTY COLLECTION</p>
        <h2>LIPS</h2>
        <span className="lips-heading-line"></span>
      </div>

      <div className="lip-collection-banner">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783537/file_00000000356882079ae592f9ed39acfa.png"
          alt="OVX lipstick collection in five shades"
        />
        <div className="lip-banner-caption">
          <span>THE OVX LIPSTICK COLLECTION</span>
          <p>Five shades. Two signature designs.</p>
        </div>
      </div>

      <div className="lip-style-heading">
        <p>DESIGNED TO BE DISTINCTIVE</p>
        <h3>Two expressions. One signature.</h3>
      </div>

{/* LIP LINER EDITORIAL FEATURE */}

<div className="lip-liner-feature">

  <img
    className="lip-liner-background"
    src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783558/file_00000000e6c88211a241fba101e768be.png"
    alt="OVX lip liner campaign"
  />

  <div className="lip-liner-overlay"></div>

  <div className="lip-liner-content">

    <p className="lip-liner-eyebrow">
      THE ART OF DEFINITION · OVX
    </p>

    <h3>
      Define<br />
      Your <span>Expression.</span>
    </h3>

    <p className="lip-liner-description">
      Precision meets elegance.
      Create beautifully defined lips
      with your signature lip statement.
    </p>

    <div className="lip-liner-product">
      <img
        src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782701/file_0000000009588211a17ff89b3a817215.png"
        alt="OVX Lip Liner"
      />

      <div>
        <span>OVX LIP COLLECTION</span>
        <h4>Precision Lip Liner</h4>
        <p>₹1,899</p>
      </div>
    </div>

    <button
      className="lip-liner-button"
      onClick={() => onAdd('Precision Lip Liner')}
    >
      ADD TO BAG <span>+</span>
    </button>

  </div>

  <span className="lip-liner-index">LIP EDIT · 02</span>

</div>

      <div className="lip-styles">
        {packagingStyles.map((style) => (
          <article className="lip-style-card" key={style.name}>
            <div className="lip-style-image">
              <img src={style.image} alt={`OVX ${style.name} lipstick design`} />
            </div>
            <div className="lip-style-info">
              <span>OVX DESIGN SERIES</span>
              <h4>{style.name}</h4>
              <p>{style.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="lip-products-heading">
        <div>
          <p>FIND YOUR COLOUR</p>
          <h3>The shade collection</h3>
        </div>
        <span>05 SHADES</span>
      </div>

      <div className="lip-product-grid">
        {shades.map((shade) => (
          <article className="lip-product-card" key={shade.name}>
            <div className="lip-product-image">
              <img src={shade.image} alt={`OVX lipstick in ${shade.name}`} />
              <span className="lip-product-number">{shade.number}</span>
            </div>

            <div className="lip-product-info">
              <div className="lip-product-name">
                <h4>{shade.name}</h4>
                <span>OVX</span>
              </div>

              <p>{shade.description}</p>

              <div className="lip-shade-detail">
                <span
                  className="lip-shade-dot"
                  style={{ backgroundColor: shade.colour }}
                ></span>
                <span>{shade.name}</span>
              </div>

              <div className="lip-product-bottom">
                <span className="lip-price">₹1,299</span>
                <button onClick={() => onAdd(shade.name)}>
                  ADD TO BAG <span>+</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="lip-gallery">
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797783503/file_000000002f0c82078f8e07b8d158d2ff.png"
          alt="OVX lipstick pair"
        />
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782866/file_000000005b5882119ef294303aba87db.png"
          alt="OVX sculpted lipstick collection"
        />
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782848/file_00000000c5e48211a071182cf59ea1f0.png"
          alt="OVX lipstick shades"
        />
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782848/file_00000000401c8211bde79941ebf5678f.png"
          alt="OVX lipstick packaging"
        />
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782817/file_00000000e9d0821180488f7771892f38.png"
          alt="OVX lipstick range"
        />
        <img
          src="https://res.cloudinary.com/n6pdcepj/image/upload/v1797782262/8998.png"
          alt="OVX lipstick product detail"
        />
      </div>
    </section>
  );
}

export default Lipsticks;