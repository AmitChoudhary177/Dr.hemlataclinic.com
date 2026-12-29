
import React from "react";

const servicesData = {
  "acne-scars": {
    category: "SKIN CARE",
    title: "Acne Scar Care",
    subtitle: "Understand and improve the appearance of acne scars.",
    intro: "Acne scars can remain even after active acne has healed. Their appearance and depth vary from person to person. A proper skin assessment helps identify suitable care options.",
    symptoms: ["Small pits or depressions", "Uneven skin texture", "Raised or thickened scars", "Dark marks after acne"],
    causes: ["Inflammation from acne", "Picking or squeezing pimples", "Delayed acne treatment", "Individual skin healing response"],
    treatments: ["Skin assessment and consultation", "Selected chemical peel procedures", "Microneedling where suitable", "Other dermatologist-recommended procedures"],
    tips: ["Avoid picking or squeezing acne.", "Use sunscreen regularly.", "Follow a gentle skincare routine.", "Seek advice for persistent acne."]
  },
  "pigmentation": {
    category: "SKIN CARE",
    title: "Pigmentation & Melasma",
    subtitle: "Care for uneven skin tone and dark patches.",
    intro: "Pigmentation refers to areas of skin that appear darker than the surrounding skin. Melasma commonly appears as brown or grey-brown patches, particularly on the face. The right approach depends on its cause and skin type.",
    symptoms: ["Brown or dark patches", "Uneven skin tone", "Dark spots on cheeks or forehead", "Pigmentation around the upper lip"],
    causes: ["Sun and visible light exposure", "Hormonal changes", "Post-acne marks or inflammation", "Certain medicines or skin irritation"],
    treatments: ["Skin and pigmentation assessment", "Doctor-recommended topical care", "Selected chemical peel procedures", "Other suitable treatment options after consultation"],
    tips: ["Use broad-spectrum SPF 30 or higher sunscreen.", "Reapply sunscreen as advised.", "Avoid harsh home remedies.", "Use gentle skincare products."]
  },
  "skin-allergy": {
    category: "SKIN CARE",
    title: "Skin Allergy & Eczema",
    subtitle: "Care for itchy, dry and irritated skin.",
    intro: "Skin allergy and eczema can cause redness, itching, dryness and inflammation. Different conditions may look similar, so identifying the trigger and type of rash is important before choosing treatment.",
    symptoms: ["Itching or irritation", "Red or inflamed patches", "Dry or flaky skin", "Recurring rashes"],
    causes: ["Contact with irritating substances", "Fragrances or skincare products", "Environmental triggers", "Individual skin and immune factors"],
    treatments: ["Skin condition assessment", "Trigger identification", "Suitable moisturising routine", "Appropriate treatment recommended after consultation"],
    tips: ["Use fragrance-free gentle products.", "Avoid scratching affected areas.", "Choose lukewarm water for bathing.", "Keep the skin moisturised."]
  },
  "psoriasis": {
    category: "SKIN CARE",
    title: "Psoriasis Care",
    subtitle: "Understand and manage recurring scaly skin patches.",
    intro: "Psoriasis is a long-term inflammatory skin condition that can cause thick, scaly patches. It may affect different areas of the body and can have periods of improvement and flare-ups.",
    symptoms: ["Thick or raised skin patches", "White or silvery scales", "Dryness and itching", "Cracked or uncomfortable skin"],
    causes: ["Immune system-related inflammation", "Genetic tendency", "Certain infections or triggers", "Stress and skin injury may contribute to flare-ups"],
    treatments: ["Clinical assessment", "Suitable topical treatment", "Moisturising and skin-care guidance", "Further treatment based on severity"],
    tips: ["Avoid picking or removing scales forcefully.", "Keep skin moisturised.", "Identify possible flare-up triggers.", "Follow the recommended care plan."]
  },
  "hair-fall": {
    category: "HAIR CARE",
    title: "Hair Fall & Hair Loss",
    subtitle: "Understand the causes behind hair thinning and hair fall.",
    intro: "Hair fall can occur for many reasons, including genetics, nutritional factors, hormonal changes, stress and certain health conditions. Identifying the underlying cause is an important first step.",
    symptoms: ["Increased hair shedding", "Visible scalp or thinning", "Receding hairline", "Patchy hair loss"],
    causes: ["Genetic hair thinning", "Stress or recent illness", "Nutritional deficiencies", "Hormonal or thyroid-related factors"],
    treatments: ["Hair and scalp assessment", "Medical history review", "Investigations if clinically required", "Suitable treatment options after evaluation"],
    tips: ["Eat a balanced diet with adequate protein.", "Avoid very tight hairstyles.", "Use gentle hair-care products.", "Avoid starting supplements without proper advice."]
  },
  "scalp-care": {
    category: "HAIR CARE",
    title: "Dandruff & Scalp Care",
    subtitle: "Care for flaky, itchy and uncomfortable scalp.",
    intro: "Dandruff and scalp concerns can cause visible flakes, itching and irritation. The cause may vary, so scalp assessment helps guide an appropriate care routine.",
    symptoms: ["White or yellowish flakes", "Itchy scalp", "Scalp dryness or oiliness", "Redness or irritation"],
    causes: ["Seborrhoeic dermatitis", "Scalp sensitivity", "Skin conditions such as psoriasis", "Certain hair-care products"],
    treatments: ["Scalp condition assessment", "Suitable medicated shampoo guidance", "Personalised scalp-care routine", "Further treatment when required"],
    tips: ["Wash your scalp regularly as appropriate.", "Avoid scratching.", "Do not apply irritating home remedies.", "Use products suitable for your scalp."]
  },
  "nail-care": {
    category: "NAIL CARE",
    title: "Nail Care",
    subtitle: "Understand changes in nail colour, shape and texture.",
    intro: "Nail changes can occur due to injury, infection, skin conditions or other health-related factors. Proper evaluation helps identify the reason and suitable next steps.",
    symptoms: ["Discolouration", "Brittle or splitting nails", "Thickened nails", "Changes in nail shape or texture"],
    causes: ["Repeated nail injury", "Fungal or other infections", "Skin conditions", "Certain nutritional or health-related factors"],
    treatments: ["Nail examination", "Testing when clinically required", "Appropriate treatment based on diagnosis", "Nail-care guidance"],
    tips: ["Keep nails clean and dry.", "Avoid biting or picking nails.", "Do not share nail tools.", "Avoid self-treating persistent nail changes."]
  },
  "warts-moles": {
    category: "SKIN CARE",
    title: "Warts & Mole Evaluation",
    subtitle: "Professional assessment of skin growths and changing moles.",
    intro: "Warts are commonly caused by a viral infection, while moles are collections of pigment-producing cells. New, changing, bleeding or unusual skin growths should be medically assessed.",
    symptoms: ["Small raised skin growths", "Rough or thickened bumps", "New or changing moles", "Changes in colour, size or shape"],
    causes: ["Viral infection in the case of warts", "Natural development of moles", "Genetic factors", "Sun exposure can influence some skin changes"],
    treatments: ["Clinical examination", "Dermoscopy or further evaluation if indicated", "Suitable wart treatment options", "Referral or biopsy if medically necessary"],
    tips: ["Never cut or burn a growth at home.", "Avoid picking warts.", "Monitor changing moles.", "Seek prompt assessment for bleeding or rapidly changing spots."]
  }
};

export default function ServiceDetails() {
  const slug = window.location.pathname.split("/").filter(Boolean).pop();
  const service = servicesData[slug];

  if (!service) {
    return <section className="service-detail"><h1>Service Not Found</h1><a href="/">Go to Home</a></section>;
  }

  return (
    <div className="service-detail">
      <section className="service-detail-hero">
        <span className="service-detail-label">{service.category}</span>
        <h1>{service.title}</h1>
        <p>{service.subtitle}</p>
        <a href="tel:+919518018198" className="service-detail-btn">Book a Consultation</a>
      </section>

      <section className="service-detail-section">
        <span className="service-detail-label">OVERVIEW</span>
        <h2>Understanding <span>{service.title}</span></h2>
        <p>{service.intro}</p>
      </section>

      <section className="service-detail-grid">
        <div className="service-detail-card">
          <h2>Common Signs & Symptoms</h2>
          <ul>{service.symptoms.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
        <div className="service-detail-card">
          <h2>Possible Causes</h2>
          <ul>{service.causes.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
        <div className="service-detail-card">
          <h2>Care & Treatment Options</h2>
          <ul>{service.treatments.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
        <div className="service-detail-card">
          <h2>Helpful Care Tips</h2>
          <ul>{service.tips.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="service-detail-cta">
        <span className="service-detail-label">DR. HEMLATA SKIN & HAIR CLINIC</span>
        <h2>Take the First Step Towards Better Skin & Hair Care</h2>
        <p>Book a consultation to discuss your concerns and understand suitable care options.</p>
        <a href="tel:+919518018198" className="service-detail-btn">Call +91 95180 18198</a>
      </section>

      <p className="service-detail-note">
        Note: This information is for general educational purposes only. Diagnosis and treatment depend on individual assessment. No treatment or result is guaranteed.
      </p>
    </div>
  );
}
