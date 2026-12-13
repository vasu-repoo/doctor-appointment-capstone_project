import Banner from '../components/Banner'
import FAQAccordion from '../components/FAQAccordion'

export default function HomePage() {
  return (
    <>
      <Banner />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Here for your health</span>
            <h2>Care that fits your life</h2>
            <p>From finding a specialist to keeping your visit information together, we make the practical parts of care feel easier.</p>
          </div>
          <FAQAccordion />
        </div>
      </section>
    </>
  )
}
