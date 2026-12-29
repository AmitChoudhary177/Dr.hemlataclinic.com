
import React from "react";

const machines = {
  "skin-analyzer": {
    name: "Skin Analyzer",
    category: "ADVANCED SKIN ANALYSIS",
    tagline: "Understand Your Skin. Make Informed Care Decisions.",
    intro: "A skin analyzer is a consultation-support tool that can help assess visible skin characteristics. Depending on the device, it may provide information about skin texture, oiliness, pores, pigmentation and hydration.",
    uses: ["Assessment of visible skin characteristics", "Review of skin texture and pores", "Supporting personalised skincare discussions", "Monitoring selected skin changes over time"],
    process: ["Discuss your skin concerns", "Cleanse the skin if required", "Capture images or measurements using the device", "Review findings with the clinician"],
    benefits: ["Supports a structured skin assessment", "Helps explain visible skin concerns", "Can support treatment planning"],
    safety: "Results depend on the device and testing conditions. A skin analyzer does not replace a clinical examination or medical diagnosis."
  },
  "dermatoscope": {
    name: "Dermatoscope",
    category: "SKIN EXAMINATION",
    tagline: "A Closer Look at Skin Features.",
    intro: "A dermatoscope is a handheld examination device that magnifies skin structures and may use specialised lighting. Clinicians use dermoscopy to examine selected moles, spots and other skin lesions more closely.",
    uses: ["Closer examination of moles", "Assessment of selected skin lesions", "Review of pigment patterns", "Supporting decisions about further evaluation"],
    process: ["Discuss the skin concern", "Examine the relevant skin area", "Use the dermatoscope to view skin structures", "Decide whether monitoring or further tests are needed"],
    benefits: ["Provides magnified visual details", "Supports clinical assessment", "May help identify lesions requiring further evaluation"],
    safety: "Dermoscopy is an assessment aid, not a guarantee that a lesion is harmless. Changing, bleeding or suspicious lesions need appropriate medical evaluation."
  },
  "trichoscope": {
    name: "Trichoscope",
    category: "HAIR & SCALP ANALYSIS",
    tagline: "Explore Hair and Scalp Health More Closely.",
    intro: "A trichoscope is a magnification-based tool used to examine hair shafts and scalp features. It can support the assessment of hair thinning, scalp conditions and selected hair-loss patterns.",
    uses: ["Examination of hair shafts", "Scalp surface assessment", "Review of hair density patterns", "Supporting hair-loss evaluation"],
    process: ["Discuss hair and scalp history", "Examine selected scalp areas", "Capture magnified views if supported", "Review findings and suitable next steps"],
    benefits: ["Provides a closer view of scalp features", "Supports structured hair assessment", "Can help monitor selected changes"],
    safety: "Trichoscopy is one part of a hair-loss assessment. It does not independently identify every cause of hair fall."
  },
  "woods-lamp": {
    name: "Wood's Lamp",
    category: "SKIN EXAMINATION",
    tagline: "Specialised Light for Selected Skin Assessments.",
    intro: "A Wood's lamp emits long-wave ultraviolet A light and is used in a darkened setting to examine certain skin conditions. Some skin changes and organisms may show characteristic fluorescence.",
    uses: ["Assessment of selected pigment changes", "Supporting evaluation of certain infections", "Examination of selected skin conditions", "Providing additional visual information"],
    process: ["Explain the skin concern", "Prepare the examination area", "Examine the skin under suitable lighting conditions", "Interpret findings alongside clinical assessment"],
    benefits: ["Non-invasive examination method", "Can provide additional visual clues", "May support further clinical evaluation"],
    safety: "Not all skin conditions fluoresce. Findings must be interpreted by a qualified clinician and may require other tests."
  },
  "hydra-facial": {
    name: "Hydra Facial Machine",
    category: "SKIN REJUVENATION",
    tagline: "A Step-Based Approach to Skin Cleansing and Hydration.",
    intro: "HydraFacial-style systems are designed to combine selected cleansing, exfoliation, extraction and hydration steps. Exact functions vary by device and its approved accessories.",
    uses: ["Selected facial cleansing procedures", "Gentle exfoliation", "Removal of surface impurities", "Hydration-focused facial care"],
    process: ["Skin suitability assessment", "Cleanse and exfoliate as appropriate", "Perform selected device-based steps", "Apply suitable finishing skincare"],
    benefits: ["Combines several facial-care steps", "Can leave skin feeling refreshed", "Treatment can be adapted to skin needs"],
    safety: "Suitability depends on skin sensitivity and medical history. Active irritation, infection or certain skin conditions may require postponing treatment."
  },
  "diode-laser": {
    name: "Diode Laser",
    category: "LASER TECHNOLOGY",
    tagline: "Explore Professional Laser Hair Reduction.",
    intro: "Diode laser systems use selected wavelengths of light and are commonly used for long-term hair reduction. Device settings and suitability depend on skin tone, hair characteristics and the specific equipment.",
    uses: ["Professional hair reduction", "Assessment of suitable treatment areas", "Treatment planning for different body areas", "Monitoring response over sessions"],
    process: ["Review medical and hair history", "Assess skin tone and hair characteristics", "Discuss preparation and protective eyewear", "Perform treatment using appropriate settings"],
    benefits: ["Targets selected hair follicles", "Can provide long-term hair reduction", "Treatment plans are tailored to the individual"],
    safety: "Possible effects include temporary redness, swelling or pigment changes. Burns and eye injury are risks if treatment is not performed correctly. Professional assessment is essential."
  },
  "q-switched-laser": {
    name: "Q-Switched Laser",
    category: "LASER TECHNOLOGY",
    tagline: "Targeted Light Technology for Selected Pigment Concerns.",
    intro: "Q-switched lasers deliver energy in very short pulses. Certain systems are used for selected pigmented lesions and tattoo ink, depending on wavelength, settings and clinical indication.",
    uses: ["Assessment of selected pigmented lesions", "Selected tattoo removal procedures", "Evaluation of suitable pigmentation concerns", "Treatment planning based on skin type"],
    process: ["Examine the skin concern", "Confirm whether laser treatment is appropriate", "Discuss expected response and risks", "Perform treatment with suitable eye protection"],
    benefits: ["Delivers short, controlled energy pulses", "Different wavelengths serve different purposes", "Can be selected for specific indications"],
    safety: "Not every dark spot is suitable for laser treatment. Pigmented lesions should be assessed first. Temporary redness, blistering and pigment changes are possible."
  },
  "co2-laser": {
    name: "CO2 Fractional Laser",
    category: "LASER TECHNOLOGY",
    tagline: "Precision-Based Resurfacing for Selected Skin Concerns.",
    intro: "Fractional CO2 laser systems create controlled microscopic treatment zones in the skin. They may be considered for selected scars, texture concerns and resurfacing procedures.",
    uses: ["Selected acne scar concerns", "Certain skin texture irregularities", "Selected resurfacing procedures", "Treatment planning after skin assessment"],
    process: ["Detailed skin assessment", "Discuss preparation and downtime", "Perform the procedure using suitable settings", "Follow a supervised recovery and aftercare plan"],
    benefits: ["Targets selected areas of skin", "May improve some scar and texture concerns", "Treatment can be adjusted to clinical needs"],
    safety: "This procedure can involve downtime and risks including redness, infection, scarring and changes in pigmentation. It is not suitable for everyone."
  },
  "ipl": {
    name: "IPL Machine",
    category: "LIGHT-BASED TECHNOLOGY",
    tagline: "Intense Pulsed Light for Selected Skin Concerns.",
    intro: "Intense Pulsed Light (IPL) uses broad-spectrum pulses of light rather than a single laser wavelength. Depending on the system, it may be used for selected pigmentation, redness or hair-reduction indications.",
    uses: ["Selected pigmentation concerns", "Certain redness and vascular concerns", "Selected hair-reduction procedures", "Light-based skin treatment planning"],
    process: ["Review skin type and medical history", "Check suitability for IPL", "Use appropriate eye protection", "Perform the procedure with suitable settings"],
    benefits: ["Uses controlled pulses of light", "Different filters target different indications", "May address selected cosmetic concerns"],
    safety: "IPL can cause burns, blistering and pigment changes, particularly on unsuitable skin types or tanned skin. Professional assessment is necessary."
  },
  "rf-microneedling": {
    name: "RF Microneedling",
    category: "SKIN REJUVENATION",
    tagline: "Combining Microneedling with Radiofrequency Energy.",
    intro: "RF microneedling combines fine needles with radiofrequency energy delivered into selected skin layers. It may be considered for certain texture, scar and skin-firmness concerns.",
    uses: ["Selected acne scar concerns", "Skin texture assessment", "Certain skin-firmness concerns", "Individualised treatment planning"],
    process: ["Review medical history and skin condition", "Discuss suitability and expected downtime", "Perform treatment with appropriate settings", "Follow post-procedure care instructions"],
    benefits: ["Combines two treatment technologies", "Can be tailored to selected areas", "May support improvement in certain skin concerns"],
    safety: "Possible risks include redness, swelling, infection, burns and pigment changes. It should only be performed by appropriately trained professionals."
  },
  "led-therapy": {
    name: "LED Phototherapy",
    category: "LIGHT-BASED SKIN CARE",
    tagline: "Selected Light Wavelengths for Skin Care Support.",
    intro: "LED phototherapy uses specific wavelengths of visible light. Depending on the device and indication, different light settings may be used as an adjunct to selected skin-care plans.",
    uses: ["Adjunctive acne-care plans", "Selected skin-care procedures", "Supporting certain post-treatment routines", "Individualised light-based care"],
    process: ["Discuss skin concerns", "Review suitability and device instructions", "Use the selected light setting with eye protection as needed", "Review response and further care"],
    benefits: ["Non-invasive treatment approach", "Does not use ultraviolet light in standard visible-light LED systems", "May complement selected skin-care plans"],
    safety: "Evidence and results vary by condition and device. Eye protection and review of photosensitivity or medicines are important."
  },
  "electrocautery": {
    name: "Electrocautery Unit",
    category: "CLINICAL PROCEDURE TECHNOLOGY",
    tagline: "Controlled Heat-Based Technology for Selected Procedures.",
    intro: "Electrocautery equipment uses heat generated by electrical energy to perform selected clinical procedures. The exact use depends on the device type and clinician's assessment.",
    uses: ["Selected minor skin procedures", "Management of certain superficial lesions", "Selected tissue procedures", "Clinical procedure support"],
    process: ["Examine the area and confirm the diagnosis", "Discuss the procedure and alternatives", "Perform the procedure with appropriate precautions", "Provide wound-care instructions"],
    benefits: ["Allows controlled heat-based action", "Can be used for selected clinical indications", "Procedure is planned according to the individual case"],
    safety: "Risks may include pain, burns, infection, scarring and pigment changes. Suspicious lesions must be appropriately evaluated before removal."
  },
  "cryotherapy": {
    name: "Cryotherapy Equipment",
    category: "CLINICAL PROCEDURE TECHNOLOGY",
    tagline: "Controlled Cold Treatment for Selected Skin Lesions.",
    intro: "Cryotherapy uses very cold substances, commonly liquid nitrogen in dermatology, to freeze selected skin lesions. It may be considered for certain benign lesions after clinical assessment.",
    uses: ["Selected common warts", "Certain benign skin lesions", "Selected precancerous lesions when appropriate", "Clinical treatment planning"],
    process: ["Examine and identify the lesion", "Discuss suitability and possible effects", "Apply controlled freezing when indicated", "Provide aftercare and follow-up advice"],
    benefits: ["Can treat selected lesions without surgical excision", "Often performed as an outpatient procedure", "Treatment is targeted to the selected area"],
    safety: "Temporary pain, blistering and pigment changes can occur. Scarring is possible. Not every lesion should be frozen, especially one that has not been properly diagnosed."
  }
};

const faqs = [
  {
    q: "Is every machine suitable for every patient?",
    a: "No. Suitability depends on the skin or hair concern, medical history, skin type and clinical assessment."
  },
  {
    q: "Will I need a consultation before treatment?",
    a: "A consultation is recommended to understand your concern, discuss options and review possible risks."
  },
  {
    q: "Are results guaranteed?",
    a: "No treatment can guarantee a particular result. Outcomes vary between individuals and depend on several factors."
  }
];

export default function MachineDetails() {
  const slug = window.location.pathname.split("/").filter(Boolean).pop();
  const machine = machines[slug];

  if (!machine) {
    return (
      <section className="machine-not-found">
        <h1>Machine Page Not Found</h1>
        <a href="/">Return to Home</a>
      </section>
    );
  }

  return (
    <div className="machine-page">
      <section className="machine-hero">
        <div className="machine-hero-content">
          <span className="machine-label">{machine.category}</span>
          <h1>{machine.name}</h1>
          <p>{machine.tagline}</p>
          <a href="tel:+919518018198" className="machine-button">
            Book a Consultation <span>→</span>
          </a>
        </div>
        <div className="machine-hero-art">
          <div className="machine-orbit orbit-one"></div>
          <div className="machine-orbit orbit-two"></div>
          <div className="machine-art-inner">
            <span>DR. HEMLATA</span>
            <strong>{machine.name}</strong>
            <small>SKIN • HAIR • NAIL CARE</small>
          </div>
        </div>
      </section>

      <section className="machine-intro">
        <span className="machine-label">ABOUT THE TECHNOLOGY</span>
        <h2>Understanding <span>{machine.name}</span></h2>
        <p>{machine.intro}</p>
      </section>

      <section className="machine-info">
        <div className="machine-info-card">
          <span className="machine-label">01 / APPLICATIONS</span>
          <h2>Potential Uses</h2>
          <ul>{machine.uses.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="machine-info-card">
          <span className="machine-label">02 / YOUR EXPERIENCE</span>
          <h2>How It Works</h2>
          <ul>{machine.process.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="machine-info-card">
          <span className="machine-label">03 / CARE ADVANTAGES</span>
          <h2>Potential Benefits</h2>
          <ul>{machine.benefits.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="machine-safety">
        <div>
          <span className="machine-label">PATIENT SAFETY FIRST</span>
          <h2>Is This Technology Right for You?</h2>
          <p>{machine.safety}</p>
        </div>
        <a href="tel:+919518018198" className="machine-button">
          Talk to Our Clinic →
        </a>
      </section>

      <section className="machine-faq">
        <span className="machine-label">COMMON QUESTIONS</span>
        <h2>Frequently Asked Questions</h2>
        {faqs.map((faq, i) => (
          <details key={i} className="machine-faq-item">
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="machine-cta">
        <span className="machine-label">DR. HEMLATA SKIN & HAIR CLINIC</span>
        <h2>Your Skin & Hair Care Starts with the Right Consultation.</h2>
        <p>Discuss your concerns and understand suitable care options.</p>
        <a href="tel:+919518018198" className="machine-button">
          Call +91 95180 18198
        </a>
      </section>

      <p className="machine-disclaimer">
        Information on this page is for general educational purposes only.
        Equipment availability, functions and treatment suitability must be
        confirmed by the clinic. Procedures require individual clinical
        assessment. No treatment outcome is guaranteed.
      </p>
    </div>
  );
}
