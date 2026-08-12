/* ========================================
   REVIEW BOOSTER - APPLICATION LOGIC
   ======================================== */

// ---- REVIEW TEMPLATES BY CATEGORY & RATING ----
const TEMPLATES = {
  hospital: {
    5: [
      { emoji: "🌟", text: "Outstanding experience at this hospital! The doctors were incredibly knowledgeable and took the time to explain everything thoroughly. The staff was warm, caring, and professional. The facilities are modern and clean. Highly recommend to everyone!" },
      { emoji: "💙", text: "I'm truly grateful for the exceptional care I received here. From admission to discharge, every staff member was compassionate and attentive. The medical team was thorough in their diagnosis and treatment. A world-class healthcare experience!" },
      { emoji: "🏥", text: "Best hospital in the area, hands down! The doctors are top-notch, the nursing staff is incredibly supportive, and the facilities are state-of-the-art. They made a stressful time so much easier with their professionalism and empathy. Five stars well deserved!" },
      { emoji: "👨‍⚕️", text: "Amazing medical care! The doctor was patient, attentive, and explained the treatment plan clearly. The support staff ensured a comfortable stay. The hospital maintains excellent hygiene standards. Truly a trustworthy healthcare institution!" },
      { emoji: "🙏", text: "Exceptional service from start to finish. The reception was smooth, wait times were minimal, and the medical team was outstanding. They truly care about their patients' well-being. I feel blessed to have such a great hospital nearby!" }
    ],
    4: [
      { emoji: "👍", text: "Very good experience overall. The doctors are skilled and the staff is friendly. The hospital is well-maintained and clean. Minor wait times but nothing unreasonable. Would definitely recommend this hospital for quality healthcare." },
      { emoji: "😊", text: "Great hospital with experienced doctors and helpful staff. The treatment was effective and the facilities are modern. A few minor areas for improvement but overall a very positive experience. Happy with the care received." },
      { emoji: "✅", text: "Good healthcare experience. Professional doctors who listen to your concerns. The hospital is well-equipped with modern technology. Staff is courteous and responsive. Would recommend to others seeking quality medical care." }
    ],
    3: [
      { emoji: "🤔", text: "Decent hospital with competent doctors. The medical care was adequate but the wait times could be improved. Staff was generally helpful. The facilities are clean but could use some updates. An average experience overall." },
      { emoji: "😐", text: "The medical treatment was fine and the doctors seemed knowledgeable. However, the waiting time was longer than expected. The staff could be more attentive. Facilities are okay but nothing exceptional." }
    ],
    2: [
      { emoji: "😕", text: "Below average experience. Long waiting times and the staff seemed overwhelmed. The doctor was rushed during consultation. The facilities need better maintenance. Room for significant improvement in patient care." },
      { emoji: "👎", text: "Disappointing visit. The wait was unreasonably long and communication from staff was lacking. While the doctor was competent, the overall experience was not what I expected from this hospital." }
    ],
    1: [
      { emoji: "😞", text: "Very poor experience. Extremely long wait times, unresponsive staff, and the facilities were not up to standard. The whole experience was frustrating. Significant improvements are needed in patient care and management." },
      { emoji: "❌", text: "Terrible experience overall. Staff was rude and unhelpful. Had to wait for hours without any updates. The hospital needs to seriously improve their service quality and patient management systems." }
    ]
  },

  restaurant: {
    5: [
      { emoji: "🍽️", text: "Absolutely amazing dining experience! The food was exquisite — every dish was bursting with flavor and beautifully presented. The service was impeccable, and the ambiance was perfect. This is hands down the best restaurant in town. A must-visit!" },
      { emoji: "😋", text: "Incredible food and outstanding service! The chef clearly puts passion into every dish. The menu has wonderful variety and everything we tried was delicious. The staff made us feel welcome from the moment we walked in. Will definitely be back!" },
      { emoji: "⭐", text: "What a gem! The food quality is exceptional, the portions are generous, and the prices are very reasonable. The restaurant has a wonderful atmosphere, and the staff goes above and beyond to ensure a great dining experience. Highly recommended!" },
      { emoji: "🎉", text: "Perfect in every way! From the warm greeting to the last bite of dessert, everything was flawless. The flavors were authentic and the ingredients were clearly fresh. Outstanding service and beautiful decor. 10/10 would recommend!" },
      { emoji: "❤️", text: "This place has become my favorite restaurant! Every visit is consistently excellent. The menu is creative yet comforting, the staff remembers regulars, and the atmosphere is always inviting. If you haven't tried this place yet, you're missing out!" }
    ],
    4: [
      { emoji: "👍", text: "Really good food and pleasant atmosphere. The menu has great variety and most dishes were delicious. Service was friendly and attentive. A few minor things could be better but overall a great dining experience. Would happily recommend!" },
      { emoji: "😊", text: "Great restaurant with tasty food and good service. The ambiance is nice and the staff is welcoming. Portions are decent and prices are fair. A solid choice for dining out. Will visit again!" },
      { emoji: "🍕", text: "Very enjoyable meal! The food was flavorful and well-prepared. Good variety on the menu. Service was prompt and friendly. The restaurant has a nice vibe. Definitely worth visiting for a great dining experience." }
    ],
    3: [
      { emoji: "🤷", text: "Average dining experience. The food was okay but nothing special. Service was decent but could be more attentive. The place is clean and has a reasonable atmosphere. Some dishes were good while others were underwhelming." },
      { emoji: "😐", text: "Decent restaurant with fair food quality. The service was alright and the prices are reasonable. However, there's room for improvement in flavor and presentation. An okay option if you're in the area." }
    ],
    2: [
      { emoji: "😕", text: "Disappointing experience. The food was below expectations — bland flavors and small portions for the price. Service was slow and inattentive. The restaurant needs to step up its game in both food quality and customer service." },
      { emoji: "👎", text: "Not impressed. Long wait for food that was mediocre at best. The menu looks appealing but the execution falls short. Staff seemed disinterested. Would not recommend based on this experience." }
    ],
    1: [
      { emoji: "😞", text: "Terrible experience. The food was awful — cold, tasteless, and poorly presented. Service was rude and extremely slow. The place was not clean. Save your money and eat somewhere else. Very disappointing." },
      { emoji: "🚫", text: "Worst dining experience ever. Food quality was unacceptable, service was horrible, and the hygiene standards were concerning. Would never return and cannot recommend this place to anyone." }
    ]
  },

  hotel: {
    5: [
      { emoji: "🏨", text: "Absolutely luxurious stay! The rooms are immaculate, beautifully decorated, and incredibly comfortable. The staff went above and beyond to make our stay perfect. The amenities are top-notch. Best hotel experience we've ever had!" },
      { emoji: "🌟", text: "Five-star experience in every sense! From the warm welcome to the pristine rooms and exceptional dining. The concierge was incredibly helpful and the housekeeping was impeccable. We will definitely be returning!" },
      { emoji: "💫", text: "An unforgettable stay! The hotel exceeded all our expectations. Stunning views, plush beds, amazing breakfast spread, and the most friendly and professional staff. This is how hospitality should be. Highly recommended!" },
      { emoji: "❤️", text: "Pure perfection! Every detail has been thought of — from the elegant room design to the spa-like bathroom. The pool area is gorgeous and the restaurant serves incredible food. The staff made us feel like royalty. Simply the best!" }
    ],
    4: [
      { emoji: "👍", text: "Very pleasant stay. The rooms are clean and comfortable, the staff is friendly, and the location is convenient. Good breakfast options and nice amenities. A few small improvements could make it perfect, but overall a great hotel." },
      { emoji: "😊", text: "Great hotel with comfortable rooms and good facilities. The staff was attentive and helpful. Nice breakfast and good location. Would recommend for both business and leisure stays. Will consider for future visits." }
    ],
    3: [
      { emoji: "🤔", text: "Decent hotel. The room was clean but basic. Staff was friendly enough. Location is okay. Nothing particularly impressive but nothing terrible either. An average stay at a fair price." },
      { emoji: "😐", text: "Average experience. The room was adequate but showed some wear. Service was okay but not exceptional. The hotel serves its purpose for a short stay but doesn't stand out from other options in the area." }
    ],
    2: [
      { emoji: "😕", text: "Disappointing stay. The room wasn't as clean as expected and the amenities were outdated. Staff seemed indifferent to guest needs. The noise levels were uncomfortable. Needs significant improvements to justify the price." }
    ],
    1: [
      { emoji: "😞", text: "Terrible hotel experience. Room was dirty, bed was uncomfortable, and basic amenities were missing. Staff was unhelpful and rude. Not worth the money at all. Would strongly advise looking elsewhere." }
    ]
  },

  salon: {
    5: [
      { emoji: "💇", text: "Best salon experience ever! The stylist was incredibly talented and really listened to what I wanted. The result was absolutely stunning! The salon is clean, modern, and has a wonderful atmosphere. Highly recommended!" },
      { emoji: "✨", text: "Amazing transformation! The team here is truly skilled and professional. They made excellent suggestions and the results exceeded my expectations. The salon is beautiful and relaxing. Will not go anywhere else!" },
      { emoji: "💅", text: "Absolutely love this salon! Every visit is a fantastic experience. The staff is friendly and incredibly talented. They use quality products and the prices are very fair. My go-to place for all beauty needs!" },
      { emoji: "🌟", text: "Outstanding service and incredible results! The stylists are true artists who take pride in their work. The ambiance is luxurious and relaxing. Best salon in town without a doubt. You won't be disappointed!" }
    ],
    4: [
      { emoji: "👍", text: "Great salon with skilled stylists. Happy with my haircut and the overall experience. The salon is clean and welcoming. Staff is friendly and professional. Would recommend and will definitely return." },
      { emoji: "😊", text: "Very good experience! The stylist did a wonderful job and was very attentive to my preferences. Nice ambiance and reasonable prices. A solid choice for quality beauty services." }
    ],
    3: [
      { emoji: "🤷", text: "Average salon experience. The service was decent and the results were acceptable. Nothing extraordinary but not bad either. Prices are fair for what you get. Might return if convenient." }
    ],
    2: [
      { emoji: "😕", text: "Disappointing visit. The stylist didn't really listen to my requests and the result wasn't what I asked for. The wait time was too long. The salon needs to improve communication and service quality." }
    ],
    1: [
      { emoji: "😞", text: "Terrible experience. Completely ruined my hair. The stylist was unskilled and dismissive of my concerns. The salon was not clean. Would never return and strongly advise against visiting." }
    ]
  },

  store: {
    5: [
      { emoji: "🛍️", text: "Wonderful shopping experience! Amazing product selection, competitive prices, and the staff is incredibly helpful and knowledgeable. The store is well-organized and clean. My favorite place to shop. Highly recommend!" },
      { emoji: "⭐", text: "Best store in the area! Great variety of products, excellent quality, and fantastic customer service. The staff goes above and beyond to help you find exactly what you need. Always a pleasant shopping experience!" },
      { emoji: "❤️", text: "Love this store! Always find what I'm looking for and more. The quality of products is outstanding and the prices are fair. The staff is friendly, helpful, and makes shopping here a joy. Five stars all the way!" }
    ],
    4: [
      { emoji: "👍", text: "Great store with good product selection and helpful staff. Prices are reasonable and the shopping experience is pleasant. The store is clean and well-maintained. Would recommend to friends and family." },
      { emoji: "😊", text: "Very good shopping experience. Nice variety of products and friendly staff. The store is organized and easy to navigate. Good value for money. Will definitely shop here again." }
    ],
    3: [
      { emoji: "🤷", text: "Decent store with average selection. Prices are fair but not the best deals. Staff is okay but could be more attentive. An average shopping experience overall." }
    ],
    2: [
      { emoji: "😕", text: "Below average experience. Limited product selection and the staff wasn't very helpful. Some items were overpriced. The store layout could be better organized. Room for improvement." }
    ],
    1: [
      { emoji: "😞", text: "Very poor experience. Products were of low quality and overpriced. Staff was rude and unhelpful. The store was disorganized and not clean. Would not recommend or return." }
    ]
  },

  gym: {
    5: [
      { emoji: "🏋️", text: "Best gym in town! State-of-the-art equipment, excellent trainers, and an incredibly motivating atmosphere. The facility is always clean and well-maintained. The membership is great value. Highly recommend for anyone serious about fitness!" },
      { emoji: "💪", text: "Absolutely love this gym! The trainers are knowledgeable and supportive, the equipment variety is amazing, and the community is fantastic. Clean facilities and flexible hours. My fitness journey transformed since joining here!" },
      { emoji: "🌟", text: "Exceptional fitness center! Professional trainers who create personalized workout plans, top-quality equipment, and a welcoming environment for all fitness levels. The results speak for themselves. Five-star gym experience!" }
    ],
    4: [
      { emoji: "👍", text: "Great gym with good equipment and helpful trainers. The facility is clean and spacious. Good variety of classes available. Membership prices are reasonable. A solid choice for your fitness needs." },
      { emoji: "😊", text: "Very good gym experience. Well-equipped, clean, and the staff is friendly and professional. Good class schedule and convenient operating hours. Would recommend to anyone looking for a quality gym." }
    ],
    3: [
      { emoji: "🤔", text: "Average gym. Has the basic equipment you need but could use some upgrades. Decent cleanliness. The trainers are okay. Prices are fair for what's offered. Gets the job done but nothing special." }
    ],
    2: [
      { emoji: "😕", text: "Disappointing gym experience. Equipment is outdated and some machines are often broken. Cleanliness could be much better. The staff isn't very attentive. Needs significant improvements to be worth the membership fee." }
    ],
    1: [
      { emoji: "😞", text: "Terrible gym. Broken equipment everywhere, horrible hygiene, and unhelpful staff. The facility is overcrowded and poorly maintained. Waste of money. Look elsewhere for a decent gym experience." }
    ]
  },

  school: {
    5: [
      { emoji: "🎓", text: "Outstanding educational institution! The teachers are exceptional — passionate, knowledgeable, and truly dedicated to student success. The curriculum is comprehensive and the facilities are excellent. Couldn't be happier with the quality of education!" },
      { emoji: "📚", text: "Best school in the region! The faculty is incredibly supportive and the academic standards are high. Great extracurricular activities and a nurturing environment. My child has thrived here. Highly recommend to all parents!" },
      { emoji: "🌟", text: "Exceptional school with amazing teachers and staff. The focus on holistic development sets this institution apart. Modern facilities, innovative teaching methods, and a welcoming community. Five stars well deserved!" }
    ],
    4: [
      { emoji: "👍", text: "Very good school with dedicated teachers and solid academic programs. Good facilities and a positive learning environment. The school actively engages with parents. Would recommend for quality education." },
      { emoji: "😊", text: "Great educational experience. The teachers are caring and competent. Good balance of academics and extracurriculars. The school management is responsive and progressive. Happy with the education provided." }
    ],
    3: [
      { emoji: "🤔", text: "Decent school with adequate facilities and teaching. The education is satisfactory but there's room for improvement in teaching methods. Average extracurricular options. An okay school overall." }
    ],
    2: [
      { emoji: "😕", text: "Below expectations. The teaching quality is inconsistent and the facilities need upgrading. Communication with parents could be much better. The school needs to invest more in student development." }
    ],
    1: [
      { emoji: "😞", text: "Very poor school experience. Inadequate teaching, outdated facilities, and unresponsive management. Not recommended for quality education. Significant improvements needed in all areas." }
    ]
  },

  auto: {
    5: [
      { emoji: "🚗", text: "Best auto service center! Honest, skilled mechanics who explain everything clearly. The work was done perfectly and at a fair price. Quick turnaround and they kept me updated throughout. Highly recommend for any vehicle service needs!" },
      { emoji: "🔧", text: "Exceptional auto service! These guys are the real deal — expert mechanics, transparent pricing, and top-quality work. My car runs like new after every visit. Trustworthy and professional. Won't go anywhere else!" },
      { emoji: "⭐", text: "Outstanding service! They diagnosed the problem quickly, provided a clear estimate, and completed the work ahead of schedule. Fair pricing and excellent workmanship. Finally found a mechanic I can trust completely!" }
    ],
    4: [
      { emoji: "👍", text: "Great auto service. Skilled mechanics and fair pricing. The work was done well and on time. The staff is friendly and knowledgeable. Good communication throughout the service process. Would definitely return." },
      { emoji: "😊", text: "Very good experience. Professional service, reasonable prices, and quality work. They were transparent about what needed to be done and didn't try to upsell. Would recommend for vehicle maintenance and repairs." }
    ],
    3: [
      { emoji: "🤔", text: "Average auto service. The work was done adequately but took longer than quoted. Pricing seemed fair. The mechanics are competent but communication could be better. Decent option for basic vehicle service." }
    ],
    2: [
      { emoji: "😕", text: "Disappointing service. The repairs took much longer than promised and the pricing felt inflated. Communication was poor — had to keep calling for updates. The work quality was just okay. Not sure I'd return." }
    ],
    1: [
      { emoji: "😞", text: "Terrible experience. Overcharged for subpar work, vehicle came back with the same issues. Staff was rude and dishonest. Do not trust this place with your vehicle. Look elsewhere." }
    ]
  },

  generic: {
    5: [
      { emoji: "🌟", text: "Absolutely fantastic experience! Everything was perfect from start to finish. The team is incredibly professional, skilled, and genuinely cares about their customers. The quality of service is outstanding. Highly recommended to everyone!" },
      { emoji: "❤️", text: "Best in the business! Exceptional quality, wonderful customer service, and great value for money. Every interaction has been positive and the results always exceed expectations. Five stars well deserved! Will keep coming back!" },
      { emoji: "⭐", text: "Outstanding service! The team goes above and beyond to ensure customer satisfaction. The attention to detail is remarkable and the professionalism is top-notch. I wouldn't hesitate to recommend them to anyone!" },
      { emoji: "🙌", text: "Incredible experience from start to finish! The staff is friendly, knowledgeable, and truly dedicated to providing the best service possible. The quality is consistently excellent. Thank you for the wonderful experience!" },
      { emoji: "💯", text: "Perfect in every way! The team is professional, efficient, and delivers exceptional results every time. Their commitment to customer satisfaction is evident in everything they do. Wouldn't go anywhere else!" }
    ],
    4: [
      { emoji: "👍", text: "Very good experience overall. Professional service, friendly staff, and quality results. A few minor areas could be improved but nothing significant. Would happily recommend and will definitely return." },
      { emoji: "😊", text: "Great service with knowledgeable and helpful staff. Good quality and fair pricing. The experience was pleasant and I'm satisfied with the results. A solid choice that I would recommend to others." },
      { emoji: "✅", text: "Good experience! The team was professional and attentive. Results met my expectations. Clean and well-organized facility. Would recommend for anyone looking for quality service at reasonable prices." }
    ],
    3: [
      { emoji: "🤷", text: "Average experience. The service was decent but nothing exceptional. Staff was polite enough. Results were satisfactory. Pricing is fair. An okay option but there might be better alternatives available." },
      { emoji: "😐", text: "Decent service. Got what I needed done but the experience wasn't particularly memorable. Staff was professional but not overly attentive. An adequate option for basic needs." }
    ],
    2: [
      { emoji: "😕", text: "Below average experience. The service quality didn't meet expectations and the staff could be more attentive. The pricing felt high for what was delivered. Significant room for improvement in customer service and quality." },
      { emoji: "👎", text: "Disappointing experience. Service was slow, communication was poor, and the results were mediocre. Expected much better based on other reviews. Would think twice before returning." }
    ],
    1: [
      { emoji: "😞", text: "Very poor experience. Terrible service quality, rude staff, and unacceptable results. Not worth the money at all. Would not recommend and will not be returning. Needs major improvements." },
      { emoji: "🚫", text: "Worst experience ever. Everything went wrong — from the service quality to the customer care. Staff was dismissive and unhelpful. Save yourself the trouble and go elsewhere." }
    ]
  }
};

const RATING_LABELS = {
  1: "Terrible 😞",
  2: "Poor 😕",
  3: "Average 😐",
  4: "Good 😊",
  5: "Excellent 🌟"
};

// ---- APP STATE ----
const state = {
  rating: 0,
  selectedTemplate: null,
  businessName: "Sushma Multispeciality Hospital",
  location: "Siddipet, Telangana",
  lrd: "0x3bcc93a0ee6fc931:0x83ea431dd11b5280",
  category: "hospital"
};

// ---- DOM REFERENCES ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  starsContainer: $("#starsContainer"),
  starBtns: $$(".star-btn"),
  ratingLabel: $("#ratingLabel"),
  templatesSection: $("#templatesSection"),
  templatesGrid: $("#templatesGrid"),
  reviewSection: $("#reviewSection"),
  actionsSection: $("#actionsSection"),
  reviewTextarea: $("#reviewTextarea"),
  selectedStars: $("#selectedStars"),
  charCount: $("#charCount"),
  btnPost: $("#btnPost"),
  btnClear: $("#btnClear"),
  toast: $("#toast"),
  toastMessage: $("#toastMessage"),
  businessName: $("#businessName"),
  businessLocation: $("#businessLocation"),
  avatarInitial: $("#avatarInitial"),
  settingsToggle: $("#settingsToggle"),
  settingsModal: $("#settingsModal"),
  modalClose: $("#modalClose"),
  btnSaveSettings: $("#btnSaveSettings"),
  inputBusinessName: $("#inputBusinessName"),
  inputLocation: $("#inputLocation"),
  inputLrd: $("#inputLrd"),
  inputCategory: $("#inputCategory")
};

// ---- INITIALIZE ----
function init() {
  loadSettings();
  bindEvents();
  updateBusinessDisplay();
  checkURLParams();
}

// ---- LOAD FROM LOCAL STORAGE ----
function loadSettings() {
  const saved = localStorage.getItem("reviewBoosterSettings");
  if (saved) {
    const s = JSON.parse(saved);
    state.businessName = s.businessName || state.businessName;
    state.location = s.location || state.location;
    state.lrd = s.lrd || state.lrd;
    state.category = s.category || state.category;

    dom.inputBusinessName.value = state.businessName;
    dom.inputLocation.value = state.location;
    dom.inputLrd.value = state.lrd;
    dom.inputCategory.value = state.category;
  }
}

function saveSettings() {
  localStorage.setItem("reviewBoosterSettings", JSON.stringify({
    businessName: state.businessName,
    location: state.location,
    lrd: state.lrd,
    category: state.category
  }));
}

// ---- CHECK URL PARAMS (for QR code customization) ----
function checkURLParams() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("name")) {
    state.businessName = decodeURIComponent(params.get("name"));
    dom.inputBusinessName.value = state.businessName;
  }
  if (params.get("location")) {
    state.location = decodeURIComponent(params.get("location"));
    dom.inputLocation.value = state.location;
  }
  if (params.get("lrd")) {
    state.lrd = decodeURIComponent(params.get("lrd"));
    dom.inputLrd.value = state.lrd;
  }
  if (params.get("category")) {
    state.category = decodeURIComponent(params.get("category"));
    dom.inputCategory.value = state.category;
  }
  updateBusinessDisplay();
}

// ---- BIND EVENTS ----
function bindEvents() {
  // Star rating
  dom.starBtns.forEach(btn => {
    btn.addEventListener("click", () => handleRating(parseInt(btn.dataset.rating)));
    btn.addEventListener("mouseenter", () => highlightStars(parseInt(btn.dataset.rating)));
    btn.addEventListener("mouseleave", () => highlightStars(state.rating));
  });

  // Textarea
  dom.reviewTextarea.addEventListener("input", () => {
    dom.charCount.textContent = dom.reviewTextarea.value.length;
  });

  // Buttons
  dom.btnPost.addEventListener("click", handlePost);
  dom.btnClear.addEventListener("click", handleClear);

  // Settings
  dom.settingsToggle.addEventListener("click", () => {
    dom.settingsModal.classList.remove("hidden");
  });
  dom.modalClose.addEventListener("click", () => {
    dom.settingsModal.classList.add("hidden");
  });
  dom.settingsModal.addEventListener("click", (e) => {
    if (e.target === dom.settingsModal) {
      dom.settingsModal.classList.add("hidden");
    }
  });
  dom.btnSaveSettings.addEventListener("click", handleSaveSettings);
}

// ---- STAR RATING HANDLING ----
function handleRating(rating) {
  state.rating = rating;
  state.selectedTemplate = null;

  // Update star visuals
  highlightStars(rating);
  dom.starBtns.forEach((btn, i) => {
    if (i < rating) {
      btn.classList.add("selected");
      setTimeout(() => btn.classList.remove("selected"), 400);
    }
  });

  // Update label
  dom.ratingLabel.textContent = RATING_LABELS[rating];
  dom.ratingLabel.classList.add("active");

  // Show templates
  renderTemplates(rating);
  dom.templatesSection.classList.remove("hidden");

  // Show review section
  dom.reviewSection.classList.remove("hidden");
  dom.actionsSection.classList.remove("hidden");

  // Render mini stars in review header
  renderSelectedStars(rating);

  // Clear textarea
  dom.reviewTextarea.value = "";
  dom.charCount.textContent = "0";

  // Smooth scroll to templates
  setTimeout(() => {
    dom.templatesSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 200);
}

function highlightStars(rating) {
  dom.starBtns.forEach((btn, i) => {
    if (i < rating) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function renderSelectedStars(rating) {
  let html = "";
  for (let i = 0; i < rating; i++) {
    html += `<svg class="mini-star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  }
  dom.selectedStars.innerHTML = html;
}

// ---- TEMPLATE RENDERING ----
function renderTemplates(rating) {
  const category = state.category;
  const templates = (TEMPLATES[category] && TEMPLATES[category][rating]) || TEMPLATES.generic[rating] || [];
  
  dom.templatesGrid.innerHTML = "";

  templates.forEach((template, index) => {
    const card = document.createElement("div");
    card.className = "template-card";
    card.style.animationDelay = `${index * 0.08}s`;
    card.innerHTML = `
      <span class="template-emoji">${template.emoji}</span>
      <p class="template-text">${template.text}</p>
    `;
    card.addEventListener("click", () => selectTemplate(card, template.text));
    dom.templatesGrid.appendChild(card);
  });
}

function selectTemplate(card, text) {
  // Remove selection from all
  $$(".template-card").forEach(c => c.classList.remove("selected"));
  
  // Select this one
  card.classList.add("selected");
  state.selectedTemplate = text;

  // Fill textarea
  dom.reviewTextarea.value = text;
  dom.charCount.textContent = text.length;

  // Scroll to review box
  setTimeout(() => {
    dom.reviewSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 200);
}

// ---- POST REVIEW ----
async function handlePost() {
  const reviewText = dom.reviewTextarea.value.trim();
  if (!reviewText) {
    showToast("Please write or select a review first!", "warning");
    return;
  }

  // Copy to clipboard
  try {
    await navigator.clipboard.writeText(reviewText);
  } catch (err) {
    // Fallback copy
    const textarea = document.createElement("textarea");
    textarea.value = reviewText;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  showToast("✅ Review copied! Opening Google Reviews...");

  // Build Google Review URL using #lrd= format which directly opens "Write a Review" dialog
  const searchQuery = encodeURIComponent(state.businessName + " " + state.location + " reviews");
  let reviewUrl;
  if (state.lrd) {
    // Direct "Write a Review" dialog using LRD (Location Reference Data)
    // The ,3 at the end opens the review writing form directly
    reviewUrl = `https://www.google.com/search?q=${searchQuery}#lrd=${state.lrd},3,,,,`;
  } else {
    // Fallback: Google search with reviews intent
    reviewUrl = `https://www.google.com/search?q=${searchQuery}`;
  }

  // Redirect after a short delay
  setTimeout(() => {
    window.open(reviewUrl, "_blank");
  }, 1500);
}

// ---- CLEAR ----
function handleClear() {
  state.selectedTemplate = null;
  dom.reviewTextarea.value = "";
  dom.charCount.textContent = "0";
  $$(".template-card").forEach(c => c.classList.remove("selected"));
}

// ---- SAVE SETTINGS ----
function handleSaveSettings() {
  state.businessName = dom.inputBusinessName.value.trim() || state.businessName;
  state.location = dom.inputLocation.value.trim() || state.location;
  state.lrd = dom.inputLrd.value.trim();
  state.category = dom.inputCategory.value;

  saveSettings();
  updateBusinessDisplay();
  dom.settingsModal.classList.add("hidden");

  // Re-render templates if rating is set
  if (state.rating > 0) {
    renderTemplates(state.rating);
  }

  showToast("Settings saved successfully!");
}

// ---- UPDATE BUSINESS DISPLAY ----
function updateBusinessDisplay() {
  dom.businessName.textContent = state.businessName;
  dom.avatarInitial.textContent = state.businessName.charAt(0).toUpperCase();
  
  // Update location with icon
  dom.businessLocation.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
    ${state.location}
  `;
}

// ---- TOAST NOTIFICATION ----
function showToast(message) {
  dom.toastMessage.textContent = message;
  dom.toast.classList.remove("hidden");
  
  // Trigger reflow for animation
  dom.toast.offsetHeight;
  dom.toast.classList.add("show");

  setTimeout(() => {
    dom.toast.classList.remove("show");
    setTimeout(() => dom.toast.classList.add("hidden"), 400);
  }, 3000);
}

// ---- START APP ----
document.addEventListener("DOMContentLoaded", init);
