const plans = [
  {
    id: "714",
    name: "New Endowment",
    url: "https://www.licpremiumcalculator.in/lic-new-endowment-714",
  },
  {
    id: "715",
    name: "New Jeevan Anand",
    url: "https://www.licpremiumcalculator.in/lic-jeevan-anand-715",
  },
  {
    id: "720",
    name: "New Money Back · 20 years",
    url: "https://www.licpremiumcalculator.in/lic-new-moneyback-20-years-720",
  },
  {
    id: "721",
    name: "New Money Back · 25 years",
    url: "https://www.licpremiumcalculator.in/lic-new-moneyback-25-years-721",
  },
  {
    id: "733",
    name: "Jeevan Lakshya",
    url: "https://www.licpremiumcalculator.in/lic-jeevan-lakshya-733",
  },
  {
    id: "736",
    name: "Jeevan Labh",
    url: "https://www.licpremiumcalculator.in/lic-jeevan-labh-736",
  },
  {
    id: "745",
    name: "Jeevan Umang",
    url: "https://www.licpremiumcalculator.in/lic-jeevan-umang-745",
  },
  {
    id: "883",
    name: "Jeevan Utsav · Single Premium",
    url: "https://www.licpremiumcalculator.in/lic-jeevan-utsav-single-premium-plan-883",
  },
];

export default function LicPlanCalculator() {
  return (
    <div className="lic-estimator">
      <div className="lic-plan-choices">
        {plans.map((plan) => (
          <a
            className="lic-plan-choice-card"
            href={plan.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open LIC Plan ${plan.id}, ${plan.name} calculator in a new tab`}
            key={plan.id}
          >
            <span>LIC PLAN {plan.id}</span>
            <strong>{plan.name}</strong>
            <small>Open LIC calculator ↗</small>
          </a>
        ))}
      </div>
    </div>
  );
}
