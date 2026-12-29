
import React from "react";

const servicesData = {
  "acne-care": {
    category: "SKIN CARE",
    title: "Acne & Pimple Care",
    subtitle: "Understand your acne and explore suitable skin-care options.",
    intro: "Acne is a common skin condition that can cause pimples, blackheads, whiteheads and inflamed bumps. Its causes and severity vary from person to person. A proper skin assessment helps determine suitable care.",
    symptoms: ["Whiteheads and blackheads", "Red or inflamed pimples", "Painful bumps or cysts", "Recurring breakouts"],
    causes: ["Excess oil production", "Blocked hair follicles", "Hormonal changes", "Bacteria and inflammation"],
    treatments: ["Skin assessment", "Doctor-recommended topical care", "Suitable acne treatments", "Follow-up and skin-care guidance"],
    tips: ["Cleanse your face gently.", "Avoid squeezing pimples.", "Use non-comedogenic products.", "Apply sunscreen regularly."]
  },
  "acne-scars": {
    category: "SKIN CARE",
    title: "Acne Scar Care",
    subtitle: "Explore options for improving the appearance of acne scars.",
    intro: "Acne scars can remain after active acne has healed. They may appear as depressions, raised marks or changes in skin colour. Treatment depends on scar type and skin condition.",
    symptoms: ["Small pits or depressions", "Uneven skin texture", "Raised or thickened scars", "Dark marks after acne"],
    causes: ["Inflammation from acne", "Picking or squeezing pimples", "Severe or persistent acne", "Individual skin healing response"],
    treatments: ["Scar assessment", "Selected chemical peels", "Microneedling where suitable", "Other procedures based on evaluation"],
    tips: ["Avoid picking your skin.", "Control active acne early.", "Use sunscreen regularly.", "Follow professional skin-care advice."]
  },
  "pigmentation": {
    category: "SKIN CARE",
    title: "Pigmentation & Melasma",
    subtitle: "Care for uneven skin tone and dark patches.",
    intro: "Pigmentation refers to areas of skin that appear darker than the surrounding skin. Melasma commonly causes brown or grey-brown patches, particularly on the face. A skin assessment helps identify suitable options.",
    symptoms: ["Brown or dark patches", "Uneven skin tone", "Dark spots on cheeks", "Pigmentation around the upper lip"],
    causes: ["Sun exposure", "Hormonal changes", "Post-acne marks", "Skin irritation or inflammation"],
    treatments: ["Pigmentation assessment", "Doctor-recommended topical care", "Selected chemical peels", "Other suitable options after evaluation"],
    tips: ["Use broad-spectrum SPF 30 or higher.", "Reapply sunscreen as advised.", "Avoid harsh home remedies.", "Follow a gentle skin-care routine."]
  },
  "skin-allergy": {
    category: "SKIN CARE",
    title: "Skin Allergy & Eczema",
    subtitle: "Care for itchy, dry and irritated skin.",
    intro: "Skin allergy and eczema can cause redness, itching, dryness and inflammation. Different conditions may look similar, so identifying the trigger and type of rash is important.",
    symptoms: ["Itching or irritation", "Red or inflamed patches", "Dry or flaky skin", "Recurring rashes"],
    causes: ["Contact with irritants", "Fragrances and skincare products", "Environmental triggers", "Individual skin sensitivity"],
    treatments: ["Skin condition assessment", "Trigger identification", "Suitable moisturising routine", "Treatment based on diagnosis"],
    tips: ["Choose gentle fragrance-free products.", "Avoid scratching affected areas.", "Use lukewarm water.", "Keep your skin moisturised."]
  },
  "psoriasis": {
    category: "SKIN CARE",
    title: "Psoriasis Care",
    subtitle: "Understand and manage recurring scaly skin patches.",
    intro: "Psoriasis is a chronic inflammatory skin condition that may cause thick, scaly patches. It can affect different areas of the body and may have periods of improvement and flare-ups.",
    symptoms: ["Raised skin patches", "White or silvery scales", "Dryness and itching", "Cracked or uncomfortable skin"],
    causes: ["Immune-related inflammation", "Genetic tendency", "Certain infections or triggers", "Stress may contribute to flare-ups"],
    treatments: ["Clinical skin assessment", "Suitable topical treatment", "Moisturising guidance", "Further care based on severity"],
    tips: ["Keep skin moisturised.", "Avoid removing scales forcefully.", "Identify possible triggers.", "Follow the recommended care plan."]
  },
  "hair-fall": {
    category: "HAIR CARE",
    title: "Hair Fall & Hair Loss",
    subtitle: "Understand the causes behind hair thinning and hair fall.",
    intro: "Hair fall can occur for many reasons, including genetics, nutritional factors, hormonal changes, stress and certain health conditions. Identifying the underlying cause is an important first step.",
    symptoms: ["Increased hair shedding", "Visible scalp or thinning", "Receding hairline", "Patchy hair loss"],
    causes: ["Genetic hair thinning", "Stress or recent illness", "Nutritional deficiencies", "Hormonal or thyroid-related factors"],
    treatments: ["Hair and scalp assessment", "Medical history review", "Tests if clinically required", "Suitable treatment after evaluation"],
    tips: ["Eat a balanced diet with adequate protein.", "Avoid very tight hairstyles.", "Use gentle hair-care products.", "Avoid unnecessary supplements."]
  },
  "scalp-care": {
    category: "HAIR CARE",
    title: "Dandruff & Scalp Care",
    subtitle: "Care for flaky, itchy and uncomfortable scalp.",
    intro: "Dandruff and scalp concerns can cause visible flakes, itching and irritation. The cause may vary, so a scalp assessment helps guide an appropriate care routine.",
    symptoms: ["White or yellowish flakes", "Itchy scalp", "Scalp dryness or oiliness", "Redness or irritation"],
    causes: ["Seborrhoeic dermatitis", "Scalp sensitivity", "Conditions such as psoriasis", "Certain hair-care products"],
    treatments: ["Scalp condition assessment", "Suitable shampoo guidance", "Personalised scalp-care routine", "Further treatment when required"],
    tips: ["Wash your scalp regularly as appropriate.", "Avoid scratching.", "Avoid irritating home remedies.", "Use products suited to your scalp."]
  },
  "nail-care": {
    category: "NAIL CARE",
    title: "Nail Care",
    subtitle: "Understand changes in nail colour, shape and texture.",
    intro: "Nail changes can occur due to injury, infection, skin conditions or other health-related factors. Proper evaluation helps identify the reason and suitable next steps.",
    symptoms: ["Nail discolouration", "Brittle or splitting nails", "Thickened nails", "Changes in nail shape"],
    causes: ["Repeated nail injury", "Fungal or other infections", "Skin conditions", "Certain nutritional or health factors"],
    treatments: ["Nail examination", "Testing when required", "Treatment based on diagnosis", "Nail-care guidance"],
    tips: ["Keep nails clean and dry.", "Avoid biting or picking nails.", "Do not share nail tools.", "Seek advice for persistent changes."]
  },
  "warts-moles": {
    category: "SKIN CARE",
    title: "Warts & Mole Evaluation",
    subtitle: "Professional assessment of skin growths and changing moles.",
    intro: "Warts are commonly caused by a viral infection, while moles are collections of pigment-producing cells. New, changing, bleeding or unusual skin growths should be medically assessed.",
    symptoms: ["Small raised skin growths", "Rough or thickened bumps", "New or changing moles", "Changes in colour or shape"],
    causes: ["Viral infection in warts", "Natural development of moles", "Genetic factors", "Sun exposure can influence some skin changes"],
    treatments: ["Clinical examination", "Dermoscopy if indicated", "Suitable wart treatment options", "Biopsy or referral if medically necessary"],
    tips: ["Never cut or burn a growth at home.", "Avoid picking warts.", "Monitor changing moles.", "Seek prompt assessment for bleeding or rapid changes."]
  },
  "skin-infections": {
    category: "SKIN CARE",
    title: "Skin Infection Evaluation",
    subtitle: "Assessment of common skin infections and related concerns.",
    intro: "Skin infections may be caused by bacteria, fungi or viruses. They can affect different parts of the body and may cause redness, itching, swelling, scaling or discomfort. Correct diagnosis is important for suitable care.",
    symptoms: ["Redness or swelling", "Itching or irritation", "Scaling or peeling", "Painful bumps or skin changes"],
    causes: ["Bacterial infections", "Fungal infections", "Viral infections", "Skin damage or exposure to infectious organisms"],
    treatments: ["Clinical skin examination", "Tests when clinically needed", "Appropriate treatment based on infection type", "Follow-up if required"],
    tips: ["Keep affected areas clean and dry.", "Avoid sharing personal towels.", "Do not use leftover medicines.", "Seek medical advice if symptoms spread."]
  },
  "anti-ageing": {
    category: "SKIN CARE",
    title: "Anti-Ageing Consultation",
    subtitle: "Explore personalised care for changing skin concerns.",
    intro: "Skin changes naturally with age. Fine lines, uneven tone, dryness and reduced skin elasticity may develop over time. A consultation helps understand individual concerns and suitable skin-care options.",
    symptoms: ["Fine lines and wrinkles", "Uneven skin tone", "Dryness and rough texture", "Changes in skin firmness"],
    causes: ["Natural ageing", "Sun exposure", "Lifestyle and environmental factors", "Changes in collagen and skin elasticity"],
    treatments: ["Skin assessment", "Personalised skincare guidance", "Selected peel or other procedures where suitable", "Preventive skin-care planning"],
    tips: ["Use sunscreen every day.", "Maintain a gentle skincare routine.", "Stay hydrated.", "Avoid smoking and excessive sun exposure."]
  },
  "chemical-peels": {
    category: "SKIN TREATMENTS",
    title: "Chemical Peels",
    subtitle: "Understand professional exfoliation and skin renewal options.",
    intro: "Chemical peels use selected chemical solutions to exfoliate the skin. Depending on the peel and individual skin condition, they may be considered for certain concerns such as uneven tone, acne or rough texture.",
    symptoms: ["Uneven skin tone", "Certain types of pigmentation", "Some acne-related concerns", "Rough skin texture"],
    causes: ["Sun-related skin changes", "Acne and post-acne marks", "Accumulation of dead skin cells", "Individual skin characteristics"],
    treatments: ["Skin suitability assessment", "Selection of an appropriate peel", "Procedure by a qualified professional", "Aftercare and follow-up guidance"],
    tips: ["Avoid self-administering chemical peels.", "Follow aftercare instructions.", "Use sunscreen as advised.", "Report unusual irritation promptly."]
  },
  "laser-treatments": {
    category: "SKIN TREATMENTS",
    title: "Laser Treatments",
    subtitle: "Explore professional laser-based skin treatment options.",
    intro: "Laser treatments use focused light energy for selected skin concerns. The appropriate procedure depends on the concern, skin type, medical history and professional assessment.",
    symptoms: ["Selected pigmentation concerns", "Certain unwanted hair concerns", "Some scar or texture concerns", "Other concerns suitable for laser assessment"],
    causes: ["Individual skin characteristics", "Hair growth patterns", "Sun-related skin changes", "Specific skin conditions"],
    treatments: ["Consultation and skin assessment", "Suitability and risk evaluation", "Appropriate laser procedure if indicated", "Aftercare and follow-up"],
    tips: ["Avoid tanning before treatment as advised.", "Follow pre- and post-treatment guidance.", "Use sun protection.", "Disclose medicines and medical history."]
  },
  "consultation": {
    category: "CONSULTATION",
    title: "Skin & Hair Consultation",
    subtitle: "Start with an assessment of your skin and hair concerns.",
    intro: "Skin and hair concerns can have different underlying causes. A consultation helps review your concerns, medical history and current routine so that suitable next steps can be discussed.",
    symptoms: ["Acne or recurring breakouts", "Pigmentation or skin irritation", "Hair fall or scalp concerns", "Nail or other skin changes"],
    causes: ["Lifestyle factors", "Hormonal changes", "Genetic factors", "Skin, scalp or health-related conditions"],
    treatments: ["Discussion of your concerns", "Skin and hair assessment", "Tests if clinically indicated", "Personalised care recommendations"],
    tips: ["Share your medical history.", "Bring details of current medicines.", "Mention previous treatments.", "Ask questions about the proposed care plan."]
  }
};

export default function ServiceDetails() {
  const slug = window.location.pathname.split("/").filter(Boolean).pop();
  const service = servicesData[slug];

  if (!service) {
    return (
      <section className="service-detail">
        <h1>Service Not Found</h1>
        <a href="/">Go to Home</a>
      </section>
    );
  }

  return (
    <div className="service-detail">
      <section className="service-detail-hero">
        <span className="service-detail-label">{service.category}</span>
        <h1>{service.title}</h1>
        <p>{service.subtitle}</p>
        <a href="tel:+919518018198" className="service-detail-btn">
          Book a Consultation
        </a>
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
        <h2>Your Skin & Hair Care Journey Starts Here</h2>
        <p>Discuss your concerns and understand suitable care options.</p>
        <a href="tel:+919518018198" className="service-detail-btn">
          Call +91 95180 18198
        </a>
      </section>

      <p className="service-detail-note">
        Note: This information is for general educational purposes only.
        Diagnosis and treatment depend on individual assessment.
        No treatment or result is guaranteed.
      </p>
    </div>
  );
}
