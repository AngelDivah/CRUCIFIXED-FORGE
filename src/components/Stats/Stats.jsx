import "./Stats.css";

function Stats() {
  const stats = [
    {
      number: 8,
      suffix: "+",
      title: "Business Brands",
    },
    {
      number: 250,
      suffix: "+",
      title: "Projects Completed",
    },
    {
      number: 500,
      suffix: "+",
      title: "Happy Clients",
    },
    {
      number: 4,
      suffix: "+",
      title: "Years Experience",
    },
  ];

  return (
    <section className="stats">

      <div className="container">

        <div className="stats-header">

          <span>OUR IMPACT</span>

          <h2>
            Numbers That Speak For Us
          </h2>

        </div>

        <div className="stats-grid">

          {stats.map((item, index) => (

            <div
              className="stat-card"
              key={index}
            >

              <h2>

                {item.number}
                {item.suffix}

              </h2>

              <p>
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;