/**
 * Detail-page content for every tour and package, keyed by slug.
 * 👉 Replace with the exact wording from abletravels.com.np when you have it.
 */

const standardExcluded = [
  'International flights',
  'Travel insurance',
  'Visa fees',
  'Personal expenses and tips',
  'Meals not mentioned in the itinerary',
]

export const tourDetails = {
  'phewa-lake-pokhara': {
    bestTime: 'Oct–Nov, Mar–Apr',
    groupSize: '1–12 guests',
    overview: [
      'Phewa Lake is the heart of Pokhara. Mornings here are calm and clear, with the Annapurna range and the fishtail peak of Machhapuchhre mirrored in the water.',
      'This short tour mixes slow time on the lake with a sunrise viewpoint and Pokhara\u2019s best-loved sights, so it works for families, couples and anyone who wants an easy start to Nepal.',
    ],
    highlights: ['Rowing out to Tal Barahi island temple', 'Sunrise over the Annapurnas from Sarangkot', 'World Peace Pagoda views over the lake', 'Lakeside cafés and sunset walks'],
    itinerary: [
      { label: 'Day 1', title: 'Lakeside and boating', text: 'Meet your guide in Pokhara, take a traditional boat across Phewa Lake to Tal Barahi temple, then walk the lakeside promenade and watch the sunset.' },
      { label: 'Day 2', title: 'Sarangkot sunrise and Peace Pagoda', text: 'Drive up before dawn for sunrise over the Himalayas, return for breakfast, then visit the World Peace Pagoda and Devi\u2019s Fall before your onward journey.' },
    ],
    included: ['Local guide', 'Boat hire on Phewa Lake', 'Private vehicle for Sarangkot', 'Hotel pickup and drop'],
    excluded: standardExcluded,
  },
  'everest-base-camp': {
    bestTime: 'Mar–May, Sep–Nov',
    groupSize: '1–12 guests',
    extra: 'Max altitude 5,364 m',
    overview: [
      'The Everest Base Camp trek follows the classic Khumbu trail through Sherpa villages, suspension bridges, prayer-flag ridges and monasteries to the foot of the world\u2019s highest mountain.',
      'It is a demanding trek at altitude, so the schedule includes acclimatisation days, a licensed guide and porters, and we handle every permit before you arrive.',
    ],
    highlights: ['Scenic flight to Lukla', 'Namche Bazaar and the Sherpa culture', 'Tengboche Monastery with Ama Dablam views', 'Everest Base Camp and Kala Patthar sunrise'],
    itinerary: [
      { label: 'Days 1–2', title: 'Kathmandu to Phakding', text: 'Prepare in Kathmandu, then take the morning flight to Lukla and trek a gentle first stage along the Dudh Koshi river.' },
      { label: 'Days 3–4', title: 'Namche Bazaar and acclimatisation', text: 'Climb to the Sherpa capital of Namche and spend a rest day on short hikes to help your body adjust.' },
      { label: 'Days 5–6', title: 'Tengboche and Dingboche', text: 'Walk through rhododendron forest to Tengboche Monastery, then continue above the tree line to Dingboche.' },
      { label: 'Days 7–8', title: 'Lobuche and Gorak Shep', text: 'Follow the glacier moraine to Lobuche and on to Gorak Shep, the last village before base camp.' },
      { label: 'Days 9–10', title: 'Base Camp and Kala Patthar', text: 'Reach Everest Base Camp, then climb Kala Patthar at sunrise for the closest views of Everest from the trail.' },
      { label: 'Days 11–14', title: 'Descent and return', text: 'Retrace the valley to Lukla, fly back to Kathmandu and celebrate with a farewell dinner.' },
    ],
    included: ['Licensed trekking guide and porter', 'Trekking permits and national park fees', 'Tea-house stays on the trail', 'Flights Kathmandu–Lukla–Kathmandu', 'Airport transfers'],
    excluded: [...standardExcluded, 'Hot showers and charging on the trail', 'Personal trekking gear'],
  },
  'chitwan-national-park': {
    bestTime: 'Oct–Mar',
    groupSize: '1–15 guests',
    overview: [
      'Chitwan National Park is Nepal\u2019s best-known wildlife destination, a UNESCO World Heritage Site of grassland, riverine forest and wetland.',
      'Spend two or three days looking for one-horned rhinoceros, deer, crocodiles and more than 500 species of birds, with nature guides who know where to look.',
    ],
    highlights: ['Jeep safari through the national park', 'Canoe ride on the Rapti River', 'Guided jungle walk', 'Tharu cultural dance and village visit'],
    itinerary: [
      { label: 'Day 1', title: 'Arrival and village walk', text: 'Travel to Chitwan, settle into your lodge and take an afternoon walk through a Tharu village, finishing with a cultural dance in the evening.' },
      { label: 'Day 2', title: 'Safari day', text: 'Early canoe ride and jungle walk, a jeep safari in the afternoon, and time at the elephant breeding centre.' },
      { label: 'Day 3', title: 'Birdwatching and departure', text: 'Dawn birdwatching on the riverbank before breakfast and the journey to your next destination.' },
    ],
    included: ['Lodge accommodation with meals', 'Park entry fees', 'Jeep safari, canoe ride and jungle walk', 'Naturalist guide', 'Transfers'],
    excluded: standardExcluded,
  },
  'boudhanath-stupa': {
    bestTime: 'Year-round (early morning or dusk)',
    groupSize: '1–15 guests',
    overview: [
      'Boudhanath is one of the largest stupas in the world and the centre of Tibetan Buddhist life in Kathmandu. Pilgrims walk the circuit all day, spinning prayer wheels and lighting butter lamps.',
      'This half-day visit explains the symbols, the rituals and the surrounding monasteries, and leaves time for a rooftop café with a view of the dome.',
    ],
    highlights: ['Walk the kora around the stupa', 'Visit nearby monasteries', 'Learn the meaning of the all-seeing eyes', 'Tibetan tea and momo on a rooftop'],
    itinerary: [
      { label: 'Morning', title: 'Kora and monasteries', text: 'Arrive early to join the pilgrims, circle the stupa clockwise and step into a working monastery.' },
      { label: 'Afternoon', title: 'Culture and café stop', text: 'Browse the craft shops, try Tibetan food and finish with views of the stupa as the lamps are lit.' },
    ],
    included: ['Local cultural guide', 'Hotel pickup and drop', 'Monastery visit'],
    excluded: ['Stupa entry fee for foreign visitors', 'Meals and drinks', 'Donations and shopping'],
  },
  'annapurna-base-camp': {
    bestTime: 'Mar–May, Oct–Nov',
    groupSize: '1–12 guests',
    extra: 'Max altitude 4,130 m',
    overview: [
      'Annapurna Base Camp takes you from subtropical farmland up through rhododendron forest into a high glacial basin ringed by seven peaks above 7,000 metres.',
      'It is the most rewarding first Himalayan trek, with comfortable tea houses, warm Gurung villages and a sunrise at the sanctuary that most trekkers never forget.',
    ],
    highlights: ['Gurung villages of Ghandruk and Chhomrong', 'Rhododendron forest in spring', 'Natural hot springs at Jhinu Danda', 'Sunrise at Annapurna Base Camp'],
    itinerary: [
      { label: 'Day 1', title: 'Pokhara to Ghandruk', text: 'Drive to Nayapul and trek through stone-stepped villages to Ghandruk, with the Annapurnas in front of you.' },
      { label: 'Days 2–3', title: 'Chhomrong and the Modi Khola valley', text: 'Cross the valley to Chhomrong, then follow the river into bamboo and rhododendron forest.' },
      { label: 'Days 4–5', title: 'Machhapuchhre Base Camp and ABC', text: 'Climb above the tree line to the base camps and watch the sunrise colour the surrounding peaks.' },
      { label: 'Days 6–8', title: 'Descent and hot springs', text: 'Walk back down, soak in the Jhinu Danda hot springs and return to Pokhara.' },
    ],
    included: ['Licensed guide and porter', 'ACAP permits and TIMS card', 'Tea-house stays with meals', 'Transport from and to Pokhara'],
    excluded: [...standardExcluded, 'Personal trekking gear'],
  },
  lumbini: {
    bestTime: 'Oct–Mar',
    groupSize: '1–15 guests',
    overview: [
      'Lumbini is the birthplace of Siddhartha Gautama, the Buddha, and a UNESCO World Heritage Site. The sacred garden contains the Maya Devi Temple and the ancient Ashoka pillar.',
      'Monasteries built by Buddhist nations from around the world line the peaceful grounds, making it a place for slow walking and quiet reflection.',
    ],
    highlights: ['Maya Devi Temple and sacred garden', 'Ashoka pillar and the holy pond', 'International monastery zone', 'Sunrise meditation'],
    itinerary: [
      { label: 'Day 1', title: 'Journey and the sacred garden', text: 'Travel to Lumbini, then visit the Maya Devi Temple, the Ashoka pillar and the Puskarini pond in the soft afternoon light.' },
      { label: 'Day 2', title: 'Monasteries and meditation', text: 'Cycle or walk through the monastery zone, join a morning meditation session and return to your next destination.' },
    ],
    included: ['Hotel in Lumbini', 'Local guide', 'Transfers', 'Monastery-zone transport'],
    excluded: standardExcluded,
  },
  'rara-lake': {
    bestTime: 'Apr–May, Sep–Nov',
    groupSize: '1–10 guests',
    extra: 'Lake at about 2,990 m',
    overview: [
      'Rara is the largest lake in Nepal, set in a small national park of pine, spruce and juniper in the remote far west. The water changes from blue to green to silver through the day.',
      'Few visitors make it here, which is exactly the point: quiet trails, red pandas in the forest and a sense of Nepal far from the main routes.',
    ],
    highlights: ['Walk around the entire lake shore', 'Mugu Karnali valley scenery', 'Forest wildlife and birdlife', 'Remote village life in Humla and Jumla'],
    itinerary: [
      { label: 'Days 1–2', title: 'Travel west', text: 'Fly to Nepalgunj and on to Talcha airport, the gateway to Rara National Park.' },
      { label: 'Days 3–4', title: 'Lakeside camp', text: 'Walk to the lake, set up camp and spend a full day exploring the shore, viewpoints and forest.' },
      { label: 'Days 5–7', title: 'Return journey', text: 'Trek back through the village trails and fly back to Kathmandu.' },
    ],
    included: ['Camping or lodge stays', 'Guide, cook and porters', 'Park permits', 'Domestic flights'],
    excluded: standardExcluded,
  },
  'kathmandu-heritage': {
    bestTime: 'Oct–Nov, Mar–Apr',
    groupSize: '1–15 guests',
    overview: [
      'The Kathmandu Valley holds seven UNESCO World Heritage Sites within a short drive. Palaces, temples and courtyards are still part of daily life here.',
      'With a local cultural guide you will see the highlights, and also the quieter lanes, workshops and food stops most visitors miss.',
    ],
    highlights: ['Kathmandu Durbar Square and Swayambhunath', 'Patan\u2019s Newar craft traditions', 'Bhaktapur\u2019s medieval squares', 'Pashupatinath riverside rituals'],
    itinerary: [
      { label: 'Day 1', title: 'Kathmandu old town', text: 'Explore Durbar Square and the old bazaars, then watch the sunset from Swayambhunath, the monkey temple.' },
      { label: 'Day 2', title: 'Patan and Bhaktapur', text: 'Visit Patan\u2019s metalwork lanes and Bhaktapur\u2019s pottery square, with a lunch of local dishes.' },
      { label: 'Day 3', title: 'Pashupatinath and Boudhanath', text: 'See the riverside temples of Pashupatinath in the morning and walk the kora at Boudhanath in the afternoon.' },
    ],
    included: ['Cultural guide', 'Private vehicle', 'Hotel pickup and drop'],
    excluded: ['Monument entry fees', ...standardExcluded.slice(0, 4)],
  },
}

export const packageDetails = {
  'nepal-classic': {
    bestTime: 'Oct–Nov, Mar–Apr', groupSize: '2–12 guests',
    overview: [
      'Nepal Classic is the best first trip: ancient Kathmandu, lakeside Pokhara and a jungle safari in Chitwan, all in eight comfortable days.',
      'Distances are short, hotels are carefully chosen and your guide stays with you throughout, so you spend your time travelling and not organising.',
    ],
    itinerary: [
      { label: 'Day 1', title: 'Arrive in Kathmandu', text: 'Airport pickup and hotel check-in, with a short briefing from your guide.' },
      { label: 'Day 2', title: 'Kathmandu heritage', text: 'Durbar Square, Swayambhunath and Boudhanath with a local guide.' },
      { label: 'Day 3', title: 'To Pokhara', text: 'Scenic drive or short flight to Pokhara and an evening by Phewa Lake.' },
      { label: 'Day 4', title: 'Sunrise and lake', text: 'Sarangkot sunrise, a boat ride and the World Peace Pagoda.' },
      { label: 'Day 5', title: 'To Chitwan', text: 'Travel to the jungle and take a village walk with Tharu cultural dance.' },
      { label: 'Day 6', title: 'Safari day', text: 'Canoe, jungle walk and jeep safari in Chitwan National Park.' },
      { label: 'Days 7–8', title: 'Return and departure', text: 'Return to Kathmandu, free time for shopping, then airport drop.' },
    ],
    included: ['Hotels with breakfast', 'Private vehicle and driver', 'English-speaking guide', 'Park and activity fees as listed', 'Airport transfers'],
    excluded: standardExcluded,
  },
  'himalayan-trekking': {
    bestTime: 'Mar–May, Sep–Nov', groupSize: '1–12 guests',
    overview: [
      'Choose Annapurna Base Camp for a first trek or Everest Base Camp for the ultimate challenge. Either way, one team handles permits, guides, porters and tea-house bookings.',
      'We recommend the right route for your fitness and the season, and prepare you with a packing list and training advice before you fly.',
    ],
    itinerary: [
      { label: 'Step 1', title: 'Choose your route', text: 'Tell us your dates and experience and we suggest Annapurna, Everest or a shorter trek that fits.' },
      { label: 'Step 2', title: 'Permits and preparation', text: 'We arrange every permit, flights if needed, and send a gear and fitness guide.' },
      { label: 'Step 3', title: 'On the trail', text: 'Walk with a licensed guide and porter, staying in tea houses with built-in rest and acclimatisation days.' },
      { label: 'Step 4', title: 'Celebrate', text: 'Return to a hotel in Kathmandu or Pokhara and a farewell dinner.' },
    ],
    included: ['Licensed trekking guide', 'Porter service', 'All trekking permits', 'Tea-house accommodation', 'Airport and trailhead transfers'],
    excluded: [...standardExcluded, 'Personal trekking gear'],
  },
  'spiritual-nepal': {
    bestTime: 'Oct–Mar', groupSize: '1–12 guests',
    overview: [
      'A slower journey through the places that matter most to Buddhists and Hindus: Kathmandu\u2019s great stupas and temples and the birthplace of the Buddha at Lumbini.',
      'Expect monastery visits, morning prayers, quiet meditation time and guides who can explain the traditions.',
    ],
    itinerary: [
      { label: 'Days 1–2', title: 'Kathmandu temples', text: 'Swayambhunath, Boudhanath and Pashupatinath, with time to join evening prayers.' },
      { label: 'Day 3', title: 'Monastery morning', text: 'Visit a working monastery and join a short meditation session.' },
      { label: 'Days 4–5', title: 'Lumbini', text: 'Travel to Lumbini and visit the Maya Devi Temple, sacred garden and international monasteries.' },
      { label: 'Day 6', title: 'Return', text: 'Return to Kathmandu or Pokhara for your onward journey.' },
    ],
    included: ['Hotels with breakfast', 'Cultural guide', 'Private transport', 'Domestic flight or drive to Lumbini'],
    excluded: [...standardExcluded, 'Donations and entry fees'],
  },
  'wildlife-and-lakes': {
    bestTime: 'Oct–Mar', groupSize: '2–12 guests',
    overview: [
      'Five relaxed days that combine Pokhara\u2019s lakes and mountain views with the wildlife of Chitwan National Park.',
      'It suits families, couples and nature lovers who want adventure without long treks.',
    ],
    itinerary: [
      { label: 'Day 1', title: 'Arrive in Pokhara', text: 'Settle in and watch the sunset from the lakeside.' },
      { label: 'Day 2', title: 'Lakes and viewpoints', text: 'Boat across Phewa Lake, then a sunrise or afternoon visit to Sarangkot.' },
      { label: 'Day 3', title: 'To Chitwan', text: 'Drive to the jungle and take a Tharu village walk.' },
      { label: 'Day 4', title: 'Safari day', text: 'Canoe, jungle walk and jeep safari with a naturalist guide.' },
      { label: 'Day 5', title: 'Departure', text: 'Early birdwatching and transfer to your onward flight or bus.' },
    ],
    included: ['Hotels and jungle lodge', 'Safari activities', 'Private vehicle', 'Guide'],
    excluded: standardExcluded,
  },
  'group-and-corporate': {
    bestTime: 'Any season', groupSize: '10+ guests',
    overview: [
      'For teams, schools, families and clubs. We handle transport, hotels, meals, activities and a dedicated coordinator, so the organiser can relax too.',
      'Itineraries range from retreats and study tours to multi-city incentive trips, priced for your group size.',
    ],
    itinerary: [
      { label: 'Step 1', title: 'Share your plan', text: 'Group size, dates, budget and goals for the trip.' },
      { label: 'Step 2', title: 'Proposal', text: 'We send an itinerary and a clear group price.' },
      { label: 'Step 3', title: 'Logistics', text: 'We confirm hotels, vehicles, guides and activities.' },
      { label: 'Step 4', title: 'Travel with support', text: 'A coordinator stays with the group from arrival to departure.' },
    ],
    included: ['Group transport', 'Hotels and meals as agreed', 'Guides and coordinator', 'Activities and meeting spaces on request'],
    excluded: standardExcluded,
  },
  'custom-journey': {
    bestTime: 'Any season', groupSize: 'Any size',
    overview: [
      'Nothing here fits? Tell us what you want to see, how long you have and what you like to spend. We build a route around you.',
      'Honeymoons, family holidays, photography trips, yoga retreats and more, always with one point of contact.',
    ],
    itinerary: [
      { label: 'Step 1', title: 'Tell us your wishes', text: 'Dates, interests, budget and anyone with special needs.' },
      { label: 'Step 2', title: 'Draft itinerary', text: 'We send a day-by-day plan with hotels and activities.' },
      { label: 'Step 3', title: 'Refine together', text: 'Change anything until it feels right.' },
      { label: 'Step 4', title: 'Travel', text: 'Confirm, fly in and enjoy, with support on call.' },
    ],
    included: ['Everything agreed in your itinerary', 'Local guides and transport', 'Hotels or homestays as chosen', '24/7 trip support'],
    excluded: standardExcluded,
  },
}
