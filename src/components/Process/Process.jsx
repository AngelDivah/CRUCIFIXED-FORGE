import "./Process.css";

function Process() {
  return (
    <section className="process">

      <span>OUR PROCESS</span>

      <h2>How We Bring Ideas To Life</h2>

      <div className="process-grid">

        <div className="process-card">
          <div className="number">01</div>
          <h3>Consultation</h3>
          <p>
            We understand your goals and requirements before
            starting any project.
          </p>
        </div>

        <div className="process-card">
          <div className="number">02</div>
          <h3>Planning</h3>
          <p>
            We carefully plan every stage to ensure the best
            possible outcome.
          </p>
        </div>

        <div className="process-card">
          <div className="number">03</div>
          <h3>Execution</h3>
          <p>
            Our team builds, designs and delivers with
            professionalism.
          </p>
        </div>

        <div className="process-card">
          <div className="number">04</div>
          <h3>Delivery</h3>
          <p>
            We deliver quality products and services while
            supporting you afterwards.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Process;