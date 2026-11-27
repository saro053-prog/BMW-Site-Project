import { db, initDatabase } from './db.js';

initDatabase();

console.log('[SEED] Starting 100 realistic Tamil Nadu customer test drive seeding...');

db.run('DELETE FROM test_drive_bookings WHERE is_synthetic = 1');
console.log(`[SEED] Cleared previous synthetic records. Preserving genuine records.`);

const maleNames = [
  ['Saravanan', 'Muthu'],
  ['Aravind', 'Sundaram'],
  ['Karthikeyan', 'Ramasamy'],
  ['Praveen', 'Kumar'],
  ['Vignesh', 'Pandian'],
  ['Suresh', 'Babu'],
  ['Naveen', 'Prasad'],
  ['Santhosh', 'Narayanan'],
  ['Dinesh', 'Kannan'],
  ['Hariharan', 'Subramanian'],
  ['Ashwin', 'Raj'],
  ['Balaji', 'Venkatesh'],
  ['Gokul', 'Nath'],
  ['Prakash', 'Chandran'],
  ['Rajesh', 'Kanna'],
  ['Manikandan', 'Alagarsamy'],
  ['Muthukumar', 'Shanmugam'],
  ['Senthilkumar', 'Durairaj'],
  ['Vijayaraghavan', 'Iyengar'],
  ['Anbarasan', 'Thirunavukkarasu'],
  ['Ganeshan', 'Velmurugan'],
  ['Sivakumar', 'Meenakshisundaram'],
  ['Thirumalai', 'Vasan'],
  ['Jayaprakash', 'Radhakrishnan'],
  ['Madhavan', 'Raghavan'],
  ['Vasanth', 'Kumar'],
  ['Surya', 'Prakash'],
  ['Kishore', 'Varadhan'],
  ['Ajith', 'Kumar'],
  ['Bala', 'Murugan']
];

const femaleNames = [
  ['Priya', 'Dharshini'],
  ['Kavitha', 'Muthuramalingam'],
  ['Divya', 'Bharathi'],
  ['Nandhini', 'Senthil'],
  ['Swetha', 'Vignesh'],
  ['Harini', 'Ramanathan'],
  ['Keerthana', 'Subramanian'],
  ['Deepika', 'Karthik'],
  ['Janani', 'Iyer'],
  ['Meenakshi', 'Sundaresan'],
  ['Anitha', 'Praveen'],
  ['Ramya', 'Krishnan'],
  ['Dharani', 'Balan'],
  ['Abinaya', 'Sekar'],
  ['Gayathri', 'Devi'],
  ['Soundarya', 'Rajesh'],
  ['Nivetha', 'Mani'],
  ['Archana', 'Gokul'],
  ['Pavithra', 'Suresh'],
  ['Subhashini', 'Alagar']
];

const maduraiLocalities = [
  'Anna Nagar, Madurai',
  'KK Nagar, Madurai',
  'Tallakulam, Madurai',
  'Teppakulam, Madurai',
  'Simmakkal, Madurai',
  'Goripalayam, Madurai',
  'Arapalayam, Madurai',
  'Thirunagar, Madurai',
  'Villapuram, Madurai',
  'Avaniyapuram, Madurai',
  'Koodal Nagar, Madurai',
  'Othakadai, Madurai',
  'Kalavasal, Madurai',
  'Bypass Road, Madurai',
  'Mattuthavani, Madurai',
  'Melur Road, Madurai',
  'SS Colony, Madurai',
  'Kochadai, Madurai',
  'Pasumalai, Madurai',
  'Ellis Nagar, Madurai'
];

const otherCities = [
  { city: 'Chennai, Tamil Nadu', areas: ['Boat Club Road', 'Poes Garden', 'Nungambakkam', 'Anna Nagar West', 'Adyar', 'OMR IT Corridor'], dealer: 'bmw-chennai-atelier', dealerName: 'BMW KUN Exclusive Flagship Chennai' },
  { city: 'Coimbatore, Tamil Nadu', areas: ['Race Course', 'RS Puram', 'Peelamedu', 'Avinashi Road', 'Gandhipuram'], dealer: 'bmw-coimbatore-atelier', dealerName: 'BMW KUN Exclusive Coimbatore' },
  { city: 'Trichy, Tamil Nadu', areas: ['Cantonment', 'Thillai Nagar', 'KK Nagar Trichy', 'Srirangam'], dealer: 'bmw-trichy-atelier', dealerName: 'BMW KUN Exclusive Trichy Atelier' }
];

const vehiclesList = [
  { id: 'bmw-m4-coupe', name: 'BMW M4 Competition Coupé', variant: '3.0L Twin-Turbo 503 HP xDrive' },
  { id: 'bmw-m5-sedan', name: 'BMW M5 CS V8 TwinPower', variant: '4.4L Twin-Turbo 627 HP V8' },
  { id: 'bmw-m8-gran-coupe', name: 'BMW M8 Competition Gran Coupé', variant: '617 HP 4.4L Bi-Turbo M xDrive' },
  { id: 'bmw-m2-coupe', name: 'BMW M2 High-Performance Coupé', variant: '453 HP 6-Speed Manual / M Steptronic' },
  { id: 'bmw-m3-competition', name: 'BMW M3 Competition Sedan', variant: '503 HP M TwinPower AWD' },
  { id: 'bmw-7-series-sedan', name: 'BMW 7 Series 740i Luxury Sedan', variant: '3.0L Inline-6 Mild Hybrid Executive' },
  { id: 'bmw-i7-electric', name: 'BMW i7 xDrive60 All-Electric Flagship', variant: '536 HP Dual Motor 625km Range' },
  { id: 'bmw-x7-suv', name: 'BMW X7 M60i Luxury SAV', variant: '523 HP Twin-Turbo V8 7-Seater' },
  { id: 'bmw-x5-m-competition', name: 'BMW X5 M Competition SAV', variant: '617 HP V8 M xDrive' },
  { id: 'bmw-ix-electric-suv', name: 'BMW iX M60 Electric Performance SAV', variant: '610 HP 1,100 Nm Dual-Motor AWD' },
  { id: 'bmw-i4-m50-gran-coupe', name: 'BMW i4 M50 Performance Gran Coupé', variant: '536 HP Dual-Motor 0-100 in 3.7s' },
  { id: 'bmw-3-series', name: 'BMW 330i M Sport Sedan', variant: '2.0L TwinPower Turbo 255 HP' },
  { id: 'bmw-x3-m40i', name: 'BMW X3 M40i Performance SAV', variant: '3.0L Turbo 382 HP xDrive' },
  { id: 'bmw-z4-m40i', name: 'BMW Z4 M40i Roadster', variant: '3.0L Inline-6 382 HP Soft-Top' }
];

const timeSlots = [
  '09:30 - 11:00 (Morning VIP Slot)',
  '11:00 - 12:30 (Mid-day Technical Drive)',
  '14:00 - 15:30 (Afternoon Highway Run)',
  '16:00 - 17:30 (Golden Hour Ring Road Drive)',
  '18:00 - 19:30 (Evening Sunset & Laserlight Trial)'
];

const executives = [
  'R. Muthukumar (Senior M Performance Specialist)',
  'S. Manikandan (Master Atelier Client Consultant)',
  'V. Anbarasan (Client Relationship Manager)',
  'M. Senthil Nathan (BMW VIP Concierge Lead)',
  'K. Soundarapandian (Technical Product Genius)',
  'P. Ilango (Motorsport & Track Experience Lead)'
];

const regNumbers = [
  'TN-58-BM-2026', 'TN-58-BM-0007', 'TN-58-M-4444', 'TN-58-AX-0001',
  'TN-58-BZ-9999', 'TN-58-CC-0777', 'TN-58-CD-1111', 'TN-58-CF-5555',
  'TN-01-BM-3300', 'TN-01-M-8888', 'TN-38-BM-7777', 'TN-45-BM-8888'
];

const feedbackTemplates = {
  COMPLETED: [
    "Unbelievable throttle response on Madurai Ring Road! The M xDrive handling is surgical. Initiated booking deposit for M4 Competition.",
    "Whisper quiet cabin on bypass highway. The 31-inch Theater Screen inside the i7 completely blew my family away. Highly satisfied.",
    "Took the M5 CS through the Thirunagar flyover curves. Exceptional braking confidence with Carbon Ceramics. Executive explained every telemetry detail.",
    "Exceeded all expectations. Acceleration is linear and brutal. Looking forward to delivery next month.",
    "Very smooth handover at Madurai Atelier. Tea hospitality and track route briefing were top notch.",
    "Tested both Eco Pro and Sport Plus modes on the 4-lane stretch. Instantaneous torque delivery."
  ],
  CONFIRMED: [
    "Confirmed for upcoming weekend test run. Requested Ring Road high-speed acceleration trial.",
    "Looking forward to testing the Curved Display and Bowers & Wilkins diamond audio.",
    "Scheduled directly via Madurai Atelier concierge. Driving license already verified."
  ],
  PENDING: [
    "Inquiry received via online portal. Awaiting phone confirmation for preferred morning slot.",
    "Client requested quotation comparison between M3 Competition and M4 Coupé before final slot lock."
  ],
  RESCHEDULED: [
    "Client travelling to Chennai for business summit. Rescheduled to following Saturday evening slot.",
    "Rescheduled on customer request due to temple festival in Madurai."
  ],
  CANCELLED: [
    "Client chose company lease option for existing vehicle. Case closed politely with open invitation for future atelier visits.",
    "Postponed purchase to Q3 due to relocation."
  ],
  IN_PROGRESS: [
    "Vehicle currently on the test route with customer and Senior M Specialist R. Muthukumar.",
    "Client currently experiencing 360 dynamic handling run on Madurai Ring Road."
  ],
  NO_SHOW: [
    "Client could not make it due to sudden surgery schedule. Executive left follow-up WhatsApp concierge note.",
    "Phone switched off during slot confirmation call. Follow-up scheduled for next Monday."
  ],
  REJECTED: [
    "Applicant failed to produce valid driving license for 500+ HP M vehicle. Invited for chauffeur passenger experience instead.",
    "Duplicate booking request merged into existing active profile."
  ]
};

const statusPlan = [
  ...Array(30).fill('COMPLETED'),
  ...Array(20).fill('CONFIRMED'),
  ...Array(15).fill('PENDING'),
  ...Array(10).fill('RESCHEDULED'),
  ...Array(10).fill('CANCELLED'),
  ...Array(5).fill('IN_PROGRESS'),
  ...Array(5).fill('NO_SHOW'),
  ...Array(5).fill('REJECTED')
];

for (let i = statusPlan.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [statusPlan[i], statusPlan[j]] = [statusPlan[j], statusPlan[i]];
}

const insertStmt = db.prepare(`
  INSERT INTO test_drive_bookings (
    booking_code, car_model_id, car_name, vehicle_variant,
    dealership_id, dealership_name, dealership_city, local_area,
    customer_first_name, customer_last_name, customer_name, gender,
    customer_email, customer_phone, preferred_date, time_slot,
    has_license, status, confirmation_status, fulfilment_status,
    assigned_executive, test_vehicle_reg, completion_date,
    customer_feedback, interest_level, followup_status,
    configured_paint_name, configured_paint_hex, configured_wheels, configured_interior,
    delivery_target_date, delivery_type, notes, is_synthetic, created_at, updated_at
  ) VALUES (
    $booking_code, $car_model_id, $car_name, $vehicle_variant,
    $dealership_id, $dealership_name, $dealership_city, $local_area,
    $customer_first_name, $customer_last_name, $customer_name, $gender,
    $customer_email, $customer_phone, $preferred_date, $time_slot,
    $has_license, $status, $confirmation_status, $fulfilment_status,
    $assigned_executive, $test_vehicle_reg, $completion_date,
    $customer_feedback, $interest_level, $followup_status,
    $configured_paint_name, $configured_paint_hex, $configured_wheels, $configured_interior,
    $delivery_target_date, $delivery_type, $notes, 1, $created_at, $updated_at
  )
`);

db.transaction(() => {
  for (let i = 0; i < 100; i++) {
    const isFemale = i % 3 === 0;
    const namePair = isFemale
      ? femaleNames[i % femaleNames.length]
      : maleNames[i % maleNames.length];

    const firstName = namePair[0];
    const lastName = namePair[1];
    const fullName = `${firstName} ${lastName}`;
    const gender = isFemale ? 'Female' : 'Male';

    const isMadurai = (i % 10) < 7;
    let city, localArea, dealerId, dealerName;

    if (isMadurai) {
      city = 'Madurai, Tamil Nadu';
      localArea = maduraiLocalities[i % maduraiLocalities.length];
      dealerId = 'bmw-madurai-atelier';
      dealerName = 'BMW KUN Exclusive Flagship Madurai (Kappalur Ring Road)';
    } else {
      const oc = otherCities[i % otherCities.length];
      city = oc.city;
      localArea = `${oc.areas[i % oc.areas.length]}, ${oc.city.split(',')[0]}`;
      dealerId = oc.dealer;
      dealerName = oc.dealerName;
    }

    const vehicle = vehiclesList[i % vehiclesList.length];
    const status = statusPlan[i];

    let confirmationStatus = 'CONFIRMED';
    let fulfilmentStatus = 'SCHEDULED';
    let completionDate = null;
    let followupStatus = 'PENDING_CALLBACK';
    let interestLevel = 'HIGH';

    if (status === 'COMPLETED') {
      confirmationStatus = 'VERIFIED';
      fulfilmentStatus = 'FULFILLED';
      completionDate = `2026-11-${String(Math.floor(i / 4) + 1).padStart(2, '0')}`;
      followupStatus = i % 2 === 0 ? 'BOOKED_DELIVERY' : 'FINANCING_APPROVAL';
      interestLevel = i % 3 === 0 ? 'EXTREME' : 'VERY HIGH';
    } else if (status === 'CONFIRMED') {
      confirmationStatus = 'CONFIRMED';
      fulfilmentStatus = 'ACTIVE_DISPATCH';
      followupStatus = 'SCHEDULED_SECOND_DRIVE';
      interestLevel = 'VERY HIGH';
    } else if (status === 'PENDING') {
      confirmationStatus = 'AWAITING_CLIENT';
      fulfilmentStatus = 'UNASSIGNED';
      followupStatus = 'INITIAL_CONTACT';
      interestLevel = 'HIGH';
    } else if (status === 'RESCHEDULED') {
      confirmationStatus = 'RESCHEDULED';
      fulfilmentStatus = 'QUEUED';
      followupStatus = 'SCHEDULED';
      interestLevel = 'MEDIUM';
    } else if (status === 'CANCELLED') {
      confirmationStatus = 'CANCELLED';
      fulfilmentStatus = 'VOID';
      followupStatus = 'CLOSED_LOST';
      interestLevel = 'LOW';
    } else if (status === 'IN_PROGRESS') {
      confirmationStatus = 'ON_TRACK';
      fulfilmentStatus = 'IN_VEHICLE';
      followupStatus = 'POST_DRIVE_DEBRIEF';
      interestLevel = 'EXTREME';
    } else if (status === 'NO_SHOW') {
      confirmationStatus = 'MISSED';
      fulfilmentStatus = 'UNATTENDED';
      followupStatus = 'FOLLOWUP_CALL';
      interestLevel = 'CONSIDERING';
    } else if (status === 'REJECTED') {
      confirmationStatus = 'REJECTED';
      fulfilmentStatus = 'INELIGIBLE';
      followupStatus = 'PASSENGER_INVITE';
      interestLevel = 'LOW';
    }

    const feedbacks = feedbackTemplates[status];
    const feedback = feedbacks[i % feedbacks.length];
    const executive = executives[i % executives.length];
    const regNumber = regNumbers[i % regNumbers.length];
    const timeSlot = timeSlots[i % timeSlots.length];

    const mobilePrefixes = ['98421', '94432', '98940', '97900', '99440', '96290'];
    const prefix = mobilePrefixes[i % mobilePrefixes.length];
    const suffix = String(10000 + ((i * 389 + 1729) % 90000));
    const phone = `+91 ${prefix} ${suffix}`;

    const emailSanitized = `${firstName.toLowerCase()}.${lastName.toLowerCase().replace(/\s+/g, '')}${i > 0 ? (i + 10) : ''}@luxury-client.in`;

    const bookingCode = `BMW-TN-2026-${String(i + 101).padStart(4, '0')}`;
    const preferredDate = `2026-11-${String((i % 25) + 3).padStart(2, '0')}`;
    const createdAt = `2026-11-0${(i % 8) + 1} 10:${String(i % 60).padStart(2, '0')}:00`;

    insertStmt.run({
      $booking_code: bookingCode,
      $car_model_id: vehicle.id,
      $car_name: vehicle.name,
      $vehicle_variant: vehicle.variant,
      $dealership_id: dealerId,
      $dealership_name: dealerName,
      $dealership_city: city,
      $local_area: localArea,
      $customer_first_name: firstName,
      $customer_last_name: lastName,
      $customer_name: fullName,
      $gender: gender,
      $customer_email: emailSanitized,
      $customer_phone: phone,
      $preferred_date: preferredDate,
      $time_slot: timeSlot,
      $has_license: status === 'REJECTED' ? 0 : 1,
      $status: status,
      $confirmation_status: confirmationStatus,
      $fulfilment_status: fulfilmentStatus,
      $assigned_executive: executive,
      $test_vehicle_reg: regNumber,
      $completion_date: completionDate,
      $customer_feedback: feedback,
      $interest_level: interestLevel,
      $followup_status: followupStatus,
      $configured_paint_name: i % 2 === 0 ? 'Isle of Man Green Metallic' : 'Tanzanite Blue II Metallic',
      $configured_paint_hex: i % 2 === 0 ? '#0d4a38' : '#081c3b',
      $configured_wheels: '19"/20" M Double-Spoke 826 M Bicolor',
      $configured_interior: 'Merino Full Leather Black with M Carbon Trim',
      $delivery_target_date: `2026-12-${String((i % 20) + 5).padStart(2, '0')}`,
      $delivery_type: 'VIP Atelier Handover at Kappalur Ring Road Madurai',
      $notes: `VIP Atelier Test Drive. Client residing at ${localArea}. Assigned Executive: ${executive.split(' ')[0]}.`,
      $created_at: createdAt,
      $updated_at: createdAt
    });
  }
})();

const totalCount = db.query('SELECT COUNT(*) as c FROM test_drive_bookings').get().c;
const synthCount = db.query('SELECT COUNT(*) as c FROM test_drive_bookings WHERE is_synthetic = 1').get().c;
const realCount = db.query('SELECT COUNT(*) as c FROM test_drive_bookings WHERE is_synthetic = 0').get().c;
const stats = db.query('SELECT status, COUNT(*) as count FROM test_drive_bookings WHERE is_synthetic = 1 GROUP BY status').all();

console.log(`[SEED SUCCESS] Total Bookings in DB: ${totalCount}`);
console.log(`[SEED SUCCESS] Synthetic Seed Records: ${synthCount}`);
console.log(`[SEED SUCCESS] Genuine Preserved Records: ${realCount}`);
console.log('[SEED STATS] Status Breakdown:', stats);

