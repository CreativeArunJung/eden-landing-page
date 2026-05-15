export const product = {
  brandName: "Eden Music",
  name: "Samson Q6 Dynamic Microphone",
  focusVariant: "Q6 3-in-1 Dynamic Microphone Pack",
  headline: "Stage-ready vocal clarity in a professional 3-microphone pack.",
  subheadline:
    "A rugged dynamic microphone set for live vocals, studio recording, guitar cabinets, drums, worship teams, events, and rehearsal rooms.",
  description:
    "The Samson Q6 brings clear, accurate dynamic sound to live and studio use. Its supercardioid pickup pattern helps reject off-axis noise and feedback, while the rugged die-cast body and hardened grille make it dependable for demanding environments.",
  heroImage: "/images/samson-q6-three-mics.png",
  images: [
    "/images/samson-q6-three-mics.png",
    "/images/samson-q6-case-pack.png",
    "/images/samson-q6-single.png",
    "/images/samson-q6-accessories.png"
  ],
  variants: [
    {
      id: "q6-single",
      label: "Q6 Single",
      productName: "Samson Q6 Dynamic Microphone - Single",
      actualPrice: 6000,
      offerPrice: 5499,
      deliveryFee: 99,
      deliveryLabel: "Standard delivery inside Kathmandu Ring Road",
      summary: "Includes 1 Samson Q6 microphone, XLR cable, mic clip, and carry case."
    },
    {
      id: "q6-3-in-1",
      label: "Q6 3-in-1 Pack",
      productName: "Samson Q6 Dynamic Microphone - 3-in-1 Pack",
      actualPrice: 14500,
      offerPrice: 13499,
      deliveryFee: 99,
      deliveryLabel: "Standard delivery inside Kathmandu Ring Road",
      summary: "Includes 3 Samson Q6 microphones, 3 mic clips, and hard shell foam-padded carry case."
    }
  ],
  selectedPackage: {
    label: "Q6 3-in-1 Pack",
    actualPrice: 14500,
    offerPrice: 13499,
    deliveryFee: 99,
    deliveryLabel: "Standard delivery inside Kathmandu Ring Road"
  },
  displayPrices: [
    { label: "Q6 Single", actualPrice: 6000, offerPrice: 5499 },
    { label: "Q6 3-in-1 Pack", actualPrice: 14500, offerPrice: 13499 }
  ],
  benefits: [
    "Professional live and studio microphone performance",
    "Neodymium dynamic element for wide dynamic range",
    "Supercardioid pickup pattern with excellent off-axis rejection",
    "Smooth 50Hz-15kHz frequency response",
    "Handles high SPLs up to 134dB for close miking",
    "Shock-mounted capsule minimizes handling noise",
    "Rugged die-cast body with hardened steel grille",
    "Includes 3 mic clips and hard shell foam-padded carry case"
  ],
  trustItems: ["Cash on Delivery", "Fast Kathmandu delivery", "Call confirmation", "Easy order process"],
  testimonials: [
    {
      name: "Suraj",
      quote:
        "The Samson Q6 has been amazing for my live singing gigs. The vocals sound crystal clear, and the feedback rejection is excellent even at high volume. It feels solid and professional in hand."
    },
    {
      name: "David",
      quote:
        "We started using the Samson Q6 in our church worship services, and the difference was immediate. The sound is warm, balanced, and very clear for both preaching and worship vocals. It also handles stage noise really well."
    },
    {
      name: "Jiwan",
      quote:
        "I use the Samson Q6 for both studio recording and live events. The mic captures vocals with great clarity and depth, and it performs beautifully on guitar amps and drums too. Very reliable and rugged."
    }
  ],
  faqs: [
    {
      question: "Can I order the single microphone or the 3-in-1 pack?",
      answer:
        "Yes. You can choose either Q6 Single or Q6 3-in-1 Pack from the variant selector before checkout."
    },
    {
      question: "What is included in the Q6 3-in-1 pack?",
      answer:
        "The pack includes three Samson Q6 microphones, three mic clips, and a hard shell foam-padded carry case."
    },
    {
      question: "Can I use this microphone for live vocals?",
      answer:
        "Yes. The Q6 is designed for professional live use with clear vocal capture and strong off-axis rejection."
    },
    {
      question: "Can it be used for studio recording?",
      answer:
        "Yes. It works well for vocals, guitar cabinets, drums, and other studio applications."
    },
    {
      question: "Is Cash on Delivery available?",
      answer:
        "Yes. Payment is collected through Cash on Delivery, and our sales representative will call to confirm your order."
    },
    {
      question: "What is the delivery fee?",
      answer:
        "Standard delivery inside Kathmandu valley within Ring Road is Rs. 99."
    }
  ]
};

export function formatCurrency(value: number) {
  return `Rs. ${value.toLocaleString("en-IN")}`;
}
